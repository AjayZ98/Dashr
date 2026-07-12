import React, { useState } from 'react';
import { Store, ViewType } from '../types';
import { STORES } from '../data';

interface StoreSelectProps {
  onSelectStore: (store: Store) => void;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
}

export default function StoreSelect({ onSelectStore, onNavigate, cartCount }: StoreSelectProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStores = STORES.filter((store) =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-on-background pb-24">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
        <div className="flex items-center w-full max-w-2xl mx-auto justify-between">
          <button 
            className="p-2 hover:bg-surface-variant/50 transition-all duration-200 ease-in-out rounded-full cursor-pointer"
            onClick={() => onNavigate('orders')}
          >
            <span className="material-symbols-outlined text-primary">menu</span>
          </button>
          <h1 className="text-xl text-primary font-bold tracking-tight select-none">Dashr</h1>
          <button 
            className="p-2 hover:bg-surface-variant/50 transition-all duration-200 ease-in-out rounded-full cursor-pointer"
            onClick={() => onNavigate('profile')}
          >
            <span className="material-symbols-outlined text-on-surface-variant">person</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="mt-16 px-4 w-full max-w-2xl mx-auto pt-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-on-surface mb-2">Select Your Supermarket</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Choose your preferred store to start shopping fresh produce delivered in minutes.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">search</span>
          </div>
          <input
            className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest border border-outline-variant rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 shadow-sm font-medium text-on-surface placeholder:text-outline"
            placeholder="Search for supermarkets..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute inset-y-0 right-4 flex items-center text-outline hover:text-on-surface cursor-pointer bg-transparent border-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>

        {/* Store List */}
        {filteredStores.length > 0 ? (
          <div className="space-y-4">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => onSelectStore(store)}
                className={`group relative bg-surface-container-lowest border rounded-xl p-4 shadow-[0px_4px_4px_rgba(0,0,0,0.05)] transition-all duration-200 hover:shadow-[0px_8px_12px_rgba(0,0,0,0.08)] cursor-pointer active:scale-[0.98] ${
                  store.isDefault ? 'border-primary/20' : 'border-transparent hover:border-outline-variant'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border border-outline-variant flex-shrink-0">
                    <img className="w-full h-full object-cover" src={store.logo} alt={store.name} />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                        {store.name}
                      </h3>
                      {store.isDefault ? (
                        <span className="bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                          Default Store
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">
                          chevron_right
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1.5">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-on-surface-variant !text-[16px]">location_on</span>
                        <span className="text-xs text-on-surface-variant font-medium">{store.distance}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-on-surface-variant !text-[16px]">schedule</span>
                        <span className="text-xs text-on-surface-variant font-medium">{store.deliveryTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-outline-variant !text-[64px] mb-4">search_off</span>
            <p className="text-lg font-bold text-on-surface-variant">No supermarkets found</p>
            <p className="text-sm text-outline mt-1">Try searching with a different name.</p>
          </div>
        )}
      </main>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface shadow-[0px_-4px_8px_rgba(0,0,0,0.05)] border-t border-outline-variant rounded-t-xl max-w-2xl mx-auto left-0 right-0">
        <button
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1.5 active:scale-95 transition-transform cursor-pointer"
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
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-transform cursor-pointer"
          onClick={() => onNavigate('orders')}
        >
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="text-xs font-semibold mt-0.5">Orders</span>
        </button>
      </nav>
    </div>
  );
}
