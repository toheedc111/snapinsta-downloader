import puppeteerExtra from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs';
import path from 'path';
import cacheManager, { CacheManager } from './cacheManager.js';
import { Page } from 'puppeteer';

// Configure puppeteer-extra with stealth plugin
puppeteerExtra.use(StealthPlugin());

// User agent pool for rotation
const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0'
];

interface ScrapedContent {
  success: boolean;
  downloadLinks: string[];
  thumbnails: string[];
  error?: string;
  source: 'puppeteer';
  debugInfo?: {
    screenshotPath?: string;
    htmlDumpPath?: string;
    selectors?: string[];
    pageTitle?: string;
    currentUrl?: string;
  };
}

class PuppeteerScraper {
  private browser: any | null = null;
  private isInitialized = false;
  private debugMode = false; // Disable debugging for speed
  private debugDir = path.join(process.cwd(), 'debug-snapshots');
  private sessionCookies: any[] = [];

  constructor() {
    // Ensure debug directory exists
    if (this.debugMode && !fs.existsSync(this.debugDir)) {
      fs.mkdirSync(this.debugDir, { recursive: true });
    }
  }

  // Helper function to get random user agent
  private getRandomUserAgent(): string {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
  }

  // Helper function for random delays
  private async randomDelay(min: number, max: number): Promise<void> {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min;
    await new Promise(resolve => setTimeout(resolve, delay));
  }

  // Helper function for human-like typing
  private async humanType(page: Page, text: string): Promise<void> {
    for (const char of text) {
      await page.keyboard.type(char);
      // Random delay between keystrokes (30-120ms)
      await this.randomDelay(30, 120);
    }
  }

  // Helper function for random mouse movements
  private async randomMouseMove(page: Page): Promise<void> {
    const x = Math.floor(Math.random() * 800) + 100;
    const y = Math.floor(Math.random() * 600) + 100;
    await page.mouse.move(x, y, { steps: Math.floor(Math.random() * 5) + 3 });
  }

  // CAPTCHA detection function
  private async detectCaptcha(page: Page): Promise<boolean> {
    try {
      const captchaSelectors = [
        '[data-sitekey]', // reCAPTCHA
        '.g-recaptcha',
        '#captcha',
        '.captcha',
        '.hcaptcha',
        '[data-hcaptcha-sitekey]',
        'iframe[src*="recaptcha"]',
        'iframe[src*="hcaptcha"]',
        '.cf-challenge-form', // Cloudflare
        '#challenge-form'
      ];
      
      for (const selector of captchaSelectors) {
        const element = await page.$(selector);
        if (element) {
          console.log(`🤖 CAPTCHA detected with selector: ${selector}`);
          return true;
        }
      }
      
      // Check for CAPTCHA-related text
      const captchaText = await page.evaluate(() => {
        const text = document.body.innerText.toLowerCase();
        return text.includes('captcha') || 
               text.includes('verify you are human') ||
               text.includes('prove you are not a robot') ||
               text.includes('security check') ||
               text.includes('cloudflare');
      });
      
      if (captchaText) {
        console.log('🤖 CAPTCHA detected through text analysis');
        return true;
      }
      
      return false;
    } catch (err) {
      console.log('⚠️ Error during CAPTCHA detection:', err);
      return false;
    }
  }

