import { Link } from 'react-router-dom';
import { Search, Home as HomeIcon, MapPin, Building, Key } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import mockProperties from '../data/mockProperties.json';

const Home = () => {
  const featuredProperties = mockProperties.filter(p => p.featured).slice(0, 3);

  const categories = [
    { name: 'Houses', icon: HomeIcon, count: '120+' },
    { name: 'Apartments', icon: Building, count: '85+' },
    { name: 'Plots', icon: MapPin, count: '45+' },
    { name: 'Commercial', icon: Key, count: '30+' }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Find Your Dream Home with <span className="text-brand-400">EliteEstate</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Discover the perfect property that matches your lifestyle. We have the most comprehensive real estate listings in the area.
          </p>

          {/* Search Bar UI */}
          <div className="bg-white p-2 rounded-full md:rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 max-w-4xl mx-auto border-4 border-white/20">
            <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl md:rounded-l-xl md:rounded-r-none border border-slate-100">
              <Search className="h-5 w-5 text-slate-400 mr-3 shrink-0" />
              <input 
                type="text" 
                placeholder="Search by location, neighborhood, or city..." 
                className="w-full bg-transparent border-none outline-none text-slate-700 placeholder:text-slate-400"
              />
            </div>
            <div className="hidden md:flex flex-1 items-center px-4 py-3 bg-slate-50 border-y border-slate-100">
              <Building className="h-5 w-5 text-slate-400 mr-3 shrink-0" />
              <select className="w-full bg-transparent border-none outline-none text-slate-700 appearance-none">
                <option value="">Property Type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="plot">Plot</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <button className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 md:py-3 rounded-xl md:rounded-r-xl transition-colors md:ml-0 m-2 mt-0 md:m-0">
              Search Properties
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore by Category</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Browse properties based on your preferred type. We have something for everyone.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link 
                  key={category.name}
                  to={`/listings?type=${category.name}`}
                  className="group block p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50 transition-all text-center"
                >
                  <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-brand-600" />
                  </div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-1">{category.name}</h3>
                  <p className="text-slate-500 text-sm">{category.count} Properties</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Listings</h2>
              <p className="text-slate-600 max-w-2xl">Handpicked premium properties that stand out from the rest.</p>
            </div>
            <Link 
              to="/listings" 
              className="hidden sm:inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 hover:underline"
            >
              View all listings &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link 
              to="/listings" 
              className="inline-flex border border-slate-300 bg-white px-6 py-3 rounded-lg font-semibold text-slate-700 hover:bg-slate-50"
            >
              View all listings
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-brand-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to list your property?</h2>
          <p className="text-xl text-brand-100 mb-10">Join thousands of sellers and agents who are already using EliteEstate to reach more buyers.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="bg-white text-brand-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg">
              Become an Agent
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
