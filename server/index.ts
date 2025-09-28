import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createRequire } from 'module';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { parseInstagramInput } = require('./utils/urlParser.js');

// Load environment variables from .env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app: Application = express();
const PORT = process.env.PORT || 8787;

app.use(cors());
app.use(express.json());

// Root route - API information
app.get('/', (req: Request, res: Response) => {
  res.json({
    name: 'SnapInsta API',
    version: '1.0.0',
    description: 'Instagram content downloader API using Puppeteer scraping',
    status: 'running',
    endpoints: {
      '/': 'API information (this page)',
      '/api/health': 'Health check endpoint',
      '/api/ig/stories': 'Fetch Instagram stories by username',
      '/api/ig/media': 'Fetch Instagram media by URL',
      '/api/proxy': 'Proxy media files to avoid CORS'
    },
    usage: {
      stories: 'GET /api/ig/stories?username=USERNAME',
      media: 'GET /api/ig/media?url=INSTAGRAM_URL',
      proxy: 'GET /api/proxy?url=MEDIA_URL'
    },
    features: [
      'Puppeteer scraping only',
      'CORS-enabled media proxy'
    ],
    scrapingMethod: 'Puppeteer only'
  });
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ ok: true });
});

// Proxy media through our server to avoid CORS and allow direct downloads
app.get('/api/proxy', async (req: Request, res: Response) => {
  try {
    const targetUrl = req.query.url;
    if (!targetUrl || typeof targetUrl !== 'string') {
      return res.status(400).json({ error: 'Missing url parameter' });
    }

    const upstream = await fetch(targetUrl, { 
      headers: { 
        Accept: '*/*',
        'User-Agent': 'Instagram 219.0.0.12.117 Android'
      } 
    });
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: `Upstream HTTP ${upstream.status}` });
    }

    // Forward content headers
    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    const contentLength = upstream.headers.get('content-length');
    if (contentLength) res.setHeader('Content-Length', contentLength);
    res.setHeader('Cache-Control', 'no-store');

    const body = await upstream.arrayBuffer();
    res.status(200).send(Buffer.from(body));
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Proxy failed' });
  }
});

// Import the enhanced Puppeteer scraper
let PuppeteerScraper: any;
try {
  // Try to import the TypeScript file using ts-node or similar
  const scraperModule = await import('../src/utils/puppeteerScraper.ts');
  PuppeteerScraper = scraperModule.PuppeteerScraper;
  console.log('✅ Enhanced Puppeteer scraper class loaded successfully');
} catch (error: any) {
  console.error('❌ Failed to load enhanced Puppeteer scraper:', error.message);
  console.log('🔄 Falling back to basic Puppeteer implementation');
}

// Initialize the scraper instance
let puppeteerScraper: any;
if (PuppeteerScraper) {
  try {
    puppeteerScraper = new PuppeteerScraper({ debugMode: true });
    await puppeteerScraper.initialize();
    console.log('✅ Enhanced Puppeteer scraper initialized successfully');
  } catch (error: any) {
    console.error('❌ Failed to initialize enhanced Puppeteer scraper:', error.message);
    puppeteerScraper = null;
  }
}

interface Story {
  id: string;
  type: 'photo' | 'video';
  timestamp: number;
  url: string;
  thumbnail: string;
}

// Test endpoint to verify dynamic username handling
app.get('/api/test/username', async (req: Request, res: Response) => {
  const username = String(req.query.username || '').trim();
  res.json({
    message: 'Username test endpoint',
    receivedUsername: username,
    timestamp: new Date().toISOString(),
    status: 'Server is accepting dynamic usernames correctly'
  });
});