  // Enhanced error detection for anti-bot measures
  private async detectAntiBot(page: Page): Promise<{ blocked: boolean; reason?: string }> {
    try {
      // Check for common anti-bot indicators
      const indicators = await page.evaluate(() => {
        const text = document.body.innerText.toLowerCase();
        const title = document.title.toLowerCase();
        
        return {
          accessDenied: text.includes('access denied') || text.includes('403 forbidden'),
          rateLimited: text.includes('rate limit') || text.includes('too many requests'),
          blocked: text.includes('blocked') || text.includes('banned'),
          cloudflare: text.includes('cloudflare') || title.includes('cloudflare'),
          botDetection: text.includes('bot detected') || text.includes('automated traffic'),
          suspiciousActivity: text.includes('suspicious activity') || text.includes('unusual traffic'),
          verificationRequired: text.includes('verification required') || text.includes('please verify')
        };
      });
      
      // Check HTTP status
      const response = page.url();
      if (response.includes('error') || response.includes('blocked')) {
        return { blocked: true, reason: 'URL indicates blocking' };
      }
      
      // Check for specific blocking indicators
      if (indicators.accessDenied) return { blocked: true, reason: 'Access denied' };
      if (indicators.rateLimited) return { blocked: true, reason: 'Rate limited' };
      if (indicators.blocked) return { blocked: true, reason: 'IP/User blocked' };
      if (indicators.cloudflare) return { blocked: true, reason: 'Cloudflare protection' };
      if (indicators.botDetection) return { blocked: true, reason: 'Bot detection triggered' };
      if (indicators.suspiciousActivity) return { blocked: true, reason: 'Suspicious activity detected' };
      if (indicators.verificationRequired) return { blocked: true, reason: 'Verification required' };
      
      return { blocked: false };
    } catch (err) {
      console.log('⚠️ Error during anti-bot detection:', err);
      return { blocked: false };
    }
  }

