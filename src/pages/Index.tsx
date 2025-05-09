
import { useState } from 'react';
import VideoForm from '@/components/VideoForm';
import ChannelForm from '@/components/ChannelForm';
import ApiKeyBanner from '@/components/ApiKeyBanner';

/**
 * Main application page with tabs for video and channel scraping
 * 
 * @returns {JSX.Element} Main application page
 */
const Index = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'channel'>('video');

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">Macrocosmos YouTube Scraper</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ApiKeyBanner />

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('video')}
              className={`
                py-3 px-6 font-medium text-sm border-b-2 focus:outline-none transition-colors
                ${activeTab === 'video'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
              `}
              aria-current={activeTab === 'video' ? 'page' : undefined}
            >
              Video Scraper
            </button>
            <button
              onClick={() => setActiveTab('channel')}
              className={`
                py-3 px-6 font-medium text-sm border-b-2 focus:outline-none transition-colors
                ${activeTab === 'channel'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
              `}
              aria-current={activeTab === 'channel' ? 'page' : undefined}
            >
              Channel Scraper
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow p-6">
          {activeTab === 'video' ? <VideoForm /> : <ChannelForm />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Macrocosmos YouTube Scraper · <a href="https://github.com/yourusername/macrocosmos-youtube-scraper" className="text-blue-600 hover:text-blue-800">GitHub</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
