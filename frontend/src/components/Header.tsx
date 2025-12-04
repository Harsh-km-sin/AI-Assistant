import { Bell, Search, Upload, Volume2, VolumeX, Play } from 'lucide-react';
import { Button } from './ui/button';
import { useRef, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

interface HeaderProps {
  title?: string;
  showInventoryDropdown?: boolean;
  onNavigate: (view: string) => void;
  isSoundMuted?: boolean;
  onToggleSound?: () => void;
  onPlayClick?: () => void;
}

export function Header({ title, showInventoryDropdown, onNavigate, isSoundMuted, onToggleSound, onPlayClick }: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error("Invalid File", { description: "Please upload a PDF file." });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('/api/upload-kb', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success("KB PDF Uploaded", { description: "Knowledge base updated successfully." });
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload Failed", { description: "Failed to upload knowledge base file." });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerFileUpload = () => {
    if (onPlayClick) onPlayClick();
    fileInputRef.current?.click();
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-slate-800">{title}</h1>

        {showInventoryDropdown && (
          <div className="relative">
            <button
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors"
              onClick={onPlayClick}
            >
              <span>Main Warehouse</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf"
            className="hidden"
          />
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-500 hover:text-blue-600 hover:bg-blue-50 relative group"
            onClick={triggerFileUpload}
            disabled={isUploading}
            title="Upload Knowledge Base PDF"
          >
            {isUploading ? (
              <div className="w-5 h-5 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin" />
            ) : (
              <Upload className="w-5 h-5" />
            )}
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Upload KB
            </span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-slate-500 hover:text-blue-600 hover:bg-blue-50 relative group"
            onClick={() => {
              if (onPlayClick) onPlayClick();
              if (onToggleSound) onToggleSound();
            }}
            title={isSoundMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
          >
            {isSoundMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-slate-500 hover:text-blue-600 hover:bg-blue-50 relative"
            onClick={onPlayClick}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Button>
        </div>
      </div>
    </header>
  );
}