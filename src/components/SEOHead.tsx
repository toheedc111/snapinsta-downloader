import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: object;
}

export default function SEOHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = 'https://snapinsta.com/og-image.jpg',
  ogType = 'website',
  structuredData
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Update link tags
    const updateLinkTag = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    // Basic meta tags
    updateMetaTag('title', title);
    updateMetaTag('description', description);
    if (keywords) updateMetaTag('keywords', keywords);

    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('og:image', ogImage, true);
    if (canonicalUrl) {
      updateMetaTag('og:url', canonicalUrl, true);
      updateLinkTag('canonical', canonicalUrl);
    }

    // Twitter tags
    updateMetaTag('twitter:title', title, true);
    updateMetaTag('twitter:description', description, true);
    updateMetaTag('twitter:image', ogImage, true);

    // Structured data
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"][data-page]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-page', 'true');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
  }, [title, description, keywords, canonicalUrl, ogImage, ogType, structuredData]);

  return null;
}

// SEO utility functions
export const generatePageSEO = {
  home: () => ({
    title: 'SnapInsta - Free Instagram Video, Photo & Story Downloader | HD Quality',
    description: 'Download Instagram videos, photos, stories, and reels in HD quality for free. Fast, secure, and no registration required. Works on all devices.',
    keywords: 'instagram downloader, instagram video downloader, instagram photo downloader, instagram story saver, instagram reels downloader, HD quality, free',
    canonicalUrl: 'https://snapinsta.com',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'SnapInsta',
      description: 'Free Instagram downloader for videos, photos, stories, and reels in HD quality',
      url: 'https://snapinsta.com',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      }
    }
  }),

  videoDownloader: () => ({
    title: 'Instagram Video Downloader - Download IG Videos in HD Quality Free',
    description: 'Download Instagram videos in HD quality instantly. Free, fast, and secure Instagram video downloader. No registration required. Works on mobile and desktop.',
    keywords: 'instagram video downloader, download instagram videos, IG video downloader, HD video download, free instagram downloader',
    canonicalUrl: 'https://snapinsta.com/video-downloader',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Instagram Video Downloader',
      description: 'Download Instagram videos in HD quality for free',
      url: 'https://snapinsta.com/video-downloader',
      applicationCategory: 'MultimediaApplication'
    }
  }),

  storySaver: () => ({
    title: 'Instagram Story Saver - Download IG Stories Before They Expire',
    description: 'Save Instagram stories before they disappear. Download IG stories in HD quality for free. Anonymous story viewer and downloader.',
    keywords: 'instagram story saver, download instagram stories, IG story downloader, save instagram stories, anonymous story viewer',
    canonicalUrl: 'https://snapinsta.com/story-saver'
  }),

  photoDownloader: () => ({
    title: 'Instagram Photo Downloader - Save IG Images in High Quality',
    description: 'Download Instagram photos and images in original quality. Free Instagram photo downloader. Save IG pictures instantly.',
    keywords: 'instagram photo downloader, download instagram photos, IG image downloader, save instagram pictures, high quality',
    canonicalUrl: 'https://snapinsta.com/photo-downloader'
  }),

  reelsDownloader: () => ({
    title: 'Instagram Reels Downloader - Download IG Reels Videos Free',
    description: 'Download Instagram Reels videos in HD quality. Free Instagram Reels downloader. Save trending IG Reels without watermarks.',
    keywords: 'instagram reels downloader, download instagram reels, IG reels downloader, save instagram reels, reels video download',
    canonicalUrl: 'https://snapinsta.com/reels-downloader'
  }),

  blog: () => ({
    title: 'Instagram Tips & Tutorials Blog - SnapInsta Expert Guides',
    description: 'Expert tips, tutorials, and guides for Instagram. Learn how to download content, use Instagram features, and maximize your social media presence.',
    keywords: 'instagram tips, instagram tutorials, social media guides, instagram blog, download guides',
    canonicalUrl: 'https://snapinsta.com/blog'
  }),

  contact: () => ({
    title: 'Contact SnapInsta - Get Help & Support for Instagram Downloader',
    description: 'Contact SnapInsta support team. Get help with Instagram downloader issues, report bugs, or ask questions. Fast and friendly customer support.',
    keywords: 'contact snapinsta, instagram downloader support, help, customer service, technical support',
    canonicalUrl: 'https://snapinsta.com/contact'
  })
};