
import { useState } from 'react';
import VideoForm from '@/components/VideoForm';
import ChannelForm from '@/components/ChannelForm';
import ApiKeyBanner from '@/components/ApiKeyBanner';
import { FileText, Download } from 'lucide-react';

/**
 * Main application page with tabs for video and channel scraping
 * 
 * @returns {JSX.Element} Main application page
 */
const Index = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'channel'>('video');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E7E8EA] to-[#C2B8BE] font-sans">
      {/* Header with updated colors and layout */}
      <header className="bg-gradient-to-r from-[#E34C4E] to-[#404059] text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <img src="/logo.png" alt="Macrocosmos Logo" className="h-10 w-10" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-white">YT Scraper</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ApiKeyBanner />

        {/* Introduction with updated colors */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-[#E34C4E]">
          <h2 className="text-xl font-bold text-[#404059] mb-3 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-[#E34C4E]" />
            Welcome to Macrocosmos YouTube Scraper
          </h2>
          <p className="text-[#404059] mb-4">
            This tool allows you to extract valuable data from YouTube videos and channels. Simply enter a YouTube URL or ID, 
            and our service will scrape the available information and present it in a structured format.
          </p>
          <div className="bg-[#E7E8EA] p-4 rounded-md border border-[#C2B8BE] flex items-start">
            <Download className="h-5 w-5 mr-2 text-[#404059] mt-1 flex-shrink-0" />
            <p className="text-[#404059] text-sm">
              <span className="font-medium">Important:</span> When scraping video content, the transcript is automatically 
              downloaded and saved as a PDF file for your convenience. You can use this for research, content analysis, or reference purposes.
            </p>
          </div>
        </div>

        {/* Tabs with updated colors */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="flex border-b border-[#C2B8BE]">
            <button
              onClick={() => setActiveTab('video')}
              className={`
                flex-1 py-4 px-6 font-medium text-sm focus:outline-none transition-all duration-300 relative
                ${activeTab === 'video'
                  ? 'text-[#E34C4E] bg-white'
                  : 'text-[#818595] hover:text-[#404059] bg-[#E7E8EA] hover:bg-[#C2B8BE]/30'}
              `}
              aria-current={activeTab === 'video' ? 'page' : undefined}
            >
              <span className="flex items-center justify-center">
                <svg className="h-5 w-5 mr-2" fill={activeTab === 'video' ? '#E34C4E' : '#818595'} viewBox="0 0 24 24">
                  <path d="M23 7v10c0 1.105-.895 2-2 2H3c-1.105 0-2-.895-2-2V7c0-1.105.895-2 2-2h18c1.105 0 2 .895 2 2zm-2 0l-9 5.5L3 7v10l9-5.5 9 5.5V7z"/>
                </svg>
                Video Scraper
              </span>
              {activeTab === 'video' && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#E34C4E]"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('channel')}
              className={`
                flex-1 py-4 px-6 font-medium text-sm focus:outline-none transition-all duration-300 relative
                ${activeTab === 'channel'
                  ? 'text-[#E34C4E] bg-white'
                  : 'text-[#818595] hover:text-[#404059] bg-[#E7E8EA] hover:bg-[#C2B8BE]/30'}
              `}
              aria-current={activeTab === 'channel' ? 'page' : undefined}
            >
              <span className="flex items-center justify-center">
                <svg className="h-5 w-5 mr-2" fill={activeTab === 'channel' ? '#E34C4E' : '#818595'} viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                </svg>
                Channel Scraper
              </span>
              {activeTab === 'channel' && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#E34C4E]"></span>
              )}
            </button>
          </div>

          {/* Content */}
          <div className="p-6 bg-white">
            {activeTab === 'video' ? <VideoForm /> : <ChannelForm />}
          </div>
        </div>

        {/* How to Use Section with updated colors */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-[#818595]">
          <h2 className="text-xl font-bold text-[#404059] mb-3">How to Use</h2>
          <ol className="list-decimal list-inside space-y-2 text-[#404059]">
            <li>Select either <strong>Video Scraper</strong> or <strong>Channel Scraper</strong> tab based on your needs.</li>
            <li>Enter a YouTube video URL (e.g., <code className="bg-[#E7E8EA] px-1 py-0.5 rounded text-sm">https://www.youtube.com/watch?v=dQw4w9WgXcQ</code>) or channel URL.</li>
            <li>Click the "Scrape" button and wait for the results to appear.</li>
            <li>View the structured data extracted from YouTube.</li>
            <li>For videos with transcripts, a PDF will be automatically downloaded.</li>
          </ol>
        </div>
      </main>

      {/* Footer with updated colors */}
      <footer className="bg-[#404059] text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#C2B8BE] text-sm">
            © {new Date().getFullYear()} Macrocosmos YouTube Scraper · All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
