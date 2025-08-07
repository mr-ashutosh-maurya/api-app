import { useState } from 'react';
import { ArrowLeft, Zap, Shield, Code, Globe, Play, Users, Star, Activity, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import CategoryCard from '@/react-app/components/CategoryCard';
import ApiCard from '@/react-app/components/ApiCard';
import ApiTestModal from '@/react-app/components/ApiTestModal';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { useCategories, useApis } from '@/react-app/hooks/useApi';
import { Api } from '@/shared/types';

export default function Home() {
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

  const features = [
    {
      icon: Zap,
      title: 'Instant API Testing',
      description: 'Test any API endpoint instantly with our interactive testing interface. No setup required.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Code,
      title: 'Code Examples',
      description: 'Get ready-to-use code examples in multiple programming languages for quick integration.',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with reliable uptime and comprehensive error handling.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Activity,
      title: 'Usage Analytics',
      description: 'Track your API usage, monitor performance, and get detailed insights about your integrations.',
      color: 'from-blue-400 to-indigo-500'
    }
  ];

  const stats = [
    { number: '500+', label: 'APIs Available', icon: Globe },
    { number: '10k+', label: 'Developers', icon: Users },
    { number: '99.9%', label: 'Uptime', icon: TrendingUp },
    { number: '24/7', label: 'Support', icon: CheckCircle }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Lead Developer at TechCorp',
      content: 'DevAPIHub saved us weeks of integration time. The testing interface and code examples are invaluable.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Startup Founder',
      content: 'Amazing platform! The variety of APIs and the ease of testing made our MVP development super fast.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Emily Johnson',
      role: 'Full Stack Developer',
      content: 'The documentation and code examples are top-notch. I recommend DevAPIHub to all my developer friends.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      {!selectedCategoryId && (
        <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 to-transparent"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <div className="mb-8">
                <div className="inline-block p-4 bg-white/10 rounded-full backdrop-blur-sm mb-6">
                  <Code className="w-12 h-12 text-white" />
                </div>
                <h1 className="text-6xl font-bold mb-6 leading-tight">
                  API Integration
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                    Made Simple
                  </span>
                </h1>
                <p className="text-xl text-blue-100 mb-10 max-w-4xl mx-auto leading-relaxed">
                  Discover, test, and integrate APIs effortlessly with our comprehensive platform. 
                  From real-time testing to detailed analytics, we provide everything developers need 
                  to build amazing applications faster.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-12 text-sm mb-12">
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Zap className="w-5 h-5 text-yellow-300" />
                  <span>Instant Testing</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Code className="w-5 h-5 text-green-300" />
                  <span>Code Examples</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Shield className="w-5 h-5 text-blue-300" />
                  <span>Secure & Reliable</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Globe className="w-5 h-5 text-purple-300" />
                  <span>500+ APIs</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  to="/categories"
                  className="group flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-300 font-semibold shadow-2xl hover:shadow-3xl hover:-translate-y-1"
                >
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Explore APIs
                </Link>
                <Link
                  to="/documentation"
                  className="group flex items-center gap-3 px-8 py-4 border-2 border-white/30 text-white rounded-xl hover:bg-white/10 transition-all duration-300 font-semibold backdrop-blur-sm"
                >
                  View Documentation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {!selectedCategoryId ? (
          <>
            {/* Stats Section */}
            <div className="bg-white py-16 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex items-center justify-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <stat.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                      <div className="text-gray-600 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="py-20 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">
                    Everything You Need for API Integration
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Our platform provides all the tools and resources you need to integrate APIs 
                    quickly and efficiently, from testing to production deployment.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {features.map((feature, index) => (
                    <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200">
                      <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-300"></div>
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl shadow-lg mb-6`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* API Categories Section */}
            <div className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">
                    Explore API Categories
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Discover our curated collection of APIs across different categories. 
                    Each category contains popular and battle-tested APIs for your projects.
                  </p>
                </div>

                {categoriesLoading ? (
                  <LoadingSpinner text="Loading categories..." />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            </div>

            {/* Testimonials Section */}
            <div className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold mb-6">
                    Trusted by Developers Worldwide
                  </h2>
                  <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Join thousands of developers who rely on DevAPIHub to power their applications
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                      <div className="flex items-center mb-6">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full mr-4"
                        />
                        <div>
                          <h4 className="font-semibold text-white">{testimonial.name}</h4>
                          <p className="text-gray-300 text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                      <p className="text-gray-100 italic leading-relaxed">"{testimonial.content}"</p>
                      <div className="flex text-yellow-400 mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold mb-6">
                  Ready to Start Building?
                </h2>
                <p className="text-xl text-blue-100 mb-10">
                  Get access to hundreds of APIs and start building your next amazing project today. 
                  No credit card required to get started.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <Link
                    to="/categories"
                    className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-colors font-semibold shadow-lg"
                  >
                    Start Exploring APIs
                  </Link>
                  <Link
                    to="/documentation"
                    className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-colors font-semibold"
                  >
                    Read Documentation
                  </Link>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={handleBackToCategories}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Categories
              </button>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {selectedCategory?.name} APIs
                </h2>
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
      </main>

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
  );
}