// Fetch Instagram stories using enhanced Puppeteer scraping
app.get('/api/ig/stories', async (req: Request, res: Response) => {
  try {
    const input = String(req.query.username || '').trim();
    console.log(`📥 Received request for stories with input: "${input}"`);
    
    if (!input) {
      return res.status(400).json({ error: 'username or Instagram URL is required' });
    }

    // Parse and validate input using URL parser utility
    const parsedInput = parseInstagramInput(input);
    console.log(`📋 Parsed input:`, parsedInput);
    
    if (!parsedInput.isValid) {
      return res.status(400).json({ 
        error: parsedInput.error,
        inputType: parsedInput.inputType,
        originalInput: parsedInput.originalInput
      });
    }
    
    const username = parsedInput.username;
    
    console.log(`Fetching stories for ${parsedInput.inputType}: ${parsedInput.originalInput}`);
    console.log(`Extracted username: ${username}`);

    const stories: Story[] = [];

    // Use enhanced Puppeteer scraping if available
    if (puppeteerScraper) {
      try {
        console.log('🤖 Starting enhanced Puppeteer scraping...');
        const instagramUrl = `https://www.instagram.com/stories/${username}/`;
        
        const result: any = await puppeteerScraper.scrapeInstagramContent(instagramUrl);
        console.log(`📦 Puppeteer result:`, result);
        
        if (result.success && result.downloadLinks.length > 0) {
          const puppeteerStories: Story[] = result.downloadLinks.map((url: string, index: number) => ({
            id: `story_${index}`,
            type: url.includes('.mp4') ? 'video' : 'photo',
            timestamp: Date.now() - index * 3600000,
            url,
            thumbnail: result.thumbnails[index] || url
          }));
          
          stories.push(...puppeteerStories);
          console.log(`✅ Enhanced Puppeteer scraped ${puppeteerStories.length} stories`);
        } else {
          console.log('❌ No stories found through enhanced Puppeteer scraping');
          if (result.error) {
            console.log(`❌ Error: ${result.error}`);
          }
        }
      } catch (error: any) {
        console.error('❌ Enhanced Puppeteer scraping failed:', error);
      }
    } else {
      // Fallback to basic Puppeteer implementation
      try {
        console.log('🤖 Starting basic Puppeteer scraping...');
        const puppeteer = await import('puppeteer');
        
        const browser = await puppeteer.default.launch({
          headless: true,
          args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
          ]
        });
        
        const page = await browser.newPage();
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
        
        // Navigate to snapinsta.to
        await page.goto('https://snapinsta.to/', {
          waitUntil: 'networkidle2',
          timeout: 30000
        });
        
        const instagramUrl = `https://www.instagram.com/stories/${username}/`;
        
        // Fill the URL input
        await page.waitForSelector('input[type="url"], input[placeholder*="Instagram"], input[name="url"]', {
          timeout: 10000
        });
        
        await page.evaluate((url) => {
          const inputs = document.querySelectorAll('input');
          for (const input of inputs) {
            if (input.type === 'url' || 
                input.placeholder?.toLowerCase().includes('instagram') ||
                input.name === 'url' ||
                input.placeholder?.toLowerCase().includes('link')) {
              input.value = url;
              input.dispatchEvent(new Event('input', { bubbles: true }));
              input.dispatchEvent(new Event('change', { bubbles: true }));
              break;
            }
          }
        }, instagramUrl);
        
        // Click download button
        await page.evaluate(() => {
          const buttons = document.querySelectorAll('button, input[type="submit"], .btn, [role="button"]');
          for (const button of buttons) {
            const btn = button as HTMLButtonElement | HTMLInputElement;
            const text = btn.textContent?.toLowerCase() || '';
            const value = btn.value?.toLowerCase() || '';
            if (text.includes('download') || text.includes('get') || text.includes('submit') ||
                value.includes('download') || value.includes('get') || value.includes('submit')) {
              btn.click();
              break;
            }
          }
        });
        
        // Wait for results
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        // Extract download links
        const scrapedData: any = await page.evaluate(() => {
          const downloadLinks: string[] = [];
          const thumbnails: string[] = [];
          
          // Look for download links
          const links = document.querySelectorAll('a[href*=".mp4"], a[href*=".jpg"], a[href*=".jpeg"], a[href*=".png"], a[download], .download-link, [data-download]');
          links.forEach(link => {
            const href = (link as HTMLAnchorElement).href;
            if (href && (href.includes('.mp4') || href.includes('.jpg') || href.includes('.jpeg') || href.includes('.png'))) {
              downloadLinks.push(href);
            }
          });
          
          // Look for thumbnails
          const images = document.querySelectorAll('img[src*="instagram"], img[src*="cdninstagram"], .thumbnail img, .preview img');
          images.forEach(img => {
            const src = (img as HTMLImageElement).src;
            if (src && !src.includes('logo') && !src.includes('icon')) {
              thumbnails.push(src);
            }
          });
          
          return { downloadLinks: [...new Set(downloadLinks)], thumbnails: [...new Set(thumbnails)] };
        });
        
        await browser.close();
        
        if (scrapedData.downloadLinks.length > 0) {
          const puppeteerStories: Story[] = scrapedData.downloadLinks.map((url: string, index: number) => ({
            id: `story_${index}`,
            type: url.includes('.mp4') ? 'video' : 'photo',
            timestamp: Date.now() - index * 3600000,
            url,
            thumbnail: scrapedData.thumbnails[index] || url
          }));
          
          stories.push(...puppeteerStories);
          console.log(`✅ Basic Puppeteer scraped ${puppeteerStories.length} stories`);
        } else {
          console.log('❌ No stories found through basic Puppeteer scraping');
        }
        
      } catch (puppeteerError: any) {
        console.error('❌ Puppeteer scraping failed:', puppeteerError.message);
       }
    }

    // Return results
    if (stories.length === 0) {
      console.log(`📭 No stories found for username: ${username}`);
      return res.status(404).json({
        error: 'No stories found',
        username,
        stories: []
      });
    }

    console.log(`📤 Returning ${stories.length} stories for ${username}`);
    res.json({
      username,
      stories: stories.slice(0, 20), // Limit to 20 stories
      total: stories.length,
      source: 'puppeteer',
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Stories API error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

// Fetch a single media (post/reel) by URL using Puppeteer scraping
app.get('/api/ig/media', async (req: Request, res: Response) => {
  try {
    const inputUrl = String(req.query.url || '').trim();
    if (!inputUrl) {
      return res.status(400).json({ error: 'url is required' });
    }

    // Extract shortcode from Instagram URL
    const shortcodeMatch = inputUrl.match(/\/(?:p|reel)\/([A-Za-z0-9_-]+)\//); 
    if (!shortcodeMatch) {
      return res.status(400).json({ error: 'Invalid Instagram URL format' });
    }

    const shortcode = shortcodeMatch[1];
    console.log(`Fetching media for shortcode: ${shortcode}`);

    // Media endpoint is not implemented yet
    res.status(501).json({
      error: 'Media endpoint not implemented',
      message: 'This endpoint is not yet implemented for Puppeteer scraping'
    });

  } catch (error: any) {
    console.error('Media endpoint error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch media', 
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Instagram Story Scraper server listening on http://localhost:${PORT}`);
  console.log('🤖 Using Puppeteer scraping only');
  console.log('✨ Server ready for Instagram story scraping!');
});