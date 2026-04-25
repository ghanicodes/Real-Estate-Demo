import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart, Share, Phone, Mail, ChevronLeft, Check } from 'lucide-react';
import mockProperties from '../data/mockProperties.json';

const PropertyDetail = () => {
  const { id } = useParams();
  // Using mock data for UI representation
  const property = mockProperties.find(p => p.id === id) || mockProperties[0];

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">
      
      {/* Top Header / Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/listings" className="inline-flex items-center text-slate-500 hover:text-brand-600 font-medium transition-colors text-sm sm:text-base">
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to search results
          </Link>
          <div className="flex gap-2 sm:gap-3">
            <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all font-medium text-sm sm:text-base shadow-sm">
              <Share className="h-4 w-4" /> <span className="hidden sm:inline">Share</span>
            </button>
            <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all font-medium text-sm sm:text-base shadow-sm">
              <Heart className="h-4 w-4" /> <span className="hidden sm:inline">Save</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* 1. Image Gallery Section */}
        <div className="flex flex-col gap-4 mb-10">
          {/* Large Main Image */}
          <div className="w-full h-[300px] sm:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden relative shadow-sm border border-slate-200">
            <img 
              src={property.image} 
              alt={property.title} 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Thumbnail Images */}
          {property.images && property.images.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
              {property.images.map((img, idx) => (
                <div key={idx} className="h-20 sm:h-32 rounded-xl overflow-hidden cursor-pointer shadow-sm relative group border border-slate-200">
                  <img 
                    src={img} 
                    alt={`Thumbnail ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 7. Layout Structure (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column - Property Details */}
          <div className="lg:col-span-8">
            
            {/* Header Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-brand-50 text-brand-700 font-semibold text-sm rounded-full border border-brand-100">
                  {property.type}
                </span>
                <span className="flex items-center text-emerald-700 bg-emerald-50 px-3 py-1 font-semibold text-sm rounded-full border border-emerald-100">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 mr-2"></div>
                  Active
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
                {property.title}
              </h1>
              <div className="flex items-center text-slate-500 mb-6 text-lg">
                <MapPin className="h-5 w-5 mr-2 shrink-0 text-slate-400" />
                <span>{property.address}, {property.location}</span>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-brand-600">
                ${property.price.toLocaleString()}
              </div>
            </div>

            {/* 2. Property Info Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-shadow hover:shadow-md">
                <Bed className="h-7 w-7 sm:h-8 sm:w-8 text-brand-500 mb-2 sm:mb-3" />
                <span className="font-extrabold text-xl sm:text-2xl text-slate-900">{property.beds}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">Bedrooms</span>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-shadow hover:shadow-md">
                <Bath className="h-7 w-7 sm:h-8 sm:w-8 text-brand-500 mb-2 sm:mb-3" />
                <span className="font-extrabold text-xl sm:text-2xl text-slate-900">{property.baths}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">Bathrooms</span>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center transition-shadow hover:shadow-md">
                <Square className="h-7 w-7 sm:h-8 sm:w-8 text-brand-500 mb-2 sm:mb-3" />
                <span className="font-extrabold text-xl sm:text-2xl text-slate-900">{property.sqft?.toLocaleString()}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">Sq Ft</span>
              </div>
            </div>

            {/* 3. About Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">About this property</h2>
              <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed">
                <p className="whitespace-pre-line">{property.description}</p>
              </div>
            </div>

            {/* 4. Features & Amenities */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.features?.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-slate-700 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                    <div className="bg-brand-100 p-1 rounded-full mr-3 shrink-0">
                      <Check className="h-4 w-4 text-brand-600" />
                    </div>
                    <span className="font-medium text-[15px]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Location Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 mb-8 lg:mb-0">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Location</h2>
              {/* Map Container UI */}
              <div className="w-full h-[350px] sm:h-[400px] bg-slate-50 rounded-2xl overflow-hidden relative border border-slate-200 flex items-center justify-center">
                {/* Decorative map grid background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#94a3b8_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
                
                {/* Map Pin UI */}
                <div className="relative z-10 bg-white p-5 rounded-2xl shadow-lg border border-slate-100 text-center flex flex-col items-center transform transition-transform hover:-translate-y-1">
                  <div className="bg-brand-50 p-3 rounded-full mb-3">
                    <MapPin className="h-8 w-8 text-brand-600" />
                  </div>
                  <span className="font-bold text-slate-900 text-lg mb-1">Map View</span>
                  <span className="text-sm text-slate-500 max-w-[200px] truncate">{property.address}</span>
                  <button className="mt-4 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors w-full">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 6. Right Column - Contact Agent Sidebar */}
          <div className="lg:col-span-4 relative">
            {/* Sticky Card Container */}
            <div className="sticky top-24 bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6 pb-5 border-b border-slate-100 flex items-center">
                Contact Agent
              </h3>
              
              {/* Agent Info */}
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src={property.agent?.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80"} 
                  alt={property.agent?.name} 
                  className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-md bg-slate-100"
                />
                <div>
                  <h4 className="font-bold text-lg text-slate-900">{property.agent?.name || "John Doe"}</h4>
                  <p className="text-brand-600 font-semibold text-sm tracking-wide">Listing Agent</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3 mb-8">
                <a href={`tel:${property.agent?.phone}`} className="flex-1 flex justify-center items-center gap-2 bg-slate-50 text-slate-700 py-3 rounded-xl font-semibold border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm">
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a href="mailto:contact@eliteestate.com" className="flex-1 flex justify-center items-center gap-2 bg-slate-50 text-slate-700 py-3 rounded-xl font-semibold border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm">
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>

              {/* Contact Form */}
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all placeholder:text-slate-400 font-medium" 
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all placeholder:text-slate-400 font-medium" 
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all placeholder:text-slate-400 font-medium" 
                  />
                </div>
                <div>
                  <textarea 
                    rows="4" 
                    placeholder="I am interested in this property..." 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all resize-none placeholder:text-slate-400 font-medium"
                    defaultValue={`Hi, I'm interested in ${property.title}. Please contact me.`}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-brand-600/30 transition-all active:scale-[0.98] mt-2 flex justify-center items-center gap-2"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
