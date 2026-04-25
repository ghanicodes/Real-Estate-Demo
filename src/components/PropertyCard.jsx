import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { useState } from 'react';

const PropertyCard = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Link to={`/property/${property.id}`}>
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full text-slate-800 shadow-sm">
            {property.type}
          </span>
          {property.featured && (
            <span className="bg-brand-600/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full text-white shadow-sm">
              Featured
            </span>
          )}
        </div>

        {/* Save Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            setIsSaved(!isSaved);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
        >
          <Heart className={`h-5 w-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <div className="mb-4">
          <div className="text-2xl font-bold text-slate-900 mb-1">
            ${property.price.toLocaleString()}
          </div>
          <Link to={`/property/${property.id}`}>
            <h3 className="font-semibold text-lg text-slate-800 line-clamp-1 hover:text-brand-600 transition-colors">
              {property.title}
            </h3>
          </Link>
          <div className="flex items-center text-slate-500 mt-2 text-sm">
            <MapPin className="h-4 w-4 mr-1 shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <Bed className="h-4 w-4 text-slate-400" />
            <span>{property.beds} <span className="hidden sm:inline">Beds</span></span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <Bath className="h-4 w-4 text-slate-400" />
            <span>{property.baths} <span className="hidden sm:inline">Baths</span></span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <Square className="h-4 w-4 text-slate-400" />
            <span>{property.sqft} <span className="hidden sm:inline">sqft</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
