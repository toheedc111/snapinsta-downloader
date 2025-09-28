import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User, ArrowRight, Tag, Image, Video, Download } from 'lucide-react';
import SEOHead, { generatePageSEO } from '../components/SEOHead';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Complete Instagram Video Download Guide 2025: HD Quality & Fast Downloads',
    excerpt: 'Master the art of downloading Instagram videos in HD quality. Learn professional techniques, best tools, and optimization methods for content creators and marketers.',
    category: 'tutorials',
    author: 'Sarah Johnson',
    date: '2025-01-15',
    readTime: '12 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram%20video%20download%20tutorial%20HD%20quality%20smartphone%20professional&image_size=landscape_16_9',
    tags: ['Instagram Video Downloader', 'HD Download', 'Tutorial', 'IG Video Saver']
  },
  {
    id: '2',
    title: 'How to Download Instagram Reels: Complete 2025 Guide with Audio',
    excerpt: 'Step-by-step guide to downloading Instagram Reels with original audio quality. Includes tips for batch downloading and format conversion.',
    category: 'tutorials',
    author: 'Mike Chen',
    date: '2025-01-12',
    readTime: '10 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram%20reels%20download%20guide%20mobile%20phone%20vertical%20video&image_size=landscape_16_9',
    tags: ['Instagram Reels', 'Reels Downloader', 'Audio Download', 'Mobile']
  },
  {
    id: '3',
    title: 'Instagram Story Saver: Download Stories Before They Expire',
    excerpt: 'Never miss important Instagram Stories again. Learn how to save stories, highlights, and temporary content with our advanced story saver techniques.',
    category: 'tutorials',
    author: 'Emma Davis',
    date: '2025-01-10',
    readTime: '8 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram%20stories%20saver%20smartphone%20interface%20social%20media&image_size=landscape_16_9',
    tags: ['Instagram Stories', 'Story Saver', 'Highlights', 'Temporary Content']
  },
  {
    id: '4',
    title: 'Best Instagram Photo Downloader Tools: High-Resolution Image Extraction',
    excerpt: 'Compare the top Instagram photo downloaders for 2025. Download single images, carousel posts, and maintain original quality with these professional tools.',
    category: 'reviews',
    author: 'Alex Rodriguez',
    date: '2025-01-08',
    readTime: '15 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=instagram%20photo%20downloader%20high%20resolution%20image%20gallery&image_size=landscape_16_9',
    tags: ['Instagram Photos', 'Photo Downloader', 'High Resolution', 'Carousel Posts']
  },
  {
    id: '5',
    title: 'Instagram Downloader Security: Safe Downloading Practices 2025',
    excerpt: 'Protect yourself while downloading Instagram content. Learn about secure downloading methods, privacy protection, and avoiding malicious tools.',
    category: 'security',
    author: 'Dr. Lisa Wang',
    date: '2025-01-05',
    readTime: '11 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cybersecurity%20shield%20instagram%20download%20protection%20digital%20safety&image_size=landscape_16_9',
    tags: ['Security', 'Privacy', 'Safe Downloading', 'Instagram Safety']
  },
  {
    id: '6',
    title: 'IGTV Download Guide: Long-Form Instagram Video Extraction',
    excerpt: 'Master IGTV downloading with our comprehensive guide. Learn to extract long-form Instagram videos, maintain quality, and organize your content library.',
    category: 'tutorials',
    author: 'James Thompson',
    date: '2025-01-03',
    readTime: '9 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=IGTV%20download%20long%20form%20video%20instagram%20content&image_size=landscape_16_9',
    tags: ['IGTV', 'Long-form Video', 'Instagram TV', 'Video Extraction']
  },
  {
    id: '7',
    title: 'Instagram Content Backup: Complete Archive Solution for Creators',
    excerpt: 'Create comprehensive backups of your Instagram content. Essential strategies for content creators, influencers, and businesses to protect their digital assets.',
    category: 'tips',
    author: 'Maria Garcia',
    date: '2025-01-01',
    readTime: '13 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=content%20backup%20digital%20archive%20instagram%20creator%20tools&image_size=landscape_16_9',
    tags: ['Content Backup', 'Archive', 'Creator Tools', 'Digital Assets']
  },
  {
    id: '8',
    title: 'Instagram API vs Downloaders: Legal Considerations for 2025',
    excerpt: 'Understand the legal landscape of Instagram content downloading. Compare official API access with third-party downloaders and stay compliant.',
    category: 'legal',
    author: 'Robert Kim',
    date: '2025-12-28',
    readTime: '14 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=legal%20documents%20instagram%20API%20compliance%20digital%20law&image_size=landscape_16_9',
    tags: ['Legal', 'Instagram API', 'Compliance', 'Copyright']
  },
  {
    id: '9',
    title: 'Mobile Instagram Downloaders: Best Apps for iOS and Android',
    excerpt: 'Discover the top mobile apps for downloading Instagram content on smartphones. Compare features, performance, and user experience across platforms.',
    category: 'reviews',
    author: 'Sophie Chen',
    date: '2025-12-25',
    readTime: '10 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20apps%20instagram%20downloader%20iOS%20android%20smartphone&image_size=landscape_16_9',
    tags: ['Mobile Apps', 'iOS', 'Android', 'Smartphone']
  },
  {
    id: '10',
    title: 'Instagram Downloader Performance: Speed Optimization Techniques',
    excerpt: 'Maximize your Instagram download speeds with advanced optimization techniques. Learn about CDN usage, parallel processing, and bandwidth management.',
    category: 'technical',
    author: 'David Park',
    date: '2025-12-22',
    readTime: '12 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=speed%20optimization%20performance%20metrics%20download%20technology&image_size=landscape_16_9',
    tags: ['Performance', 'Speed Optimization', 'CDN', 'Technical']
  },
  {
    id: '11',
    title: 'Batch Instagram Download: Mass Content Extraction Strategies',
    excerpt: 'Learn efficient methods for downloading multiple Instagram posts simultaneously. Perfect for content creators managing large archives and backup operations.',
    category: 'tutorials',
    author: 'Anna Kowalski',
    date: '2025-12-20',
    readTime: '11 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=batch%20download%20multiple%20files%20instagram%20content%20management&image_size=landscape_16_9',
    tags: ['Batch Download', 'Mass Extraction', 'Content Management', 'Automation']
  },
  {
    id: '12',
    title: 'Instagram Video Quality Guide: Understanding Compression and Formats',
    excerpt: 'Deep dive into Instagram video compression, quality settings, and optimal download formats. Essential knowledge for maintaining video quality.',
    category: 'technical',
    author: 'Carlos Martinez',
    date: '2025-12-18',
    readTime: '16 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=video%20quality%20compression%20formats%20technical%20analysis&image_size=landscape_16_9',
    tags: ['Video Quality', 'Compression', 'Formats', 'Technical Analysis']
  },
  {
    id: '13',
    title: 'Instagram Downloader Troubleshooting: Common Issues and Solutions',
    excerpt: 'Solve common Instagram downloading problems with our comprehensive troubleshooting guide. Fix errors, improve reliability, and optimize performance.',
    category: 'support',
    author: 'Jennifer Lee',
    date: '2025-12-15',
    readTime: '9 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=troubleshooting%20technical%20support%20problem%20solving%20computer&image_size=landscape_16_9',
    tags: ['Troubleshooting', 'Support', 'Error Fixing', 'Technical Help']
  },
  {
    id: '14',
    title: 'Future of Instagram Downloading: AI and Machine Learning Integration',
    excerpt: 'Explore how artificial intelligence is revolutionizing Instagram content downloading. Discover upcoming features and technological advancements.',
    category: 'news',
    author: 'Dr. Michael Zhang',
    date: '2025-12-12',
    readTime: '13 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=artificial%20intelligence%20machine%20learning%20future%20technology&image_size=landscape_16_9',
    tags: ['AI', 'Machine Learning', 'Future Tech', 'Innovation']
  },
  {
    id: '15',
    title: 'Instagram Content Creator Tools: Download, Edit, and Repurpose Guide',
    excerpt: 'Complete workflow for content creators: download Instagram content, edit professionally, and repurpose across multiple platforms effectively.',
    category: 'tips',
    author: 'Rachel Green',
    date: '2025-12-10',
    readTime: '18 min read',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=content%20creator%20tools%20editing%20workflow%20social%20media&image_size=landscape_16_9',
    tags: ['Content Creation', 'Editing', 'Workflow', 'Creator Tools']
  }
];

