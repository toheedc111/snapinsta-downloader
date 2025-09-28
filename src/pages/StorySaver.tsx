import { useEffect, useState } from 'react';
import { Download, User, CheckSquare, Square, Loader2 } from 'lucide-react';
import SEOHead, { generatePageSEO } from '../components/SEOHead';
import { instagramStoryService, InstagramStory, InstagramProfile } from '../utils/instagramStoryService';

interface Story extends InstagramStory {
  selected: boolean;
}

export default function StorySaver() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [stories, setStories] = useState<Story[]>([]);
  const [profile, setProfile] = useState<InstagramProfile | null>(null);
  const [error, setError] = useState('');

  const handleLoadStories = async () => {
    if (!url.trim()) {
      setError('Please enter an Instagram username or URL');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Extract username from URL if needed
      let username = url;
      if (url.includes('instagram.com/')) {
        const match = url.match(/instagram\.com\/([^/?]+)/);
        if (match) {
          username = match[1];
        }
      }

      console.log('Fetching stories for username:', username);
      const result = await instagramStoryService.fetchStories(username);
      console.log('Fetch result:', result);
      
      if (result.success) {
        console.log('Stories fetched successfully:', result.stories);
        const storiesWithSelection = result.stories.map((story, index) => ({
          ...story,
          selected: false,
          id: story.id || `story_${index}`  // Ensure each story has an ID
        }));
        console.log('Stories with selection:', storiesWithSelection);
        setStories(storiesWithSelection);
        setProfile(result.profile);
        setError(`Successfully loaded ${storiesWithSelection.length} stories`);
      } else {
        console.log('Failed to fetch stories:', result.error);
        setError(result.error || 'Failed to fetch stories');
        setStories([]);
        setProfile(null);
      }
    } catch (err) {
      console.error('Error in handleLoadStories:', err);
      setError('An unexpected error occurred: ' + (err instanceof Error ? err.message : String(err)));
      setStories([]);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStorySelection = (id: string) => {
    setStories(stories.map(story => 
      story.id === id ? { ...story, selected: !story.selected } : story
    ));
  };

  const selectAll = () => {
    setStories(stories.map(story => ({ ...story, selected: true })));
  };

  const deselectAll = () => {
    setStories(stories.map(story => ({ ...story, selected: false })));
  };

  const handleBatchDownload = async () => {
    const selectedStories = stories.filter(story => story.selected);
    if (selectedStories.length === 0) {
      setError('Please select at least one story to download');
      return;
    }

    setIsLoading(true);
    try {
      const result = await instagramStoryService.downloadStoriesWithRetry(selectedStories, 'hd');
      if (result.success) {
        setError(`Successfully downloaded ${result.downloadedCount} stories`);
      } else {
        setError(result.errors.length > 0 ? `Download failed: ${result.errors[0]}` : 'Download failed');
      }
    } catch (err) {
      setError('Download failed');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedCount = stories.filter(story => story.selected).length;

  return (
    <>
      <SEOHead {...generatePageSEO.storySaver()} />
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-white mb-4">
                Instagram Story Downloader
              </h1>
              <p className="text-white/90 text-lg">
                Download Instagram stories for free
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Instagram Username or URL
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="Enter Instagram username or URL (e.g., natgeo or instagram.com/natgeo)"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    />
                    <User className="absolute right-3 top-3 text-gray-400 w-6 h-6" />
                  </div>
                </div>

                <button
                  onClick={handleLoadStories}
                  disabled={!url || isLoading}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Loading Stories...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      <span>Load Stories</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className={`rounded-lg p-4 mb-6 ${
                error.startsWith('Successfully') ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {error}
              </div>
            )}

            {profile && (
              <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={profile.profilePic}
                    alt={profile.fullName}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=default_avatar_profile&image_size=square';
                    }}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">@{profile.username}</h3>
                    <p className="text-gray-600">{profile.fullName}</p>
                  </div>
                </div>
              </div>
            )}

            {stories.length > 0 && (
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">
                    Stories ({stories.length})
                  </h3>
                  <div className="flex space-x-3">
                    <button
                      onClick={selectAll}
                      className="text-purple-600 hover:text-purple-800 font-medium"
                    >
                      Select All
                    </button>
                    <button
                      onClick={deselectAll}
                      className="text-gray-600 hover:text-gray-800 font-medium"
                    >
                      Deselect All
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                  {stories.map((story) => (
                    <div
                      key={story.id}
                      className={`relative cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                        story.selected ? 'ring-4 ring-purple-500' : 'hover:ring-2 hover:ring-purple-300'
                      }`}
                      onClick={() => toggleStorySelection(story.id)}
                    >
                      <img
                        src={story.thumbnail}
                        alt={`Story ${story.id}`}
                        className="w-full h-32 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram_story_thumbnail&image_size=square';
                        }}
                      />
                      <div className="absolute top-2 right-2">
                        {story.selected ? (
                          <CheckSquare className="w-6 h-6 text-purple-600 bg-white rounded shadow-sm" />
                        ) : (
                          <Square className="w-6 h-6 text-white bg-black/50 rounded shadow-sm" />
                        )}
                      </div>
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                          {story.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedCount > 0 && (
                  <button
                    onClick={handleBatchDownload}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Downloading...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5" />
                        <span>Download Selected ({selectedCount})</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}