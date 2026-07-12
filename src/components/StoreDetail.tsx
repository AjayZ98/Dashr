import React, { useState } from 'react';
import { Store, Product, CartItem, ViewType } from '../types';

interface StoreDetailProps {
  store: Store;
  cartItems: CartItem[];
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (product: Product) => void;
  onNavigate: (view: ViewType) => void;
}

export default function StoreDetail({
  store,
  cartItems,
  onAddToCart,
  onRemoveFromCart,
  onNavigate,
}: StoreDetailProps) {
  const [selectedCategory, setSelectedCategory] = useState('Fruits & Vegetables');
  const [productSearch, setProductSearch] = useState('');

  // Get active category list
  const categories = ['Fruits & Vegetables', 'Dairy & Eggs', 'Snacks', 'Beverages', 'Personal Care'];

  // Filter products by category and search
  const filteredProducts = store.products.filter((product) => {
    const matchesCategory = product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
                          product.brand.toLowerCase().includes(productSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate cart details for this store
  const storeCartItems = cartItems.filter((item) => item.storeId === store.id);
  const totalItemsCount = storeCartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartTotal = storeCartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);

  // Helper to find quantity in cart
  const getProductQty = (productId: string) => {
    const item = storeCartItems.find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="min-h-screen bg-background text-on-background pb-32">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)] flex flex-col transition-all duration-200 ease-in-out">
        <div className="flex items-center justify-between px-4 h-16">
          <div 
            className="flex items-center gap-1 cursor-pointer group"
            onClick={() => onNavigate('stores')}
          >
            <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <h1 className="text-xl text-primary font-bold tracking-tight">{store.name}</h1>
            <span className="material-symbols-outlined text-primary group-hover:translate-y-0.5 transition-transform">keyboard_arrow_down</span>
          </div>
          <button 
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors cursor-pointer"
            onClick={() => onNavigate('profile')}
          >
            <span className="material-symbols-outlined text-on-surface-variant">person</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="relative flex items-center group">
            <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary transition-colors">
              search
            </span>
            <input
              className="w-full h-11 pl-10 pr-4 bg-surface-container-low border border-outline-variant rounded-xl focus:border-primary focus:ring-0 focus:outline-none text-sm transition-all text-on-surface placeholder:text-on-surface-variant/60"
              placeholder="Search for groceries, snacks, dairy..."
              type="text"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-36">
        {/* Category Ribbon */}
        <div className="sticky top-32 z-40 bg-background/95 backdrop-blur-md py-4 shadow-sm mb-4 border-b border-outline-variant/10">
          <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar px-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`whitespace-nowrap px-4 py-2 font-semibold text-sm rounded-full transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary-container text-on-primary-container shadow-sm'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant'
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <section className="px-4">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {filteredProducts.map((product) => {
                const qty = getProductQty(product.id);
                return (
                  <article
                    key={product.id}
                    className={`bg-surface-container-lowest rounded-xl border overflow-hidden flex flex-col hover:shadow-lg transition-all active:scale-[0.99] ${
                      qty > 0 ? 'border-primary shadow-[0px_8px_8px_rgba(0,0,0,0.08)] scale-[1.01]' : 'border-outline-variant/30 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]'
                    }`}
                  >
                    {/* Image Area */}
                    <div className="relative w-full aspect-square bg-surface-container-low overflow-hidden">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </div>

                    {/* Content Details */}
                    <div className="p-3 flex flex-col flex-grow">
                      <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                        {product.brand}
                      </p>
                      <h3 className="text-sm text-on-surface font-semibold line-clamp-2 min-h-[40px] leading-snug mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant font-medium mb-3">{product.unit}</p>

                      {/* Footer Actions */}
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-surface-container/50">
                        <span className="text-lg font-bold text-on-surface">
                          {store.currency}
                          {product.price}
                        </span>

                        {qty > 0 ? (
                          /* Quantity Control state */
                          <div className="flex items-center bg-[#E8F5E9] border border-primary/20 rounded-xl overflow-hidden">
                            <button
                              onClick={() => onRemoveFromCart(product)}
                              className="w-8 h-9 flex items-center justify-center text-primary hover:bg-primary-container/10 active:bg-primary-container/20 transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px] font-bold">remove</span>
                            </button>
                            <span className="w-6 text-center font-bold text-primary text-sm">{qty}</span>
                            <button
                              onClick={() => onAddToCart(product)}
                              className="w-8 h-9 flex items-center justify-center text-primary hover:bg-primary-container/10 active:bg-primary-container/20 transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px] font-bold">add</span>
                            </button>
                          </div>
                        ) : (
                          /* resting "Add" state */
                          <button
                            onClick={() => onAddToCart(product)}
                            className="flex items-center justify-center bg-primary text-on-primary font-bold text-xs py-2 px-4 rounded-xl hover:bg-primary/90 active:scale-[0.97] transition-all cursor-pointer"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="material-symbols-outlined text-outline-variant !text-[48px] mb-2">inventory_2</span>
              <p className="text-sm font-bold text-on-surface-variant">No products found in this category</p>
              <p className="text-xs text-outline mt-1">Please try searching another category.</p>
            </div>
          )}
        </section>
      </main>

      {/* Persistent Bottom Cart Summary */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-[72px] inset-x-0 px-4 z-50 pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto bg-on-background text-on-primary flex items-center justify-between px-6 py-4 rounded-2xl shadow-[0px_8px_16px_rgba(0,0,0,0.2)] animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {storeCartItems.slice(0, 3).map((item) => (
                  <div key={item.product.id} className="w-8 h-8 rounded-full border-2 border-on-background overflow-hidden bg-white">
                    <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-white/80">{totalItemsCount} Items in Cart</p>
                <p className="text-lg font-bold leading-tight">
                  {store.currency}
                  {cartTotal.toFixed(2)}
                </p>
              </div>
            </div>
            <button 
              className="flex items-center gap-2 font-bold text-sm text-secondary-container hover:text-white transition-colors group cursor-pointer bg-transparent border-none py-2"
              onClick={() => onNavigate('cart')}
            >
              View Cart
              <span className="material-symbols-outlined text-secondary-container group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Shared Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface border-t border-outline-variant shadow-[0px_-4px_8px_rgba(0,0,0,0.05)] rounded-t-xl max-w-2xl mx-auto left-0 right-0">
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
          {totalItemsCount > 0 && (
            <span className="absolute top-0 right-3 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {totalItemsCount}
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
