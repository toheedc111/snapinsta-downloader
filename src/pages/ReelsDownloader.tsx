import React, { useState } from 'react';
import { Download, Play, Pause, Volume2, VolumeX, Settings, CheckCircle, Smartphone, Tablet, Monitor, Shield, Star, Heart, Eye, Camera, Zap, Users, MessageCircle, Globe, AlertCircle, Loader2 } from 'lucide-react';
import SEOHead, { generatePageSEO } from '../components/SEOHead';

export default function ReelsDownloader() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quality, setQuality] = useState('hd');
  const [includeAudio, setIncludeAudio] = useState(true);
  const [previewData, setPreviewData] = useState<any>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Lightning Fast",
      description: "Download Instagram Reels in seconds with our optimized servers"
    },
    {
      icon: <Settings className="w-8 h-8 text-blue-500" />,
      title: "Quality Options",
      description: "Choose from multiple video qualities including HD and 4K"
    },
    {
      icon: <Volume2 className="w-8 h-8 text-green-500" />,
      title: "Audio Included",
      description: "Download Reels with original audio or choose audio-only format"
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-500" />,
      title: "100% Safe",
      description: "Anonymous downloads with complete privacy protection"
    }
  ];

  const testimonials = [
    {
      name: "Alex Rodriguez",
      role: "Content Creator",
      text: "Perfect for saving my favorite Reels! The quality is amazing and it's super fast.",
      rating: 5
    },
    {
      name: "Jessica Kim",
      role: "Social Media Influencer",
      text: "I use this daily to download trending Reels for inspiration. Love the audio options!",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Digital Marketer",
      text: "Great tool for competitor analysis. The HD quality downloads are exactly what I need.",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "Can I download Instagram Reels in HD quality?",
      answer: "Yes! Our tool supports multiple quality options including HD (720p), Full HD (1080p), and even 4K when available from the original Reel."
    },
    {
      question: "Will the audio be included in downloaded Reels?",
      answer: "Absolutely! By default, we include the original audio. You can also choose to download audio-only files or remove audio completely."
    },
    {
      question: "Is there a limit on how many Reels I can download?",
      answer: "There's no strict limit, but we recommend downloading in reasonable batches to ensure optimal performance for all users."
    },
    {
      question: "Can I download Reels from private accounts?",
      answer: "No, our tool only works with public Instagram accounts in compliance with Instagram's privacy policies and terms of service."
    },
    {
      question: "What video formats are supported?",
      answer: "We primarily download Reels in MP4 format, which is compatible with all devices and media players. This ensures maximum compatibility."
    },
    {
      question: "Do I need to install any software?",
      answer: "No installation required! Our Instagram Reels downloader works directly in your web browser on any device."
    }
  ];

  const handleLoadPreview = async () => {
    if (!url) return;
    setIsLoadingPreview(true);
    // Simulate loading preview
    setTimeout(() => {
      setPreviewData({
        thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram%20reels%20video%20preview%20thumbnail%20vertical&image_size=portrait_4_3',
        duration: '0:15',
        title: 'Amazing Instagram Reel'
      });
      setIsLoadingPreview(false);
    }, 1000);
  };

  const handleQuickDownload = async () => {
    if (!url) return;
    setIsLoading(true);
    // Simulate download process
    setTimeout(() => {
      setIsLoading(false);
      alert(`Downloaded reel in ${quality.toUpperCase()} quality ${includeAudio ? 'with' : 'without'} audio!`);
    }, 2000);
  };

  return (
    <>
      <SEOHead {...generatePageSEO['reels-downloader']()} />
      <div className="min-h-screen bg-gradient-to-br from-orange-500 via-red-500 to-pink-600">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Instagram Reels Downloader
            </h1>
            <p className="text-white/80 text-lg">
              Download Instagram Reels with audio in multiple formats
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Instagram Reels URL
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste Instagram Reels URL here..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  />
                  <Play className="absolute right-3 top-3 text-gray-400 w-6 h-6" />
                </div>
              </div>

              <button
                onClick={handleLoadPreview}
                disabled={!url || isLoadingPreview}
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoadingPreview ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Loading Preview...</span>
                  </>
                ) : (
                  <span>Load Preview</span>
                )}
              </button>
            </div>
          </div>

          {previewData && (
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Preview</h3>
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={previewData.thumbnail}
                  alt="Reel preview"
                  className="w-24 h-32 object-cover rounded-lg"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{previewData.title}</h4>
                  <p className="text-gray-600">Duration: {previewData.duration}</p>
                  <div className="flex items-center mt-2">
                    <Play className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm text-gray-600">Vertical Video</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Download Options</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-3">
                  Video Quality
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition-colors">
                    <input
                      type="radio"
                      value="hd"
                      checked={quality === 'hd'}
                      onChange={(e) => setQuality(e.target.value)}
                      className="mr-3 text-orange-500"
                    />
                    <div>
                      <div className="font-medium text-gray-800">HD Quality</div>
                      <div className="text-sm text-gray-600">1080p • Best quality</div>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition-colors">
                    <input
                      type="radio"
                      value="sd"
                      checked={quality === 'sd'}
                      onChange={(e) => setQuality(e.target.value)}
                      className="mr-3 text-orange-500"
                    />
                    <div>
                      <div className="font-medium text-gray-800">SD Quality</div>
                      <div className="text-sm text-gray-600">720p • Smaller file</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-3">
                  Audio Options
                </label>
                <div className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {includeAudio ? (
                      <Volume2 className="w-6 h-6 text-orange-500" />
                    ) : (
                      <VolumeX className="w-6 h-6 text-gray-400" />
                    )}
                    <div>
                      <div className="font-medium text-gray-800">
                        {includeAudio ? 'Include Audio' : 'Video Only'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {includeAudio ? 'Download with original audio' : 'Download without audio'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIncludeAudio(!includeAudio)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      includeAudio ? 'bg-orange-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        includeAudio ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleQuickDownload}
                  disabled={!url || isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 px-6 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span>Downloading...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-6 h-6" />
                      <span>Quick Download</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="text-white font-semibold mb-3">Why choose our Reels downloader?</h3>
            <ul className="text-white/80 space-y-2">
              <li>• Download in HD quality with original audio</li>
              <li>• Fast processing and instant downloads</li>
              <li>• No watermarks or quality loss</li>
              <li>• Works with all Instagram Reels</li>
            </ul>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Our Instagram Reels Downloader?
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
            Works Seamlessly on All Devices
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Smartphone className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Mobile Phones</h3>
              <p className="text-gray-600">
                Download Instagram Reels directly to your smartphone. Perfect for saving trending content while browsing on mobile.
              </p>
            </div>
            <div className="text-center">
              <Tablet className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tablets</h3>
              <p className="text-gray-600">
                Ideal for iPad and Android tablets. The larger screen provides better preview and quality selection options.
              </p>
            </div>
            <div className="text-center">
              <Monitor className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Desktop</h3>
              <p className="text-gray-600">
                Perfect for content creators and marketers who need to download multiple Reels for analysis or inspiration.
              </p>
            </div>
          </div>
        </div>

        {/* How to Use Guide */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            How to Download Instagram Reels - Complete Guide
          </h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Find the Instagram Reel
                </h3>
                <p className="text-gray-600">
                  Navigate to the Instagram Reel you want to download. You can find Reels on the main Instagram feed, Reels tab, or individual user profiles.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Copy the Reel URL
                </h3>
                <p className="text-gray-600">
                  Tap the three dots menu on the Reel and select "Copy Link" or copy the URL from your browser's address bar if using desktop.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Paste and Load Preview
                </h3>
                <p className="text-gray-600">
                  Paste the copied URL into our downloader above and click "Load Preview" to see the Reel and select your preferred quality and audio options.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Download Your Reel
                </h3>
                <p className="text-gray-600">
                  Choose your preferred video quality and audio settings, then click "Download Reel" to save it to your device.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Reel Types Support */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Supported Instagram Reel Types
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Play className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Original Reels</h3>
              <p className="text-gray-600 text-sm">Download user-created original Reels with custom audio and effects.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Volume2 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Music Reels</h3>
              <p className="text-gray-600 text-sm">Save Reels with trending music and audio tracks in high quality.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Camera className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Effect Reels</h3>
              <p className="text-gray-600 text-sm">Download Reels with Instagram filters and AR effects applied.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Collaborative Reels</h3>
              <p className="text-gray-600 text-sm">Save Reels created with multiple users or featuring collaborations.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Trending Reels</h3>
              <p className="text-gray-600 text-sm">Download viral and trending Reels that are popular on Instagram.</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Branded Reels</h3>
              <p className="text-gray-600 text-sm">Save business and brand Reels for competitive analysis and inspiration.</p>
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
            Complete Guide to Instagram Reels Downloading
          </h2>
          <div className="prose max-w-none text-gray-600">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Understanding Instagram Reels and Their Impact
            </h3>
            <p className="mb-4">
              Instagram Reels have revolutionized short-form video content, becoming a primary source of entertainment and information for millions of users worldwide. Our Instagram Reels downloader enables you to save these engaging videos for offline viewing, content analysis, or inspiration. Reels typically range from 15 to 90 seconds and feature various creative elements including music, effects, and transitions that make them highly engaging and shareable.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Advanced Reels Download Features and Quality Options
            </h3>
            <p className="mb-4">
              Our Instagram Reels downloader offers multiple quality options to suit different needs and device capabilities. You can download Reels in standard definition (480p) for quick sharing, high definition (720p) for better viewing experience, or full HD (1080p) for professional use. The tool also preserves the original aspect ratio and frame rate, ensuring that downloaded Reels maintain their visual appeal and smooth playback across all devices.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Audio Extraction and Format Compatibility
            </h3>
            <p className="mb-4">
              One of the standout features of our Instagram Reels downloader is its ability to handle audio extraction and format conversion. You can choose to download Reels with original audio, extract audio-only files for music discovery, or download silent versions for specific use cases. The tool supports various audio formats and maintains the original audio quality, making it perfect for content creators who need high-quality audio for their projects.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Legal Considerations and Ethical Usage Guidelines
            </h3>
            <p className="mb-4">
              When using our Instagram Reels downloader, it's essential to respect intellectual property rights and follow ethical guidelines. Download Reels only for personal use, educational purposes, or with explicit permission from the content creator. Avoid redistributing downloaded Reels without proper attribution, especially for commercial purposes. Always credit original creators when sharing or using downloaded content, and be mindful of copyright laws in your jurisdiction.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Troubleshooting and Optimization Tips
            </h3>
            <p className="mb-4">
              If you experience issues while downloading Instagram Reels, several troubleshooting steps can help resolve common problems. Ensure the Reel URL is correctly formatted and that the content is from a public account. Check your internet connection stability, as poor connectivity can cause download failures. Clear your browser cache and cookies if downloads consistently fail, and try using a different browser if problems persist. For optimal performance, avoid downloading multiple Reels simultaneously.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Future Developments and Platform Updates
            </h3>
            <p className="mb-4">
              Instagram continuously updates its Reels platform with new features and improvements, and our downloader evolves accordingly. We're constantly working on enhancing download speeds, adding support for new Reels formats, and improving quality preservation algorithms. Future updates will include batch downloading capabilities, automatic quality detection, and integration with cloud storage services for seamless content management and organization.
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}