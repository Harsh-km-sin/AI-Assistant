import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface TableData {
  headers: string[];
  rows: (string | number)[][];
}

interface FinancialTableProps {
  title: string;
  data: TableData;
  icon?: React.ReactNode;
}

export function FinancialTable({ title, data, icon }: FinancialTableProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Format table data as text
    const tableText = `${title}\n\n${data.headers.join('\t')}\n${data.rows.map(row => row.join('\t')).join('\n')}`;

    try {
      navigator.clipboard.writeText(tableText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {
        // Fallback for browsers that block clipboard API
        const textArea = document.createElement('textarea');
        textArea.value = tableText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
        }
        document.body.removeChild(textArea);
      });
    } catch (err) {
    }
  };

  return (
    <div className="mt-3">
      <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-lg p-3 border border-slate-200/60">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {icon && (
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                {icon}
              </div>
            )}
            <h3 className="text-sm text-slate-900">{title}</h3>
          </div>
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-white rounded-md transition-all"
            title="Copy table"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-green-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>
        </div>

        <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-200">
                {data.headers.map((header, index) => (
                  <th
                    key={index}
                    className="text-left px-3 py-2 text-xs text-slate-700"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-slate-100 last:border-0 hover:bg-blue-50/30 transition-colors"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`px-3 py-2 text-xs ${cellIndex === 0
                        ? 'text-slate-800'
                        : 'text-slate-900'
                        }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}