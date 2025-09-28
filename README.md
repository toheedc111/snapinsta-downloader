# 🚀 Instagram Story Scraper

A modern Instagram story downloader that uses Puppeteer scraping to fetch stories from Instagram profiles. Built with React, TypeScript, and a Node.js backend.

## ✨ Key Features

### 🎯 Puppeteer Scraping
- **Puppeteer-based scraping** - Uses headless browser automation for reliable story extraction
- **No API keys required** - Works without external API dependencies
- **Direct scraping** - Fetches stories directly from snapinsta.to

### 📱 Content Support
- **Instagram Stories** - Download stories from any public profile
- **Posts & Photos** - High-quality image downloads
- **Reels & Videos** - Video content with multiple quality options
- **Profile Information** - Fetch user details and metadata

### 🛡️ Reliability Features
- **Proxy rotation** - Automatic proxy switching for reliability
- **Rate limiting protection** - Smart request throttling
- **Error recovery** - Graceful handling of failed requests
- **CORS handling** - Multiple CORS bypass methods

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <repository-url>
cd snapinsta
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Start Backend (Optional)
```bash
npm run server
```

That's it! The app is now running and fully functional.

## 🔧 Setup
No additional configuration required. The application uses Puppeteer scraping only:

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the backend: `npm run server`
4. Start the frontend: `npm run dev`

**Note**: The app uses only Puppeteer scraping - no API keys needed.

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **Backend API integration** - Communicates with Node.js backend for story fetching
- **Modern UI/UX** - Clean, responsive design with Tailwind CSS
- **Real-time feedback** - Progress indicators and error handling

### Backend (Node.js + Express)
- **Puppeteer scraping** - Uses headless browser to scrape stories from snapinsta.to
- **CORS proxy** - Handles cross-origin media downloads
- **Error handling** - Comprehensive error handling and logging

### Key Components

#### `InstagramStoryService`
- **Puppeteer automation** - Headless browser automation for content extraction
- **Form submission** - Automated form filling and submission
- **Content parsing** - Extracts download links and metadata

#### Scraping Strategy
1. **Puppeteer automation** - Navigates to snapinsta.to
2. **Form submission** - Inputs Instagram profile URL
3. **Content extraction** - Extracts download links and thumbnails

## 📊 Scraping Approach

### Puppeteer Scraping
- ✅ Headless browser automation
- ✅ Direct content extraction
- ✅ No external API dependencies
- ✅ Reliable story fetching
- **Success Rate**: Depends on target site availability

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run server       # Start backend server
npm run check        # Run type checking
```

### Project Structure
```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── utils/              # Utility functions
│   └── instagramStoryService.ts  # Main service layer
├── hooks/              # Custom React hooks
server/
└── index.mjs           # Puppeteer backend server
```

## 🔒 Privacy & Security

- **No data storage** - All processing happens client-side
- **No user tracking** - Privacy-focused design
- **Public content only** - Respects Instagram's privacy settings
- **Anonymous access** - No login or authentication required

## 🌟 Why Puppeteer Scraping?

Traditional Instagram downloaders require:
- ❌ Complex API setup
- ❌ Session ID extraction
- ❌ Authentication tokens
- ❌ API key management

Our Puppeteer-only approach provides:
- ✅ No API key requirements
- ✅ Direct content access
- ✅ Reliable automation
- ✅ Simple architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

If you encounter any issues:
1. Check the browser console for errors
2. Try different Instagram profiles
3. Verify your internet connection
4. Ensure the backend server is running

---

**Built with ❤️ for the Instagram community**

*This tool respects Instagram's terms of service and only accesses publicly available content.*