import { useState, useEffect } from 'react';
import { Activity, Clock, CheckCircle, XCircle, BarChart } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';

interface ApiCall {
  id: number;
  api_name: string;
  api_endpoint: string;
  status_code: number;
  response_time: number;
  called_at: string;
  request_body?: string;
}

interface UsageStats {
  total_calls: number;
  successful_calls: number;
  failed_calls: number;
  average_response_time: number;
  most_used_api: string;
}

export default function Usage() {
  const { user } = useAuth();
  const [apiCalls, setApiCalls] = useState<ApiCall[]>([]);
  const [stats, setStats] = useState<UsageStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUsageData();
    }
  }, [user]);

  const fetchUsageData = async () => {
    try {
      const [callsResponse, statsResponse] = await Promise.all([
        fetch('/api/users/api-calls'),
        fetch('/api/users/usage-stats')
      ]);
      
      if (callsResponse.ok && statsResponse.ok) {
        const callsData = await callsResponse.json();
        const statsData = await statsResponse.json();
        setApiCalls(callsData);
        setStats(statsData);
      }
    } catch (error) {
      console.error('Failed to fetch usage data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (statusCode: number) => {
    if (statusCode >= 200 && statusCode < 300) return 'text-green-600 bg-green-50';
    if (statusCode >= 400) return 'text-red-600 bg-red-50';
    return 'text-yellow-600 bg-yellow-50';
  };

  const getStatusIcon = (statusCode: number) => {
    if (statusCode >= 200 && statusCode < 300) return <CheckCircle className="w-4 h-4" />;
    if (statusCode >= 400) return <XCircle className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Sign In Required</h1>
            <p className="text-gray-600">Please sign in to view your API usage statistics.</p>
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
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Activity className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            API Usage Analytics
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your API usage, monitor performance, and optimize your integrations.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading usage data..." />
        ) : (
          <>
            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BarChart className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Calls</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.total_calls}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Successful</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.successful_calls}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Failed</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.failed_calls}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Avg Response</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.average_response_time}ms</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent API Calls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent API Calls</h2>
                <p className="text-gray-600 mt-1">Your latest API testing activity</p>
              </div>
              
              {apiCalls.length === 0 ? (
                <div className="p-12 text-center">
                  <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No API Calls Yet</h3>
                  <p className="text-gray-600 mb-6">Start testing APIs to see your usage analytics here.</p>
                  <a
                    href="/categories"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Start Testing APIs
                  </a>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {apiCalls.map((call) => (
                    <div key={call.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">{call.api_name}</h3>
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(call.status_code)}`}>
                              {getStatusIcon(call.status_code)}
                              {call.status_code}
                            </span>
                          </div>
                          <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {call.api_endpoint}
                          </code>
                        </div>
                        <div className="text-right text-sm text-gray-500">
                          <div className="font-medium">{call.response_time}ms</div>
                          <div>{formatDate(call.called_at)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
