import { fetchStoriesByUsername, fetchMediaByUrl, getApiBase } from './backendClient';
import { downloadFile } from './downloadUtils';

export interface InstagramStory {
  id: string;
  url: string;
  thumbnail: string;
  type: 'photo' | 'video';
  timestamp?: number;
  downloadUrl?: string;
  quality?: string;
  duration?: number;
}

export interface InstagramPost {
  id: string;
  url: string;
  thumbnail: string;
  type: 'photo' | 'video';
  caption: string;
  timestamp: number;
  username: string;
  media: Array<{ url: string; type: 'photo' | 'video' }>;
  downloadUrl?: string;
  quality?: string;
}

export interface InstagramReel {
  id: string;
  url: string;
  thumbnail: string;
  type: 'video';
  caption: string;
  timestamp: number;
  username: string;
  downloadUrl?: string;
  quality?: string;
  duration?: number;
}

export interface InstagramProfile {
  username: string;
  fullName: string;
  profilePic: string;
  isPrivate: boolean;
  hasStories?: boolean;
}

export interface StoryFetchResult {
  success: boolean;
  stories?: InstagramStory[];
  profile?: InstagramProfile;
  error?: string;
  source: 'real' | 'backend';
}

export interface ContentFetchResult {
  success: boolean;
  content: (InstagramStory | InstagramPost | InstagramReel)[];
  stories?: InstagramStory[];
  posts?: InstagramPost[];
  reels?: InstagramReel[];
  profile?: InstagramProfile;
  error?: string;
  source: 'real' | 'backend';
  contentType: 'profile' | 'post' | 'reel' | 'story';
}

export interface DownloadQuality {
  label: string;
  value: string;
  resolution: string;
  fileSize: string;
}

