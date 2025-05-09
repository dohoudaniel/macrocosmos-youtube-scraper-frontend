
import { useState } from 'react';
import { scrapeVideo } from '../api';
import Spinner from './Spinner';
import ErrorAlert from './ErrorAlert';
import ResultCard from './ResultCard';

/**
 * Form component for scraping YouTube videos
 * 
 * Allows users to input a YouTube video URL or ID and view the scraped data
 * @returns {JSX.Element} Video scraping form component
 */
const VideoForm = () => {
  const [videoInput, setVideoInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset previous results and errors
    setResult(null);
    setError(null);
    
    // Validate input
    if (!videoInput.trim()) {
      setError('Please enter a YouTube video URL or ID');
      return;
    }
    
    // Start loading state
    setLoading(true);
    
    try {
      // Call API to scrape video data
      const response = await scrapeVideo(videoInput.trim());
      setResult(response.data);
    } catch (err: any) {
      // Handle errors from API or network
      console.error('Error scraping video:', err);
      const errorMessage = err.response?.data?.error || 
        err.message || 
        'An error occurred while scraping the video';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="mb-4">
          <label htmlFor="videoInput" className="block text-sm font-medium text-gray-700 mb-1">
            YouTube Video URL or ID
          </label>
          <div className="flex">
            <input
              id="videoInput"
              type="text"
              value={videoInput}
              onChange={(e) => setVideoInput(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-colors"
              disabled={loading}
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={loading}
            >
              Scrape Video
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Enter a full YouTube video URL or just the video ID
          </p>
        </div>
      </form>

      {error && <ErrorAlert message={error} onDismiss={() => setError(null)} />}
      
      {loading && <Spinner />}
      
      {!loading && result && (
        <ResultCard data={result} type="video" />
      )}
    </div>
  );
};

export default VideoForm;
