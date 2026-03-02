import React, { useState } from 'react';
import { 
  Layout, 
  Search, 
  ShoppingCart, 
  User, 
  Zap, 
  TrendingUp, 
  Target, 
  Layers, 
  ShieldCheck, 
  Users, 
  ChevronRight, 
  ChevronLeft,
  PieChart,
  BarChart3,
  Globe,
  Database,
  Cpu,
  CpuIcon
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('product'); // 'product' or 'pitch'
  const [currentSlide, setCurrentSlide] = useState(0);

  // Pitch Deck Data
  const slides = [
    {
      title: "Executive Summary",
      presenter: "Jerry",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-900 mb-2">SmartFurnish AI</h3>
            <p className="text-blue-800">An AI-powered furniture marketplace tailored for the Duke University ecosystem, solving the high friction of furniture turnover for international and out-of-state students.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-gray-700 border-b pb-2 mb-2">The Problem</h4>
              <p className="text-sm text-gray-600">Students lose $1000s in opportunity cost and logistics headaches during moves every semester.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-gray-700 border-b pb-2 mb-2">The Solution</h4>
              <p className="text-sm text-gray-600">A hyper-local B2C + C2C marketplace using Computer Vision and LLMs to automate listing, pricing, and matching.</p>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="font-bold text-gray-700 mb-2">Team Members</h4>
            <div className="flex space-x-4">
              {['Jerry', 'Taiyan', 'Hanfu'].map(name => (
                <div key={name} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">{name[0]}</div>
                  <span className="text-sm font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Industry Research & Trends",
      presenter: "Jerry",
      content: (
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Globe className="text-blue-500 mt-1" size={20} />
              <div>
                <h4 className="font-bold">Macro Trends</h4>
                <p className="text-sm text-gray-600">Global rise in "Digital Nomads" and rental-first lifestyles. US furniture market exceeds $250B, with the secondary market growing at 2x the rate of primary retail.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <TrendingUp className="text-green-500 mt-1" size={20} />
              <div>
                <h4 className="font-bold">Micro Economics</h4>
                <p className="text-sm text-gray-600">High profitability potential through commission on premium items and logistics coordination services. Low CAC (Customer Acquisition Cost) in concentrated campus hubs.</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <h4 className="font-bold mb-4 text-center">Competitive Landscape</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                <span className="font-medium">FB Marketplace</span>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">High Noise / Low Trust</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                <span className="font-medium">IKEA</span>
                <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">Expensive Logistics</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                <span className="font-medium">Collov AI</span>
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Design Only (No Market)</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-blue-600 text-white rounded shadow-md font-bold">
                <span>SmartFurnish AI</span>
                <span className="text-xs bg-blue-400 px-2 py-1 rounded">The Edge: Integrated Trust</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Innovation & USP",
      presenter: "Taiyan",
      content: (
        <div className="space-y-6 text-center">
          <div className="flex justify-around py-4">
            <div className="w-1/3 p-4">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="text-blue-600" />
              </div>
              <h4 className="font-bold mb-1">AI Decision Making</h4>
              <p className="text-xs text-gray-500">Removing analysis paralysis with personalized room matching.</p>
            </div>
            <div className="w-1/3 p-4">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Layers className="text-purple-600" />
              </div>
              <h4 className="font-bold mb-1">B2C + C2C Hybrid</h4>
              <p className="text-xs text-gray-500">Sourcing from student graduates and local professional inventory.</p>
            </div>
            <div className="w-1/3 p-4">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="text-green-600" />
              </div>
              <h4 className="font-bold mb-1">Reduced Opportunity Cost</h4>
              <p className="text-xs text-gray-500">Zero-effort listings via AI text extraction from photos.</p>
            </div>
          </div>
          <div className="bg-gray-900 text-white p-6 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2 text-blue-400 italic">"The Amazon of Pre-loved Furniture, with the intelligence of an Interior Designer."</h3>
            </div>
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <Cpu size={150} />
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Segmentation & Target Audience",
      presenter: "Hanfu",
      content: (
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold mb-4 flex items-center"><Target className="mr-2 text-red-500" /> Primary Segment</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium">International Students (Duke Focus)</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span className="text-sm font-medium">Out-of-State Freshmen/Grads</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-300 rounded-full"></div>
                <span className="text-sm font-medium">New Job Offer Relocators</span>
              </li>
            </ul>
            <div className="mt-6 bg-gray-100 p-4 rounded-lg">
              <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Market Size (TAM/SAM/SOM)</h5>
              <div className="space-y-1">
                <div className="h-4 bg-blue-200 rounded w-full flex items-center px-2 text-[10px] font-bold">TAM: US Secondary Furniture ($40B+)</div>
                <div className="h-4 bg-blue-400 rounded w-3/4 flex items-center px-2 text-[10px] font-bold text-white">SAM: University Cities ($2.5B)</div>
                <div className="h-4 bg-blue-600 rounded w-1/4 flex items-center px-2 text-[10px] font-bold text-white">SOM: Duke Ecosystem ($15M)</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl flex flex-col justify-center items-center">
            <PieChart size={120} className="text-blue-500 mb-4" />
            <div className="text-center">
              <p className="font-bold text-lg">90% Mobile Users</p>
              <p className="text-sm text-gray-500">Targeting high-conversion app engagement for Gen Z users.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Dataset & EDA (AI Core)",
      presenter: "Hanfu",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <h4 className="font-bold text-sm mb-2 flex items-center"><Database className="mr-2 text-blue-500" size={16} /> Data Sources</h4>
              <ul className="text-xs space-y-1 text-gray-600">
                <li>• User-uploaded images (CV Input)</li>
                <li>• Historical listing prices (Market Baseline)</li>
                <li>• Local seller inventory (B2C Feed)</li>
                <li>• Geographic density data</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <h4 className="font-bold text-sm mb-2 flex items-center"><ShieldCheck className="mr-2 text-green-500" size={16} /> EDA Focus</h4>
              <ul className="text-xs space-y-1 text-gray-600">
                <li>• <b>Completeness</b>: Price/Size/Category</li>
                <li>• <b>Noise</b>: Fraud/Duplicate detection</li>
                <li>• <b>Anomalies</b>: Price outliers/Location mismatch</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-900 text-white p-4 rounded-xl">
            <h4 className="font-bold text-sm mb-3 flex items-center"><CpuIcon className="mr-2" size={16}/> The Intelligence Layer</h4>
            <div className="grid grid-cols-2 gap-4 text-[11px]">
              <div className="border border-blue-700 p-2 rounded">
                <p className="font-bold text-blue-300">Gemini 3 / LLM</p>
                <p>Extracts structured info (dimensions, materials) from messy chat descriptions.</p>
              </div>
              <div className="border border-blue-700 p-2 rounded">
                <p className="font-bold text-blue-300">CV Models</p>
                <p>Auto-categorizes furniture types and evaluates condition from 22k+ images.</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Layout className="text-white" size={20} />
              </div>
              <span className="text-xl font-black tracking-tight text-blue-600 uppercase">SmartFurnish<span className="text-gray-900 font-normal lowercase">.ai</span></span>
            </div>
            
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setView('product')}
                className={`text-sm font-medium ${view === 'product' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Marketplace
              </button>
              <button 
                onClick={() => setView('pitch')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${view === 'pitch' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Pitch Deck Mode
              </button>
              <div className="h-6 w-[1px] bg-gray-200 mx-2" />
              <Search size={20} className="text-gray-400 cursor-pointer" />
              <ShoppingCart size={20} className="text-gray-400 cursor-pointer" />
              <User size={20} className="text-gray-400 cursor-pointer" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'product' ? (
          <div className="animate-in fade-in duration-500">
            {/* Hero */}
            <div className="bg-white rounded-3xl p-12 mb-12 flex items-center justify-between shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="max-w-2xl relative z-10">
                <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-6">
                  <Zap size={14} />
                  <span>AI-POWERED FOR DUKE STUDENTS</span>
                </div>
                <h1 className="text-6xl font-black leading-tight mb-6 tracking-tight">
                  Furniture shopping,<br /> 
                  <span className="text-blue-600">reimagined by AI.</span>
                </h1>
                <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                  Join 2,000+ Duke students buying and selling furniture with zero effort. 
                  Upload a photo, our AI handles the rest.
                </p>
                <div className="flex space-x-4">
                  <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black transition-colors">Start Shopping</button>
                  <button className="bg-white border-2 border-gray-200 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-colors">Sell an Item</button>
                </div>
              </div>
              <div className="hidden lg:block w-1/3 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />
                <div className="relative z-10 transform rotate-3">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000" alt="Sofa" className="rounded-3xl shadow-2xl border-8 border-white" />
                  <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg text-green-600">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Condition Score</p>
                      <p className="text-lg font-black text-gray-900">9.8/10 <span className="text-xs font-normal text-gray-500">(Verified by AI)</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Features Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-3xl text-white">
                <Zap className="mb-4 text-blue-200" />
                <h3 className="text-xl font-bold mb-2">Instant Pricing</h3>
                <p className="text-blue-100 text-sm">Our AI analyzes 22,000+ historical sales to suggest the perfect price for your furniture.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <Search className="mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Visual Discovery</h3>
                <p className="text-gray-500 text-sm">Upload a photo of your room, and we'll suggest furniture that matches your style and dimensions.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <ShieldCheck className="mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Zero-Trust Verification</h3>
                <p className="text-gray-500 text-sm">AI-driven fraud detection ensures every listing is authentic and matches its description.</p>
              </div>
            </div>

            {/* Marketplace Preview */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black tracking-tight">Trending Items <span className="text-gray-300 font-normal">at Duke</span></h2>
              <div className="flex space-x-2">
                {['All', 'Chairs', 'Tables', 'Sofas', 'Beds'].map(cat => (
                  <button key={cat} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${cat === 'All' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-600 hover:bg-gray-50'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Modern Velvet Sofa", price: "$450", cat: "Sofa", img: "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&q=80&w=500" },
                { name: "Nordic Coffee Table", price: "$120", cat: "Table", img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=500" },
                { name: "Ergonomic Office Chair", price: "$85", cat: "Chair", img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=500" },
                { name: "Queen Size Bed Frame", price: "$290", cat: "Bed", img: "https://images.unsplash.com/photo-1505693419148-403bb22b9ff1?auto=format&fit=crop&q=80&w=500" },
              ].map((item, i) => (
                <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-black text-blue-600 uppercase">Verified AI</div>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">{item.cat}</p>
                    <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xl font-black">{item.price}</span>
                      <button className="p-2 bg-gray-100 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom duration-500 max-w-4xl mx-auto py-12">
            {/* Pitch Deck Slides */}
            <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100 min-h-[500px] flex flex-col">
              {/* Slide Header */}
              <div className="bg-gray-900 px-10 py-6 text-white flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-[0.2em] mb-1">Slide {currentSlide + 1} of {slides.length}</p>
                  <h2 className="text-3xl font-black tracking-tight">{slides[currentSlide].title}</h2>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Presenter</p>
                  <p className="font-black text-xl text-white">{slides[currentSlide].presenter}</p>
                </div>
              </div>

              {/* Slide Body */}
              <div className="flex-grow p-12 bg-white flex flex-col justify-center">
                {slides[currentSlide].content}
              </div>

              {/* Slide Footer / Navigation */}
              <div className="px-10 py-6 bg-gray-50 border-t flex justify-between items-center">
                <div className="flex space-x-2">
                  {slides.map((_, i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`} />
                  ))}
                </div>
                <div className="flex space-x-4">
                  <button 
                    disabled={currentSlide === 0}
                    onClick={() => setCurrentSlide(prev => prev - 1)}
                    className="p-3 rounded-full border-2 border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-900 disabled:opacity-30 transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    disabled={currentSlide === slides.length - 1}
                    onClick={() => setCurrentSlide(prev => prev + 1)}
                    className="p-3 rounded-full bg-gray-900 text-white hover:bg-black transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </div>
            <p className="text-center mt-8 text-gray-400 text-sm font-medium">Use arrow keys or buttons to navigate the presentation.</p>
          </div>
        )}
      </main>

      {/* Stats Footer */}
      <footer className="bg-white border-t py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Active Listings</p>
            <p className="text-3xl font-black">22,065</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Active Users</p>
            <p className="text-3xl font-black">2,481</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Avg. Savings</p>
            <p className="text-3xl font-black">42%</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">AI Confidence</p>
            <p className="text-3xl font-black text-blue-600">99.4%</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

