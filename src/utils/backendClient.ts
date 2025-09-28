export type NormalizedMedia = {
  id: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail: string;
  timestamp?: number;
  caption?: string;
};

export function getApiBase(): string {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const env: any = (import.meta as any)?.env || {};
  // In browser, use relative path to hit the proxy
  if (typeof window !== 'undefined') {
    return '';
  }
  return env.VITE_API_BASE_URL || 'http://localhost:8788';
}

export function getProxiedUrl(mediaUrl: string): string {
  const base = getApiBase();
  return `${base}/api/proxy?url=${encodeURIComponent(mediaUrl)}`;
}

interface MediaItem {
  image_url?: string;
  display_url?: string;
  thumbnail_url?: string;
  image_versions2?: {
    candidates?: Array<{ url: string }>;
  };
  images?: Array<{ url: string }>;
  video_url?: string;
  video_versions?: Array<{ url: string }>;
  videos?: Array<{ url: string }>;
  id?: string;
  pk?: string;
  taken_at?: number;
  timestamp?: number;
  preview?: string;
  carousel_media?: MediaItem[];
  children?: MediaItem[];
  items?: MediaItem[];
}

function pickImage(item: MediaItem): string | null {
  return (
    item?.image_url ||
    item?.display_url ||
    item?.thumbnail_url ||
    item?.image_versions2?.candidates?.[0]?.url ||
    item?.images?.[0]?.url ||
    null
  );
}

function pickVideo(item: MediaItem): string | null {
  return (
    item?.video_url ||
    item?.video_versions?.[0]?.url ||
    item?.videos?.[0]?.url ||
    null
  );
}

function normalizeItem(raw: MediaItem, fallbackIdPrefix = 'media', index = 0): NormalizedMedia[] {
  const results: NormalizedMedia[] = [];

  // Flatten carousel if present
  const children = raw?.carousel_media || raw?.children || raw?.items;
  if (Array.isArray(children) && children.length > 0) {
    children.forEach((child: MediaItem, i: number) => {
      results.push(...normalizeItem(child, `${fallbackIdPrefix}_child`, i));
    });
    return results;
  }

  const id = String(raw?.id || raw?.pk || `${fallbackIdPrefix}_${index}`);
  const video = pickVideo(raw);
  const image = pickImage(raw);
  const type: 'photo' | 'video' = video ? 'video' : 'photo';
  const url = video || image || '';
  const thumbnail = image || raw?.preview || video || '';
  const timestamp = Number(raw?.taken_at || raw?.timestamp || Date.now());

  if (url) {
    results.push({ id, type, url, thumbnail, timestamp });
  }
  return results;
}

// Fetch Instagram stories via backend API
export async function fetchStoriesByUsername(username: string): Promise<NormalizedMedia[]> {
  try {
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    const response = await fetch(`${getApiBase()}/api/ig/stories?username=${encodeURIComponent(username)}`, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Backend API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Handle error responses
    if (data.error) {
      throw new Error(data.error);
    }

    // Extract stories from response
    const stories = data.stories || [];
    if (!Array.isArray(stories)) {
      throw new Error('Invalid response format: stories not found');
    }
    
    // Convert stories to NormalizedMedia format
    const normalizedStories = stories.map((story: any) => ({
      id: story.id,
      type: story.type || 'photo', // Default to photo if type is missing
      url: story.url,
      thumbnail: story.thumbnail || story.url, // Use url as fallback for thumbnail
      timestamp: story.timestamp || Date.now()
    })).filter(Boolean);
    
    return normalizedStories;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out - backend server may be slow or unresponsive');
    }
    throw error;
  }
}

// Fetch Instagram media by URL via backend API
export async function fetchMediaByUrl(url: string): Promise<NormalizedMedia[]> {
  try {
    console.log(`🔄 Fetching media from backend for URL: ${url}`);
    
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    const response = await fetch(`${getApiBase()}/api/ig/media?url=${encodeURIComponent(url)}`, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Backend API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('📦 Backend media response:', data);
    
    // Handle error responses
    if (data.error) {
      throw new Error(data.error);
    }

    // Extract media from response
    const media = data.media;
    if (!media) {
      throw new Error('Invalid response format: media not found');
    }

    console.log(`✅ Successfully fetched media from backend`);
    
    // Convert to NormalizedMedia format
    return [{
      id: media.id,
      type: media.type,
      url: media.url,
      thumbnail: media.thumbnail,
      timestamp: media.timestamp
    }].filter(Boolean);
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.error('❌ Backend media request timed out after 30 seconds');
      throw new Error('Request timed out - backend server may be slow or unresponsive');
    }
    console.error('❌ Backend media fetch error:', error);
    throw error;
  }
}