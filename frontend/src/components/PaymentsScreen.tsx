export function PaymentsScreen() {
  // Payment data matching the reference image
  const payments = [
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2113 (1/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 15, 2025',
      paidOut: 'Jan 16, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Cancelled',
      statusColor: 'red',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2079 (5/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 16, 2025',
      paidOut: 'Jan 17, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Pending submission',
      statusColor: 'yellow',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2090 (4/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 17, 2025',
      paidOut: 'Jan 18, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2101 (2/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 18, 2025',
      paidOut: 'Jan 19, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Paid out',
      statusColor: 'green',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2068 (6/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 19, 2025',
      paidOut: 'Jan 20, 2025',
      amount: '$6,500',
      net: '$6,500'
    },
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2057 (7/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 20, 2025',
      paidOut: 'Jan 21, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Pending submission',
      statusColor: 'yellow',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2046 (8/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 21, 2025',
      paidOut: 'Jan 22, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2035 (9/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 22, 2025',
      paidOut: 'Jan 23, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2124 (10/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 23, 2025',
      paidOut: 'Jan 24, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Pending submission',
      statusColor: 'yellow',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2013 (11/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 24, 2025',
      paidOut: 'Jan 25, 2025',
      amount: '$6,500',
      net: ''
    },
    {
      status: 'Submitted',
      statusColor: 'orange',
      customer: 'Bhumi Pty Ltd',
      description: 'INV-2002 (12/16)',
      type: 'Instalment',
      source: 'GoCardless for Xero',
      charged: 'Jan 25, 2025',
      paidOut: 'Jan 26, 2025',
      amount: '$6,500',
      net: ''
    }
  ];

  const getStatusStyle = (color: string) => {
    switch (color) {
      case 'orange':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'red':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'yellow':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'green':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}

        {/* Payments Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Charged
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-500 uppercase tracking-wider">
                    Paid out
                  </th>
                  <th className="px-4 py-3 text-right text-xs text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-right text-xs text-slate-500 uppercase tracking-wider">
                    Net
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.map((payment, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs border ${getStatusStyle(payment.statusColor)}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      {payment.customer}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      {payment.description}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {payment.type}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {payment.source}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {payment.charged}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {payment.paidOut}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-800 text-right">
                      {payment.amount}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-800 text-right">
                      {payment.net}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Total Amount */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <span className="text-slate-600">Total Amount</span>
            </div>
            <div className="text-slate-800">$72,000</div>
          </div>
        </div>
      </div>
    </div>
  );
}