import { ChevronDown, FileDown, Upload, Search, List, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface InventoryItem {
  id: string;
  product: string;
  badge?: string;
  badgeColor?: string;
  sku: string;
  unavailable: number;
  committed: number;
  available: number;
  onHand: number;
  imageUrl: string;
}

export function InventoryScreen() {
  const [inventoryData, setInventoryData] = useState<InventoryItem[]>([
    {
      id: '1',
      product: 'Adjustable Stand ST100A',
      sku: 'ST100A',
      unavailable: 0,
      committed: 0,
      available: 6,
      onHand: 21000,
      imageUrl: 'https://images.unsplash.com/photo-1489925461942-d8f490a04588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZGp1c3RhYmxlJTIwdGFibGV0JTIwc3RhbmQlMjBkZXNrfGVufDF8fHx8MTc2MzYyNTA2OXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '2',
      product: 'GL200 Sketch Glove',
      sku: 'GL200',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 4300,
      imageUrl: 'https://images.unsplash.com/photo-1712685884939-c0969ab2e758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmF3aW5nJTIwZ2xvdmUlMjBhcnRpc3R8ZW58MXx8fHwxNzYzNjI1MDY5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '3',
      product: 'Huion Inspiroy HS611',
      badge: 'Space Grey',
      badgeColor: '#64748b',
      sku: 'HS611-G',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 21000,
      imageUrl: 'https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljcyUyMHRhYmxldCUyMGdyYXl8ZW58MXx8fHwxNzYzNjI1MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '4',
      product: 'Huion Inspiroy HS611',
      badge: 'Coral Red',
      badgeColor: '#ef4444',
      sku: 'HS611-R',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 4300,
      imageUrl: 'https://images.unsplash.com/photo-1531421331102-e5124fed6bc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljcyUyMHRhYmxldCUyMHJlZHxlbnwxfHx8fDE3NjM2MjUwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '5',
      product: 'Huion Inspiroy RTE-100',
      sku: 'RTE-100-K',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 21000,
      imageUrl: 'https://images.unsplash.com/photo-1671087709820-274fdd9ac67a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmF3aW5nJTIwdGFibGV0JTIwYmxhY2t8ZW58MXx8fHwxNzYzNjI1MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '6',
      product: 'Inspiroy Dial 2',
      sku: 'Q630M',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 4300,
      imageUrl: 'https://images.unsplash.com/photo-1745302281184-dfdad65fe6cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZHJhd2luZyUyMHBhZHxlbnwxfHx8fDE3NjM2MjUwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '7',
      product: 'Inspiroy Dial Q620M',
      sku: 'Q620M',
      unavailable: 0,
      committed: 0,
      available: 0,
      onHand: 21000,
      imageUrl: 'https://images.unsplash.com/photo-1680123586261-b9ea69f1c070?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwdGFibGV0JTIwcGVufGVufDF8fHx8MTc2MzYyNTA3MXww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ]);

  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [allSelected, setAllSelected] = useState(false);

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(inventoryData.map(item => item.id)));
    }
    setAllSelected(!allSelected);
  };

  const handleSelectItem = (id: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
    setAllSelected(newSelected.size === inventoryData.length);
  };

  const handleAvailableChange = (id: string, value: string) => {
    const numValue = parseInt(value) || 0;
    setInventoryData(inventoryData.map(item => 
      item.id === id ? { ...item, available: numValue } : item
    ));
  };

  const totalOnHand = inventoryData.reduce((sum, item) => sum + item.onHand, 0);

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mb-6">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all text-sm shadow-sm">
            <FileDown className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all text-sm shadow-sm">
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </button>
        </div>

        {/* Quick Actions Bar - Card Style */}
        <div className="bg-slate-500/[0.05] rounded-xl border border-slate-200 shadow-sm px-5 py-3.5 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all text-sm shadow-sm">
                All
              </button>
              <button className="w-9 h-9 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            {/* Right Side - Quick Action Icons */}
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
                <Search className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
                <List className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Inventory Table Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left w-12">
                    <div className="flex items-center">
                      <label className="relative inline-flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={handleSelectAll}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 bg-white border-2 border-slate-300 rounded peer-hover:border-slate-400 peer-hover:bg-slate-50 peer-checked:bg-blue-600 peer-checked:border-blue-600 peer-focus:ring-2 peer-focus:ring-blue-500 peer-focus:ring-offset-1 transition-all flex items-center justify-center">
                          <svg className="w-3 h-3 text-white hidden peer-checked:block pointer-events-none absolute" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </label>
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-slate-700 text-[13px]">Product</th>
                  <th className="px-6 py-3 text-left text-slate-700 text-[13px]">SKU</th>
                  <th className="px-6 py-3 text-center text-slate-700 text-[13px]">Unavailable</th>
                  <th className="px-6 py-3 text-center text-slate-700 text-[13px]">Committed</th>
                  <th className="px-6 py-3 text-center text-slate-700 text-[13px]">Available</th>
                  <th className="px-6 py-3 text-right text-slate-700 text-[13px]">On Hand</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventoryData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                    {/* Checkbox */}
                    <td className="px-6 py-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedItems.has(item.id)}
                          onChange={() => handleSelectItem(item.id)}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 bg-white border-2 border-slate-300 rounded peer-hover:border-slate-400 peer-hover:bg-slate-50 peer-checked:bg-blue-600 peer-checked:border-blue-600 peer-focus:ring-2 peer-focus:ring-blue-500 peer-focus:ring-offset-1 transition-all flex items-center justify-center">
                          <svg className="w-3 h-3 text-white hidden peer-checked:block pointer-events-none absolute" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </label>
                    </td>

                    {/* Product with Image and Badge */}
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        {/* Product Image - Enhanced with white background */}
                        <div className="w-11 h-11 rounded-lg bg-slate-50 flex-shrink-0 overflow-hidden">
                          <ImageWithFallback
                            src={item.imageUrl}
                            alt={item.product}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Product Name and Badge */}
                        <div className="flex flex-col gap-1.5">
                          <span className="text-slate-800 text-[15px]">{item.product}</span>
                          {item.badge && (
                            <span 
                              className="px-2.5 py-0.5 rounded text-xs text-white self-start"
                              style={{ backgroundColor: item.badgeColor }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* SKU */}
                    <td className="px-6 py-3">
                      <span className="text-slate-600 text-[14px]">{item.sku}</span>
                    </td>

                    {/* Unavailable */}
                    <td className="px-6 py-3 text-center">
                      <span className="text-slate-600 text-[14px]">{item.unavailable}</span>
                    </td>

                    {/* Committed */}
                    <td className="px-6 py-3 text-center">
                      <span className="text-slate-600 text-[14px]">{item.committed}</span>
                    </td>

                    {/* Available (Editable) */}
                    <td className="px-6 py-3">
                      <div className="flex justify-center">
                        <input
                          type="number"
                          value={item.available}
                          onChange={(e) => handleAvailableChange(item.id, e.target.value)}
                          className="w-20 px-3 py-1.5 border-2 border-slate-200 rounded-lg text-center text-slate-800 text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white hover:border-slate-300 transition-all"
                        />
                      </div>
                    </td>

                    {/* On Hand */}
                    <td className="px-6 py-3 text-right">
                      <span className="text-slate-800 text-[15px]">
                        ${item.onHand.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total Section */}
          <div className="px-6 py-4 border-t-2 border-slate-200 bg-slate-50/50">
            <div className="flex items-center justify-end gap-6">
              <span className="text-slate-700 text-[15px]">Total:</span>
              <span className="text-slate-800 text-[18px]">${totalOnHand.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}