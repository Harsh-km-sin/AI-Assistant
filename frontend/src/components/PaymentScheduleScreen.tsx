import { ArrowRight, ChevronRight, X, DollarSign, Wallet, Calendar, Clock, Send, TrendingDown, FileText, AlertCircle, CheckCircle, UserPlus } from 'lucide-react';
import { useState } from 'react';

interface Instalment {
  id: string;
  collectOn: string;
  amount: number;
  status: 'Pending submission';
}

export function PaymentScheduleScreen() {
  const [reference, setReference] = useState('APE258211');
  
  const instalments: Instalment[] = [
    { id: '1', collectOn: '26/11/2025', amount: 5345.00, status: 'Pending submission' },
    { id: '2', collectOn: '03/12/2025', amount: 5345.00, status: 'Pending submission' },
    { id: '3', collectOn: '10/12/2025', amount: 5345.00, status: 'Pending submission' },
    { id: '4', collectOn: '17/12/2025', amount: 5345.00, status: 'Pending submission' },
  ];

  const amountDue = 85516.97;
  const scheduled = 85516.97;

  return (
    <div className="flex-1 px-8 pb-8 pt-2">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
        </div>

        {/* Multi-Step Progress Bar */}
        <div className="mb-8">
          <div className="relative">
            {/* Steps */}
            <div className="relative flex items-center justify-between gap-1 bg-white rounded-xl border border-slate-200 p-2 shadow-sm">
              {/* Add Supplier Tab - Completed */}
              <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap text-slate-700 hover:bg-slate-50">
                <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={2} />
                <span className="text-sm font-medium">Add Supplier</span>
              </div>
              
              {/* Confirm Details Tab - Completed */}
              <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap text-slate-700 hover:bg-slate-50">
                <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={2} />
                <span className="text-sm font-medium">Confirm Details</span>
              </div>
              
              {/* Payment Schedule Tab - Active */}
              <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap bg-blue-50 text-blue-600 shadow-sm">
                <Calendar className="w-5 h-5" strokeWidth={2} />
                <span className="text-sm font-semibold">Payment Schedule</span>
              </div>
              
              {/* Place Order Tab - Upcoming */}
              <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap text-slate-500 hover:bg-slate-50">
                <FileText className="w-5 h-5" strokeWidth={2} />
                <span className="text-sm">Place Order</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Payment Summary Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-md">
            {/* Card Header */}
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-slate-800">Payment Summary</h3>
                  <p className="text-xs text-slate-500">Transaction overview and details</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* You send - Enhanced */}
              <div className="bg-gradient-to-br from-green-50/50 to-emerald-50/30 border border-green-100 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Send className="w-4 h-4 text-green-600" />
                  <label className="text-sm text-slate-700">
                    You send
                  </label>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <span className="text-lg">🇺🇸</span>
                    <span className="text-slate-700">USD</span>
                  </div>
                </div>
                <div className="text-slate-800">35,641.15</div>
              </div>

              {/* Supplier receives - Enhanced */}
              <div className="bg-gradient-to-br from-blue-50/50 to-cyan-50/30 border border-blue-100 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingDown className="w-4 h-4 text-blue-600" />
                  <label className="text-sm text-slate-700">
                    SHANGHAI SPEED INC. gets exactly
                  </label>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <span className="text-lg">🇨🇳</span>
                    <span className="text-slate-700">CNY</span>
                  </div>
                </div>
                <div className="text-slate-800">35,621.47</div>
              </div>

              {/* Divider */}
              <div className="border-t border-slate-200" />

              {/* Paying with - Enhanced */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Wallet className="w-4 h-4 text-slate-600" />
                  <label className="text-sm text-slate-700">
                    Paying with
                  </label>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200 rounded-lg transition-all duration-200 hover:border-slate-300">
                  <span className="text-2xl">🇺🇸</span>
                  <div className="flex-1">
                    <div className="text-slate-800">Main account / USD</div>
                    <div className="text-slate-500 text-sm mt-1">60,424.32 USD available</div>
                  </div>
                </div>
              </div>

              {/* Arrives - Enhanced */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-slate-600" />
                  <label className="text-sm text-slate-700">
                    Arrives by Wednesday
                  </label>
                </div>
                <button className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Schedule Payment
                </button>
              </div>

              {/* Total fees - Enhanced */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-br from-amber-50/50 to-orange-50/30 rounded-lg border border-amber-200/50">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="text-sm text-slate-700">Total fees</div>
                    <div className="text-xs text-slate-500 mt-0.5">Included in USD you send</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-800">19.68 USD</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              {/* Reference field - Enhanced */}
              <div>
                <label className="flex items-center gap-2 text-sm text-slate-700 mb-2">
                  <FileText className="w-4 h-4 text-slate-500" />
                  Reference for SHANGHAI SPEED INC. (optional)
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter payment reference"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Instalment Table Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm relative transition-all duration-300 hover:shadow-md">
            {/* Navigation Controls (Top Right) */}
            <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
              <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-sm text-slate-700 hover:bg-slate-50 transition-all duration-200 border border-slate-200">
                VL
              </button>
              <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-all duration-200 border border-slate-200">
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
              <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-all duration-200 border border-slate-200">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Card Header */}
            <div className="p-6 border-b border-slate-100 pr-36">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-slate-800">Instalments Schedule</h3>
                  <p className="text-xs text-slate-500">INV-2145</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Summary Box - Enhanced */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 rounded-xl p-4 transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-slate-800 mb-1">
                    {amountDue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AUD
                  </div>
                  <div className="text-xs text-slate-600">Amount due</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100/50 border border-green-200 rounded-xl p-4 transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-slate-800 mb-1">
                    {scheduled.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AUD
                  </div>
                  <div className="text-xs text-slate-600">Scheduled</div>
                </div>
              </div>

              {/* Instalment Table - Enhanced */}
              <div className="overflow-hidden rounded-lg border border-slate-200 mb-6">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-slate-100/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-slate-700 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-slate-500" />
                          Collect on
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-slate-700 text-sm">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-slate-500" />
                          Amount (AUD)
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-slate-700 text-sm">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-slate-500" />
                          Status
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {instalments.map((instalment, index) => (
                      <tr key={instalment.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                              {index + 1}
                            </div>
                            <span className="text-slate-800">{instalment.collectOn}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-slate-800">
                            {instalment.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 border border-yellow-200 rounded-full">
                            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                            <span className="text-yellow-700 text-sm">{instalment.status}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Cancel Button - Enhanced */}
              <div className="pt-4 flex items-center justify-between">
                <button className="px-6 py-2.5 bg-white text-red-600 border border-red-300 rounded-lg text-sm hover:bg-red-50 transition-all duration-200 hover:shadow-sm flex items-center gap-2">
                  <X className="w-4 h-4" />
                  Cancel instalment schedule
                </button>
                <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Approve Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}