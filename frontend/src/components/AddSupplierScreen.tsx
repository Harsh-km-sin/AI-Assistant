import { Info, ZoomIn, ZoomOut, ChevronRight, Check, Calendar, CreditCard, Package } from 'lucide-react';
import { useState } from 'react';

export function AddSupplierScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(150);

  const handleZoomIn = () => {
    if (zoomLevel < 200) setZoomLevel(zoomLevel + 10);
  };

  const handleZoomOut = () => {
    if (zoomLevel > 50) setZoomLevel(zoomLevel - 10);
  };

  const tabs = [
    { id: 0, label: 'Add Supplier', icon: Package },
    { id: 1, label: 'Confirm Details', icon: Check },
    { id: 2, label: 'Payment Schedule', icon: Calendar },
    { id: 3, label: 'Place Order', icon: CreditCard }
  ];

  const getProgressWidth = () => {
    return `${((activeTab + 1) / tabs.length) * 100}%`;
  };

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}

        {/* Tab Navigation Bar */}
        <div className="mb-8">
          <div className="relative">
            {/* Horizontal Tab Navigation */}
            <div className="relative flex items-center justify-between gap-1 bg-white rounded-xl border border-slate-200 p-2 shadow-sm">
              {tabs.map((tab, index) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                const isCompleted = activeTab > tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 shadow-sm' 
                        : isCompleted
                        ? 'text-slate-700 hover:bg-slate-50'
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {/* Icon */}
                    {isCompleted ? (
                      <Check className="w-5 h-5 text-green-600" strokeWidth={2} />
                    ) : (
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    )}
                    
                    {/* Label */}
                    <span className={`text-sm ${
                      isActive 
                        ? 'font-semibold' 
                        : isCompleted
                        ? 'font-medium'
                        : 'font-normal'
                    }`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content with Transitions */}
        <div className="relative">
          {/* Tab 0: Add Supplier */}
          <div 
            className={`transition-all duration-300 ${
              activeTab === 0 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 absolute pointer-events-none translate-x-4'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6">
              {/* Left Column - Supplier Form */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 transition-all duration-300 hover:shadow-md">
                <div className="space-y-5">
                  {/* SWIFT / BIC code */}
                  <div>
                    <label className="flex items-center gap-2 text-sm text-slate-700 mb-2">
                      SWIFT / BIC code
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <Info className="w-4 h-4" />
                      </button>
                    </label>
                    <input
                      type="text"
                      defaultValue="OCBCSGSG"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* IBAN / Account number */}
                  <div>
                    <label className="flex items-center gap-2 text-sm text-slate-700 mb-2">
                      IBAN / Account number
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <Info className="w-4 h-4" />
                      </button>
                    </label>
                    <input
                      type="text"
                      defaultValue="601292071201"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Recipient address section header */}
                  <div className="pt-3">
                    <div className="flex items-center gap-2 mb-3">
                      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <h3 className="text-slate-800">Recipient address</h3>
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">
                      Country
                    </label>
                    <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer hover:border-slate-300">
                      <option>Hong Kong</option>
                      <option>Singapore</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      defaultValue="Kowloon"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Recipient address */}
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">
                      Recipient address
                    </label>
                    <input
                      type="text"
                      defaultValue="6/F MANULIFE PLACE, 348 KWUN TONG ROAD"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Continue Button */}
                  <div className="pt-4">
                    <button 
                      onClick={() => setActiveTab(1)}
                      className="w-full px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
                    >
                      Continue
                      <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column - Document Preview */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative transition-all duration-300 hover:shadow-md">
                {/* Header */}
                <div className="mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-slate-800">Document Preview</h3>
                  </div>
                </div>
                
                {/* Navigation Controls (Top Right) */}
                <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
                  <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-sm text-slate-700 hover:bg-slate-50 transition-all duration-200 border border-slate-200">
                    VL
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-all duration-200 border border-slate-200">
                    <ChevronRight className="w-5 h-5 text-slate-600" />
                  </button>
                </div>

                {/* Document Preview Container */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-lg p-4 border border-slate-100">
                  <div 
                    className="bg-white shadow-lg mx-auto p-6"
                    style={{ 
                      width: `${zoomLevel}%`,
                      maxWidth: '650px',
                      minWidth: '100%'
                    }}
                  >
                    {/* Commercial Invoice Document */}
                    <div className="space-y-4">
                      {/* Invoice Header */}
                      <div className="border-b-2 border-slate-800 pb-3">
                        <h2 className="text-slate-800">COMMERCIAL INVOICE</h2>
                        <div className="mt-2 text-sm text-slate-600">
                          <div>Invoice No: INV-2024-001</div>
                          <div>Date: January 15, 2024</div>
                        </div>
                      </div>

                      {/* Supplier & Buyer Info */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-slate-800 mb-2">From:</div>
                          <div className="text-slate-600">
                            <div>Dei Ching Exporters</div>
                            <div>6/F MANULIFE PLACE</div>
                            <div>348 KWUN TONG ROAD</div>
                            <div>Kowloon, Hong Kong</div>
                            <div className="mt-2">SWIFT: OCBCSGSG</div>
                            <div>Account: 601292071201</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-800 mb-2">To:</div>
                          <div className="text-slate-600">
                            <div>ShipBob Warehouse</div>
                            <div>1234 Commerce Drive</div>
                            <div>Los Angeles, CA 90001</div>
                            <div>United States</div>
                          </div>
                        </div>
                      </div>

                      {/* Invoice Items Table */}
                      <div className="border border-slate-200">
                        <table className="w-full text-sm">
                          <thead className="bg-slate-50">
                            <tr>
                              <th className="px-3 py-2 text-left text-slate-700">Description</th>
                              <th className="px-3 py-2 text-right text-slate-700">Qty</th>
                              <th className="px-3 py-2 text-right text-slate-700">Unit Price</th>
                              <th className="px-3 py-2 text-right text-slate-700">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr>
                              <td className="px-3 py-2 text-slate-600">Product Item A</td>
                              <td className="px-3 py-2 text-right text-slate-600">100</td>
                              <td className="px-3 py-2 text-right text-slate-600">$50.00</td>
                              <td className="px-3 py-2 text-right text-slate-600">$5,000.00</td>
                            </tr>
                            <tr>
                              <td className="px-3 py-2 text-slate-600">Product Item B</td>
                              <td className="px-3 py-2 text-right text-slate-600">50</td>
                              <td className="px-3 py-2 text-right text-slate-600">$75.00</td>
                              <td className="px-3 py-2 text-right text-slate-600">$3,750.00</td>
                            </tr>
                            <tr>
                              <td className="px-3 py-2 text-slate-600">Product Item C</td>
                              <td className="px-3 py-2 text-right text-slate-600">200</td>
                              <td className="px-3 py-2 text-right text-slate-600">$25.00</td>
                              <td className="px-3 py-2 text-right text-slate-600">$5,000.00</td>
                            </tr>
                          </tbody>
                          <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                            <tr>
                              <td colSpan={3} className="px-3 py-2 text-right text-slate-800">Total:</td>
                              <td className="px-3 py-2 text-right text-slate-800">$13,750.00</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>

                      {/* Terms and Conditions */}
                      <div className="text-xs text-slate-500 space-y-1">
                        <div>Payment Terms: Net 30 days</div>
                        <div>Shipping Method: Sea Freight</div>
                        <div>Incoterms: FOB Hong Kong</div>
                      </div>

                      {/* Signature Section */}
                      <div className="pt-6 border-t border-slate-200">
                        <div className="text-sm text-slate-600">
                          <div>Authorized Signature:</div>
                          <div className="mt-6 border-b border-slate-300 w-48"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Zoom Controls */}
                <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-white rounded-full shadow-lg px-3 py-2 border border-slate-200">
                  <button 
                    onClick={handleZoomOut}
                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-50 rounded-full transition-all duration-200"
                    disabled={zoomLevel <= 50}
                  >
                    <ZoomOut className="w-4 h-4 text-slate-600" />
                  </button>
                  <span className="text-sm text-slate-700 min-w-[50px] text-center">
                    {zoomLevel}%
                  </span>
                  <button 
                    onClick={handleZoomIn}
                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-50 rounded-full transition-all duration-200"
                    disabled={zoomLevel >= 200}
                  >
                    <ZoomIn className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tab 1: Confirm Details */}
          <div 
            className={`transition-all duration-300 ${
              activeTab === 1 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 absolute pointer-events-none translate-x-4'
            }`}
          >
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-slate-800">Confirm Supplier Details</h2>
                    <p className="text-sm text-slate-500">Review and verify all information before proceeding</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Supplier Information Card */}
                  <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Supplier Information</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Company Name</label>
                        <p className="text-slate-800">Dei Ching Exporters</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Tax ID</label>
                        <p className="text-slate-800">HK-2024-8891234</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Contact Person</label>
                        <p className="text-slate-800">Michael Chen</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Email</label>
                        <p className="text-slate-800">m.chen@deiching.hk</p>
                      </div>
                    </div>
                  </div>

                  {/* Banking Details Card */}
                  <div className="bg-gradient-to-br from-blue-50/50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Banking Details</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">SWIFT / BIC Code</label>
                        <p className="text-slate-800 font-mono">OCBCSGSG</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Account Number</label>
                        <p className="text-slate-800 font-mono">601292071201</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Bank Name</label>
                        <p className="text-slate-800">OCBC Bank</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Branch</label>
                        <p className="text-slate-800">Kowloon Central</p>
                      </div>
                    </div>
                  </div>

                  {/* Address Card */}
                  <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Address Information</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Street Address</label>
                        <p className="text-slate-800">6/F MANULIFE PLACE, 348 KWUN TONG ROAD</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">City</label>
                        <p className="text-slate-800">Kowloon</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Country</label>
                        <p className="text-slate-800">Hong Kong</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Postal Code</label>
                        <p className="text-slate-800">999077</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setActiveTab(0)}
                      className="flex-1 px-6 py-2.5 border border-slate-200 text-slate-700 rounded-lg transition-all duration-200 hover:bg-slate-50 hover:border-slate-300"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setActiveTab(2)}
                      className="flex-1 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
                    >
                      Confirm & Continue
                      <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab 2: Payment Schedule */}
          <div 
            className={`transition-all duration-300 ${
              activeTab === 2 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 absolute pointer-events-none translate-x-4'
            }`}
          >
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-slate-800">Payment Schedule</h2>
                    <p className="text-sm text-slate-500">Configure payment terms and schedule</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Payment Terms Selection */}
                  <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Payment Terms</h3>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <button className="p-4 border-2 border-blue-600 bg-blue-50 rounded-lg transition-all duration-200 hover:shadow-md">
                        <div className="text-slate-800 mb-1">Net 30</div>
                        <div className="text-xs text-slate-500">30 days after invoice</div>
                      </button>
                      <button className="p-4 border-2 border-slate-200 bg-white rounded-lg transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                        <div className="text-slate-800 mb-1">Net 60</div>
                        <div className="text-xs text-slate-500">60 days after invoice</div>
                      </button>
                      <button className="p-4 border-2 border-slate-200 bg-white rounded-lg transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                        <div className="text-slate-800 mb-1">Net 90</div>
                        <div className="text-xs text-slate-500">90 days after invoice</div>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-slate-700 mb-2">Payment Method</label>
                        <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer">
                          <option>Wire Transfer</option>
                          <option>ACH Transfer</option>
                          <option>Letter of Credit</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-slate-700 mb-2">Currency</label>
                        <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer">
                          <option>USD</option>
                          <option>HKD</option>
                          <option>EUR</option>
                          <option>GBP</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Schedule Timeline */}
                  <div className="bg-gradient-to-br from-blue-50/50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Payment Milestones</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200">
                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-slate-800 mb-1">Deposit Payment (30%)</div>
                          <div className="text-sm text-slate-500">$4,125.00 - Due upon order confirmation</div>
                        </div>
                        <div className="text-slate-800">Paid</div>
                      </div>

                      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200">
                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white">2</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-slate-800 mb-1">Production Payment (40%)</div>
                          <div className="text-sm text-slate-500">$5,500.00 - Due before shipment</div>
                        </div>
                        <div className="text-slate-500">Pending</div>
                      </div>

                      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                          <span className="text-slate-600">3</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-slate-800 mb-1">Final Payment (30%)</div>
                          <div className="text-sm text-slate-500">$4,125.00 - Due 30 days after delivery</div>
                        </div>
                        <div className="text-slate-500">Scheduled</div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-center">
                      <span className="text-slate-700">Total Order Value</span>
                      <span className="text-slate-800">$13,750.00</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setActiveTab(1)}
                      className="flex-1 px-6 py-2.5 border border-slate-200 text-slate-700 rounded-lg transition-all duration-200 hover:bg-slate-50 hover:border-slate-300"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setActiveTab(3)}
                      className="flex-1 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
                    >
                      Continue to Order
                      <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab 3: Place Order */}
          <div 
            className={`transition-all duration-300 ${
              activeTab === 3 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 absolute pointer-events-none translate-x-4'
            }`}
          >
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-slate-800">Place Order</h2>
                    <p className="text-sm text-slate-500">Review and submit your order</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Order Summary */}
                  <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Order Summary</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <span className="text-slate-600">Product Item A (100 units)</span>
                        <span className="text-slate-800">$5,000.00</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <span className="text-slate-600">Product Item B (50 units)</span>
                        <span className="text-slate-800">$3,750.00</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <span className="text-slate-600">Product Item C (200 units)</span>
                        <span className="text-slate-800">$5,000.00</span>
                      </div>
                      <div className="flex justify-between items-center pt-3">
                        <span className="text-slate-800">Subtotal</span>
                        <span className="text-slate-800">$13,750.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600">Shipping & Handling</span>
                        <span className="text-slate-800">$850.00</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t-2 border-slate-300">
                        <span className="text-slate-800">Total</span>
                        <span className="text-slate-800">$14,600.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Details */}
                  <div className="bg-gradient-to-br from-blue-50/50 to-white border border-slate-200 rounded-xl p-6">
                    <h3 className="text-slate-800 mb-4">Shipping Information</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Shipping Method</label>
                        <p className="text-slate-800">Sea Freight - Standard</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Estimated Delivery</label>
                        <p className="text-slate-800">45-60 days</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Incoterms</label>
                        <p className="text-slate-800">FOB Hong Kong</p>
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">Destination Port</label>
                        <p className="text-slate-800">Los Angeles, CA</p>
                      </div>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                      <input 
                        type="checkbox" 
                        id="terms"
                        className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                      <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
                        I agree to the terms and conditions, payment schedule, and understand that this order is legally binding. 
                        I confirm that all information provided is accurate and complete.
                      </label>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setActiveTab(2)}
                      className="flex-1 px-6 py-2.5 border border-slate-200 text-slate-700 rounded-lg transition-all duration-200 hover:bg-slate-50 hover:border-slate-300"
                    >
                      Back
                    </button>
                    <button
                      className="flex-1 px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                    >
                      <Check className="w-5 h-5" />
                      Submit Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}