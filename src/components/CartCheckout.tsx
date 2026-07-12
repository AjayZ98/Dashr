import React, { useState } from 'react';
import { CartItem, Product, ViewType, Order } from '../types';

interface CartCheckoutProps {
  cartItems: CartItem[];
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (product: Product) => void;
  onPlaceOrder: (order: Order) => void;
  onNavigate: (view: ViewType) => void;
}

export default function CartCheckout({
  cartItems,
  onAddToCart,
  onRemoveFromCart,
  onPlaceOrder,
  onNavigate,
}: CartCheckoutProps) {
  // Address State
  const [address, setAddress] = useState({
    label: 'Home — Jane Cooper',
    line1: '123 Main St, Apt 4B, West Village',
    line2: 'New York, NY 10014',
  });
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState({ ...address });

  // Delivery slot selection
  const [selectedSlot, setSelectedSlot] = useState('Today 10:00 AM - 12:00 PM');
  const slots = [
    'Today 10:00 AM - 12:00 PM',
    'Today 02:00 PM - 04:00 PM',
    'Tomorrow 09:00 AM - 11:00 AM',
    'Tomorrow 01:00 PM - 03:00 PM',
  ];

  // Payment Method selection
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' or 'cod'

  // If cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex flex-col">
        <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-4 w-full">
            <button 
              className="p-2 rounded-full hover:bg-surface-variant/50 transition-all cursor-pointer"
              onClick={() => onNavigate('stores')}
            >
              <span className="material-symbols-outlined text-primary">arrow_back</span>
            </button>
            <h1 className="text-lg font-bold text-on-surface">Your Cart</h1>
          </div>
        </header>
        <main className="flex-grow pt-20 flex flex-col items-center justify-center p-6 text-center">
          <span className="material-symbols-outlined text-outline-variant !text-[64px] mb-4">shopping_cart_off</span>
          <p className="text-lg font-bold text-on-surface-variant">Your cart is empty</p>
          <p className="text-sm text-outline mt-1 mb-6 max-w-xs">
            Browse our neighborhood supermarkets and add items to your cart to get started.
          </p>
          <button
            onClick={() => onNavigate('stores')}
            className="px-6 py-3 bg-primary text-on-primary font-bold rounded-xl shadow-md hover:bg-primary/95 cursor-pointer transition-colors"
          >
            Start Shopping
          </button>
        </main>
      </div>
    );
  }

  // Get current store details from the first cart item
  const currency = cartItems[0].currency;
  const storeId = cartItems[0].storeId;

  // Pricing constants based on currency
  const deliveryFee = currency === '$' ? 2.50 : 40.00;
  const discountAmount = currency === '$' ? 1.00 : 30.00;

  // Calculations
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddress({ ...tempAddress });
    setIsEditingAddress(false);
  };

  const handlePlaceOrderClick = () => {
    // Generate a unique order ID
    const orderId = `DS-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderId,
      storeId: storeId,
      storeName: storeId === 'freshmart' ? 'FreshMart' : storeId === 'citygrocers' ? 'City Grocers' : storeId === 'organicoasis' ? 'Organic Oasis' : 'Value Plus',
      storeLogo: storeId === 'freshmart' 
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh8TCkVTcWgB8yeUloImZcRfpNqmyMVvWHGCrKFBlrlGa6JCauLwOp-9UDvgZTKGzQYVYfH3guN_IE8I6amtJZ7A_wMwq0uoNXTvSypspXYeE_v3BP7N7G_7mutL8YjSbQvzUgRX1ag8TUsHc8xmslnraIMqAHvUHb2wG2sLw2Pg2IRlvBCS3QTKZIIY659lrltabA7hSk1ryHP9kH8eC7jrnzZKggcH7OdiOMvvvhphriwfXkKIg' 
        : 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEvIvnF4glNYm9kmzR5w7CEjxiZ1OGkK4CcgVe5oImpodNawosRzM1Wsf3kiwMm1Dwp2C9NogOgr0uaZBUmSUZTH0YHvhBD5A250FqLIJaQE05k3ifAixvDVDmTCmum5nggJfhb2Z7qV552BEdN6iRZeCk93DQ5ALYxLj59MAy1B5PQivV3BvyvUlLTXCkwt2hbMtNvxE1tcOT5d7YVV0W7nsAoNTg50gstr-N15xWS5fiGEeC6mM',
      date: 'Today',
      items: [...cartItems],
      subtotal,
      deliveryFee,
      discount: discountAmount,
      total: grandTotal,
      status: 'Pending',
      deliveryAddress: {
        label: address.label.split('—')[0].trim() || 'Home',
        line1: address.line1,
        line2: address.line2,
      },
      paymentMethod: paymentMethod === 'upi' ? 'UPI (Google Pay / PhonePe)' : 'Cash on Delivery',
      deliverySlot: selectedSlot,
      currency,
    };

    onPlaceOrder(newOrder);
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4 w-full">
          <button 
            className="p-2 rounded-full hover:bg-surface-variant/50 transition-all cursor-pointer"
            onClick={() => onNavigate('store-detail')}
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-on-surface">Your Cart</h1>
        </div>
      </header>

      {/* Main Checkout Area */}
      <main className="pt-20 pb-40 px-4 max-w-2xl mx-auto space-y-6">
        
        {/* Cart Items Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Items in Cart</h2>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.product.id} className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex gap-4 items-center border border-outline-variant/10">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
                  <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-sm text-on-surface">{item.product.name}</h3>
                  <p className="text-on-surface-variant text-xs mt-0.5">
                    {item.product.brand} • {item.product.unit}
                  </p>
                  <p className="font-extrabold text-primary text-sm mt-1">
                    {currency}
                    {item.product.price}
                  </p>
                </div>

                {/* Quantity adjustments inside cart */}
                <div className="flex items-center bg-[#E8F5E9] rounded-xl p-1 border border-primary/10">
                  <button 
                    onClick={() => onRemoveFromCart(item.product)}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-primary hover:bg-primary-container/10 active:scale-90 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] font-bold">remove</span>
                  </button>
                  <span className="font-bold text-primary w-5 text-center text-sm">{item.quantity}</span>
                  <button 
                    onClick={() => onAddToCart(item.product)}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-primary hover:bg-primary-container/10 active:scale-90 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] font-bold">add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery Details Card */}
        <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/30">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <h2 className="text-xs font-bold uppercase tracking-wider">Delivery to</h2>
            </div>
            <button 
              className="text-primary hover:bg-primary-container/10 p-1.5 rounded-full transition-colors cursor-pointer"
              onClick={() => {
                setTempAddress({ ...address });
                setIsEditingAddress(!isEditingAddress);
              }}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isEditingAddress ? 'close' : 'edit'}
              </span>
            </button>
          </div>

          {isEditingAddress ? (
            <form onSubmit={handleSaveAddress} className="space-y-3 mt-2">
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant uppercase">Label/Recipient</label>
                <input
                  type="text"
                  className="w-full p-2 border border-outline-variant rounded-lg text-sm"
                  value={tempAddress.label}
                  onChange={(e) => setTempAddress({ ...tempAddress, label: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant uppercase">Street Address</label>
                <input
                  type="text"
                  className="w-full p-2 border border-outline-variant rounded-lg text-sm"
                  value={tempAddress.line1}
                  onChange={(e) => setTempAddress({ ...tempAddress, line1: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant uppercase">City, State, Zip</label>
                <input
                  type="text"
                  className="w-full p-2 border border-outline-variant rounded-lg text-sm"
                  value={tempAddress.line2}
                  onChange={(e) => setTempAddress({ ...tempAddress, line2: e.target.value })}
                  required
                />
              </div>
              <button
                type="submit"
                className="py-1.5 px-4 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 cursor-pointer"
              >
                Save Address
              </button>
            </form>
          ) : (
            <div className="ml-7">
              <p className="font-semibold text-on-surface">{address.label}</p>
              <p className="text-xs text-on-surface-variant mt-0.5">{address.line1}</p>
              <p className="text-xs text-on-surface-variant">{address.line2}</p>
            </div>
          )}
        </section>

        {/* Delivery Slot Picker */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]">schedule</span>
            <h2 className="text-xs font-bold uppercase tracking-wider">Delivery Slot</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {slots.map((slot) => {
              const isActive = selectedSlot === slot;
              const [day, time] = slot.split(' ');
              const fullTime = slot.substring(day.length).trim();
              return (
                <button
                  key={slot}
                  className={`flex-shrink-0 px-4 py-3 rounded-xl border transition-all text-left min-w-[140px] cursor-pointer ${
                    isActive
                      ? 'bg-primary border-primary text-on-primary shadow-sm'
                      : 'bg-surface border-outline-variant text-on-surface'
                  }`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  <p className="font-extrabold text-sm">{day}</p>
                  <p className={`text-[10px] mt-0.5 ${isActive ? 'text-white/80' : 'text-on-surface-variant'}`}>
                    {fullTime}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Payment Methods */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]">payments</span>
            <h2 className="text-xs font-bold uppercase tracking-wider">Payment Method</h2>
          </div>
          <div className="space-y-2">
            {/* UPI */}
            <div className="relative">
              <input
                type="radio"
                id="upi"
                name="payment"
                className="hidden"
                checked={paymentMethod === 'upi'}
                onChange={() => setPaymentMethod('upi')}
              />
              <label
                htmlFor="upi"
                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer shadow-sm transition-all border-2 ${
                  paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-transparent bg-surface-container-lowest'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${paymentMethod === 'upi' ? 'text-primary' : 'text-outline'}`}>
                    account_balance_wallet
                  </span>
                  <span className="font-semibold text-sm text-on-surface">UPI (Google Pay / PhonePe)</span>
                </div>
                <span className={`material-symbols-outlined text-primary transition-opacity ${paymentMethod === 'upi' ? 'opacity-100' : 'opacity-0'}`}>
                  check_circle
                </span>
              </label>
            </div>

            {/* COD */}
            <div className="relative">
              <input
                type="radio"
                id="cod"
                name="payment"
                className="hidden"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              <label
                htmlFor="cod"
                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer shadow-sm transition-all border-2 ${
                  paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-transparent bg-surface-container-lowest'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${paymentMethod === 'cod' ? 'text-primary' : 'text-outline'}`}>
                    payments
                  </span>
                  <span className="font-semibold text-sm text-on-surface">Cash on Delivery</span>
                </div>
                <span className={`material-symbols-outlined text-primary transition-opacity ${paymentMethod === 'cod' ? 'opacity-100' : 'opacity-0'}`}>
                  check_circle
                </span>
              </label>
            </div>
          </div>
        </section>

        {/* Bill Summary */}
        <section className="bg-surface-container/30 rounded-2xl p-5 space-y-3 border border-outline-variant/10">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="text-sm">Subtotal</span>
            <span className="text-sm font-semibold text-on-surface">
              {currency}
              {subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="text-sm">Delivery Fee</span>
            <span className="text-sm font-semibold text-on-surface">
              {currency}
              {deliveryFee.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="text-sm">Discount</span>
            <span className="text-sm font-semibold text-primary">
              -{currency}
              {discountAmount.toFixed(2)}
            </span>
          </div>
          <hr className="border-outline-variant border-dashed" />
          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-bold text-on-surface">Grand Total</span>
            <span className="text-xl font-black text-primary">
              {currency}
              {grandTotal.toFixed(2)}
            </span>
          </div>
        </section>
      </main>

      {/* Sticky Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant p-4 pb-safe z-50">
        <div className="max-w-2xl mx-auto flex gap-4 items-center">
          <div className="hidden md:block flex-grow">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase">Total Payable</p>
            <p className="text-xl font-extrabold text-primary">
              {currency}
              {grandTotal.toFixed(2)}
            </p>
          </div>
          <button 
            onClick={handlePlaceOrderClick}
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-base shadow-[0px_8px_16px_rgba(13,99,27,0.25)] hover:bg-primary/95 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Place Order
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
