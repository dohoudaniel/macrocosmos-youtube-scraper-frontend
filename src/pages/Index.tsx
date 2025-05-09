
import { useState } from 'react';
import VideoForm from '@/components/VideoForm';
import ChannelForm from '@/components/ChannelForm';
import ApiKeyBanner from '@/components/ApiKeyBanner';
import { Youtube, FileText, Download } from 'lucide-react';

/**
 * Main application page with tabs for video and channel scraping
 * 
 * @returns {JSX.Element} Main application page
 */
const Index = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'channel'>('video');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Youtube className="h-10 w-10 text-white" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold bg-clip-text text-white">Macrocosmos YouTube Scraper</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ApiKeyBanner />

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-red-500">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-red-500" />
            Welcome to Macrocosmos YouTube Scraper
          </h2>
          <p className="text-gray-700 mb-4">
            This tool allows you to extract valuable data from YouTube videos and channels. Simply enter a YouTube URL or ID, 
            and our service will scrape the available information and present it in a structured format.
          </p>
          <div className="bg-blue-50 p-4 rounded-md border border-blue-200 flex items-start">
            <Download className="h-5 w-5 mr-2 text-blue-600 mt-1 flex-shrink-0" />
            <p className="text-blue-800 text-sm">
              <span className="font-medium">Important:</span> When scraping video content, the transcript is automatically 
              downloaded and saved as a PDF file for your convenience. You can use this for research, content analysis, or reference purposes.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('video')}
              className={`
                flex-1 py-4 px-6 font-medium text-sm focus:outline-none transition-colors relative
                ${activeTab === 'video'
                  ? 'text-red-600 bg-white'
                  : 'text-gray-600 hover:text-gray-800 bg-gray-50 hover:bg-gray-100'}
              `}
              aria-current={activeTab === 'video' ? 'page' : undefined}
            >
              <span className="flex items-center justify-center">
                <Youtube className="h-5 w-5 mr-2" />
                Video Scraper
              </span>
              {activeTab === 'video' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('channel')}
              className={`
                flex-1 py-4 px-6 font-medium text-sm focus:outline-none transition-colors relative
                ${activeTab === 'channel'
                  ? 'text-red-600 bg-white'
                  : 'text-gray-600 hover:text-gray-800 bg-gray-50 hover:bg-gray-100'}
              `}
              aria-current={activeTab === 'channel' ? 'page' : undefined}
            >
              <span className="flex items-center justify-center">
                <Youtube className="h-5 w-5 mr-2" />
                Channel Scraper
              </span>
              {activeTab === 'channel' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600"></span>
              )}
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'video' ? <VideoForm /> : <ChannelForm />}
          </div>
        </div>

        {/* How to Use Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-yellow-500">
          <h2 className="text-xl font-bold text-gray-800 mb-3">How to Use</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Select either <strong>Video Scraper</strong> or <strong>Channel Scraper</strong> tab based on your needs.</li>
            <li>Enter a YouTube video URL (e.g., <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">https://www.youtube.com/watch?v=dQw4w9WgXcQ</code>) or channel URL.</li>
            <li>Click the "Scrape" button and wait for the results to appear.</li>
            <li>View the structured data extracted from YouTube.</li>
            <li>For videos with transcripts, a PDF will be automatically downloaded.</li>
          </ol>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-300 text-sm">
            © {new Date().getFullYear()} Macrocosmos YouTube Scraper · All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
