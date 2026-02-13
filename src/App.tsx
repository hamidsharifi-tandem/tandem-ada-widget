import React, { useEffect } from 'react';
import { Widget } from './components/Widget';
import { WidgetProvider } from './context/WidgetContext';
import { Code, CheckCircle, Copy, ExternalLink, Palette, Globe2, BookOpen, Settings2 } from 'lucide-react';

function App() {
  useEffect(() => {
    document.title = 'Tandem ADA — Accessibility Widget';
  }, []);

  const copyInstallCode = () => {
    navigator.clipboard.writeText('<script src="https://assets.tandem78.com/ada/Tandem-Accessibility-Widget-master/dist/tandem.min.js" defer></script>');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col font-brother">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <svg className="h-6 w-auto" viewBox="0 0 211.09 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.63,6.16v22.69h-5.92V6.16H0V1.21h21.39v4.95h-7.76ZM29.48,19.84c1.16-2.61,2.61-6.3,3.42-8.22.85,2.42,2.08,5.35,3.34,8.22h-6.76ZM19.34,28.89h6.18l2.14-4.88h10.32l2.24,4.88h6.18L32.97.79h-.24l-13.4,28.1ZM87.31,6.16c5.99,0,9.49,3.88,9.49,8.87s-3.5,8.87-9.4,8.87h-2.88V6.16h2.79ZM87.48,28.89c9.36,0,15.24-5.76,15.24-13.86s-5.91-13.82-15.31-13.82h-8.84v27.68h8.91ZM126.5,28.86v-4.95h-12.44v-6.68h10.06v-4.76h-10.06v-6.3h11.16V1.21h-17.06v27.65h18.35ZM152.09,13.22l-7.62,7.64-7.66-7.64v15.55h-5.65V.71h.12l13.17,13.1,13.17-13.1h.12v28.06h-5.65v-15.55ZM72.62,19.44V1.21h-5.84v12.4l5.84,5.83ZM49.65,10.56v18.3h5.8v-12.5l-5.8-5.8Z" fill="#003B5C"/>
              <path d="M49.65 0V7.04L72.62 30V22.96L49.65 0Z" fill="#ED8B00"/>
              <path d="M208.88,28.79c1.4,0,2.21-.64,2.21-1.71s-.64-1.43-1.68-1.84c-.81-.31-1.13-.55-1.13-.9s.4-.62,1.01-.62c.51,0,1.01.13,1.46.36v-1.17c-.49-.2-1.02-.3-1.55-.3-1.28,0-2.14.67-2.14,1.73s.61,1.48,1.66,1.85c.81.3,1.17.5,1.17.9s-.26.46-.72.53c-.17.02-.35.02-.52,0-.52-.04-1.03-.19-1.5-.43v1.25c.56.23,1.16.34,1.77.33" fill="#658D1B"/>
            </svg>
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-16">
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-[#003B5C] to-[#658D1B] font-brother">
              Accessibility Widget Demo
            </h1>
            <p className="mt-6 text-xl text-gray-600">
              Experience our comprehensive accessibility solution designed to make your website more inclusive and user-friendly for everyone.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#003B5C]/10 rounded-lg flex items-center justify-center mb-4">
                <Globe2 className="w-6 h-6 text-[#003B5C]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Multilingual Support</h3>
              <p className="text-gray-600">Available in English, Spanish, and French with more languages coming soon.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#003B5C]/10 rounded-lg flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-[#003B5C]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Visual Adjustments</h3>
              <p className="text-gray-600">Multiple color filters and contrast modes for various visual needs.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#003B5C]/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-[#003B5C]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Reading Tools</h3>
              <p className="text-gray-600">Content highlighting and reading guide for improved comprehension.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#003B5C]/10 rounded-lg flex items-center justify-center mb-4">
                <Settings2 className="w-6 h-6 text-[#003B5C]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customizable</h3>
              <p className="text-gray-600">Fully configurable widget with persistent user preferences.</p>
            </div>
          </div>

          {/* Installation Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                <Code className="w-7 h-7 text-[#003B5C]" />
                Quick Installation
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Add the Script</h3>
                  <p className="text-gray-600 mb-4">
                    Include the following script tag in your HTML file's <code className="bg-gray-100 px-2 py-1 rounded text-sm">&lt;head&gt;</code> or <code className="bg-gray-100 px-2 py-1 rounded text-sm">&lt;body&gt;</code> section:
                  </p>
                  
                  <div className="relative">
                    <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                      <code className="text-gray-200 font-mono text-sm">
                        &lt;script src="https://assets.tandem78.com/ada/Tandem-Accessibility-Widget-master/dist/tandem.min.js" defer&gt;&lt;/script&gt;
                      </code>
                    </div>
                    <button
                      onClick={copyInstallCode}
                      className="absolute top-3 right-3 p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/10"
                      aria-label="Copy installation code"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Initialize with Configuration (Optional)</h3>
                  <p className="text-gray-600 mb-4">
                    Customize the widget's behavior by initializing it with a configuration object:
                  </p>
                  
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <code className="text-gray-200 font-mono text-sm whitespace-pre">
{`window.tandemADA.init({
  position: 'bottom-right',  // Widget position
  locale: 'en',             // Default language
  triggerColor: '#003B5C',  // Custom color
  theme: {
    primaryColor: '#003B5C',
    textColor: '#1F2937',
    backgroundColor: '#FFFFFF'
  }
});`}
                    </code>
                  </div>
                </div>

                {/* Styling Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Customize Appearance</h3>
                  <p className="text-gray-600 mb-4">
                    The widget supports extensive styling options through its configuration:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <h4 className="font-medium text-gray-900 mb-2">Position Options</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>top-left</li>
                        <li>top-right</li>
                        <li>bottom-left</li>
                        <li>bottom-right (default)</li>
                        <li>center</li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <h4 className="font-medium text-gray-900 mb-2">Trigger Sizes</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>small: 32px</li>
                        <li>medium: 48px (default)</li>
                        <li>large: 64px</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <code className="text-gray-200 font-mono text-sm whitespace-pre">
{`window.tandemADA.init({
  position: 'bottom-right',
  triggerSize: 'medium',
  mobile: {
    position: 'center',
    triggerSize: 'large'
  },
  theme: {
    primaryColor: '#003B5C',
    textColor: '#1F2937',
    backgroundColor: '#FFFFFF',
    borderRadius: '8px',
    shadow: 'lg'
  }
});`}
                    </code>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="text-gray-700 font-medium">Ready to Use!</p>
                  <p className="text-sm text-gray-600">
                    The widget will automatically appear on your website. Users can access accessibility features by clicking the icon, and their preferences will be saved automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Documentation Link */}
          <div className="text-center">
            <a
              href="https://github.com/tandem78/Tandem-Accessibility-Widget"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#003B5C] hover:text-[#002E4A] font-medium transition-colors bg-white px-6 py-3 rounded-lg shadow-sm hover:shadow-md border border-gray-200"
            >
              View Full Documentation
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>
      
      <WidgetProvider>
        <Widget />
      </WidgetProvider>
    </div>
  );
}

export default App;