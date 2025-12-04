import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { Header } from './components/Header';
import { ChatInterface } from './components/ChatInterface';
import { NavigationPanel } from './components/NavigationPanel';
import { VoiceCommandScreen } from './components/VoiceCommandScreen';
import { UploadSupplierInvoice } from './components/UploadSupplierInvoice';
import { PaymentsScreen } from './components/PaymentsScreen';
import { ShipmentsScreen } from './components/ShipmentsScreen';
import { AddSupplierScreen } from './components/AddSupplierScreen';
import { InventoryScreen } from './components/InventoryScreen';
import { PaymentScheduleScreen } from './components/PaymentScheduleScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { VoiceAssistant } from './components/VoiceAssistant';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';
import { useAudioManager } from './hooks/useAudioManager';
import { AudioProvider } from './contexts/AudioContext';
import { useRealtimeVoice } from './hooks/useRealtimeVoice';

interface TableData {
  headers: string[];
  rows: (string | number)[][];
}

interface MessageTable {
  title: string;
  data: TableData;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  tables?: MessageTable[];
  isStreaming?: boolean;
}

export default function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'voice-chat' | 'invoices' | 'payments' | 'shipments' | 'suppliers' | 'inventory' | 'customers' | 'settings'>('dashboard');
  const [messages, setMessages] = useState<Message[]>([]);
  const [pendingResponse, setPendingResponse] = useState(false);

  // Session Management
  const [sessionId, setSessionId] = useState<string | null>(() => {
    return localStorage.getItem('oceanai_session_id');
  });

  useEffect(() => {
    if (sessionId) {
      localStorage.setItem('oceanai_session_id', sessionId);
    } else {
      localStorage.removeItem('oceanai_session_id');
    }
  }, [sessionId]);

  // Initialize Audio Manager
  const audioManager = useAudioManager({
    enabled: true,
    transitionVolume: 0.056, // -25dB
  });

  const { playWhoosh, playClick, playSwell, playHover, playChime, isInitialized, isMuted, toggleMute } = audioManager;

  // Previous activeView ref for detecting screen changes
  const prevActiveViewRef = useRef(activeView);

  // Play transition sound on screen change
  useEffect(() => {
    if (prevActiveViewRef.current !== activeView && isInitialized) {
      playWhoosh('up');
      playSwell();
    }
    prevActiveViewRef.current = activeView;
  }, [activeView, playWhoosh, playSwell, isInitialized]);

  const handleNavigate = (view: string) => {
    if (isInitialized) {
      playClick();
    }
    if (['dashboard', 'voice-chat', 'invoices', 'payments', 'shipments', 'suppliers', 'inventory', 'customers', 'settings'].includes(view)) {
      setActiveView(view as any);
    }
  };

  // AI-Driven Navigation Handler
  const handleNavigationCommand = useCallback((page: string) => {
    const pageMap: { [key: string]: string } = {
      'inventory': 'inventory',
      'payments': 'payments',
      'shipments': 'shipments',
      'credit': 'dashboard', // Fallback for credit since we don't have a screen yet
      'dashboard': 'dashboard',
      'invoices': 'invoices',
      'suppliers': 'suppliers'
    };

    if (pageMap[page]) {
      setActiveView(pageMap[page] as any);
      toast.info(`Navigating to ${page}...`);
      if (isInitialized) playWhoosh('up');
    }
  }, [isInitialized, playWhoosh]);

  // Handle incoming messages from Realtime API
  const handleMessageUpdate = useCallback((message: { role: 'user' | 'assistant'; content: string; isStreaming?: boolean }) => {
    setMessages(prev => {
      const newMessages = [...prev];
      const lastMessage = newMessages[newMessages.length - 1];

      if (message.isStreaming && lastMessage?.role === 'assistant' && lastMessage?.isStreaming) {
        // Update existing streaming message
        lastMessage.content = message.content;
        return [...newMessages];
      } else {
        // Add new message
        return [...newMessages, {
          role: message.role,
          content: message.content,
          isStreaming: message.isStreaming
        }];
      }
    });
  }, []);

  // Realtime Voice Hook
  const {
    isConnected,
    isListening,
    isSpeaking,
    connect,
    disconnect,
    sendText,
  } = useRealtimeVoice({
    sessionId,
    onMessageUpdate: handleMessageUpdate,
    onNavigate: handleNavigationCommand,
    audioManager
  });

  // Cleanup on unmount only - don't auto-connect
  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  const handleSendMessage = async (content: string, fileId?: string, fileName?: string) => {
    setMessages(prev => [...prev, {
      role: 'user',
      content,
      attachment: fileId && fileName ? { fileId, fileName } : undefined
    }]);
    setPendingResponse(true);

    // ✅ FIX: Send fileId in voice mode too!
    if (isConnected) {
      sendText(content, fileId);  // Pass fileId to voice WebSocket
      return;
    }

    setPendingResponse(true);
    try {
      const formData = new FormData();
      formData.append('text', content);
      if (sessionId) formData.append('sessionId', sessionId);
      if (fileId) formData.append('fileId', fileId);
      formData.append('messages', JSON.stringify(
        messages.map(({ role, content }) => ({ role, content }))
      ));

      const response = await axios.post('/api/chat', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Optimized: No audioId handling
      const { text: aiText, sessionId: newSessionId, navigation } = response.data;

      if (newSessionId && newSessionId !== sessionId) {
        setSessionId(newSessionId);
      }

      if (navigation) {
        handleNavigationCommand(navigation);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      console.error("Error communicating with backend:", error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm sorry, I encountered an error connecting to the server."
      }]);
      toast.error("Connection Error", { description: "Failed to reach the backend." });
    } finally {
      setPendingResponse(false);
    }
  };

  // Toggle voice interaction
  const handleVoiceToggle = () => {
    if (isConnected) {
      disconnect();
    } else {
      connect();
    }
  };

  // Determine status text
  const getStatusText = () => {
    if (!isConnected) return 'Tap to Activate';
    if (isSpeaking) return 'AI Speaking...';
    if (isListening) return 'Listening...';
    return 'Active - Speak Anytime';
  };

  return (
    <AudioProvider value={{ playClick, playHover, playWhoosh, playChime, playSwell, isInitialized, isMuted }}>
      <div className="flex h-screen overflow-hidden">
        {/* Left Navigation Panel */}
        <NavigationPanel
          activeView={activeView}
          onNavigate={handleNavigate}
          onTapToTalk={handleVoiceToggle}
          onPlayClick={playClick}
          onPlayHover={playHover}
          isListening={isListening}
        />

        {/* Main Content Area */}
        <div className="flex-1 h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex flex-col overflow-hidden" style={{ marginLeft: '240px' }}>
          <Header
            title={activeView === 'settings' ? 'Settings' : activeView === 'inventory' ? 'Inventory' : activeView === 'invoices' ? 'Invoice' : activeView === 'payments' ? 'Payments' : activeView === 'shipments' ? 'Shipments' : activeView === 'suppliers' ? 'Supplier' : activeView === 'customers' ? 'Payment Schedule' : activeView === 'dashboard' ? 'Dashboard' : activeView === 'voice-chat' ? 'Home' : undefined}
            showInventoryDropdown={activeView === 'inventory'}
            onNavigate={handleNavigate}
            isSoundMuted={isMuted}
            onToggleSound={toggleMute}
            onPlayClick={playClick}
          />

          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <main className="flex relative min-h-full">
              {activeView === 'voice-chat' ? (
                <>
                  <VoiceCommandScreen />

                  <VoiceAssistant
                    isConnected={isConnected}  // ← Add this line
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'invoices' ? (
                <>
                  <UploadSupplierInvoice />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'payments' ? (
                <>
                  <PaymentsScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'shipments' ? (
                <>
                  <ShipmentsScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'suppliers' ? (
                <>
                  <AddSupplierScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'inventory' ? (
                <>
                  <InventoryScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'customers' ? (
                <>
                  <PaymentScheduleScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : activeView === 'settings' ? (
                <>
                  <SettingsScreen />

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              ) : (
                <>
                  <div className={`flex-1 flex p-6 -mt-16 ${messages.length === 0 ? 'items-center justify-center' : 'justify-center'}`}>
                    <ChatInterface
                      messages={messages}
                      onSendMessage={handleSendMessage}
                      isLoading={pendingResponse}
                    />
                  </div>

                  <VoiceAssistant
                    isConnected={isConnected}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    onToggle={handleVoiceToggle}
                    statusText={getStatusText()}
                  />
                </>
              )}
            </main>
          </div>
        </div>

        <Toaster />
      </div>
    </AudioProvider>
  );
}