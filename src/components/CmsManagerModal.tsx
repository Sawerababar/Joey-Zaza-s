import React, { useState } from 'react';
import { X, Settings, Plus, Edit2, Trash2, CheckCircle2, DollarSign, Bell, RefreshCw } from 'lucide-react';
import { MenuItem, StoreAnnouncement } from '../types';
import { SafeImage } from './SafeImage';

interface CmsManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  onUpdateMenuItem: (updated: MenuItem) => void;
  announcements: StoreAnnouncement[];
  onToggleAnnouncement: (id: string) => void;
}

export const CmsManagerModal: React.FC<CmsManagerModalProps> = ({
  isOpen,
  onClose,
  menuItems,
  onUpdateMenuItem,
  announcements,
  onToggleAnnouncement
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'menu' | 'announcements' | 'orders'>('menu');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handlePriceChange = (item: MenuItem, newPrice: number) => {
    onUpdateMenuItem({ ...item, price: newPrice });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="relative w-full max-w-4xl bg-[#FAF7F2] dark:bg-[#161412] text-stone-900 dark:text-stone-100 rounded-3xl shadow-2xl border border-stone-300 dark:border-stone-800 overflow-hidden my-8 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-stone-900 text-amber-100 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-amber-400" />
            <div>
              <h3 className="font-serif font-bold text-2xl text-white">
                Joey Zaza's Admin CMS Portal
              </h3>
              <p className="text-xs text-stone-400">
                Manage live prices, menu availability, store banners & orders
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-800 text-stone-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CMS Tabs */}
        <div className="flex items-center gap-2 p-4 bg-stone-100 dark:bg-neutral-900 border-b border-stone-200 dark:border-stone-800 text-xs font-bold">
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'menu' ? 'bg-[#8B0000] text-white' : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Menu Items & Pricing ({menuItems.length})
          </button>
          <button
            onClick={() => setActiveTab('announcements')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'announcements' ? 'bg-[#8B0000] text-white' : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Announcement Banners ({announcements.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'orders' ? 'bg-[#8B0000] text-white' : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Live Kitchen Feed
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs">
          
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-stone-200 dark:border-stone-800">
                <span className="font-bold text-stone-700 dark:text-stone-300">Live Item Catalog</span>
                <span className="text-stone-500">Changes reflect instantly on customer frontend</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-stone-200 dark:border-stone-800 flex items-start gap-3"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackCategory="food"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-stone-200"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start font-bold">
                        <span className="text-stone-900 dark:text-amber-100">{item.name}</span>
                      </div>
                      <p className="text-[10px] text-stone-500 line-clamp-1">{item.description}</p>
                      
                      <div className="flex items-center gap-2 pt-2">
                        <label className="font-bold text-stone-600 dark:text-stone-400">AUD Price ($):</label>
                        <input
                          type="number"
                          step="0.5"
                          value={item.price}
                          onChange={(e) => handlePriceChange(item, parseFloat(e.target.value) || 0)}
                          className="w-20 p-1 bg-stone-100 dark:bg-neutral-800 border border-stone-300 dark:border-stone-700 rounded text-xs font-bold text-amber-600 dark:text-amber-400"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-4">
              <span className="font-bold text-stone-700 dark:text-stone-300 block">Top Announcement Bar Controls:</span>
              <div className="space-y-3">
                {announcements.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-stone-200 dark:border-stone-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-500" />
                      <span className="font-medium text-stone-800 dark:text-stone-200">{ann.text}</span>
                    </div>

                    <button
                      onClick={() => onToggleAnnouncement(ann.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase ${
                        ann.active
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-300 dark:bg-neutral-800 text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {ann.active ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4 text-center py-8">
              <RefreshCw className="w-8 h-8 text-amber-500 mx-auto animate-spin" />
              <h4 className="font-serif font-bold text-lg text-stone-900 dark:text-amber-50">
                Square Live Terminal Synchronization Active
              </h4>
              <p className="text-stone-500 text-xs max-w-sm mx-auto">
                Orders placed via the website flow straight to the Joey Zaza's kitchen printer at 45 St Georges Tce.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-100 dark:bg-neutral-900 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#8B0000] text-white font-bold text-xs rounded-xl"
          >
            Save & Exit CMS
          </button>
        </div>

      </div>
    </div>
  );
};
