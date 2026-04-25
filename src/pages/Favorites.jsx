import PropertyCard from '../components/PropertyCard';
import mockProperties from '../data/mockProperties.json';
import { Heart } from 'lucide-react';

const Favorites = () => {
  // Simulating saved properties by just taking the first 2
  const savedProperties = mockProperties.slice(0, 2);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Saved Properties</h1>
          <p className="text-slate-500 mt-2">You have {savedProperties.length} properties in your wishlist.</p>
        </div>

        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <Heart className="h-8 w-8 text-slate-400" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">No saved properties yet</h2>
            <p className="text-slate-500 max-w-md mx-auto mb-6">Start exploring our listings and save your favorite properties to view them later.</p>
            <a href="/listings" className="inline-flex bg-brand-600 hover:bg-brand-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
              Explore Listings
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
