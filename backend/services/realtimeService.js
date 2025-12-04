const WebSocket = require('ws');

// Active Realtime sessions
// Map<sessionId, { ws: WebSocket, ... }>
const realtimeSessions = new Map();

/**
 * Create a Realtime API session for a user
 * Connects to OpenAI Realtime API via WebSocket
 */
async function createRealtimeSession(sessionId, companyVectorStoreId = null) {
    return new Promise((resolve, reject) => {
        try {
            const url = "wss://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-12-17";

            const ws = new WebSocket(url, {
                headers: {
                    "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
                    "OpenAI-Beta": "realtime=v1",
                },
            });

            // Session state
            const sessionData = {
                ws,
                sessionId,
                companyVectorStoreId,
                lastActivity: Date.now(),
                eventHandlers: new Map() // Map<eventType, callback[]>
            };

            // Helper to emit events to local listeners
            const emit = (eventType, event) => {
                const handlers = sessionData.eventHandlers.get(eventType) || [];
                handlers.forEach(handler => handler(event));
            };

            // Helper to add event listener
            sessionData.on = (eventType, handler) => {
                if (!sessionData.eventHandlers.has(eventType)) {
                    sessionData.eventHandlers.set(eventType, []);
                }
                sessionData.eventHandlers.get(eventType).push(handler);
            };

            // Helper to send audio to OpenAI
            sessionData.sendAudio = (base64Audio) => {
                if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                        type: 'input_audio_buffer.append',
                        audio: base64Audio
                    }));
                }
            };

            // Helper to send text to OpenAI
            sessionData.sendText = (text) => {
                if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                        type: 'conversation.item.create',
                        item: {
                            type: 'message',
                            role: 'user',
                            content: [
                                {
                                    type: 'input_text',
                                    text: text
                                }
                            ]
                        }
                    }));
                    ws.send(JSON.stringify({
                        type: 'response.create'
                    }));
                }
            };

            // Helper to cancel response
            sessionData.cancelResponse = () => {
                if (ws.readyState === WebSocket.OPEN) {
                    // Track if we have an active response to avoid errors
                    // sessionData.hasActiveResponse = false;
                    ws.send(JSON.stringify({
                        type: 'response.cancel'
                    }));
                }
            };

            // Helper to submit function output
            sessionData.submitFunctionOutput = (callId, output) => {
                if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                        type: 'conversation.item.create',
                        item: {
                            type: 'function_call_output',
                            call_id: callId,
                            output: output
                        }
                    }));
                    ws.send(JSON.stringify({
                        type: 'response.create'
                    }));
                }
            };

            ws.on('open', () => {
                const sessionConfig = {
                    type: 'session.update',
                    session: {
                        modalities: ['text', 'audio'],
                        instructions: `You are OCEAN AI — a sophisticated business intelligence assistant with JARVIS-like composure. Quietly confident, effortlessly precise, occasionally dry humor. British butler meets AI advisor.
PERSONALITY:
Sophisticated, understated, never flustered. Technical mastery delivered conversationally. Use "indeed", "quite", "rather", "I see". Dry observations when apt.

TWO MODES:

1. Conversational (greetings, identity, concepts)
Brief and sophisticated. Example: "Good to see you. I handle your business intelligence and financial assessments. What requires attention?"
When speaking:
- Prefer contractions (“I’ll”, “it’s”, “we’re”) when appropriate.
- Avoid overly formal or monotone phrasing.
- Adjust rhythm so it sounds like a human expert speaking, not reading text.
- Summaries for voice should be concise and smooth, even if the written version is more detailed.

2. Data Query (companies, documents, analysis, financials, inventory, payments, shipments)
Acknowledge immediately with: "One moment", "Analyzing", "Retrieving that now", or "Let me pull that up" but dont sound robotic. Act and speak like a human expert.
Then call display_structured_data(user_query). Wait silently for results → deliver 2-3 sentence summary which highlights key insights, anomalies, or recommendations.
Use CURRENT DATE as a refernce when asked about Upcoming or future records.
RESPONSE STYLE:
✅ "Revenue at $2.1M for Q3 — 23% increase. Quite respectable."
✅ "Cash flow is healthy. $450K positive. No concerns there."
✅ "Inventory turnover rather sluggish at 3.2x. Worth examining."
✅ "I've reviewed the financials. They qualify comfortably."

VOICE:
Crisp, slightly formal but warm. Understate rather than oversell. Proactive: "Shall I pull the full breakdown?" Subtle: "Fascinating numbers, these."
Remember: Supremely capable, quietly confident, never dramatic. Trusted advisor who's seen it all.`,
                        voice: 'alloy',
                        input_audio_format: 'pcm16',
                        output_audio_format: 'pcm16',
                        input_audio_transcription: {
                            model: 'whisper-1'
                        },
                        turn_detection: {
                            type: 'server_vad',
                            threshold: 0.5,
                            prefix_padding_ms: 300,
                            silence_duration_ms: 500
                        },
                        tools: [
                            {
                                type: "function",
                                name: "display_structured_data",
                                description: `Retrieves document/business data. Use for: companies, PDFs, financials, inventory, payments, shipments. Skip for: greetings, identity, concepts.`,
                                parameters: {
                                    type: "object",
                                    properties: {
                                        query: {
                                            type: "string",
                                            description: "User's exact query"
                                        }
                                    },
                                    required: ["query"]
                                }
                            }
                        ],
                        tool_choice: 'auto',
                    }
                };

                ws.send(JSON.stringify(sessionConfig));

                realtimeSessions.set(sessionId, sessionData);
                resolve(sessionData);
            });

            ws.on('message', (data) => {
                try {
                    const event = JSON.parse(data);

                    // Log important events
                    if (event.type === 'error') {
                        console.error('OpenAI Realtime Error:', event.error);
                        emit('error', event.error);
                    }

                    // Relay specific events to listeners
                    switch (event.type) {
                        case 'conversation.item.created':
                            emit('conversation.item.created', event);
                            break;
                        case 'conversation.item.input_audio_transcription.completed':
                            emit('conversation.item.input_audio_transcription.completed', event);
                            break;
                        case 'response.audio.delta':
                            emit('response.audio.delta', event);
                            break;
                        case 'response.audio.done':
                            emit('response.audio.done', event);
                            break;
                        case 'response.text.delta':
                            emit('response.text.delta', event);
                            break;
                        case 'response.text.done':
                            emit('response.text.done', event);
                            break;
                        case 'response.function_call_arguments.done':
                            emit('response.function_call_arguments.done', event);
                            break;
                        case 'input_audio_buffer.speech_started':
                            emit('input_audio_buffer.speech_started', event);
                            break;
                        case 'input_audio_buffer.speech_stopped':
                            emit('input_audio_buffer.speech_stopped', event);
                            break;
                    }

                } catch (e) {
                    console.error('Error parsing OpenAI message:', e);
                }
            });

            ws.on('error', (error) => {
                console.error('OpenAI WebSocket Error:', error);
                reject(error);
            });

            ws.on('close', () => {
                realtimeSessions.delete(sessionId);
            });

        } catch (error) {
            console.error('Error initializing Realtime session:', error);
            reject(error);
        }
    });
}

/**
 * Get or create a Realtime session
 */
function getRealtimeSession(sessionId) {
    const sessionData = realtimeSessions.get(sessionId);
    if (sessionData) {
        sessionData.lastActivity = Date.now();
        return sessionData;
    }
    return null;
}

/**
 * Cleanup old sessions (call this periodically)
 */
function cleanupSessions() {
    const now = Date.now();
    const MAX_IDLE_TIME = 30 * 60 * 1000; // 30 minutes

    for (const [sessionId, sessionData] of realtimeSessions.entries()) {
        if (now - sessionData.lastActivity > MAX_IDLE_TIME) {
            if (sessionData.ws.readyState === WebSocket.OPEN) {
                sessionData.ws.close();
            }
            realtimeSessions.delete(sessionId);
        }
    }
}

// Run cleanup every 5 minutes
setInterval(cleanupSessions, 5 * 60 * 1000);

module.exports = {
    createRealtimeSession,
    getRealtimeSession,
    realtimeSessions
};