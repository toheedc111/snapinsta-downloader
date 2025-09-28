/**
 * Backend URL parser utility for Instagram URLs
 * This is the Node.js/CommonJS version of the frontend URL parser
 */

/**
 * Extract username from various Instagram URL formats
 * Supports:
 * - instagram.com/username
 * - instagram.com/stories/username
 * - instagram.com/p/postId (for posts)
 * - instagram.com/reel/reelId (for reels)
 * - instagram.com/username/
 * - www.instagram.com/username
 * - https://instagram.com/username
 * - m.instagram.com/username
 */
function extractUsernameFromUrl(url) {
  try {
    // Clean the URL
    let cleanUrl = url.trim().toLowerCase();
    
    // Remove protocol if present
    cleanUrl = cleanUrl.replace(/^https?:\/\//, '');
    
    // Remove www. or m. prefix
    cleanUrl = cleanUrl.replace(/^(www\.|m\.)/, '');
    
    // Check if it's an Instagram URL
    if (!cleanUrl.includes('instagram.com')) {
      return null;
    }
    
    // Extract the path after instagram.com
    const pathMatch = cleanUrl.match(/instagram\.com\/([^/?#]+)/);
    if (!pathMatch) {
      return null;
    }
    
    const pathSegment = pathMatch[1];
    
    // Handle different URL patterns
    if (pathSegment === 'stories') {
      // For stories URLs like instagram.com/stories/username
      const storiesMatch = cleanUrl.match(/instagram\.com\/stories\/([^/?#]+)/);
      return storiesMatch ? storiesMatch[1] : null;
    } else if (pathSegment === 'p' || pathSegment === 'reel') {
      // For post/reel URLs, we can't extract username directly
      // These would need to be handled differently
      return null;
    } else {
      // Regular profile URL like instagram.com/username
      return pathSegment;
    }
  } catch (error) {
    console.error('Error extracting username from URL:', error);
    return null;
  }
}

/**
 * Validate Instagram username format
 */
function isValidUsername(username) {
  // Instagram username rules:
  // - 1-30 characters
  // - Only letters, numbers, periods, and underscores
  // - Cannot start or end with a period
  // - Cannot have consecutive periods
  const usernameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9._]{0,28}[a-zA-Z0-9])?$/;
  
  // Check basic format
  if (!usernameRegex.test(username)) {
    return false;
  }
  
  // Check for consecutive periods
  if (username.includes('..')) {
    return false;
  }
  
  return true;
}

/**
 * Detect if input is a URL or username
 */
function detectInputType(input) {
  const cleanInput = input.trim().toLowerCase();
  
  // Check for URL indicators
  if (
    cleanInput.includes('instagram.com') ||
    cleanInput.startsWith('http') ||
    cleanInput.startsWith('www.') ||
    cleanInput.startsWith('m.')
  ) {
    return 'url';
  }
  
  return 'username';
}

/**
 * Main function to parse Instagram input (URL or username)
 */
function parseInstagramInput(input) {
  const trimmedInput = input.trim();
  
  if (!trimmedInput) {
    return {
      username: '',
      inputType: 'username',
      originalInput: input,
      isValid: false,
      error: 'Input cannot be empty'
    };
  }
  
  const inputType = detectInputType(trimmedInput);
  let username = '';
  let error;
  
  if (inputType === 'url') {
    // Extract username from URL
    const extractedUsername = extractUsernameFromUrl(trimmedInput);
    
    if (!extractedUsername) {
      return {
        username: '',
        inputType: 'url',
        originalInput: input,
        isValid: false,
        error: 'Could not extract username from URL. Please use a profile URL like instagram.com/username'
      };
    }
    
    username = extractedUsername;
  } else {
    // Clean username (remove @ symbol if present)
    username = trimmedInput.replace(/^@/, '');
  }
  
  // Validate the extracted/provided username
  if (!isValidUsername(username)) {
    error = 'Invalid username format. Use only letters, numbers, dots, and underscores (1-30 characters)';
  }
  
  return {
    username,
    inputType,
    originalInput: input,
    isValid: !error,
    error
  };
}

/**
 * Format input for display (truncate long URLs)
 */
function formatInputForDisplay(input, maxLength = 30) {
  if (input.length <= maxLength) {
    return input;
  }
  
  const inputType = detectInputType(input);
  
  if (inputType === 'url') {
    // For URLs, show the domain and username part
    const username = extractUsernameFromUrl(input);
    if (username) {
      return `instagram.com/${username}`;
    }
  }
  
  // Fallback to simple truncation
  return input.substring(0, maxLength - 3) + '...';
}

module.exports = {
  extractUsernameFromUrl,
  isValidUsername,
  detectInputType,
  parseInstagramInput,
  formatInputForDisplay
};