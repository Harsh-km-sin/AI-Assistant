import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Mic, Diamond, Paperclip, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { FinancialTable } from './FinancialTable';
import oceanLogo from '../assets/4a3ce096a2e000691d79f93adfece9fba0ddb226.png';
import axios from 'axios';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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
  attachment?: {
    fileName: string;
    fileId: string;
  };
}

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (content: string, fileId?: string, fileName?: string) => void;
  isLoading?: boolean;
}

const MarkdownTypewriter = ({ content, onComplete }: { content: string, onComplete?: () => void }) => {
  const [displayedContent, setDisplayedContent] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    const speed = 0.3; // milliseconds per character - slower for better readability

    const typeNext = () => {
      if (currentIndex < content.length) {
        setDisplayedContent(content.substring(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeNext, speed);
      } else {
        if (onComplete) onComplete();
      }
    };

    typeNext();

    return () => { };
  }, [content, onComplete]);

  return (
    <div className="text-xs markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="text-xl font-bold mt-4 mb-2 text-slate-900">{children}</h1>,
          h2: ({ children }) => <h2 className="text-lg font-bold mt-3 mb-2 text-slate-900">{children}</h2>,
          h3: ({ children }) => <h3 className="text-base font-bold mt-3 mb-1.5 text-slate-900">{children}</h3>,
          h4: ({ children }) => <h4 className="text-sm font-bold mt-2 mb-1 text-slate-900">{children}</h4>,
          p: ({ children }) => <p className="mb-2 leading-relaxed text-slate-800">{children}</p>,
          strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
          em: ({ children }) => <em className="italic text-slate-800">{children}</em>,
          ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1 ml-2">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1 ml-2">{children}</ol>,
          li: ({ children }) => <li className="text-slate-800 leading-relaxed">{children}</li>,
          code: ({ inline, children }: any) =>
            inline ? (
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono text-slate-900">{children}</code>
            ) : (
              <code className="block bg-slate-100 p-2 rounded text-xs font-mono overflow-x-auto my-2">{children}</code>
            ),
          hr: () => <hr className="my-3 border-slate-200" />,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-400 pl-3 my-2 text-slate-700 italic">
              {children}
            </blockquote>
          ),
        }}
      >
        {displayedContent}
      </ReactMarkdown>
    </div>
  );
};