  private async saveDebugScreenshot(page: Page, stepName: string): Promise<string | undefined> {
    if (!this.debugMode) return undefined;
    
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${stepName}-${timestamp}.png`;
      const filepath = path.join(this.debugDir, filename);
      
      await page.screenshot({ 
        path: filepath as any,
        fullPage: true,
        type: 'png'
      });
      
      console.log(`📸 Debug screenshot saved: ${filename}`);
      return filepath;
    } catch (err) {
      console.error('❌ Failed to save debug screenshot:', err);
      return undefined;
    }
  }

  private async saveDebugHTML(page: Page, stepName: string): Promise<string | undefined> {
    if (!this.debugMode) return undefined;
    
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${stepName}-${timestamp}.html`;
      const filepath = path.join(this.debugDir, filename);
      
      const html = await page.content();
      fs.writeFileSync(filepath, html, 'utf8');
      
      console.log(`📄 Debug HTML saved: ${filename}`);
      return filepath;
    } catch (err) {
      console.error('❌ Failed to save debug HTML:', err);
      return undefined;
    }
  }

  private async getPageInfo(page: Page): Promise<{ title: string; url: string; selectors: string[] }> {
    try {
      const title = await page.title();
      const url = page.url();
      
      // Get all available input and button selectors
      const selectors = await page.evaluate(() => {
        const inputs = Array.from(document.querySelectorAll('input')).map(input => {
          const attrs = [];
          if ((input as HTMLInputElement).type) attrs.push(`type="${(input as HTMLInputElement).type}"`);
          if (input.name) attrs.push(`name="${input.name}"`);
          if (input.placeholder) attrs.push(`placeholder="${input.placeholder}"`);
          if (input.className) attrs.push(`class="${input.className}"`);
          return `input[${attrs.join('][')}]`;
        });
        
        const buttons = Array.from(document.querySelectorAll('button, input[type="submit"], [role="button"]')).map(btn => {
          const attrs = [];
          if (btn.tagName === 'BUTTON') attrs.push('button');
          if (btn.className) attrs.push(`class="${btn.className}"`);
          const text = btn.textContent?.trim();
          if (text) attrs.push(`text="${text}"`);
          return attrs.join(' ');
        });
        
        return [...inputs, ...buttons];
      });
      
      return { title, url, selectors };
    } catch (err) {
      console.error('❌ Failed to get page info:', err);
      return { title: 'Unknown', url: 'Unknown', selectors: [] };
    }
  }

  async initialize(): Promise<void> {
    if (this.isInitialized && this.browser) {
      return;
    }

    try {
      // Use puppeteer-extra with stealth plugin for anti-detection
      this.browser = await puppeteerExtra.launch({
        headless: true, // Use new headless mode
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu',
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor',
          '--disable-background-networking',
          '--disable-background-timer-throttling',
          '--disable-renderer-backgrounding',
          '--disable-backgrounding-occluded-windows',
          '--disable-client-side-phishing-detection',
          '--disable-component-extensions-with-background-pages',
          '--disable-default-apps',
          '--disable-extensions',
          '--disable-features=TranslateUI',
          '--disable-hang-monitor',
          '--disable-ipc-flooding-protection',
          '--disable-popup-blocking',
          '--disable-prompt-on-repost',
          '--disable-sync',
          '--metrics-recording-only',
          '--no-default-browser-check',
          '--safebrowsing-disable-auto-update',
          '--password-store=basic',
          '--use-mock-keychain',
          '--disable-images',
          '--disable-plugins',
          '--disable-java',
          '--disable-notifications',
          '--disable-geolocation',
          '--disable-media',
          '--aggressive-cache-discard',
          '--memory-pressure-off',
          // Additional stealth args
          '--disable-blink-features=AutomationControlled',
          '--disable-features=VizDisplayCompositor',
          '--disable-ipc-flooding-protection',
          '--disable-renderer-backgrounding',
          '--disable-backgrounding-occluded-windows',
          '--disable-features=TranslateUI',
          '--disable-features=BlinkGenPropertyTrees',
          '--disable-component-update',
          '--disable-domain-reliability',
          '--disable-sync',
          '--disable-client-side-phishing-detection',
          '--disable-component-extensions-with-background-pages',
          '--disable-default-apps',
          '--mute-audio',
          '--no-default-browser-check',
          '--autoplay-policy=user-gesture-required',
          '--disable-background-timer-throttling',
          '--disable-renderer-backgrounding',
          '--disable-backgrounding-occluded-windows',
          '--disable-features=TranslateUI',
          '--disable-ipc-flooding-protection'
        ],
        defaultViewport: { 
          width: 1366 + Math.floor(Math.random() * 100), 
          height: 768 + Math.floor(Math.random() * 100) 
        },
        timeout: 3000,
        ignoreDefaultArgs: ['--enable-automation']
      });
      
      // Additional stealth measures
      const pages = await this.browser.pages();
      if (pages.length > 0) {
        const page = pages[0];
        
        // Remove webdriver property
        await page.evaluateOnNewDocument(() => {
          Object.defineProperty(navigator, 'webdriver', {
            get: () => undefined,
          });
        });
        
        // Mock plugins and languages
        await page.evaluateOnNewDocument(() => {
          Object.defineProperty(navigator, 'plugins', {
            get: () => [1, 2, 3, 4, 5],
          });
          Object.defineProperty(navigator, 'languages', {
            get: () => ['en-US', 'en'],
          });
        });
      }
      
      this.isInitialized = true;
      console.log('🥷 Stealth Puppeteer browser initialized successfully');
    } catch (err) {
      console.error('❌ Failed to initialize Puppeteer:', err);
      throw new Error('Failed to initialize browser');
    }
  }

  async scrapeInstagramContent(instagramUrl: string): Promise<ScrapedContent> {
    // Extract username from Instagram URL for caching
    const usernameMatch = instagramUrl.match(/\/stories\/([^/]+)\/?/);
    const username = usernameMatch ? usernameMatch[1] : null;
    
    // Check cache first if username is available
    if (username) {
      const cacheKey = CacheManager.generateStoryKey(username);
      const cachedResult = cacheManager.get(cacheKey);
      
      if (cachedResult) {
        console.log(`🚀 Returning cached results for ${username}`);
        return {
          ...(cachedResult as ScrapedContent),
          source: 'puppeteer'
        };
      }
    }

    if (!this.browser) {
      await this.initialize();
    }

    if (!this.browser) {
      return {
        success: false,
        downloadLinks: [],
        thumbnails: [],
        error: 'Browser not initialized',
        source: 'puppeteer'
      };
    }

    let page: Page | null = null;
    const debugInfo: ScrapedContent['debugInfo'] = {};

    try {
      console.log('🔍 Starting enhanced Puppeteer scraping for:', instagramUrl);
      
      page = await this.browser.newPage();
      
      // Random user agent rotation for anti-detection
      const randomUserAgent = this.getRandomUserAgent();
      await page.setUserAgent(randomUserAgent);
      console.log(`🎭 Using user agent: ${randomUserAgent.substring(0, 50)}...`);
      
      // Random viewport dimensions
      const viewports = [
        { width: 1920, height: 1080 },
        { width: 1366, height: 768 },
        { width: 1440, height: 900 },
        { width: 1536, height: 864 },
        { width: 1280, height: 720 }
      ];
      const randomViewport = viewports[Math.floor(Math.random() * viewports.length)];
      await page.setViewport(randomViewport);
      
      // Load existing session cookies if available
      if (this.sessionCookies.length > 0) {
        try {
          await page.setCookie(...this.sessionCookies);
          console.log(`🍪 Loaded ${this.sessionCookies.length} session cookies`);
        } catch (err) {
          console.log('⚠️ Failed to load session cookies:', err);
        }
      }
      
      // Ultra-fast request optimization
      await page.setRequestInterception(true);
      page.on('request', (req: any) => {
        const resourceType = req.resourceType();
        const url = req.url();
        if (resourceType === 'image' && !url.includes('snapcdn.app') && !url.includes('instagram')) {
          req.abort();
        } else if (resourceType === 'stylesheet' || resourceType === 'font' || resourceType === 'media') {
          req.abort();
        } else if (resourceType === 'script' && (url.includes('analytics') || url.includes('tracking') || url.includes('ads'))) {
          req.abort();
        } else {
          req.continue();
        }
      });
      
      // Enhanced headers with randomization
      const languages = ['en-US,en;q=0.9', 'en-GB,en;q=0.9', 'en-US,en;q=0.8,es;q=0.7'];
      const randomLanguage = languages[Math.floor(Math.random() * languages.length)];
      
      await page.setExtraHTTPHeaders({
        'Accept-Language': randomLanguage,
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Cache-Control': 'max-age=0'
      });
      
      // Set ultra-fast timeouts for maximum speed
      page.setDefaultTimeout(2000);
      page.setDefaultNavigationTimeout(3000);
      
      // Navigate to snapinsta.to with retry mechanism
      let retryCount = 0;
      const maxRetries = 3;
      
      while (retryCount < maxRetries) {
        try {
          console.log(`📄 Attempting to load snapinsta.to (attempt ${retryCount + 1}/${maxRetries})`);
          
          // Random delay before navigation to simulate human behavior
          await this.randomDelay(500, 1500);
          
          await page.goto('https://snapinsta.to/en', {
            waitUntil: 'domcontentloaded',
            timeout: 5000
          });
          
          // Human-like random delay after page load
          await this.randomDelay(1000, 2500);
          
          // Simulate human mouse movement
          await this.randomMouseMove(page);
          
          // Check for CAPTCHA and anti-bot measures
           const captchaDetected = await this.detectCaptcha(page);
           const antiBotCheck = await this.detectAntiBot(page);
           
           if (captchaDetected) {
             console.log('🚨 CAPTCHA detected - may need manual intervention');
             // Continue anyway, but log the detection
           }
           
           if (antiBotCheck.blocked) {
             console.log(`🚨 Anti-bot measure detected: ${antiBotCheck.reason}`);
             // Try to continue, but with increased delays
             await this.randomDelay(3000, 5000);
           }
           
           // Save session cookies for future requests
           try {
             const cookies = await page.cookies();
             if (cookies.length > 0) {
               this.sessionCookies = cookies;
               console.log(`🍪 Saved ${cookies.length} session cookies`);
             }
           } catch (err) {
             console.log('⚠️ Failed to save session cookies:', err);
           }
           
           break;
        } catch (err) {
          retryCount++;
          if (retryCount >= maxRetries) throw err;
          console.log(`⚠️ Retry ${retryCount} after error:`, err);
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }

      // Debug: Save initial page state
      const initialPageInfo = await this.getPageInfo(page);
      debugInfo.pageTitle = initialPageInfo.title;
      debugInfo.currentUrl = initialPageInfo.url;
      debugInfo.selectors = initialPageInfo.selectors;
      
      console.log(`📄 Loaded page: ${initialPageInfo.title}`);
      console.log(`🔍 Available selectors:`, initialPageInfo.selectors.slice(0, 5));
      
      // Skip debug operations for maximum speed
      // debugInfo.screenshotPath = await this.saveDebugScreenshot(page, '01-initial-page');
      // debugInfo.htmlDumpPath = await this.saveDebugHTML(page, '01-initial-page');

      // Ultra-fast parallel input field detection
      console.log('🔍 Looking for input field...');
      
      const inputSelectors = [
        'input[type="url"]',
        'input[placeholder*="Instagram"]',
        'input[placeholder*="instagram"]',
        'input[name="url"]',
        'input[placeholder*="link"]',
        'input[placeholder*="Link"]',
        'input[class*="url"]',
        'input[class*="input"]',
        '.url-input input',
        '#url-input',
        'input:first-of-type'
      ];
      
      // Try all selectors in parallel for maximum speed
      const inputPromises = inputSelectors.map(selector => 
        page.waitForSelector(selector, { timeout: 300 }).then(() => selector).catch(() => null)
      );
      
      const foundSelector = await Promise.race(inputPromises.filter(p => p !== null));
      const inputFound = !!foundSelector;
      
      if (foundSelector) {
        console.log(`✅ Found input with selector: ${foundSelector}`);
      }
      
      if (!inputFound) {
        // Try to find any input field
        const allInputs = await page.evaluate(() => {
          const inputs = Array.from(document.querySelectorAll('input'));
          return inputs.map((input, index) => ({
            index,
            type: (input as HTMLInputElement).type,
            placeholder: input.placeholder,
            name: input.name,
            className: input.className,
            id: input.id
          }));
        });
        
        console.log('🔍 All available inputs:', allInputs);
        
        if (allInputs.length > 0) {
          // Use the first input that looks like a URL input
          const urlInput = allInputs.find(input => 
            input.type === 'url' || 
            input.placeholder?.toLowerCase().includes('url') ||
            input.placeholder?.toLowerCase().includes('link') ||
            input.placeholder?.toLowerCase().includes('instagram')
          ) || allInputs[0];
          
          console.log(`🎯 Using input:`, urlInput);
        }
      }

      // Enhanced URL input with human-like typing
      console.log('✏️ Entering Instagram URL with human-like behavior...');
      
      // Find the input field first
      const inputElement = await page.$(foundSelector || 'input[type="url"], input:first-of-type');
      
      if (inputElement) {
        // Human-like interaction with the input field
        await this.randomDelay(200, 500);
        await inputElement.click();
        await this.randomDelay(100, 300);
        
        // Clear existing content with human-like behavior
        await page.keyboard.down('Control');
        await page.keyboard.press('KeyA');
        await page.keyboard.up('Control');
        await this.randomDelay(50, 150);
        
        // Type the URL with human-like delays
        await this.humanType(page, instagramUrl);
        
        // Random delay after typing
        await this.randomDelay(300, 800);
      } else {
        // Fallback to evaluate method
        const inputSuccess = await page.evaluate((url: string) => {
          const inputs = document.querySelectorAll('input');
          let success = false;
          
          for (const input of inputs) {
            const inp = input as HTMLInputElement;
            if (inp.type === 'url' || 
                inp.placeholder?.toLowerCase().includes('instagram') ||
                inp.placeholder?.toLowerCase().includes('url') ||
                inp.placeholder?.toLowerCase().includes('link') ||
                inp.name === 'url') {
              
              inp.value = '';
              inp.focus();
              inp.value = url;
              
              inp.dispatchEvent(new Event('focus', { bubbles: true }));
              inp.dispatchEvent(new Event('input', { bubbles: true }));
              inp.dispatchEvent(new Event('change', { bubbles: true }));
              inp.dispatchEvent(new Event('blur', { bubbles: true }));
              
              success = true;
              break;
            }
          }
          
          return success;
        }, instagramUrl);
        
        if (!inputSuccess) {
          throw new Error('Failed to find or fill input field');
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, 100));
      // Skip debug screenshot for speed
      // await this.saveDebugScreenshot(page, '02-after-input');

      // Ultra-fast parallel button detection and clicking
      console.log('🔄 Looking for submit button...');
      
      const buttonSelectors = [
        'button[type="submit"]',
        'input[type="submit"]',
        'button.btn-download',
        'button.download-btn',
        'button.submit-btn',
        'button.btn',
        'button:first-of-type'
      ];
      
      // Enhanced button detection and clicking with better error handling
      let buttonClicked = false;
      
      // Try each selector individually with better error handling
      for (const selector of buttonSelectors) {
        try {
          const button = await page.$(selector);
          if (button) {
            // Check if button is visible and clickable
            const isVisible = await button.isIntersectingViewport();
            if (isVisible) {
              await this.randomDelay(200, 500);
              await button.click();
              buttonClicked = true;
              console.log(`✅ Clicked button with selector: ${selector}`);
              break;
            }
          }
        } catch (err) {
          console.log(`⚠️ Failed to click button with selector ${selector}:`, (err as Error).message);
          continue;
        }
      }
      
      if (!buttonClicked) {
        // Try clicking any button with relevant text using human-like behavior
        const submitButton = await page.evaluateHandle(() => {
          const buttons = document.querySelectorAll('button, input[type="submit"], [role="button"]');
          for (const button of buttons) {
            const btn = button as HTMLButtonElement | HTMLInputElement;
            const text = btn.textContent?.toLowerCase() || '';
            const value = btn.value?.toLowerCase() || '';
            if (text.includes('download') || text.includes('get') || text.includes('submit') ||
                value.includes('download') || value.includes('get') || value.includes('submit')) {
              return btn;
            }
          }
          return null;
        });
        
        if (submitButton) {
          // Human-like button clicking
          await this.randomDelay(200, 500);
          await this.randomMouseMove(page);
          await (submitButton as any).click();
          buttonClicked = true;
          console.log('✅ Clicked submit button with human-like behavior');
        }
      }
      
      if (!buttonClicked) {
        // Try pressing Enter with human-like delay
        await this.randomDelay(100, 300);
        await page.keyboard.press('Enter');
        console.log('⌨️ Pressed Enter as fallback');
      }

      // Skip debug screenshot for speed
      // await this.saveDebugScreenshot(page, '03-after-submit');

      // Wait for results to load with human-like behavior
      console.log('⏳ Waiting for results to load with enhanced detection...');
      
      // Human-like waiting with random mouse movements
      await this.randomDelay(1500, 3000);
      await this.randomMouseMove(page);
      
      // Additional wait to ensure content loads
      await this.randomDelay(1000, 2000);
      
      // Enhanced result detection with longer timeout
      const resultSelectors = [
        '.download-box',
        '.download-items',
        '.download-items__btn',
        'ul.download-box',
        'a[href*="snapcdn.app"]',
        'a[href*="dl.snapcdn.app"]',
        '.abutton',
        '#search-result',
        '.result'
      ];
      
      // Try to wait for any result selector with much longer timeout
      let foundResultSelector = null;
      try {
        foundResultSelector = await Promise.race([
          ...resultSelectors.map(selector => 
            page.waitForSelector(selector, { timeout: 5000 }).then(() => selector).catch(() => null)
          ),
          // Also wait for URL change or specific content
          page.waitForFunction(() => {
            const searchResult = document.querySelector('#search-result');
            const hasContent = searchResult && (searchResult.innerHTML.trim().length > 0 || searchResult.textContent?.trim().length > 0);
            return document.querySelector('.download-box') || 
                   document.querySelectorAll('a[href*="snapcdn.app"]').length > 0 ||
                   document.querySelectorAll('a[download]').length > 0 ||
                   hasContent;
          }, { timeout: 8000 })
        ]);
      } catch (waitError) {
        console.log('⚠️ Timeout waiting for results:', (waitError as Error).message);
      }

      // Enhanced content extraction with better error handling
      console.log('🔍 Extracting download links...');
      
      // Save debug screenshot before extraction
      // await this.saveDebugScreenshot(page, '04-before-extraction');
      
      const extractedData = await page.evaluate(() => {
        try {
          const downloadLinks: string[] = [];
          const thumbnails: string[] = [];
          
          // Enhanced selector targeting for snapinsta.to
          const downloadElements = document.querySelectorAll(
            'a[href*="snapcdn.app"], a[href*="dl.snapcdn.app"], ' +
            'a[download], .abutton, .download-items__btn, ' +
            'a[href*=".mp4"], a[href*=".jpg"], a[href*=".jpeg"], a[href*=".png"]'
          );
          
          downloadElements.forEach((element: Element) => {
            const link = element as HTMLAnchorElement;
            const href = link.href;
            
            // Validate and collect download links
            if (href && href.length > 10) {
              // Avoid duplicates
              if (!downloadLinks.includes(href)) {
                downloadLinks.push(href);
                
                // Try to find associated thumbnail
                const parent = link.closest('.download-item, .item, .box');
                if (parent) {
                  const thumbImg = parent.querySelector('img');
                  if (thumbImg) {
                    thumbnails.push(thumbImg.src);
                  }
                }
              }
            }
          });
          
          // Fallback: look for any downloadable content
          if (downloadLinks.length === 0) {
            const allLinks = document.querySelectorAll('a[href]');
            allLinks.forEach((element: Element) => {
              const link = element as HTMLAnchorElement;
              const href = link.href;
              
              // Look for media files
              if (href && (href.includes('.mp4') || href.includes('.jpg') || 
                          href.includes('.jpeg') || href.includes('.png'))) {
                if (!downloadLinks.includes(href)) {
                  downloadLinks.push(href);
                }
              }
            });
          }
          
          // Extract thumbnails
          const thumbnailImages = document.querySelectorAll(
            'img[src*="snapcdn.app"], img[src*="cdninstagram"], ' +
            'img[src*=".jpg"], img[src*=".jpeg"], img[src*=".png"], ' +
            '.thumbnail img, .preview img'
          );
          
          thumbnailImages.forEach((img: Element) => {
            const image = img as HTMLImageElement;
            const src = image.src;
            
            if (src && src.length > 10 && !src.includes('logo') && !src.includes('icon')) {
              if (!thumbnails.includes(src)) {
                thumbnails.push(src);
              }
            }
          });
          
          return {
            downloadLinks: [...new Set(downloadLinks)],
            thumbnails: [...new Set(thumbnails)]
          };
        } catch (evalError) {
          console.error('❌ Error in page evaluation:', evalError);
          return {
            downloadLinks: [],
            thumbnails: []
          };
        }
      });
      
      console.log(`✅ Extracted ${extractedData.downloadLinks.length} download links`);
      console.log(`🖼️ Extracted ${extractedData.thumbnails.length} thumbnails`);
      
      // Close the page to free resources
      await page.close();
      
      // Prepare result
      const result: ScrapedContent = {
        success: extractedData.downloadLinks.length > 0,
        downloadLinks: extractedData.downloadLinks,
        thumbnails: extractedData.thumbnails,
        source: 'puppeteer'
      };
      
      // Cache results if username is available
      if (username && result.success) {
        const cacheKey = CacheManager.generateStoryKey(username);
        cacheManager.set(cacheKey, result);
        console.log(`💾 Cached results for ${username}`);
      }
      
      // Add debug info if in debug mode
      if (this.debugMode) {
        result.debugInfo = debugInfo;
      }
      
      return result;
      
    } catch (error) {
      console.error('❌ Enhanced Puppeteer scraping failed:', error);
      
      // Close the page if it exists
      if (page) {
        try {
          await page.close();
        } catch (closeError) {
          console.log('⚠️ Error closing page:', closeError);
        }
      }
      
      return {
        success: false,
        downloadLinks: [],
        thumbnails: [],
        error: (error as Error).message,
        source: 'puppeteer',
        debugInfo: this.debugMode ? debugInfo : undefined
      };
    }
  }
  
  async close(): Promise<void> {
    if (this.browser) {
      try {
        await this.browser.close();
        this.browser = null;
        this.isInitialized = false;
        console.log('🧹 Puppeteer browser closed');
      } catch (err) {
        console.error('❌ Error closing browser:', err);
      }
    }
  }
}

export { PuppeteerScraper };