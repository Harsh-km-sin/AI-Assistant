import { Upload } from 'lucide-react';

export function UploadSupplierInvoice() {
  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-slate-50/50 via-blue-50/30 to-slate-50/50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(100, 116, 139) 1px, transparent 0)',
        backgroundSize: '32px 32px'
      }}></div>
      
      {/* Decorative Gradient Orbs */}
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Main Page Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-sm mb-5">
            <Upload className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-slate-800 mb-3" style={{ fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em' }}>
            Upload Supplier Invoice
          </h1>
          
          {/* Subtitle / Instruction Text */}
          <p className="text-slate-500" style={{ fontSize: '15px', lineHeight: '1.6' }}>
            We can read screenshots, images, or PDFs, but not QR codes.
          </p>
        </div>

        {/* "Make sure it contains" Section */}
        <div className="mb-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md hover:border-slate-300 transition-all duration-300">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
            <h2 className="text-slate-800" style={{ fontWeight: 600, fontSize: '18px' }}>
              Make sure it contains:
            </h2>
          </div>
          
          {/* Divider */}
          <div className="h-px bg-slate-200 mb-6"></div>
          
          {/* Two-column bullet list with icons */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Supplier Name</span>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Product Details</span>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Bank Details</span>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Delivery Terms</span>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Payment Terms</span>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <span className="text-slate-700" style={{ fontSize: '14px', fontWeight: 500 }}>Delivery Address</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upload File Component */}
        <div className="mb-6">
          <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-10 hover:border-slate-300 hover:shadow-md transition-all duration-300 cursor-pointer">
            <div className="flex items-center gap-5 justify-center">
              {/* Upload Icon */}
              <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <Upload className="w-7 h-7 text-blue-600" />
              </div>
              
              {/* Text Content */}
              <div>
                <div className="text-blue-600 mb-1.5" style={{ fontWeight: 600, fontSize: '16px' }}>
                  Upload file
                </div>
                <p className="text-slate-500" style={{ fontSize: '13px', fontWeight: 500 }}>
                  PNG, JPG, or PDF, less than 5MB
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Instruction Text */}
        <div className="text-center bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-slate-600" style={{ fontSize: '14px', lineHeight: '1.7' }}>
            We use AI to process your document. Please check the results.{' '}
            <a 
              href="#" 
              className="text-blue-600 underline hover:text-blue-700 transition-colors"
            >
              Learn more
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}