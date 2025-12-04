import { Plus, Mic, Send, Upload, ArrowRight } from 'lucide-react';
import oceanLogo from '../assets/4a3ce096a2e000691d79f93adfece9fba0ddb226.png';

export function VoiceCommandScreen() {
  return (
    <div className="flex-1 flex items-center justify-center p-8 relative">
      <div className="w-[70%] max-w-4xl -mt-36">
        {/* Hero Section - Logo & Branding */}
        <div className="flex flex-col items-center justify-center text-center mb-6">
          <div className="mb-5">
            <img
              src={oceanLogo}
              alt="Ocean AI"
              className="h-[74px] mix-blend-multiply"
            />
          </div>

          {/* Page Heading */}
          <h1 className="text-slate-800 mb-2 font-normal" style={{ fontSize: '28px' }}>
            What's on the agenda today?
          </h1>
        </div>

        {/* Primary Voice Query Bar */}
        <div className="mb-5">
          <div className="flex items-center gap-3 p-3.5 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-shadow">
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors flex-shrink-0"
            >
              <Plus className="w-5 h-5 text-slate-400" />
            </button>

            <input
              type="text"
              placeholder="How much inventory do I have in the warehouse?"
              className="flex-1 bg-transparent outline-none placeholder:text-slate-400 text-slate-800 px-2 text-sm"
            />

            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors flex-shrink-0"
            >
              <Mic className="w-5 h-5 text-slate-400" />
            </button>

            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/30 transition-all flex-shrink-0"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Voice Upload / Document Understanding Card */}
        <div
          className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer p-4`}
        >
          <div className="flex items-center gap-4">
            {/* Upload Icon */}
            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Upload className="w-6 h-6 text-blue-600" />
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h3 className="text-slate-800 mb-1.5">
                Upload Screenshot or Invoice
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Automatically extract details from screenshots, photos, or PDFs
              </p>
            </div>

            {/* Action Arrow */}
            <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0 hover:bg-slate-100 transition-colors">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}