const MarkdownRenderer = ({ content }: { content: string }) => {
  return (
    <div className="text-xs markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="text-xl font-bold mt-4 mb-2 text-slate-900">{children}</h1>,
          h2: ({ children }) => <h2 className="text-lg font-bold mt-3 mb-2 text-slate-900">{children}</h2>,
          h3: ({ children }) => <h3 className="text-base font-bold mt-3 mb-1.5 text-slate-900">{children}</h3>,
          h4: ({ children }) => <h4 className="text-sm font-bold mt-2 mb-1 text-slate-900">{children}</h4>,
          p: ({ children }) => <p className="mb-2 leading-relaxed text-slate-800">{children}</p>,
          strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
          em: ({ children }) => <em className="italic text-slate-800">{children}</em>,
          ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1 ml-2">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1 ml-2">{children}</ol>,
          li: ({ children }) => <li className="text-slate-800 leading-relaxed">{children}</li>,
          code: ({ inline, children }: any) =>
            inline ? (
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono text-slate-900">{children}</code>
            ) : (
              <code className="block bg-slate-100 p-2 rounded text-xs font-mono overflow-x-auto my-2">{children}</code>
            ),
          hr: () => <hr className="my-3 border-slate-200" />,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-400 pl-3 my-2 text-slate-700 italic">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export function ChatInterface({ messages, onSendMessage, isLoading }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() || uploadedFileId) {
      onSendMessage(input, uploadedFileId || undefined, uploadedFileName || undefined);
      setInput('');
      setUploadedFileId(null);
      setUploadedFileName(null);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error("Invalid File", { description: "Please upload a PDF file." });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/api/upload-company', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setUploadedFileId(response.data.fileId);
      setUploadedFileName(file.name);
      toast.success("File Uploaded", { description: "Company PDF ready for analysis." });
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload Failed", { description: "Could not upload file." });
    } finally {
      setIsUploading(false);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const suggestedPrompts = [
    "Do I have any shipments arriving this week?",
    "Show me pending supplier invoices",
    "Analyze last month's trade data",
    "What's my inventory status?"
  ];

  return (
    <div className="w-full max-w-7xl mx-auto h-full flex flex-col relative" style={{ marginBottom: '100px' }}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".pdf"
        className="hidden"
      />

      {/* Header Actions */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
      </div>
      {/* Chat Messages Area */}
      {messages.length > 0 && (
        <div className="flex-1 overflow-visible pb-56 w-full max-w-4xl mx-auto">
          <div className="space-y-4 pt-20">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-[85%] rounded-xl ${message.role === 'user'
                    ? 'bg-gradient-to-br from-blue-400 to-blue-500 text-white shadow-md shadow-blue-400/20 px-4 py-2.5'
                    : 'bg-gray-100/60 border border-gray-200/80 px-4 py-3'
                    }`}
                >
                  {/* Render markdown for assistant messages */}
                  {message.role === 'assistant' ? (
                    index === messages.length - 1 ? (
                      <MarkdownTypewriter content={message.content} />
                    ) : (
                      <MarkdownRenderer content={message.content} />
                    )
                  ) : (
                    <div className="leading-relaxed text-xs">
                      {message.content}
                    </div>
                  )}

                  {/* Attachment Display */}
                  {message.attachment && (
                    <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg border border-white/20">
                      <div className="w-8 h-8 rounded-md bg-red-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-xs font-medium text-white truncate">
                          {message.attachment.fileName}
                        </p>
                        <p className="text-[10px] text-blue-100 opacity-80">PDF Document</p>
                      </div>
                    </div>
                  )}

                  {message.tables && message.tables.map((table, tableIndex) => (
                    <FinancialTable
                      key={tableIndex}
                      title={table.title}
                      data={table.data}
                      icon={<Diamond className="w-3.5 h-3.5 fill-white stroke-white" />}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Thinking Indicator - Gemini Style */}
            {isLoading && (
              <div className="flex justify-start animate-in fade-in duration-300">
                <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 px-4 py-3 rounded-xl flex items-center gap-3 shadow-md">
                  {/* Animated Sparkle Icon */}
                  <div className="relative w-6 h-6">
                    <svg
                      className="w-full h-full animate-spin-sparkle"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Main sparkle shape */}
                      <path
                        d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
                        fill="url(#sparkleGradient)"
                        className="animate-sparkle-pulse"
                      />

                      {/* Secondary sparkle */}
                      <path
                        d="M18 4L18.75 6.25L21 7L18.75 7.75L18 10L17.25 7.75L15 7L17.25 6.25L18 4Z"
                        fill="url(#sparkleGradient)"
                        className="animate-sparkle-pulse-delayed"
                      />

                      {/* Gradient definitions with color animation */}
                      <defs>
                        <linearGradient id="sparkleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" className="animate-color-shift-1">
                            <animate
                              attributeName="stop-color"
                              values="#3b82f6; #8b5cf6; #ec4899; #3b82f6"
                              dur="3s"
                              repeatCount="indefinite"
                            />
                          </stop>
                          <stop offset="50%" className="animate-color-shift-2">
                            <animate
                              attributeName="stop-color"
                              values="#8b5cf6; #ec4899; #3b82f6; #8b5cf6"
                              dur="3s"
                              repeatCount="indefinite"
                            />
                          </stop>
                          <stop offset="100%" className="animate-color-shift-3">
                            <animate
                              attributeName="stop-color"
                              values="#ec4899; #3b82f6; #8b5cf6; #ec4899"
                              dur="3s"
                              repeatCount="indefinite"
                            />
                          </stop>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  {/* <span className="text-xs text-slate-600 font-medium">Thinking...</span> */}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {/* Welcome Screen + Input Area - Always visible together */}
      <div className={`flex flex-col items-center max-w-7xl mx-auto ${messages.length === 0 ? 'flex-1 justify-center' : ''}`}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center text-center mb-8 w-full -mt-12">
            {/* Logo & Branding */}
            <div className="mb-6 flex flex-col items-center">
              <img src={oceanLogo} alt="OceanX AI" className="h-[78px] mb-2" />
            </div>

            <p className="text-slate-600 mb-8 max-w-md text-base leading-relaxed">
              Ask questions about your shipments, invoices, inventory, or get insights on your trade operations
            </p>

            {/* Suggested Prompts */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
              {suggestedPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => onSendMessage(prompt)}
                  className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-300 hover:shadow-md transition-all text-left group"
                >
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-md bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center transition-colors flex-shrink-0">
                      <MessageSquare className="w-3 h-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                    <span className="text-slate-700 text-xs leading-relaxed">{prompt}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Shipments Info */}
            <div className="mt-6 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
              <span className="text-slate-900">24 Active Shipments</span>
            </div>
          </div>
        )}

        {/* Input Area - Fixed at bottom when messages exist, centered otherwise */}
        <div className={`${messages.length > 0 ? 'fixed bottom-6 left-0 right-0 ml-[240px] w-auto max-w-4xl mx-auto px-6 z-20' : 'relative w-full max-w-3xl'}`}>
          <div className="relative w-full">
            <form onSubmit={handleSubmit} className="relative">
              <div className="flex flex-col gap-2 p-3 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-shadow">
                {/* Uploaded File Indicator - Inside input bar */}
                {(uploadedFileName || isUploading) && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="relative flex-shrink-0">
                      {isUploading ? (
                        <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-md bg-red-100 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-red-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-800 truncate">
                        {uploadedFileName || 'Uploading...'}
                      </p>
                      <p className="text-xs text-slate-500">PDF</p>
                    </div>
                    {!isUploading && (
                      <button
                        type="button"
                        onClick={() => { setUploadedFileId(null); setUploadedFileName(null); }}
                        className="flex-shrink-0 w-5 h-5 rounded-full hover:bg-slate-200 flex items-center justify-center transition-colors"
                        aria-label="Remove file"
                      >
                        <span className="text-slate-400 hover:text-slate-600 text-sm">×</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Input Row */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={triggerFileUpload}
                    disabled={isUploading || !!uploadedFileId}
                    className={`p-2 hover:bg-slate-50 rounded-lg transition-colors flex-shrink-0 ${(isUploading || uploadedFileId) ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Upload Company PDF for Analysis"
                  >
                    <Paperclip className="w-5 h-5 text-slate-400 hover:text-blue-600 transition-colors" />
                  </button>
                  <button
                    type="button"
                    className="p-2 hover:bg-slate-50 rounded-lg transition-colors flex-shrink-0"
                  >
                    <Mic className="w-5 h-5 text-slate-400" />
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={uploadedFileName ? "Ask about this document..." : "Ask me anything..."}
                    className="flex-1 bg-transparent outline-none placeholder:text-slate-400 text-slate-800 px-2 py-2 text-sm"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={(!input.trim() && !uploadedFileId) || isUploading}
                    className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/30 disabled:opacity-40 disabled:shadow-none transition-all h-10 w-10 flex-shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </form>
            <p className="text-xs text-slate-400 text-center mt-3">
              AI can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}