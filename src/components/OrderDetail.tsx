import React, { useState } from 'react';
import { Order, ViewType } from '../types';

interface OrderDetailProps {
  order: Order;
  onNavigate: (view: ViewType) => void;
  onReorder: (order: Order) => void;
  cartCount: number;
}

export default function OrderDetail({
  order,
  onNavigate,
  onReorder,
  cartCount,
}: OrderDetailProps) {
  const [reorderState, setReorderState] = useState<'idle' | 'loading' | 'added'>('idle');

  const handleOrderAgainClick = () => {
    setReorderState('loading');
    setTimeout(() => {
      setReorderState('added');
      onReorder(order);
      setTimeout(() => {
        setReorderState('idle');
      }, 2000);
    }, 1000);
  };

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen pb-24">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => onNavigate('orders')}
          className="material-symbols-outlined text-primary hover:bg-surface-variant/50 p-2 rounded-full transition-all cursor-pointer"
        >
          arrow_back
        </button>
        <div className="flex-1 flex justify-center">
          <h1 className="text-xl text-primary font-bold tracking-tight select-none">Dashr</h1>
        </div>
        <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-variant/50 p-2 rounded-full transition-all cursor-pointer">
          help
        </button>
      </header>

      {/* Main Container */}
      <main className="pt-20 px-4 max-w-md mx-auto space-y-6">
        
        {/* Order Status Header */}
        <section className="space-y-1">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Order #{order.id}</span>
          <h2 className="text-xl font-extrabold text-primary-container">
            {order.status === 'Delivered' 
              ? `Delivered on ${order.date}` 
              : order.status === 'Cancelled' 
              ? `Cancelled on ${order.date}` 
              : `Status: ${order.status}`
            }
          </h2>
          <p className="text-xs text-on-surface font-medium leading-relaxed">
            {order.status === 'Delivered' 
              ? `Your groceries were delivered by ${order.driverName || 'Michael J.'} at 2:45 PM.` 
              : order.status === 'Cancelled'
              ? 'This order was cancelled. No amount was charged to your payment account.'
              : 'Your groceries are being prepared at the supermarket and will be delivered shortly.'
            }
          </p>

          {/* Delivery Drop Off Visual */}
          {order.status !== 'Cancelled' && (
            <div className="mt-4 bg-surface-container-low rounded-xl p-4 border border-outline-variant/50 shadow-sm overflow-hidden relative space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container/15 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined font-bold">task_alt</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">
                    {order.status === 'Delivered' ? 'Successfully Dropped Off' : 'Pending Drop Off'}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {order.status === 'Delivered' 
                      ? (order.droppedOffLocation || 'Front porch, as requested.') 
                      : 'Delivery address: ' + order.deliveryAddress.line1
                    }
                  </p>
                </div>
              </div>
              
              {/* Static Mini Map */}
              <div className="w-full h-24 rounded-lg overflow-hidden grayscale contrast-75 brightness-95 opacity-70">
                <div 
                  className="w-full h-full bg-cover bg-center" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhXglI4n5vo0fEKcyZ4f3y0o_iB_sbCaOh00lXUElbHX5SyimeInZmEIMadrfQL5rka_TqUCN0UUx2u0Ac2-PEW0U7hmjBA3fBrl-T-8HHVvZtWHqRIO4-zlp0xQuRXOPmdfe8vx8R8GthQ9AU35xKm2njrfOZFmxb36U6nt9JnErjKPkWmtEyCY9Cd0iuNLFWLeOaLq9aqHNNIJvNmkm2upAotaESTvsbT1oJIRnYQU7DjAYzS0U')" }}
                ></div>
              </div>
            </div>
          )}
        </section>

        {/* Support Help Trigger */}
        <button className="w-full flex items-center justify-between p-4 bg-surface-container-lowest border border-outline-variant/40 rounded-xl shadow-[0px_4px_4px_rgba(0,0,0,0.03)] active:scale-[0.98] transition-transform cursor-pointer">
          <div className="flex items-center gap-3 text-left">
            <span className="material-symbols-outlined text-secondary">support_agent</span>
            <span className="text-sm font-bold text-on-surface">Something wrong with your order?</span>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
        </button>

        {/* Itemized Receipt */}
        {order.items && order.items.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-on-surface">Itemized Receipt</h3>
              <span className="text-xs text-on-surface-variant font-semibold">{order.items.length} Items</span>
            </div>
            
            <div className="space-y-2">
              {order.items.map((item) => (
                <div 
                  key={item.product.id} 
                  className="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/30 shadow-sm"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-variant">
                    <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="font-bold text-sm text-on-surface truncate">{item.product.name}</h4>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                      {item.quantity} x {order.currency}{item.product.price.toFixed(2)} {item.product.unit && `• ${item.product.unit}`}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-sm text-on-surface">
                      {order.currency}
                      {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Payment Summary */}
        <section className="p-4 bg-surface-container/40 rounded-xl space-y-2 border border-outline-variant/10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface mb-2">Payment Summary</h3>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="text-on-surface">
                {order.currency}
                {order.subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-xs font-medium">
              <span className="text-on-surface-variant">Delivery Fee</span>
              <span className="text-on-surface">
                {order.currency}
                {order.deliveryFee.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-xs font-medium text-primary">
              <span className="font-semibold">Discount</span>
              <span className="font-bold">
                -{order.currency}
                {order.discount.toFixed(2)}
              </span>
            </div>
            <div className="pt-2 mt-2 border-t border-outline-variant flex justify-between items-end">
              <span className="text-sm font-bold text-on-surface">Total</span>
              <span className="text-lg font-black text-on-surface">
                {order.currency}
                {order.total.toFixed(2)}
              </span>
            </div>
          </div>
        </section>

        {/* Address and Method Details */}
        <section className="grid grid-cols-1 gap-3">
          <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/45">
            <div className="flex items-center gap-2 mb-1.5 text-primary">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">Delivery Address</h4>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              <strong>{order.deliveryAddress.label}</strong>
              <br />
              {order.deliveryAddress.line1}
              <br />
              {order.deliveryAddress.line2}
            </p>
          </div>

          <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/45">
            <div className="flex items-center gap-2 mb-1.5 text-primary">
              <span className="material-symbols-outlined text-[18px]">payments</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">Payment Method</h4>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-1.5 py-0.5 bg-on-surface-variant/10 rounded flex items-center justify-center">
                <span className="text-[10px] font-black text-on-surface uppercase">
                  {order.paymentMethod.toLowerCase().includes('visa') ? 'VISA' : 'UPI'}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant font-semibold">{order.paymentMethod}</p>
            </div>
          </div>
        </section>

        {/* Order Again Button */}
        <button 
          onClick={handleOrderAgainClick}
          disabled={reorderState !== 'idle'}
          className={`w-full py-4 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all duration-300 cursor-pointer ${
            reorderState === 'loading'
              ? 'bg-secondary-container text-on-secondary-container'
              : reorderState === 'added'
              ? 'bg-primary-container text-on-primary-container'
              : 'bg-primary text-on-primary hover:bg-primary/95 active:scale-[0.98]'
          }`}
        >
          {reorderState === 'loading' ? (
            <>
              <span className="material-symbols-outlined animate-spin text-lg">autorenew</span>
              Adding to Cart...
            </>
          ) : reorderState === 'added' ? (
            <>
              <span className="material-symbols-outlined text-lg">check_circle</span>
              Added to Cart!
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-lg">restart_alt</span>
              Order Again
            </>
          )}
        </button>
      </main>

      {/* Bottom Navigation */}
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
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            receipt_long
          </span>
          <span className="text-xs font-semibold mt-0.5">Orders</span>
        </button>
      </nav>
    </div>
  );
}
