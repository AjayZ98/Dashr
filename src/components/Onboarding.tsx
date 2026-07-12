import React, { useState, useRef, useEffect } from 'react';

interface OnboardingProps {
  onComplete: (phone: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);
  const otpInputs = useRef<HTMLInputElement[]>([]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.replace(/\s/g, '').length >= 10) {
      setShowOTP(true);
    } else {
      alert('Please enter a valid 10-digit phone number.');
    }
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    const val = element.value;
    if (isNaN(Number(val))) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Focus next input
    if (val && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const fullOtp = otp.join('');
    if (fullOtp.length === 6) {
      setShowOTP(false);
      setShowLocationPrompt(true);
    } else {
      alert('Please enter the full 6-digit code.');
    }
  };

  const handleAllowLocation = () => {
    setShowLocationPrompt(false);
    onComplete(phoneNumber || '98765 43210');
  };

  const handleDismissLocation = () => {
    setShowLocationPrompt(false);
    onComplete(phoneNumber || '98765 43210');
  };

  // Focus first OTP field when modal opens
  useEffect(() => {
    if (showOTP) {
      setTimeout(() => {
        otpInputs.current[0]?.focus();
      }, 100);
    }
  }, [showOTP]);

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Top Simulated AppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-4 h-16 bg-surface shadow-[0px_4px_4px_rgba(0,0,0,0.05)] md:hidden">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer">menu</span>
          <h1 className="text-xl text-primary font-bold tracking-tight">Dashr</h1>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="w-full max-w-md flex flex-col items-center space-y-8 pt-20 pb-8 z-10">
        
        {/* Branding Section */}
        <section className="w-full text-center space-y-4">
          <div className="relative w-32 h-32 mx-auto rounded-full bg-primary-container/10 flex items-center justify-center shadow-sm overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
            </div>
            <div className="z-10 bg-white p-4 rounded-full shadow-lg">
              <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                shopping_basket
              </span>
            </div>
          </div>
          <div className="space-y-2 px-4">
            <h2 className="text-2xl font-bold text-on-background leading-tight">
              Dashr: Your Neighborhood Supermarket, <span className="text-primary italic font-semibold">Delivered</span>
            </h2>
            <p className="text-sm text-on-surface-variant max-w-[280px] mx-auto">
              Freshness guaranteed from local stores to your doorstep in minutes.
            </p>
          </div>
        </section>

        {/* Phone Entry Form */}
        <section className="w-full space-y-6">
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-on-surface-variant ml-1">Phone Number</label>
              <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all shadow-sm">
                <span className="text-sm font-semibold text-on-surface-variant border-r border-outline-variant pr-2">+91</span>
                <input
                  className="bg-transparent border-none focus:ring-0 w-full text-base placeholder:text-outline outline-none text-on-surface"
                  placeholder="98765 43210"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  maxLength={11}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer hover:bg-primary/95"
            >
              Get Started
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>
          <p className="text-center text-xs text-outline px-4">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </section>

        {/* Visual Fresh Elements Grid */}
        <div className="w-full grid grid-cols-3 gap-3 pt-6">
          <div 
            className="h-24 rounded-xl bg-cover bg-center shadow-sm"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAyFuGziLza2yaZcnnJTe5oiLDNuLk9UdQvrY0ffogTKeOBCSWYu0UXU-fSBy_0f__CBH9gscOyKvolH33c1Eev9R3JrUWLG2Bkf01RL5LHeNDlXHi4iAXqbl5Ni6Z-k1EMQ1FjUCZTPaOY2WQfFTAafYkyiEEd9y-bORawfh_Gk7e1aMkFyYbM0eV293s40nLKizJR4gPQS-XdpaoECdKsTvx5SVid8S0NsbyRjLICc4hyOwDUGtI')" }}
          ></div>
          <div 
            className="h-24 rounded-xl bg-cover bg-center shadow-sm"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBH-72EDu2AvxFNxU9W7qzS_XsfLYEmy8uczcIeIwS-WNP8JRwDkidGDMr8jSXfafwfqBIJAZOJkzVx93G3HrBcyS9cfMLlh4eBDt5fIoXgjbvJ-vEtZ_4AzAVOGmVwx-lY2LBVkTEcoPcdfV8d2K94CpGR9JJzCGsBuVjlFtHeBSO-La_NeO4ggQlvLoUizH40JfMzbKyGOzVrKBASgENGYhpESJZI1bPbQ1oon_Ssf-02JvgbVTo')" }}
          ></div>
          <div 
            className="h-24 rounded-xl bg-cover bg-center shadow-sm"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVvu9IVqnI2Re9lt5QIsB632Ob9403xhN1bKzWUQH4QtPbSwHi3PqYx7-IvaQdmXQhEUdXZJj_ucDM2P54rmN3zCmCcn5oSIRIJXNljtzcEzW9dEs6gOXhdSc05ExeIBTCMnI1IhfgYlbl83c90Ej7MQMFymZDc8ok7lBvDC-VnnaH_a-9rsTvuEYWPZmSaMDxIEQ1naUIv3HEs6CnqzrK5QeYR8iMxXLnSe6d_71KrXpzVvdZ_Ig')" }}
          ></div>
        </div>
      </main>

      {/* OTP Overlay Panel */}
      {showOTP && (
        <div className="fixed inset-0 z-[60] bg-[#1b1c1c]/40 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4">
          <div className="bg-surface w-full max-w-md rounded-t-3xl md:rounded-3xl p-6 shadow-xl space-y-6 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-on-surface">Verify Phone Number</h3>
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors" 
                onClick={() => setShowOTP(false)}
              >
                <span className="material-symbols-outlined text-on-surface">close</span>
              </button>
            </div>
            
            <p className="text-sm text-on-surface-variant">
              Enter the 6-digit code sent to <span className="font-semibold">+91 {phoneNumber || '98765 43210'}</span>
            </p>

            <div className="flex justify-between gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    if (el) otpInputs.current[idx] = el;
                  }}
                  className="w-12 h-14 text-center text-xl font-bold bg-surface-container border-2 border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all text-on-surface"
                  maxLength={1}
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target, idx)}
                  onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button 
                className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl shadow-md active:scale-[0.98] transition-all hover:bg-primary/95 cursor-pointer"
                onClick={handleVerify}
              >
                Verify &amp; Proceed
              </button>
              <button className="text-primary font-bold text-sm hover:underline text-center bg-transparent border-none py-2 cursor-pointer">
                Resend Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location Permission Prompt Banner */}
      {showLocationPrompt && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:w-80 z-[70]">
          <div className="bg-surface-container-highest p-4 rounded-2xl shadow-2xl border border-outline-variant flex flex-col gap-4 animate-in slide-in-from-bottom-6 duration-300">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-secondary-container rounded-lg flex-shrink-0">
                <span className="material-symbols-outlined text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                  location_on
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-on-surface leading-tight">Find Nearby Stores</h4>
                <p className="text-xs text-on-surface-variant mt-1">Allow Dashr to access your location for faster delivery.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                className="flex-1 py-2 text-xs font-bold text-primary hover:bg-surface-variant/50 rounded-lg transition-colors cursor-pointer"
                onClick={handleDismissLocation}
              >
                Not Now
              </button>
              <button 
                className="flex-1 py-2 text-xs font-bold bg-primary text-on-primary rounded-lg shadow-sm hover:bg-primary/95 cursor-pointer"
                onClick={handleAllowLocation}
              >
                Allow Permission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
