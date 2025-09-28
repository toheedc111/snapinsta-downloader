/**
 * Robust download utility for handling browser restrictions
 */

export interface DownloadResult {
  success: boolean;
  error?: string;
}

/**
 * Download a file from a URL with multiple fallback methods
 * @param url The URL to download from
 * @param filename The filename to save as
 * @returns Download result with success status and error message if failed
 */
export async function downloadFile(url: string, filename: string): Promise<DownloadResult> {
  console.log(`📥 Starting download for ${filename} from ${url}`);
  
  // Method 1: Fetch API with blob (most reliable)
  try {
    console.log('🔄 Attempting fetch-based download...');
    
    // Add a timeout to prevent hanging
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': '*/*'
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const blob = await response.blob();
    console.log('✅ Fetch successful, creating download link...');
    
    // Create object URL for the blob
    const blobUrl = window.URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.style.display = 'none';
    link.href = blobUrl;
    link.download = filename;
    
    // Add to document, click, and cleanup
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the blob URL after a short delay
    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl);
      console.log('🧹 Cleaned up blob URL');
    }, 1000);
    
    return { success: true };
  } catch (fetchError) {
    console.warn('⚠️ Fetch-based download failed:', fetchError);
    
    // Method 2: Direct link with target blank (fallback)
    try {
      console.log('🔄 Attempting direct link download...');
      const link = document.createElement('a');
      link.style.display = 'none';
      link.href = url;
      link.target = '_blank';
      link.download = filename;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      return { success: true };
    } catch (linkError) {
      console.warn('⚠️ Direct link download failed:', linkError);
      
      // Method 3: Open in new tab (last resort)
      try {
        console.log('🔄 Opening in new tab as last resort...');
        window.open(url, '_blank');
        return { success: true };
      } catch (openError) {
        console.error('❌ All download methods failed:', openError);
        return { 
          success: false, 
          error: `All download methods failed. ${openError instanceof Error ? openError.message : 'Unknown error'}`
        };
      }
    }
  }
}

/**
 * Download a blob as a file
 * @param blob The blob to download
 * @param filename The filename to save as
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.style.display = 'none';
  link.href = url;
  link.download = filename;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL object
  setTimeout(() => window.URL.revokeObjectURL(url), 1000);
}

/**
 * Check if browser supports download features
 * @returns True if download features are supported
 */
export function isDownloadSupported(): boolean {
  return !!(
    window.URL &&
    window.URL.createObjectURL &&
    document.createElement('a').download !== undefined
  );
}