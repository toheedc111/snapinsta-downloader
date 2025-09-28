import { Link } from 'react-router-dom';
import { Download, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Instagram Video Downloader', path: '/video-downloader', description: 'Download HD videos instantly' },
    { name: 'Instagram Story Saver', path: '/story-saver', description: 'Save stories before they expire' },
    { name: 'Instagram Photo Downloader', path: '/photo-downloader', description: 'High-quality image downloads' },
    { name: 'Instagram Reels Downloader', path: '/reels-downloader', description: 'Download trending reels' }
  ];

  const supportLinks = [
    { name: 'Help Center', path: '/help', description: 'Get instant support' },
    { name: 'Contact Us', path: '/contact', description: 'Reach our team' },
    { name: 'Privacy Policy', path: '/privacy', description: 'Your data protection' },
    { name: 'Terms of Service', path: '/terms', description: 'Usage guidelines' }
  ];

  const resourceLinks = [
    { name: 'Blog & Tutorials', path: '/blog', description: 'Expert tips and guides' },
    { name: 'Instagram Tips', path: '/blog?category=tips', description: 'Pro social media advice' },
    { name: 'Download Guides', path: '/blog?category=tutorials', description: 'Step-by-step tutorials' },
    { name: 'Tool Reviews', path: '/blog?category=reviews', description: 'Compare downloaders' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-2 rounded-lg">
                <Download className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                SnapInsta
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              The fastest and most reliable Instagram downloader. Save videos, photos, stories, and reels with just one click.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-2 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-2 rounded-lg hover:from-blue-500 hover:to-blue-700 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-2 rounded-lg hover:from-blue-700 hover:to-blue-900 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Download Tools */}
          <div>
            <h3 className="text-lg font-bold mb-4">Download Tools</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="block group"
                  >
                    <div className="text-white font-medium group-hover:text-pink-400 transition-colors">
                      {link.name}
                    </div>
                    <div className="text-sm text-gray-400 group-hover:text-pink-300 transition-colors">
                      {link.description}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Learning */}
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="block group"
                  >
                    <div className="text-white font-medium group-hover:text-pink-400 transition-colors">
                      {link.name}
                    </div>
                    <div className="text-sm text-gray-400 group-hover:text-pink-300 transition-colors">
                      {link.description}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="block group"
                  >
                    <div className="text-white font-medium group-hover:text-pink-400 transition-colors">
                      {link.name}
                    </div>
                    <div className="text-sm text-gray-400 group-hover:text-pink-300 transition-colors">
                      {link.description}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>support@snapinsta.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} SnapInsta. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/disclaimer" className="text-gray-400 hover:text-white transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}