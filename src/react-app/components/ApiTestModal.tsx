import { useState } from 'react';
import { X, Play, Copy, Check, Clock, Zap } from 'lucide-react';
import { Api } from '@/shared/types';

interface ApiTestModalProps {
  api: Api;
  isOpen: boolean;
  onClose: () => void;
}

export default function ApiTestModal({ api, isOpen, onClose }: ApiTestModalProps) {
  const [requestBody, setRequestBody] = useState(api.sample_request || '{}');
  const [response, setResponse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  

  if (!isOpen) return null;

  const handleTest = async () => {
    setIsLoading(true);
    setResponse(null);
    

    try {
      
      const res = await fetch('/api/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_id: api.id,
          request_body: requestBody
        })
      });
      
      const data = await res.json();
      setResponse(data);
      
    } catch (error) {
      setResponse({ error: 'Failed to test API' });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateCodeExample = () => {
    return `// JavaScript fetch example
fetch('${api.endpoint}', {
  method: '${api.method.toUpperCase()}',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(${requestBody})
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{api.name}</h2>
            <p className="text-gray-600 mt-1">{api.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Request Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Request</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request Body (JSON)
                </label>
                <textarea
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter JSON request body..."
                />
              </div>

              <button
                onClick={handleTest}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Testing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Test API
                  </>
                )}
              </button>
            </div>

            {/* Response Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Response</h3>
                {response && (
                  <div className="flex items-center gap-4 text-sm">
                    {response.response_time && (
                      <div className="flex items-center gap-1 text-green-600">
                        <Clock className="w-4 h-4" />
                        {response.response_time}ms
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-blue-600">
                      <Zap className="w-4 h-4" />
                      {response.status_code || 200}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="relative">
                <pre className="w-full h-32 p-3 border border-gray-300 rounded-lg bg-gray-50 text-sm overflow-auto font-mono">
                  {response ? JSON.stringify(response.response || response, null, 2) : 'Response will appear here...'}
                </pre>
                {response && (
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(response.response || response, null, 2))}
                    className="absolute top-2 right-2 p-1 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Code Example Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Code Example</h3>
              <button
                onClick={() => copyToClipboard(generateCodeExample())}
                className="flex items-center gap-2 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg text-sm overflow-x-auto font-mono">
              {generateCodeExample()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
