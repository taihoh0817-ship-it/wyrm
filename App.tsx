
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import NewsletterPopup from './components/NewsletterPopup';
import Logo from './components/Logo';
import { Page, Product } from './types';
import { PRODUCTS, LOOKBOOK } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isIntroActive, setIsIntroActive] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  useEffect(() => {
    const timer = setTimeout(() => setIsIntroActive(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  if (isIntroActive) {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center animate-pulse">
        <Logo size={100} className="mb-6 text-zinc-900" />
        <h1 className="text-2xl font-serif tracking-[0.8em] text-zinc-900 animate-fade-in uppercase">WYRM</h1>
      </div>
    );
  }

  const renderHome = () => (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="h-screen w-full relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&q=80&w=2000" 
            alt="Golf Course Minimalist" 
            className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[20s] ease-out"
          />
          <div className="absolute inset-0 bg-zinc-900/20 backdrop-brightness-95" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center text-white text-center px-6">
          <div className="mb-12 opacity-0 animate-[fadeIn_1.5s_ease-out_0.5s_forwards]">
            <Logo size={80} className="text-white drop-shadow-2xl" />
          </div>
          <h1 className="text-6xl md:text-9xl font-serif mb-8 tracking-tighter italic opacity-0 animate-[fadeIn_1.5s_ease-out_1s_forwards]">
            The Modern Swing
          </h1>
          <p className="text-[10px] md:text-[12px] tracking-[0.5em] uppercase font-light mb-12 opacity-0 animate-[fadeIn_1.5s_ease-out_1.5s_forwards]">
            WYRM Atelier — Spring Capsule 2024
          </p>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="group relative px-12 py-5 border border-white/30 text-[10px] tracking-[0.4em] uppercase hover:border-white transition-all duration-700 opacity-0 animate-[fadeIn_1.5s_ease-out_2s_forwards]"
          >
            <span className="relative z-10">View the Archive</span>
            <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <span className="absolute inset-0 flex items-center justify-center text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">View the Archive</span>
          </button>
        </div>
      </section>

      {/* Intro Brand Text */}
      <section className="py-40 px-6 bg-white border-b border-zinc-50">
        <div className="max-w-4xl mx-auto text-center">
          <Logo size={32} className="mx-auto mb-10 opacity-30" />
          <h2 className="text-3xl md:text-4xl font-serif text-zinc-900 leading-[1.4] mb-12">
            Minimalism is not the absence of things. <br/>
            It is the perfect amount of <span className="italic">everything</span>.
          </h2>
          <div className="w-16 h-[1px] bg-zinc-200 mx-auto" />
        </div>
      </section>

      {/* Feature Split */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="h-[80vh] relative group overflow-hidden">
          <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Tech" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-1000" />
          <div className="absolute bottom-12 left-12 text-white">
            <h3 className="text-2xl font-serif italic mb-4">Precision Engineering</h3>
            <button onClick={() => setCurrentPage('shop')} className="text-[10px] tracking-widest uppercase border-b border-white pb-1">Shop Technical</button>
          </div>
        </div>
        <div className="h-[80vh] relative group overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Lifestyle" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-1000" />
          <div className="absolute bottom-12 left-12 text-white">
            <h3 className="text-2xl font-serif italic mb-4">Quiet Luxury</h3>
            <button onClick={() => setCurrentPage('lookbook')} className="text-[10px] tracking-widest uppercase border-b border-white pb-1">Explore Lookbook</button>
          </div>
        </div>
      </section>

      {/* Product Selection */}
      <section className="py-40 px-6 max-w-[1600px] mx-auto">
        <div className="flex justify-between items-end mb-24 px-4">
          <h2 className="text-5xl font-serif italic">New Arrivals</h2>
          <button onClick={() => setCurrentPage('shop')} className="text-[10px] uppercase tracking-[0.3em] font-medium text-zinc-400 hover:text-black transition-colors">Shop Entire Collection —&gt;</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <div 
              key={product.id} 
              className="group cursor-pointer flex flex-col"
              onClick={() => navigateToProduct(product)}
            >
              <div className="aspect-[3/4] overflow-hidden bg-zinc-50 mb-8 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" /></svg>
                  </div>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-xs font-medium tracking-[0.1em] text-zinc-900 mb-2">{product.name}</h3>
                <p className="text-zinc-400 text-[11px] uppercase tracking-widest italic">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderShop = () => (
    <div className="pt-48 pb-24 px-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 border-b border-zinc-100 pb-12">
        <h1 className="text-6xl font-serif italic tracking-tight">The Archive</h1>
        <div className="flex space-x-12 text-[9px] uppercase tracking-[0.4em] text-zinc-400 font-bold mt-8 md:mt-0">
          <button className="text-zinc-900 border-b border-zinc-900 pb-2">Full Catalog</button>
          <button className="hover:text-zinc-900 transition-colors">Tops</button>
          <button className="hover:text-zinc-900 transition-colors">Bottoms</button>
          <button className="hover:text-zinc-900 transition-colors">Outerwear</button>
          <button className="hover:text-zinc-900 transition-colors">Equipment</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-24 gap-x-10">
        {PRODUCTS.map(product => (
          <div 
            key={product.id} 
            className="group cursor-pointer"
            onClick={() => navigateToProduct(product)}
          >
            <div className="aspect-[3/4] overflow-hidden bg-zinc-50 mb-8 relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 text-[8px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">Limited</div>
            </div>
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase">{product.name}</h3>
                <p className="text-zinc-400 text-[10px] mt-2 tracking-[0.2em] italic">{product.category}</p>
              </div>
              <p className="text-xs font-light text-zinc-800">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProductDetail = () => {
    if (!selectedProduct) return null;
    return (
      <div className="pt-48 pb-24 px-8 max-w-7xl mx-auto animate-fade-in flex flex-col lg:flex-row gap-24">
        <div className="w-full lg:w-2/3 space-y-8">
           <div className="aspect-[4/5] bg-zinc-50 overflow-hidden">
             <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
           </div>
           <div className="grid grid-cols-2 gap-8">
              <div className="aspect-[3/4] bg-zinc-50 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" alt="Detail 1" />
              </div>
              <div className="aspect-[3/4] bg-zinc-50 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" alt="Detail 2" />
              </div>
           </div>
        </div>
        <div className="w-full lg:w-1/3 sticky top-48 h-fit">
          <div className="flex items-center space-x-3 mb-6 opacity-30">
            <Logo size={20} />
            <span className="text-[10px] uppercase tracking-[0.4em]">{selectedProduct.category}</span>
          </div>
          <h1 className="text-5xl font-serif mb-6 italic tracking-tight">{selectedProduct.name}</h1>
          <p className="text-2xl font-light mb-12 text-zinc-900">${selectedProduct.price}</p>
          
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Palette</h4>
              <span className="text-[10px] text-zinc-400 italic">Select Preference</span>
            </div>
            <div className="flex space-x-4">
              {selectedProduct.colors.map(color => (
                <button key={color} className="group flex flex-col items-center">
                  <div className={`w-10 h-10 border border-zinc-100 mb-2 transition-all hover:scale-110 ${color.toLowerCase() === 'obsidian' ? 'bg-zinc-900' : 'bg-zinc-100'}`} />
                  <span className="text-[8px] uppercase tracking-widest text-zinc-400 group-hover:text-black">{color}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="flex justify-between mb-4">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Fit Guide</h4>
              <button className="text-[9px] uppercase tracking-widest text-zinc-400 underline decoration-zinc-200">View Measurement Chart</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {['S', 'M', 'L', 'XL'].map(size => (
                <button key={size} className="py-4 border border-zinc-100 text-[10px] hover:bg-zinc-900 hover:text-white transition-all uppercase tracking-widest font-bold">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="group relative w-full bg-zinc-900 text-white py-6 text-[10px] tracking-[0.4em] uppercase overflow-hidden">
            <span className="relative z-10">Add to Atelier Bag</span>
            <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
          </button>

          <div className="mt-16 border-t border-zinc-50 pt-10 space-y-10">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] mb-4 font-bold text-zinc-900">Concept</h4>
              <p className="text-sm text-zinc-500 leading-relaxed font-light italic">{selectedProduct.description}</p>
            </div>
            <div className="flex items-start space-x-4 p-4 bg-zinc-50/50 italic text-[11px] text-zinc-400 leading-relaxed">
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>Each piece is hand-finished in our London studio. Please allow 5-7 business days for bespoke preparation.</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLookbook = () => (
    <div className="pt-48 pb-24 animate-fade-in">
      <div className="max-w-4xl mx-auto text-center mb-40 px-8">
        <Logo size={40} className="mx-auto mb-10 opacity-20" />
        <h1 className="text-7xl font-serif italic mb-8 tracking-tighter">Vol. 01 — Stasis</h1>
        <p className="text-zinc-400 font-light leading-relaxed max-w-2xl mx-auto text-lg italic">
          Capturing the geometric silence of the course. A study on how precision fabric mirrors the disciplined motion of the swing.
        </p>
      </div>

      <div className="space-y-64">
        {LOOKBOOK.map((item, index) => (
          <div key={item.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-32 max-w-[1400px] mx-auto px-8`}>
            <div className="w-full md:w-[60%] overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-auto hover:scale-105 transition-transform duration-[3s] grayscale" />
            </div>
            <div className="w-full md:w-[40%] text-center md:text-left flex flex-col items-center md:items-start">
              <span className="text-[10px] uppercase tracking-[0.6em] text-zinc-300 mb-8 block">00{index + 1} / Archive</span>
              <h2 className="text-5xl font-serif mb-8 italic tracking-tight">{item.title}</h2>
              <p className="text-zinc-500 font-light text-base italic leading-loose">{item.description}</p>
              <div className="mt-12 w-12 h-[1px] bg-zinc-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="pt-48 animate-fade-in pb-40">
      <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
        <div>
          <Logo size={60} className="mb-12 opacity-10" />
          <h1 className="text-7xl font-serif italic mb-12 tracking-tighter leading-none">The WYRM <br/>Ideology.</h1>
          <p className="text-zinc-500 font-light leading-loose text-lg italic mb-12">
            In an era of loud performance gear, we seek the quiet. WYRM Atelier was founded in 2022 to bridge the gap between traditional Savile Row tailoring and modern technical athletic requirements.
          </p>
          <div className="grid grid-cols-2 gap-12 border-t border-zinc-100 pt-12">
            <div>
               <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Origin</h4>
               <p className="text-xs text-zinc-400 font-light">Mayfair, London</p>
            </div>
            <div>
               <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Founded</h4>
               <p className="text-xs text-zinc-400 font-light">By the WYRM Collective</p>
            </div>
          </div>
        </div>
        <div className="h-[90vh] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale" alt="Tailoring" />
        </div>
      </div>
    </div>
  );

  const renderSustainability = () => (
    <div className="pt-48 pb-40 animate-fade-in">
      <div className="max-w-5xl mx-auto px-8">
        <div className="text-center mb-32">
          <Logo size={40} className="mx-auto mb-12 opacity-20" />
          <h1 className="text-6xl font-serif italic mb-12">Conscious Heritage</h1>
          <p className="text-zinc-500 font-light leading-relaxed max-w-2xl mx-auto">
            Sustainability at WYRM is not a marketing pillar; it is a design constraint. We define "conscious" by the lifespan of our products.
          </p>
        </div>
        
        <div className="space-y-48">
          <div className="flex flex-col md:flex-row gap-24 items-center">
             <div className="w-full md:w-1/2">
                <img src="https://images.unsplash.com/photo-1520004434532-668416a08753?auto=format&fit=crop&q=80&w=1000" className="w-full aspect-[4/5] object-cover grayscale" alt="Process" />
             </div>
             <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-serif mb-8 italic">Finite Sourcing</h2>
                <p className="text-zinc-500 font-light leading-loose mb-10">
                  We only source fabrics from deadstock archives or certified renewable family-owned mills in Italy. Every WYRM piece is traceable from the fiber origin to the finished garment at our London studio.
                </p>
                <div className="p-8 border border-zinc-100 bg-zinc-50/30">
                  <span className="text-[10px] uppercase tracking-widest font-bold block mb-4">Our Commitment</span>
                  <p className="text-[12px] text-zinc-400 italic font-light">"By 2026, 100% of our hardware will be recycled titanium and brass."</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="pt-48 pb-40 animate-fade-in min-h-screen flex flex-col justify-center">
      <div className="max-w-[1400px] mx-auto px-8 w-full">
        <div className="flex flex-col lg:flex-row gap-32">
          <div className="w-full lg:w-1/3">
            <h1 className="text-6xl font-serif italic mb-12 tracking-tighter">Concierge</h1>
            <p className="text-zinc-400 font-light leading-loose mb-16 italic">
              Experience the WYRM service. Private fitting sessions and wholesale inquiries available upon request.
            </p>
            <div className="space-y-12">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-300 block mb-4 italic">Direct</span>
                <p className="text-lg font-light">atelier@wyrm-golf.com</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-300 block mb-4 italic">Global Studio</span>
                <p className="text-sm font-light leading-relaxed">
                  12th Floor, Bruton St.<br/>
                  Mayfair, London, W1J 6QA<br/>
                  United Kingdom
                </p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-2/3 border-t lg:border-t-0 lg:border-l border-zinc-100 pt-16 lg:pt-0 lg:pl-32">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 mb-6">Subject / Department</label>
                <select className="border-b border-zinc-100 py-4 bg-transparent focus:outline-none focus:border-zinc-900 transition-colors text-xs uppercase tracking-widest">
                  <option>General Inquiry</option>
                  <option>Private Atelier Fitting</option>
                  <option>Press & Media</option>
                  <option>Wholesale Portfolio</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 mb-6">Your Identity</label>
                <input type="text" placeholder="FULL NAME" className="border-b border-zinc-100 py-4 bg-transparent focus:outline-none focus:border-zinc-900 transition-colors text-xs placeholder:text-zinc-200" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 mb-6">Communication Brief</label>
                <textarea rows={5} placeholder="TELL US HOW WE CAN ASSIST..." className="border-b border-zinc-100 py-4 bg-transparent focus:outline-none focus:border-zinc-900 transition-colors text-xs resize-none placeholder:text-zinc-200 uppercase tracking-widest" />
              </div>
              <div className="md:col-span-2">
                <button className="group relative w-fit px-20 py-6 bg-zinc-900 text-white text-[10px] tracking-[0.4em] uppercase overflow-hidden">
                  <span className="relative z-10">Transmit Message</span>
                  <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case 'home': return renderHome();
      case 'shop': return renderShop();
      case 'product-detail': return renderProductDetail();
      case 'lookbook': return renderLookbook();
      case 'about': return renderAbout();
      case 'sustainability': return renderSustainability();
      case 'contact': return renderContact();
      default: return renderHome();
    }
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-zinc-900 selection:text-white">
      <NewsletterPopup />
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer setPage={setCurrentPage} />
    </div>
  );
};

export default App;