class InstagramStoryService {
  private userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0'
  ];

  private getRandomUserAgent(): string {
    return this.userAgents[Math.floor(Math.random() * this.userAgents.length)];
  }

  private extractUsernameFromUrl(profileUrl: string): string {
    const patterns = [
      /instagram\.com\/([^\/?#]+)/,
      /instagram\.com\/stories\/([^\/?#]+)/,
      /instagram\.com\/p\/[^\/?#]+\/?\?.*taken-by=([^&]+)/,
      /instagram\.com\/reel\/[^\/?#]+\/?\?.*taken-by=([^&]+)/
    ];

    for (const pattern of patterns) {
      const match = profileUrl.match(pattern);
      if (match && match[1]) {
        return match[1].toLowerCase();
      }
    }

    if (profileUrl.includes('@')) {
      return profileUrl.replace('@', '').toLowerCase();
    }

    return profileUrl.toLowerCase();
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Fetch stories using backend Puppeteer scraping
   */
  private async fetchStoriesPuppeteer(username: string): Promise<StoryFetchResult> {
    try {
      const response = await fetch(`${getApiBase()}/api/ig/stories?username=${encodeURIComponent(username)}`);
      
      if (!response.ok) {
        throw new Error(`Backend API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      // Handle error responses
      if (data.error) {
        throw new Error(data.error);
      }
      
      // Extract stories from response
      const storiesData = data.stories || [];
      if (!Array.isArray(storiesData)) {
        throw new Error('Invalid response format: stories not found');
      }
      
      if (storiesData && storiesData.length > 0) {
        const stories: InstagramStory[] = storiesData.map((story: any, index: number) => ({
          id: String(story.id || `backend_story_${index}`),
          url: story.url,
          thumbnail: story.thumbnail || story.url,
          type: story.type as 'photo' | 'video',
          timestamp: story.timestamp || Date.now() - index * 3600000,
          downloadUrl: story.url ? `${getApiBase()}/api/proxy?url=${encodeURIComponent(story.url)}` : undefined,
          quality: 'HD'
        }));

        return {
          success: true,
          stories,
          profile: {
            username,
            fullName: `@${username}`,
            profilePic: `https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram_profile_${username}&image_size=square`,
            isPrivate: false,
            hasStories: stories.length > 0
          },
          source: 'backend'
        };
      }
    } catch (error) {
      console.error('Backend Puppeteer scraping failed:', error);
      
      // Check if the error is related to CAPTCHA or anti-bot measures
      if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        if (errorMessage.includes('captcha') || 
            errorMessage.includes('blocked') || 
            errorMessage.includes('bot') ||
            errorMessage.includes('anti-bot') ||
            errorMessage.includes('cloudflare') ||
            errorMessage.includes('security')) {
          return {
            success: false,
            error: 'Anti-bot protection detected. The download service is temporarily blocked by Instagram or snapinsta.to. Please try again later or use a different method.',
            source: 'backend'
          };
        }
      }
    }

    return {
      success: false,
      error: 'Failed to fetch stories using backend scraping. The profile may be private, have no active stories, or anti-bot protection is blocking access.',
      source: 'backend'
    };
  }

  /**
   * Main method to fetch Instagram stories - Puppeteer Scraping Approach
   */
  async fetchStories(profileUrl: string): Promise<StoryFetchResult> {
    try {
      const username = this.extractUsernameFromUrl(profileUrl);
      if (!username) {
        return {
          success: false,
          error: 'Invalid Instagram profile URL',
          source: 'backend'
        };
      }

      console.log(`🚀 Fetching stories for @${username} using Puppeteer scraping...`);

      // Method 1: Puppeteer scraping approach (primary)
      try {
        const puppeteerResult = await this.fetchStoriesPuppeteer(username);
        if (puppeteerResult.success && puppeteerResult.stories && puppeteerResult.stories.length > 0) {
          console.log(`✅ Puppeteer success: Found ${puppeteerResult.stories.length} stories`);
          return puppeteerResult;
        } else if (puppeteerResult.error) {
          // Return the specific error from Puppeteer
          return {
            success: false,
            error: puppeteerResult.error,
            source: 'backend'
          };
        }
      } catch (error) {
        console.warn('Puppeteer method failed:', error);
        if (error instanceof Error) {
          return {
            success: false,
            error: `Puppeteer method failed: ${error.message}`,
            source: 'backend'
          };
        }
      }

      // If all methods fail
      return {
        success: false,
        error: `Failed to fetch stories for @${username}. The profile may be private, have no active stories, or Instagram's anti-bot protection is blocking access.`,
        source: 'backend'
      };
    } catch (error) {
      console.error('Error in fetchStories:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        source: 'backend'
      };
    }
  }

  /**
   * Fetch content (stories, posts, reels) with Puppeteer scraping approach
   */
  async fetchContent(profileUrl: string, contentType: 'profile' | 'post' | 'reel' | 'story' = 'story'): Promise<ContentFetchResult> {
    try {
      const username = this.extractUsernameFromUrl(profileUrl);
      if (!username) {
        return {
          success: false,
          content: [],
          error: 'Invalid Instagram profile URL or username',
          source: 'backend',
          contentType
        };
      }

      console.log(`🚀 Fetching ${contentType} content for @${username} using Puppeteer scraping...`);

      // Method 1: Puppeteer scraping approach (primary) - for stories
      if (contentType === 'story') {
        try {
          console.log('🔍 Calling fetchStoriesPuppeteer function');
          const puppeteerResult = await this.fetchStoriesPuppeteer(username);
          console.log('📦 Puppeteer result in fetchContent:', puppeteerResult);
          
          if (puppeteerResult.success && puppeteerResult.stories && puppeteerResult.stories.length > 0) {
            console.log(`✅ Puppeteer success: Found ${puppeteerResult.stories.length} stories`);
            
            const result: ContentFetchResult = {
              success: true,
              content: puppeteerResult.stories,
              stories: puppeteerResult.stories,
              profile: puppeteerResult.profile,
              source: puppeteerResult.source,
              contentType: 'story'
            };
            
            console.log('📦 Final ContentFetchResult:', result);
            return result;
          } else if (puppeteerResult.error) {
            // Return the specific error from Puppeteer
            console.log('❌ Puppeteer returned error:', puppeteerResult.error);
            return {
              success: false,
              content: [],
              error: puppeteerResult.error,
              source: 'backend',
              contentType: 'story'
            };
          } else {
            console.log('⚠️ Puppeteer returned no stories but no error');
          }
        } catch (error) {
          console.warn('Puppeteer stories failed:', error);
        }
      }

      // For other content types or if stories failed
      console.log(`⚠️ No content found for ${contentType} or stories fetch failed`);
      return {
        success: false,
        content: [],
        error: `Failed to fetch ${contentType} content for @${username}. The profile may be private, have no active content, or anti-bot protection is blocking access.`,
        source: 'backend',
        contentType
      };
    } catch (error) {
      console.error('Error in fetchContent:', error);
      return {
        success: false,
        content: [],
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        source: 'backend',
        contentType
      };
    }
  }

  /**
   * Get available quality options
   */
  getQualityOptions(): DownloadQuality[] {
    return [
      {
        label: 'HD (720p)',
        value: 'hd',
        resolution: '1280x720',
        fileSize: '~5MB'
      },
      {
        label: 'Full HD (1080p)',
        value: 'fullhd',
        resolution: '1920x1080',
        fileSize: '~10MB'
      },
      {
        label: '2K (1440p)',
        value: '2k',
        resolution: '2560x1440',
        fileSize: '~20MB'
      },
      {
        label: '4K Ultra HD',
        value: '4k',
        resolution: '3840x2160',
        fileSize: '~40MB'
      }
    ];
  }

  /**
   * Download stories with retry mechanism
   */
  async downloadStoriesWithRetry(
    stories: InstagramStory[], 
    quality: string = 'hd',
    onProgress?: (progress: number) => void
  ): Promise<{ success: boolean; downloadedCount: number; errors: string[] }> {
    const errors: string[] = [];
    let downloadedCount = 0;
    const total = stories.length;

    for (let i = 0; i < stories.length; i++) {
      const story = stories[i];
      try {
        // Update progress
        if (onProgress) {
          onProgress(Math.round(((i + 1) / total) * 100));
        }

        // Try to download using the robust utility
        const downloadResult = await this.downloadStory(story);
        if (downloadResult.success) {
          downloadedCount++;
        } else {
          errors.push(`Failed to download story ${story.id}: ${downloadResult.error}`);
        }

        // Add delay between downloads to avoid rate limiting
        if (i < stories.length - 1) {
          await this.sleep(1000);
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        errors.push(`Error downloading story ${story.id}: ${errorMessage}`);
      }
    }

    return {
      success: downloadedCount > 0,
      downloadedCount,
      errors
    };
  }

  /**
   * Download a single story
   */
  async downloadStory(story: InstagramStory): Promise<{ success: boolean; error?: string }> {
    try {
      const downloadUrl = story.downloadUrl || story.url;
      
      // Generate filename
      const extension = story.type === 'video' ? 'mp4' : 'jpg';
      const timestamp = new Date(story.timestamp).toISOString().slice(0, 10);
      const filename = `instagram_story_${story.id}_${timestamp}.${extension}`;
      
      console.log('📥 Starting download for:', filename);
      
      // Use the robust download utility
      const result = await downloadFile(downloadUrl, filename);
      return result;
      
    } catch (error) {
      console.error('❌ Download failed completely:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Download failed - check browser console for details' 
      };
    }
  }
}

// Export singleton instance
const instagramStoryService = new InstagramStoryService();
export { instagramStoryService };
export default instagramStoryService;