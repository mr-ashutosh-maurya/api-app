import { useState, useEffect } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import ApiCard from '@/react-app/components/ApiCard';
import ApiTestModal from '@/react-app/components/ApiTestModal';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { Api } from '@/shared/types';

export default function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Api[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApi, setSelectedApi] = useState<Api | null>(null);
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  const fetchFavorites = async () => {
    try {
      const response = await fetch('/api/users/favorites');
      if (response.ok) {
        const data = await response.json();
        setFavorites(data);
      }
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (apiId: number) => {
    try {
      const response = await fetch(`/api/users/favorites/${apiId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setFavorites(favorites.filter(api => api.id !== apiId));
      }
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  const handleApiTest = (api: Api) => {
    setSelectedApi(api);
    setIsTestModalOpen(true);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Sign In Required</h1>
            <p className="text-gray-600">Please sign in to view your favorite APIs.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Favorite APIs
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Keep track of your most-used APIs for quick access and testing.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading your favorites..." />
        ) : favorites.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              No Favorites Yet
            </h2>
            <p className="text-gray-600 mb-8">
              Start exploring APIs and add them to your favorites for quick access.
            </p>
            <a
              href="/categories"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Browse APIs
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {favorites.map((api) => (
              <div key={api.id} className="relative">
                <ApiCard
                  api={api}
                  onTest={() => handleApiTest(api)}
                />
                <button
                  onClick={() => removeFavorite(api.id)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm border border-gray-200 text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                  title="Remove from favorites"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* API Test Modal */}
        {selectedApi && (
          <ApiTestModal
            api={selectedApi}
            isOpen={isTestModalOpen}
            onClose={() => {
              setIsTestModalOpen(false);
              setSelectedApi(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
