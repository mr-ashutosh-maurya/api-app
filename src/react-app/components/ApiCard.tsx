import { useState } from 'react';
import { Play, Code, Heart } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import { Api } from '@/shared/types';

interface ApiCardProps {
  api: Api;
  onTest: () => void;
}

export default function ApiCard({ api, onTest }: ApiCardProps) {
  const { user } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);
  const getMethodColor = (method: string) => {
    switch (method.toUpperCase()) {
      case 'GET': return 'bg-green-100 text-green-800 border-green-200';
      case 'POST': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'PUT': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'DELETE': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const toggleFavorite = async () => {
    if (!user || isTogglingFavorite) return;
    
    setIsTogglingFavorite(true);
    try {
      const method = isFavorited ? 'DELETE' : 'POST';
      const response = await fetch(`/api/users/favorites/${api.id}`, { method });
      
      if (response.ok) {
        setIsFavorited(!isFavorited);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    } finally {
      setIsTogglingFavorite(false);
    }
  };

  return (
    <div className="group bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-md">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{api.name}</h3>
              <span className={`px-2 py-1 text-xs font-medium rounded border ${getMethodColor(api.method)}`}>
                {api.method.toUpperCase()}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-3">{api.description}</p>
            <code className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded font-mono">
              {api.endpoint}
            </code>
          </div>
          {user && (
            <button
              onClick={toggleFavorite}
              disabled={isTogglingFavorite}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isFavorited
                  ? 'text-red-500 hover:text-red-600 hover:bg-red-50'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              } ${isTogglingFavorite ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onTest}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            <Play className="w-4 h-4" />
            Test API
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
            <Code className="w-4 h-4" />
            Code Example
          </button>
        </div>
      </div>
    </div>
  );
}
