import { Link } from 'react-router-dom';
import { Download, Video, Image, Camera, BookOpen, HelpCircle, Mail, Shield, FileText } from 'lucide-react';

interface SitemapSection {
  title: string;
  icon: React.ReactNode;
  links: {
    name: string;
    path: string;
    description: string;
  }[];
}

const Sitemap = () => {
  const sitemapSections: SitemapSection[] = [
    {
      title: 'Download Tools',
      icon: <Download className="w-6 h-6" />,
      links: [
        {
          name: 'Instagram Video Downloader',
          path: '/video-downloader',
          description: 'Download Instagram videos in HD quality'
        },
        {
          name: 'Instagram Story Saver',
          path: '/story-saver',
          description: 'Save Instagram stories before they expire'
        },
        {
          name: 'Instagram Photo Downloader',
          path: '/photo-downloader',
          description: 'Download high-quality Instagram photos'
        },
        {
          name: 'Instagram Reels Downloader',
          path: '/reels-downloader',
          description: 'Download trending Instagram reels'
        }
      ]
    },
    {
      title: 'Learning Resources',
      icon: <BookOpen className="w-6 h-6" />,
      links: [
        {
          name: 'Blog & Tutorials',
          path: '/blog',
          description: 'Expert tips and comprehensive guides'
        },
        {
          name: 'Instagram Tips',
          path: '/blog?category=tips',
          description: 'Pro social media advice and strategies'
        },
        {
          name: 'Download Tutorials',
          path: '/blog?category=tutorials',
          description: 'Step-by-step download instructions'
        },
        {
          name: 'Tool Reviews',
          path: '/blog?category=reviews',
          description: 'Compare different Instagram downloaders'
        }
      ]
    },
    {
      title: 'Support & Help',
      icon: <HelpCircle className="w-6 h-6" />,
      links: [
        {
          name: 'Help Center',
          path: '/help',
          description: 'Find answers to common questions'
        },
        {
          name: 'Contact Support',
          path: '/contact',
          description: 'Get personalized assistance'
        },
        {
          name: 'FAQ',
          path: '/contact#faq',
          description: 'Frequently asked questions'
        },
        {
          name: 'Report Issues',
          path: '/contact#report',
          description: 'Report bugs or technical issues'
        }
      ]
    },
    {
      title: 'Legal & Privacy',
      icon: <Shield className="w-6 h-6" />,
      links: [
        {
          name: 'Privacy Policy',
          path: '/privacy',
          description: 'How we protect your data'
        },
        {
          name: 'Terms of Service',
          path: '/terms',
          description: 'Usage guidelines and policies'
        },
        {
          name: 'Cookie Policy',
          path: '/cookies',
          description: 'Information about cookies usage'
        },
        {
          name: 'DMCA Policy',
          path: '/dmca',
          description: 'Copyright and content policies'
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Complete Site Navigation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore all our Instagram download tools, tutorials, and support resources in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sitemapSections.map((section, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-3 rounded-lg mr-4">
                    {section.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                </div>
                
                <ul className="space-y-4">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.path}
                        className="block group hover:bg-purple-50 rounded-lg p-3 transition-all duration-300"
                      >
                        <div className="font-medium text-gray-800 group-hover:text-purple-600 transition-colors mb-1">
                          {link.name}
                        </div>
                        <div className="text-sm text-gray-500 group-hover:text-purple-500 transition-colors">
                          {link.description}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick Access Links */}
          <div className="mt-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Quick Access to Popular Tools
            </h3>
            <p className="text-white/90 mb-6">
              Jump directly to our most popular Instagram download tools
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/video-downloader"
                className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center space-x-2"
              >
                <Video className="w-5 h-5" />
                <span>Video Downloader</span>
              </Link>
              <Link
                to="/story-saver"
                className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Story Saver</span>
              </Link>
              <Link
                to="/photo-downloader"
                className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center space-x-2"
              >
                <Image className="w-5 h-5" />
                <span>Photo Downloader</span>
              </Link>
              <Link
                to="/blog"
                className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center space-x-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>Tutorials</span>
              </Link>
            </div>
          </div>

          {/* SEO-Friendly Text Links */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-lg font-bold text-gray-800 mb-4">
              All SnapInsta Pages
            </h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h5 className="font-semibold text-gray-700 mb-2">Download Tools:</h5>
                <ul className="space-y-1 text-gray-600">
                  <li><Link to="/" className="hover:text-purple-600 transition-colors">Home - Instagram Downloader</Link></li>
                  <li><Link to="/video-downloader" className="hover:text-purple-600 transition-colors">Instagram Video Downloader</Link></li>
                  <li><Link to="/story-saver" className="hover:text-purple-600 transition-colors">Instagram Story Saver</Link></li>
                  <li><Link to="/photo-downloader" className="hover:text-purple-600 transition-colors">Instagram Photo Downloader</Link></li>
                  <li><Link to="/reels-downloader" className="hover:text-purple-600 transition-colors">Instagram Reels Downloader</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-gray-700 mb-2">Resources:</h5>
                <ul className="space-y-1 text-gray-600">
                  <li><Link to="/blog" className="hover:text-purple-600 transition-colors">Blog & Tutorials</Link></li>
                  <li><Link to="/blog?category=tutorials" className="hover:text-purple-600 transition-colors">Download Tutorials</Link></li>
                  <li><Link to="/blog?category=tips" className="hover:text-purple-600 transition-colors">Instagram Tips</Link></li>
                  <li><Link to="/blog?category=reviews" className="hover:text-purple-600 transition-colors">Tool Reviews</Link></li>
                  <li><Link to="/help" className="hover:text-purple-600 transition-colors">Help Center</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-gray-700 mb-2">Support & Legal:</h5>
                <ul className="space-y-1 text-gray-600">
                  <li><Link to="/contact" className="hover:text-purple-600 transition-colors">Contact Support</Link></li>
                  <li><Link to="/privacy" className="hover:text-purple-600 transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="hover:text-purple-600 transition-colors">Terms of Service</Link></li>
                  <li><Link to="/cookies" className="hover:text-purple-600 transition-colors">Cookie Policy</Link></li>
                  <li><Link to="/dmca" className="hover:text-purple-600 transition-colors">DMCA Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sitemap;