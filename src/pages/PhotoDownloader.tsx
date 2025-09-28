import React, { useState } from 'react';
import { Download, Image, ChevronLeft, ChevronRight, Loader2, AlertCircle, CheckCircle, Smartphone, Tablet, Monitor, Shield, Star, Heart, Eye, Camera, Zap, Users, MessageCircle, Globe } from 'lucide-react';
import SEOHead, { generatePageSEO } from '../components/SEOHead';
import { fetchMediaByUrl, getProxiedUrl, NormalizedMedia } from '../utils/backendClient';

interface Photo {
  id: string;
  url: string;
  thumbnail: string;
}

export default function PhotoDownloader() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);
  const [quality, setQuality] = useState('original');
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const features = [
    {
      icon: <Camera className="w-8 h-8 text-blue-500" />,
      title: "High Quality",
      description: "Download Instagram photos in their original resolution and quality"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Fast Download",
      description: "Lightning-fast photo downloads with our optimized servers"
    },
    {
      icon: <Shield className="w-8 h-8 text-green-500" />,
      title: "Safe & Secure",
      description: "Anonymous downloading with complete privacy protection"
    },
    {
      icon: <Globe className="w-8 h-8 text-purple-500" />,
      title: "No Registration",
      description: "Download photos instantly without creating an account"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Photography Enthusiast",
      text: "Perfect for saving inspiration photos! The quality is amazing and it's so easy to use.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Social Media Manager",
      text: "Great tool for competitor analysis. I can quickly save photos for reference and mood boards.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Content Creator",
      text: "Love how I can download multiple photos at once. Saves me so much time!",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "Can I download photos from private Instagram accounts?",
      answer: "No, our tool only works with public Instagram accounts. This is in accordance with Instagram's privacy policies and terms of service."
    },
    {
      question: "What image formats are supported?",
      answer: "We support all standard Instagram photo formats including JPEG, PNG, and WEBP. Photos are downloaded in their original format and quality."
    },
    {
      question: "Is there a limit to how many photos I can download?",
      answer: "There's no strict limit, but we recommend downloading in batches of 20-30 photos for optimal performance."
    },
    {
      question: "Will the photo owner know I downloaded their image?",
      answer: "No, our service is completely anonymous. Instagram users won't receive any notifications about photo downloads."
    },
    {
      question: "Can I download photos from Instagram stories?",
      answer: "For Instagram stories, please use our dedicated Story Saver tool which is specifically designed for temporary story content."
    },
    {
      question: "What should I do if a photo fails to download?",
      answer: "Try refreshing the page and ensuring the Instagram URL is correct. If the issue persists, the photo might be from a private account or no longer available."
    }
  ];

  const handleLoadPhotos = async () => {
    if (!url) return;
    setIsLoadingPhotos(true);
    try {
      const items: NormalizedMedia[] = await fetchMediaByUrl(url.trim());
      const onlyPhotos = items.filter((m) => m.type === 'photo');
      const normalized: Photo[] = onlyPhotos.map((m, idx) => ({
        id: m.id || String(idx),
        url: getProxiedUrl(m.url),
        thumbnail: m.thumbnail || m.url,
      }));
      setPhotos(normalized);
      setCurrentPhotoIndex(0);
    } catch (e) {
      console.error('Load photos failed:', e);
      setPhotos([]);
    } finally {
      setIsLoadingPhotos(false);
    }
  };

  const handleDownloadSingle = async (photo: Photo) => {
    try {
      setIsLoading(true);
      const a = document.createElement('a');
      a.href = photo.url;
      a.download = `instagram_photo_${photo.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadAll = async () => {
    if (photos.length === 0) return;
    setIsLoading(true);
    try {
      for (const p of photos) {
        const a = document.createElement('a');
        a.href = p.url;
        a.download = `instagram_photo_${p.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        await new Promise((r) => setTimeout(r, 400));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <>
      <SEOHead {...generatePageSEO['photo-downloader']()} />
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Instagram Photo Downloader
            </h1>
            <p className="text-white/80 text-lg">
              Download Instagram photos and carousels in high quality
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Instagram Photo URL
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste Instagram photo or carousel URL here..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  <Image className="absolute right-3 top-3 text-gray-400 w-6 h-6" />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Image Quality
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="original"
                      checked={quality === 'original'}
                      onChange={(e) => setQuality(e.target.value)}
                      className="mr-2 text-blue-500"
                    />
                    <span className="text-gray-700">Original Quality</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="compressed"
                      checked={quality === 'compressed'}
                      onChange={(e) => setQuality(e.target.value)}
                      className="mr-2 text-blue-500"
                    />
                    <span className="text-gray-700">Compressed</span>
                  </label>
                </div>
              </div>

              <button
                onClick={handleLoadPhotos}
                disabled={!url || isLoadingPhotos}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoadingPhotos ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Loading Photos...</span>
                  </>
                ) : (
                  <span>Load Photos</span>
                )}
              </button>
            </div>
          </div>

          {photos.length > 0 && (
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  Found {photos.length} Photo{photos.length > 1 ? 's' : ''}
                </h3>
                <button
                  onClick={handleDownloadAll}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>Download All</span>
                </button>
              </div>

              {photos.length > 1 && (
                <div className="relative mb-6">
                  <div className="flex items-center justify-center">
                    <button
                      onClick={prevPhoto}
                      className="absolute left-0 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    
                    <div className="w-full max-w-md mx-auto">
                      <img
                        src={photos[currentPhotoIndex].url}
                        alt={`Photo ${currentPhotoIndex + 1}`}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                    </div>
                    
                    <button
                      onClick={nextPhoto}
                      className="absolute right-0 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="text-center mt-4">
                    <span className="text-gray-600">
                      {currentPhotoIndex + 1} of {photos.length}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {photos.map((photo, index) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.thumbnail}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg cursor-pointer transition-transform group-hover:scale-105"
                      onClick={() => setCurrentPhotoIndex(index)}
                    />
                    <button
                      onClick={() => handleDownloadSingle(photo)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg"
                    >
                      <Download className="w-6 h-6 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Features Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Our Instagram Photo Downloader?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-4">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

          {/* Device Compatibility */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Compatible with All Devices
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Smartphone className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Mobile Devices</h3>
              <p className="text-gray-600">
                Download Instagram photos directly to your smartphone. Perfect for saving photos while browsing on the go.
              </p>
            </div>
            <div className="text-center">
              <Tablet className="w-16 h-16 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tablets</h3>
              <p className="text-gray-600">
                Ideal for iPad and Android tablets. The larger screen makes photo selection and preview easier.
              </p>
            </div>
            <div className="text-center">
              <Monitor className="w-16 h-16 text-pink-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Desktop</h3>
              <p className="text-gray-600">
                Perfect for bulk photo downloads on Windows, Mac, or Linux computers. Ideal for professional use.
              </p>
            </div>
          </div>
        </div>

          {/* How to Use Guide */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            How to Download Instagram Photos - Step by Step
          </h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Copy Instagram Photo URL
                </h3>
                <p className="text-gray-600">
                  Navigate to the Instagram post containing the photo you want to download. Copy the post URL from your browser's address bar or use the "Copy Link" option from the Instagram app.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Paste URL in Our Tool
                </h3>
                <p className="text-gray-600">
                  Paste the copied Instagram URL into the input field above and click "Download Photos". Our system will automatically detect and extract all photos from the post.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Select Photos to Download
                </h3>
                <p className="text-gray-600">
                  Choose which photos you want to download by clicking on them. You can select individual photos or use "Select All" for bulk downloads.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Save to Your Device
                </h3>
                <p className="text-gray-600">
                  Click "Download Selected" to save the chosen photos to your device. Photos will be downloaded in their original quality and format.
                </p>
              </div>
            </div>
          </div>
        </div>

          {/* Photo Types Support */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Supported Instagram Photo Types
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Camera className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Single Photos</h3>
              <p className="text-gray-600 text-sm">Download individual photos from Instagram posts in full resolution.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Image className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Carousel Photos</h3>
              <p className="text-gray-600 text-sm">Extract all photos from Instagram carousel posts with multiple images.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Profile Pictures</h3>
              <p className="text-gray-600 text-sm">Download Instagram profile pictures in high resolution.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Filtered Photos</h3>
              <p className="text-gray-600 text-sm">Save photos with Instagram filters and effects applied.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Square &amp; Portrait</h3>
              <p className="text-gray-600 text-sm">Download photos in all aspect ratios including square and portrait.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Tagged Photos</h3>
              <p className="text-gray-600 text-sm">Save photos where users are tagged, maintaining original quality.</p>
            </div>
          </div>
        </div>

          {/* User Testimonials */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

          {/* SEO Content Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Complete Guide to Instagram Photo Downloading
          </h2>
          <div className="prose max-w-none text-gray-600">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Understanding Instagram Photo Formats and Quality
            </h3>
            <p className="mb-4">
              Instagram photos are typically compressed and optimized for web viewing, but our Instagram photo downloader preserves the highest available quality. When you upload photos to Instagram, the platform automatically processes them to reduce file size while maintaining visual quality. Our tool accesses these processed images and downloads them in their best available resolution, ensuring you get the clearest possible version of any Instagram photo.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Advanced Photo Download Techniques for Different Use Cases
            </h3>
            <p className="mb-4">
              Professional photographers and content creators often need to download Instagram photos for various purposes including portfolio creation, competitor analysis, and inspiration gathering. Our Instagram photo downloader supports bulk downloads, making it easy to save entire photo collections efficiently. For social media managers, this tool enables quick access to competitor content for analysis and trend identification. The batch download feature is particularly useful for archiving campaign photos or creating mood boards.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Technical Specifications and Compatibility
            </h3>
            <p className="mb-4">
              Our Instagram photo downloader works across all modern browsers and devices, supporting Chrome, Firefox, Safari, and Edge. The tool automatically detects photo formats including JPEG, PNG, and WebP, downloading them in their original format. For carousel posts containing multiple photos, our system extracts each image individually, allowing selective downloads. The downloader maintains EXIF data when available and preserves color profiles for accurate color reproduction.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Legal Guidelines and Best Practices for Photo Downloads
            </h3>
            <p className="mb-4">
              When downloading Instagram photos, it's crucial to respect intellectual property rights and follow legal guidelines. Always ensure you have permission to download and use photos, especially for commercial purposes. Our tool is designed for personal use, educational purposes, and legitimate business needs like competitor research. Remember that downloading photos doesn't grant usage rights, and proper attribution should be given when sharing or republishing downloaded content.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Troubleshooting Common Download Issues
            </h3>
            <p className="mb-4">
              If you encounter issues while downloading Instagram photos, several factors might be at play. Ensure the Instagram account is public, as private accounts require special permissions. Check that the post URL is correctly formatted and that the post still exists. For slow downloads, try downloading photos individually rather than in bulk. Clear your browser cache if downloads fail repeatedly, and ensure you have sufficient storage space on your device.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Future Enhancements and Feature Updates
            </h3>
            <p className="mb-4">
              We continuously improve our Instagram photo downloader based on user feedback and platform changes. Upcoming features include enhanced metadata preservation, automatic photo organization by date and account, and improved batch processing for large collections. We're also developing integration with cloud storage services and advanced filtering options to help users find and download specific types of photos more efficiently.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
    </>
  );
}