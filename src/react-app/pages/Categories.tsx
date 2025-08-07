import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import CategoryCard from '@/react-app/components/CategoryCard';
import ApiCard from '@/react-app/components/ApiCard';
import ApiTestModal from '@/react-app/components/ApiTestModal';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { useCategories, useApis } from '@/react-app/hooks/useApi';
import { Api } from '@/shared/types';

export default function Categories() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [selectedApi, setSelectedApi] = useState<Api | null>(null);
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);

  const { categories, loading: categoriesLoading } = useCategories();
  const { apis, loading: apisLoading } = useApis(selectedCategoryId);

  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);

  const handleApiTest = (api: Api) => {
    setSelectedApi(api);
    setIsTestModalOpen(true);
  };

  const handleBackToCategories = () => {
    setSelectedCategoryId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!selectedCategoryId ? (
          <div>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                API Categories
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated collection of APIs across different categories. 
                Each category contains popular and useful APIs for your projects.
              </p>
            </div>

            {categoriesLoading ? (
              <LoadingSpinner text="Loading categories..." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    onClick={() => setSelectedCategoryId(category.id)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={handleBackToCategories}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Categories
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {selectedCategory?.name} APIs
                </h1>
                <p className="text-gray-600 mt-1">{selectedCategory?.description}</p>
              </div>
            </div>

            {apisLoading ? (
              <LoadingSpinner text="Loading APIs..." />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {apis.map((api) => (
                  <ApiCard
                    key={api.id}
                    api={api}
                    onTest={() => handleApiTest(api)}
                  />
                ))}
              </div>
            )}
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
