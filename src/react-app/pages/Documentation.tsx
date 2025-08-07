import { Book, Code, Zap, Shield, Globe, ArrowRight } from 'lucide-react';

export default function Documentation() {
  const sections = [
    {
      title: 'Getting Started',
      description: 'Learn the basics of using DevAPIHub',
      icon: Zap,
      color: 'blue',
      items: [
        'Quick Start Guide',
        'Authentication',
        'Making Your First API Call',
        'Understanding Rate Limits'
      ]
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation and examples',
      icon: Code,
      color: 'green',
      items: [
        'Endpoint Documentation',
        'Request/Response Formats',
        'Error Codes',
        'SDKs and Libraries'
      ]
    },
    {
      title: 'Security',
      description: 'Best practices for secure API integration',
      icon: Shield,
      color: 'red',
      items: [
        'API Key Management',
        'OAuth 2.0 Flow',
        'Data Encryption',
        'Security Best Practices'
      ]
    },
    {
      title: 'Integration Guides',
      description: 'Step-by-step integration tutorials',
      icon: Globe,
      color: 'purple',
      items: [
        'JavaScript/Node.js',
        'Python',
        'PHP',
        'Webhooks'
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      red: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
      purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const codeExamples = [
    {
      title: 'JavaScript Fetch',
      language: 'javascript',
      code: `fetch('https://api.example.com/products/search', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    query: 'laptop',
    category: 'electronics',
    limit: 10
  })
})
.then(response => response.json())
.then(data => console.log(data))`
    },
    {
      title: 'Python Requests',
      language: 'python',
      code: `import requests

url = "https://api.example.com/products/search"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}
data = {
    "query": "laptop",
    "category": "electronics", 
    "limit": 10
}

response = requests.post(url, headers=headers, json=data)
print(response.json())`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Book className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Documentation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to integrate APIs seamlessly. From quick start guides 
            to advanced implementation patterns, we've got you covered.
          </p>
        </div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {sections.map((section) => (
            <div
              key={section.title}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${getColorClasses(section.color)} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {section.title}
                  </h3>
                  <p className="text-gray-600">
                    {section.description}
                  </p>
                </div>
              </div>
              
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors">
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Code Examples */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Code Examples
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {codeExamples.map((example) => (
              <div key={example.title}>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {example.title}
                </h3>
                <pre className="bg-gray-900 text-gray-100 rounded-xl p-6 overflow-x-auto text-sm font-mono leading-relaxed">
                  {example.code}
                </pre>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Explore our API categories and start building amazing applications today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Browse APIs
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              View Examples
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
