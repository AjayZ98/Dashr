import React, { useState } from 'react';
import { UserProfile, ViewType } from '../types';

interface UserProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (newProfile: UserProfile) => void;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
}

export default function UserProfileView({
  profile,
  onUpdateProfile,
  onNavigate,
  cartCount,
}: UserProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [activeIconId, setActiveIconId] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ ...profile, name: editedName });
    setIsEditing(false);
  };

  const handleMenuItemClick = (id: string, action: () => void) => {
    setActiveIconId(id);
    setTimeout(() => {
      setActiveIconId(null);
      action();
    }, 150);
  };

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen pb-24">
      {/* Top AppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)] transition-all">
        <div className="flex items-center w-full justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="p-2 rounded-full hover:bg-surface-variant/50 transition-colors text-on-surface-variant cursor-pointer"
              onClick={() => onNavigate('orders')}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl text-primary font-bold tracking-tight select-none">Dashr</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-surface-variant/50 transition-colors text-on-surface-variant cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-12 px-4 max-w-md mx-auto">
        
        {/* Profile Header Section */}
        <section className="flex flex-col items-center mt-4 mb-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full border-4 border-primary-fixed p-1 bg-surface shadow-md overflow-hidden">
              <img className="w-full h-full rounded-full object-cover" src={profile.avatar} alt={profile.name} />
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="absolute bottom-0 right-0 bg-primary text-on-primary p-2 rounded-full shadow-lg border-2 border-surface active:scale-90 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined !text-[16px] font-bold">edit</span>
            </button>
          </div>

          <div className="mt-4 text-center w-full max-w-xs">
            {isEditing ? (
              <form onSubmit={handleSave} className="flex gap-2 justify-center items-center mt-2">
                <input
                  type="text"
                  className="p-2 border border-outline-variant rounded-lg text-sm bg-surface-container-low font-bold text-center w-48 text-on-surface outline-none focus:border-primary"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  required
                  autoFocus
                />
                <button
                  type="submit"
                  className="p-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 cursor-pointer shadow-sm"
                >
                  Save
                </button>
              </form>
            ) : (
              <h2 className="text-xl font-bold text-on-surface">{profile.name}</h2>
            )}

            {profile.isPremium && (
              <div className="mt-2 inline-flex items-center px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full gap-1">
                <span className="material-symbols-outlined !text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  stars
                </span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold">Premium Member</span>
              </div>
            )}
          </div>
        </section>

        {/* Profile Bento Stats */}
        <section className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-container-low p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center">
            <span className="text-primary font-black text-xl leading-none mb-1">{profile.ordersThisMonth}</span>
            <span className="text-on-surface-variant text-xs font-semibold">Orders this Month</span>
          </div>
          <div className="bg-surface-container-low p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center">
            <span className="text-secondary font-black text-xl leading-none mb-1">{profile.savedWithPerks}</span>
            <span className="text-on-surface-variant text-xs font-semibold">Saved with Perks</span>
          </div>
        </section>

        {/* Menu List Section */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-[0px_4px_4px_rgba(0,0,0,0.05)] overflow-hidden border border-outline-variant/20">
          <div className="flex flex-col">
            {/* Edit Profile */}
            <button 
              onClick={() => handleMenuItemClick('edit', () => setIsEditing(true))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'edit' ? 'scale-110' : ''
                }`}
              >
                person
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">Edit Profile</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* My Addresses */}
            <button 
              onClick={() => handleMenuItemClick('address', () => onNavigate('stores'))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'address' ? 'scale-110' : ''
                }`}
              >
                location_on
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">My Addresses</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* Order History */}
            <button 
              onClick={() => handleMenuItemClick('history', () => onNavigate('orders'))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'history' ? 'scale-110' : ''
                }`}
              >
                history
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">Order History</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* Saved Stores */}
            <button 
              onClick={() => handleMenuItemClick('saved', () => onNavigate('stores'))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'saved' ? 'scale-110' : ''
                }`}
              >
                favorite
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">Saved Stores</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* Payment Methods */}
            <button 
              onClick={() => handleMenuItemClick('payments', () => onNavigate('cart'))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'payments' ? 'scale-110' : ''
                }`}
              >
                payments
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">Payment Methods</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* Help & Support */}
            <button 
              onClick={() => handleMenuItemClick('help', () => alert('Support line: support@dashr.com'))}
              className="flex items-center px-4 py-4 hover:bg-surface-variant/30 transition-colors group active:bg-surface-variant/50 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'help' ? 'scale-110' : ''
                }`}
              >
                help
              </span>
              <span className="ml-4 font-bold text-sm text-on-surface flex-grow text-left">Help &amp; Support</span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </button>
            <div className="h-[1px] bg-surface-variant/30 ml-14"></div>

            {/* Logout */}
            <button 
              onClick={() => handleMenuItemClick('logout', () => onNavigate('onboarding'))}
              className="flex items-center px-4 py-4 hover:bg-error-container/20 transition-colors group active:bg-error-container/40 cursor-pointer"
            >
              <span 
                className={`material-symbols-outlined text-error p-2 bg-error-container/30 rounded-lg transition-transform duration-150 ${
                  activeIconId === 'logout' ? 'scale-110' : ''
                }`}
              >
                logout
              </span>
              <span className="ml-4 font-bold text-sm text-error flex-grow text-left">Logout</span>
              <span className="material-symbols-outlined text-error opacity-50 group-hover:opacity-100 transition-opacity">
                logout
              </span>
            </button>
          </div>
        </section>

        {/* Freshness Indicator (Visual Flourish) */}
        <div className="mt-12 flex flex-col items-center opacity-40 grayscale select-none pointer-events-none">
          <span className="material-symbols-outlined text-[48px] text-primary">eco</span>
          <p className="text-xs font-bold mt-2">v2.4.0 High-Fidelity Freshness</p>
        </div>
      </main>

      {/* Profile-specific Bottom Navigation Bar */}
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
          onClick={() => onNavigate('profile')}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            person
          </span>
          <span className="text-xs font-semibold mt-0.5">Profile</span>
        </button>
      </nav>
    </div>
  );
}