const categories = [
  { id: 'all', name: 'All Posts', count: mockPosts.length },
  { id: 'tutorials', name: 'Tutorials', count: mockPosts.filter(p => p.category === 'tutorials').length },
  { id: 'news', name: 'News', count: mockPosts.filter(p => p.category === 'news').length },
  { id: 'tips', name: 'Tips', count: mockPosts.filter(p => p.category === 'tips').length }
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts] = useState<BlogPost[]>(mockPosts);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const handleImageError = (postId: string) => {
    setImageErrors(prev => new Set([...prev, postId]));
  };

  const getFallbackIcon = (category: string) => {
    switch (category) {
      case 'tutorials':
        return Video;
      case 'reviews':
        return Download;
      case 'tips':
        return Image;
      default:
        return Image;
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <SEOHead {...generatePageSEO.blog()} />
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              Instagram Tips &amp; Tutorials
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Stay updated with the latest Instagram trends, tips, and tutorials to maximize your social media presence. 
              Try our 
              <Link to="/video-downloader" className="text-white underline hover:text-purple-200 transition-colors">
                Instagram Video Downloader
              </Link> while you learn!
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Search Bar */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search articles, tips, and tutorials..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  />
                  <Search className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative">
                  {imageErrors.has(post.id) ? (
                    <div className="w-full h-48 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 flex items-center justify-center">
                      {(() => {
                        const IconComponent = getFallbackIcon(post.category);
                        return <IconComponent className="w-16 h-16 text-white/80" />;
                      })()}
                    </div>
                  ) : (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                      onError={() => handleImageError(post.id)}
                      loading="lazy"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-purple-600 capitalize">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <Link to={`/blog/${post.id}`}>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 hover:text-purple-600 transition-colors cursor-pointer">
                      {post.title}
                    </h2>
                  </Link>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  {post.category === 'tutorials' && (
                    <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <p className="text-sm text-purple-700">
                        💡 Ready to try? Use our 
                        <Link to="/video-downloader" className="font-medium underline hover:text-purple-800">
                          Video Downloader
                        </Link> or 
                        <Link to="/story-saver" className="font-medium underline hover:text-purple-800">
                          Story Saver
                        </Link> now!
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(post.date)}
                      </div>
                    </div>
                    <span className="text-purple-600 font-medium">{post.readTime}</span>
                  </div>

                  <Link
                    to={`/blog/${post.id}`}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">No articles found</h3>
                <p className="text-gray-600">
                  Try adjusting your search terms or category filter to find what you're looking for.
                </p>
              </div>
            </div>
          )}

          {/* Newsletter Signup */}
          <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Updated with Instagram Tips
            </h3>
            <p className="text-white/80 mb-6">
              Get the latest Instagram tips, tutorials, and news delivered to your inbox weekly. 
              Plus, get instant access to our 
              <Link to="/video-downloader" className="text-white underline hover:text-purple-200 transition-colors">
                premium downloader tools
              </Link>!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-purple-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}