import React, { useState } from 'react';
import { Order, ViewType } from '../types';

interface OrdersListProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onReorder: (order: Order) => void;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
}

export default function OrdersList({
  orders,
  onSelectOrder,
  onReorder,
  onNavigate,
  cartCount,
}: OrdersListProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Delivered' | 'Cancelled' | 'Pending'>('All');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const filteredOrders = orders.filter((order) => {
    if (filter === 'All') return true;
    return order.status === filter;
  });

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 relative overflow-hidden">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
        <button 
          className="p-2 -ml-2 rounded-full hover:bg-surface-variant/50 transition-all duration-200 cursor-pointer"
          onClick={toggleDrawer}
        >
          <span className="material-symbols-outlined text-primary">menu</span>
        </button>
        <h1 className="ml-2 font-bold text-lg text-primary tracking-tight">My Orders</h1>
        <div className="ml-auto flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-surface-variant/50 transition-all duration-200 cursor-pointer">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
          </button>
        </div>
      </header>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300"
          onClick={toggleDrawer}
        ></div>
      )}

      {/* Navigation Drawer Side Sheet */}
      <aside 
        className={`fixed top-0 left-0 h-full w-80 bg-surface z-[70] transition-transform duration-300 ease-in-out shadow-2xl rounded-r-2xl flex flex-col p-6 ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col mb-8 p-2 border-b border-outline-variant/20 pb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-primary-container">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuvdMrb4JPM2XUJpzYmzhT-1toq6gh0JRtS44oy4jS5Xl0I78MBUWxbfGt9OfNvKj2hV0KnoaYF1-fDO45jvFjHyC5kgfpx9A1cqUJu2ulKgHItD4FaaJ0IMNzO4X4siiGpLuBAMlgr1pj2Y1zs77QHPTmtjF_aD2WLAGnrgt8OAhq3Kb3ehFQNJ-A5DB46cC-d6YXHLTl26c3hf0w6gLAOmIM_YVOLn7dDV67yn3oUeKE9xHWQwU" 
              alt="Fresh Shopper avatar" 
            />
          </div>
          <h2 className="text-xl font-bold text-primary">Fresh Shopper</h2>
          <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider mt-0.5">premium member</p>
        </div>

        <nav className="flex flex-col gap-1.5 flex-grow">
          <button 
            className="flex items-center gap-3 p-3 rounded-lg text-on-surface hover:bg-surface-variant transition-colors text-left font-medium cursor-pointer"
            onClick={() => { toggleDrawer(); onNavigate('profile'); }}
          >
            <span className="material-symbols-outlined text-outline">person</span>
            <span className="text-sm">Profile</span>
          </button>
          <button 
            className="flex items-center gap-3 p-3 rounded-lg text-on-surface hover:bg-surface-variant transition-colors text-left font-medium cursor-pointer"
            onClick={() => { toggleDrawer(); onNavigate('stores'); }}
          >
            <span className="material-symbols-outlined text-outline">location_on</span>
            <span className="text-sm">My Addresses</span>
          </button>
          <button 
            className="flex items-center gap-3 p-3 rounded-lg bg-primary-container text-on-primary-container transition-colors text-left font-bold cursor-pointer"
            onClick={toggleDrawer}
          >
            <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
              history
            </span>
            <span className="text-sm">Order History</span>
          </button>
          <button 
            className="flex items-center gap-3 p-3 rounded-lg text-on-surface hover:bg-surface-variant transition-colors text-left font-medium cursor-pointer"
            onClick={() => { toggleDrawer(); onNavigate('profile'); }}
          >
            <span className="material-symbols-outlined text-outline">help</span>
            <span className="text-sm">Help Center</span>
          </button>
          <hr className="my-4 border-outline-variant/30" />
          <button 
            className="flex items-center gap-3 p-3 rounded-lg text-error hover:bg-error-container/20 transition-colors text-left font-bold cursor-pointer"
            onClick={() => onNavigate('onboarding')}
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm">Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="pt-20 px-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6 relative">
          <h2 className="text-2xl font-bold text-on-background">Recent Activity</h2>
          
          {/* Interactive Filter Dropdown Toggle */}
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-primary font-bold text-sm bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            >
              Filter: {filter}
              <span className="material-symbols-outlined text-sm font-bold">filter_list</span>
            </button>
            {showFilterDropdown && (
              <div className="absolute right-0 mt-2 w-40 bg-surface shadow-xl rounded-xl border border-outline-variant/30 overflow-hidden z-50 animate-in fade-in zoom-in duration-150">
                {(['All', 'Delivered', 'Pending', 'Cancelled'] as const).map((status) => (
                  <button
                    key={status}
                    className={`w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-surface-container transition-colors cursor-pointer ${
                      filter === status ? 'text-primary bg-primary/5 font-extrabold' : 'text-on-surface'
                    }`}
                    onClick={() => {
                      setFilter(status);
                      setShowFilterDropdown(false);
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Orders List Container */}
        <div className="space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-surface-container-lowest p-4 rounded-xl shadow-[0px_4px_4px_rgba(0,0,0,0.05)] border border-outline-variant/20 hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/10 overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" src={order.storeLogo} alt={order.storeName} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-on-background group-hover:text-primary">{order.storeName}</h3>
                      <p className="text-[10px] text-on-surface-variant font-bold">Ordered on {order.date}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === 'Delivered'
                        ? 'bg-primary/10 text-primary'
                        : order.status === 'Cancelled'
                        ? 'bg-error-container/20 text-error'
                        : 'bg-secondary-container/25 text-secondary'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/30 mt-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Total Amount</span>
                    <span className="text-base font-extrabold text-on-background">
                      {order.currency}
                      {order.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => onSelectOrder(order)}
                      className="px-4 py-2 border border-outline-variant hover:border-primary text-on-surface hover:text-primary rounded-xl text-xs font-bold active:scale-95 transition-all cursor-pointer"
                    >
                      Details
                    </button>
                    {order.status !== 'Cancelled' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="px-5 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold shadow-sm hover:bg-primary/95 active:scale-95 transition-all cursor-pointer"
                      >
                        Reorder
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <span className="material-symbols-outlined text-outline-variant !text-[48px] mb-2">history_toggle_off</span>
              <p className="text-sm font-bold text-on-surface-variant">No orders match this filter</p>
              <p className="text-xs text-outline mt-1">Try switching back to 'All'.</p>
            </div>
          )}
        </div>
      </main>

      {/* Shared Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface border-t border-outline-variant shadow-[0px_-4px_8px_rgba(0,0,0,0.05)] rounded-t-xl max-w-2xl mx-auto left-0 right-0">
        <button
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-transform cursor-pointer"
          onClick={() => onNavigate('stores')}
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs font-semibold mt-0.5">Home</span>
        </button>
        <button
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-transform cursor-pointer"
          onClick={() => onNavigate('stores')}
        >
          <span className="material-symbols-outlined">search</span>
          <span className="text-xs font-semibold mt-0.5">Search</span>
        </button>
        <button
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-transform cursor-pointer relative"
          onClick={() => onNavigate('cart')}
        >
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="text-xs font-semibold mt-0.5">Cart</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-3 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
        <button
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1.5 active:scale-95 transition-transform cursor-pointer"
          onClick={() => onNavigate('orders')}
        >
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="text-xs font-semibold mt-0.5">Orders</span>
        </button>
      </nav>
    </div>
  );
}
