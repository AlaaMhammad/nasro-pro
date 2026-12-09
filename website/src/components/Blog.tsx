import { ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onArticle: (id: string) => void;
}

export function Blog({ onBack, onArticle }: BlogProps) {
  const articles = [
    {
      id: 'article-1',
      title: 'دليل شامل لتطوير تطبيقات الويب الحديثة باستخدام React و TypeScript',
      excerpt: 'تعرف على أفضل الممارسات والأدوات المستخدمة في تطوير تطبيقات الويب الحديثة مع Hoska Dev',
      author: 'فريق Hoska Dev',
      date: '25 ديسمبر 2024',
      readTime: '10 دقائق',
      image: '💻',
      category: 'تطوير ويب'
    },
    {
      id: 'article-2',
      title: 'كيف تبني تطبيق جوال احترافي: رحلة تطوير Nasro Pro',
      excerpt: 'قصة تطوير تطبيق Nasro Pro من الفكرة إلى التنفيذ مع شركة Hoska Dev الرائدة في التطوير',
      author: 'فريق Hoska Dev',
      date: '20 ديسمبر 2024',
      readTime: '12 دقيقة',
      image: '📱',
      category: 'تطبيقات الجوال'
    },
    {
      id: 'article-3',
      title: 'أفضل الممارسات في تصميم واجهات المستخدم (UI/UX) للتطبيقات العربية',
      excerpt: 'دليل متكامل من Hoska Dev لتصميم تجربة مستخدم متميزة للتطبيقات الموجهة للسوق العربي',
      author: 'فريق Hoska Dev',
      date: '15 ديسمبر 2024',
      readTime: '11 دقيقة',
      image: '🎨',
      category: 'تصميم'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition"
          >
            <ArrowRight className="w-5 h-5" />
            <span className="font-semibold">العودة للموقع</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">مدونة Nasro Pro</h1>
          <p className="text-xl opacity-90">
            مقالات تقنية متخصصة في البرمجة وتطوير التطبيقات من فريق 
            {' '}
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline font-semibold hover:text-cyan-200 transition"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article 
                key={article.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer"
                onClick={() => onArticle(article.id)}
              >
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 h-48 flex items-center justify-center">
                  <div className="text-8xl">{article.image}</div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-cyan-600 font-semibold mb-3">
                    <span className="bg-cyan-100 px-3 py-1 rounded-full">{article.category}</span>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    
                    <button className="text-cyan-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                      اقرأ المزيد
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            هل تحتاج لتطوير تطبيقك؟
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            فريق Hoska Dev جاهز لتحويل أفكارك إلى تطبيقات احترافية
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              زيارة موقع Hoska Dev
            </a>
            <a 
              href="https://hoskadev.com/contact" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-purple-50 transition"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 mb-2">
            © 2024 Nasro Pro. جميع الحقوق محفوظة
          </p>
          <p className="text-sm text-gray-500">
            تم التطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-cyan-400 hover:underline font-semibold"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}