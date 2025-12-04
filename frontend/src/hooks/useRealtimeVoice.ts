import { useState, useRef, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

interface UseRealtimeVoiceProps {
    sessionId: string | null;
    onMessageUpdate: (message: { role: 'user' | 'assistant'; content: string; isStreaming?: boolean }) => void;
    onNavigate: (screen: string) => void;
    audioManager: any;
}

export function useRealtimeVoice({
    sessionId,
    onMessageUpdate,
    onNavigate,
    audioManager
}: UseRealtimeVoiceProps) {
    const [isConnected, setIsConnected] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const wsRef = useRef<WebSocket | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const processorRef = useRef<ScriptProcessorNode | null>(null);
    const currentStreamingMessageRef = useRef<string>('');
    const nextStartTimeRef = useRef<number>(0);
    const audioQueueRef = useRef<AudioBuffer[]>([]);
    const isPlayingRef = useRef(false);
    const isAssistantSpeakingRef = useRef(false);
    const isMountedRef = useRef(true); // Track actual mount/unmount
    const hasActiveResponseRef = useRef(false); // Track if model is responding (text or audio)


    // ✅ FIX: Accept optional fileId parameter for PDF uploads in voice mode
    const sendText = useCallback((text: string, fileId?: string) => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            const message: any = {
                type: 'user_text',
                text,
            };

            // Include fileId if provided (for PDF uploads in voice mode)
            if (fileId) {
                message.fileId = fileId;
            }

            wsRef.current.send(JSON.stringify(message));
        } else {
            console.warn('WebSocket not open, cannot send text');
        }
    }, []);

    // ✅ FIX: Helper to convert Uint8Array to base64 safely
    const uint8ArrayToBase64 = (bytes: Uint8Array): string => {
        let binary = '';
        const len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    };

    // Initialize Audio Context
    const initAudioContext = useCallback(() => {
        if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
                sampleRate: 24000,
            });
        }
        if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume();
        }
    }, []);

    // Connect to WebSocket
    const connect = useCallback(async () => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            return;
        }

        try {
            const ws = new WebSocket(
                `ws://localhost:5000/realtime?sessionId=${sessionId || 'default'}`
            );

            ws.onopen = () => {
                setIsConnected(true);
                if (audioManager?.isInitialized) {
                    audioManager.playChime('start');
                }
                toast.success('Voice Assistant Active', {
                    description: 'Speak naturally - I\'m listening!'
                });
            };

            ws.onmessage = async (event) => {
                const message = JSON.parse(event.data);

                switch (message.type) {
                    case 'ready':
                        startMicrophone();
                        break;

                    case 'user_transcript':
                        onMessageUpdate({
                            role: 'user',
                            content: message.text,
                            isStreaming: false
                        });
                        break;

                    case 'audio_delta':
                        hasActiveResponseRef.current = true; // Model is speaking
                        queueAudioDelta(message.delta);
                        break;

                    case 'audio_done':
                        hasActiveResponseRef.current = false; // Audio finished
                        break;

                    case 'text_delta':
                        hasActiveResponseRef.current = true;
                        currentStreamingMessageRef.current += message.delta;
                        onMessageUpdate({
                            role: 'assistant',
                            content: currentStreamingMessageRef.current,
                            isStreaming: true
                        });
                        break;

                    case 'text_done':
                        hasActiveResponseRef.current = false;
                        const finalText = message.text || currentStreamingMessageRef.current;
                        currentStreamingMessageRef.current = '';
                        onMessageUpdate({
                            role: 'assistant',
                            content: finalText,
                            isStreaming: false
                        });
                        break;

                    case 'speech_started':
                        console.log('🎤 User started speaking');
                        setIsListening(true);
                        // Always try to interrupt when user speaks, regardless of flag
                        // This handles edge cases where the flag might not be perfectly in sync
                        interrupt();
                        break;

                    case 'speech_stopped':
                        console.log('🔇 User stopped speaking');
                        setIsListening(false);
                        // Don't update UI here - let the model response replace the "Listening..." message
                        break;

                    case 'navigation':
                        onNavigate(message.screen);
                        break;

                    case 'structured_response':
                        onMessageUpdate({
                            role: 'assistant',
                            content: message.text,
                            isStreaming: false
                        });
                        break;

                    case 'error':
                        console.error('Realtime API error:', message.error);
                        toast.error('Voice error', {
                            description: message.error
                        });
                        break;
                }
            };

            ws.onerror = (error) => {
                console.error('❌ WebSocket error:', error);
                toast.error('Connection failed', {
                    description: 'Please check your network and try again'
                });
                disconnect(true); // silent disconnect on error
            };

            ws.onclose = () => {
                setIsConnected(false);
                stopMicrophone();
            };

            wsRef.current = ws;

        } catch (error) {
            console.error('Failed to connect:', error);
            toast.error('Failed to activate voice assistant');
            setIsConnected(false);
        }
    }, [sessionId, onMessageUpdate, onNavigate, audioManager]);

    // Start microphone streaming
    const startMicrophone = async () => {
        try {
            initAudioContext();

            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    channelCount: 1,
                    sampleRate: 24000,
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                }
            });

            const audioContext = audioContextRef.current!;
            const source = audioContext.createMediaStreamSource(stream);
            const processor = audioContext.createScriptProcessor(4096, 1, 1);

            processor.onaudioprocess = (e) => {
                if (wsRef.current?.readyState === WebSocket.OPEN) {
                    const inputData = e.inputBuffer.getChannelData(0);

                    // Convert Float32Array to Int16Array (PCM16)
                    const pcm16 = new Int16Array(inputData.length);
                    for (let i = 0; i < inputData.length; i++) {
                        const s = Math.max(-1, Math.min(1, inputData[i]));
                        pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
                    }

                    // ✅ FIX: Safe base64 conversion
                    const base64 = uint8ArrayToBase64(new Uint8Array(pcm16.buffer));

                    wsRef.current.send(JSON.stringify({
                        type: 'audio',
                        audio: base64
                    }));
                }
            };

            source.connect(processor);
            processor.connect(audioContext.destination);

            mediaStreamRef.current = stream;
            processorRef.current = processor;


        } catch (error) {
            console.error('❌ Microphone access denied:', error);
            toast.error('Microphone access required', {
                description: 'Please allow microphone access to use voice features'
            });
            disconnect();
        }
    };

    // Stop microphone streaming
    const stopMicrophone = () => {
        if (processorRef.current) {
            processorRef.current.disconnect();
            processorRef.current = null;
        }

        if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach(track => track.stop());
            mediaStreamRef.current = null;
        }

        setIsListening(false);
    };

    // Queue and play audio delta
    const queueAudioDelta = (base64Audio: string) => {
        try {
            initAudioContext();

            // Decode base64 to PCM16
            const binaryString = atob(base64Audio);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const pcm16 = new Int16Array(bytes.buffer);

            // Convert to Float32Array
            const float32 = new Float32Array(pcm16.length);
            for (let i = 0; i < pcm16.length; i++) {
                float32[i] = pcm16[i] / 0x8000;
            }

            // Create audio buffer
            const audioContext = audioContextRef.current!;
            const buffer = audioContext.createBuffer(1, float32.length, 24000);
            buffer.getChannelData(0).set(float32);

            audioQueueRef.current.push(buffer);

            if (!isPlayingRef.current) {
                playNextAudioChunk();
            }

        } catch (error) {
            console.error('Error decoding audio:', error);
        }
    };

    // Play next audio chunk from queue
    const playNextAudioChunk = () => {
        if (audioQueueRef.current.length === 0) {
            isPlayingRef.current = false;
            setIsSpeaking(false);
            isAssistantSpeakingRef.current = false;
            nextStartTimeRef.current = 0;
            return;
        }

        isPlayingRef.current = true;
        setIsSpeaking(true);
        isAssistantSpeakingRef.current = true;
        const audioContext = audioContextRef.current!;
        const buffer = audioQueueRef.current.shift()!;

        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContext.destination);

        // Schedule playback
        const currentTime = audioContext.currentTime;
        const startTime = Math.max(currentTime, nextStartTimeRef.current);
        source.start(startTime);

        nextStartTimeRef.current = startTime + buffer.duration;

        source.onended = () => {
            if (audioQueueRef.current.length > 0) {
                playNextAudioChunk();
            } else {
                isPlayingRef.current = false;
                setIsSpeaking(false);
                isAssistantSpeakingRef.current = false;
                nextStartTimeRef.current = 0;
            }
        };
    };

    // Disconnect
    const disconnect = useCallback((silent: boolean = false) => {
        if (wsRef.current) {
            wsRef.current.close();
            wsRef.current = null;
        }

        stopMicrophone();

        // Clear audio queue
        audioQueueRef.current = [];
        isPlayingRef.current = false;
        nextStartTimeRef.current = 0;

        setIsConnected(false);
        setIsListening(false);
        setIsSpeaking(false);

        if (audioContextRef.current?.state !== 'closed') {
            audioContextRef.current?.close();
            audioContextRef.current = null;
        }

        // Use ref to avoid dependency on audioManager
        if (audioManager?.isInitialized) {
            audioManager.playChime('stop');
        }

        // Only show toast if user explicitly disconnected (not on unmount)
        if (!silent) {
            toast.info('Voice Assistant Deactivated');
        }
    }, []); // Empty dependency - stable function reference

    // Interrupt AI (barge-in)
    const interrupt = useCallback(() => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            // Always send interrupt when called, let the backend handle errors gracefully
            hasActiveResponseRef.current = false;
            wsRef.current.send(JSON.stringify({
                type: 'interrupt'
            }));

            // Clear audio queue
            audioQueueRef.current = [];
            isPlayingRef.current = false;
            setIsSpeaking(false);
            nextStartTimeRef.current = 0;
        }
    }, []);

    // Cleanup on unmount - silent to avoid unwanted toast
    useEffect(() => {
        return () => {
            isMountedRef.current = false;
            disconnect(true); // true = silent, no toast on unmount
        };
    }, []); // Empty dependency - only run on actual unmount

    return {
        isConnected,
        isListening,
        isSpeaking,
        connect,
        disconnect,
        interrupt,
        sendText,
    };
}