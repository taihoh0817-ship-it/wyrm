
import React, { useState, useEffect } from 'react';

const NewsletterPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const hasSubscribed = localStorage.getItem('wyrm_subscribed');
    if (!hasSubscribed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem('wyrm_subscribed', 'true');
      setIsSubmitted(true);
      setTimeout(() => setIsVisible(false), 2000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl relative overflow-hidden flex flex-col md:flex-row">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="hidden md:block w-1/2">
          <img 
            src="https://picsum.photos/id/102/600/800" 
            alt="Newsletter" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-12 flex flex-col justify-center text-center">
          <h3 className="text-sm tracking-[0.3em] uppercase mb-4 text-zinc-500">The WYRM Collective</h3>
          {isSubmitted ? (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-serif mb-4">Welcome</h2>
              <p className="text-zinc-600 font-light mb-6">Your 10% discount code: <span className="font-medium text-black">WYRM10</span></p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-serif mb-4 italic">Quiet Confidence</h2>
              <p className="text-zinc-600 font-light mb-8 text-sm leading-relaxed">
                Join our circle for exclusive access to seasonal capsules, editorial stories, and a 10% welcome invitation.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full border-b border-zinc-200 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="w-full bg-zinc-900 text-white py-4 text-xs tracking-[0.2em] uppercase hover:bg-black transition-colors mt-4"
                >
                  Join
                </button>
              </form>
            </>
          )}
          <button 
            onClick={() => setIsVisible(false)}
            className="text-[10px] tracking-widest uppercase text-zinc-400 mt-8 underline underline-offset-4 hover:text-black transition-colors"
          >
            No thanks, I prefer browsing
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsletterPopup;
