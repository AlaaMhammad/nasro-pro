import { useState } from 'react';
import { Wrench, CheckCircle, Star, Download, Send, Menu, X, ArrowLeft, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface LandingPageProps {
  onNavigateToApp: () => void;
  onNavigateToBlog: () => void;
}

export function LandingPage({ onNavigateToApp, onNavigateToBlog }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const services = [
    { icon: '🔧', title: 'إصلاح الأنابيب', description: 'خدمة سريعة لإصلاح جميع أنواع تسريبات الأنابيب' },
    { icon: '💧', title: 'كشف التسريبات', description: 'تقنية حديثة للكشف عن التسريبات الخفية' },
    { icon: '♨️', title: 'صيانة السخانات', description: 'صيانة وإصلاح جميع أنواع السخانات' },
    { icon: '🚿', title: 'سباكة الحمامات', description: 'تركيب وإصلاح جميع تجهيزات الحمامات' },
    { icon: '🚰', title: 'سباكة المطابخ', description: 'حلول متكاملة لسباكة المطابخ' },
  ];

  const testimonials = [
    {
      name: 'أحمد المالكي',
      rating: 5,
      comment: 'خدمة ممتازة وسريعة! تم حل مشكلة التسريب في نفس اليوم. أنصح بالتعامل مع Nasro Pro',
      date: '15 ديسمبر 2024'
    },
    {
      name: 'فاطمة السعيد',
      rating: 5,
      comment: 'فريق محترف جداً والأسعار معقولة. التطبيق سهل الاستخدام وتم تنفيذ الخدمة بدقة عالية',
      date: '10 ديسمبر 2024'
    },
    {
      name: 'محمد العتيبي',
      rating: 5,
      comment: 'تجربة رائعة من البداية للنهاية. الفني كان على دراية كاملة وأنهى العمل بكفاءة',
      date: '5 ديسمبر 2024'
    },
    {
      name: 'نورة القحطاني',
      rating: 5,
      comment: 'أفضل خدمة سباكة جربتها! سرعة في الاستجابة واحترافية في التعامل',
      date: '28 نوفمبر 2024'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Wrench className="w-8 h-8 text-cyan-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Nasro Pro
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-cyan-600 transition">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-cyan-600 transition">الخدمات</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-cyan-600 transition">آراء العملاء</button>
              <button onClick={onNavigateToBlog} className="text-gray-700 hover:text-cyan-600 transition">المدونة</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-cyan-600 transition">تواصل معنا</button>
              <button 
                onClick={onNavigateToApp}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition"
              >
                تسجيل الدخول
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-right text-gray-700 hover:text-cyan-600 py-2">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-right text-gray-700 hover:text-cyan-600 py-2">الخدمات</button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-right text-gray-700 hover:text-cyan-600 py-2">آراء العملاء</button>
              <button onClick={onNavigateToBlog} className="block w-full text-right text-gray-700 hover:text-cyan-600 py-2">المدونة</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-right text-gray-700 hover:text-cyan-600 py-2">تواصل معنا</button>
              <button 
                onClick={onNavigateToApp}
                className="block w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full"
              >
                تسجيل الدخول
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100 py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full opacity-10 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400 rounded-full opacity-10 -ml-40 -mb-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                حلول السباكة المنزلية
                <span className="block text-cyan-600 mt-2">بكل احترافية</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                خدمات سباكة متكاملة على مدار الساعة. احجز خدمتك الآن واستمتع بتجربة سريعة واحترافية
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onNavigateToApp}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition transform hover:scale-105"
                >
                  ابدأ الآن
                </button>
                <button 
                  onClick={() => scrollToSection('download')}
                  className="bg-white text-cyan-600 border-2 border-cyan-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-cyan-50 transition"
                >
                  حمّل التطبيق
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600">5000+</div>
                  <div className="text-sm text-gray-600">عميل راض</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600">24/7</div>
                  <div className="text-sm text-gray-600">خدمة متواصلة</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600">99%</div>
                  <div className="text-sm text-gray-600">رضا العملاء</div>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform -rotate-3">
                  <div className="text-9xl text-center">🔧</div>
                  <h3 className="text-2xl font-bold text-center mt-4 text-gray-800">خدمة احترافية</h3>
                  <p className="text-center text-gray-600 mt-2">فريق من المحترفين في خدمتك</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نقدم مجموعة شاملة من خدمات السباكة المنزلية</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <button 
                  onClick={onNavigateToApp}
                  className="mt-6 text-cyan-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  احجز الآن
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            ))}
            
            {/* Powered by Hoska Dev Card */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 border-2 border-purple-200">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">تطوير احترافي</h3>
              <p className="text-gray-600 mb-4">
                تم تطوير هذا التطبيق بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-semibold hover:underline">Hoska Dev</a>
                ، الشركة الرائدة في تطوير الحلول الرقمية المبتكرة
              </p>
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
              >
                زيارة الموقع
                <ArrowLeft className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">نفخر بثقة عملائنا ورضاهم عن خدماتنا</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{testimonial.comment}</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Download className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">حمّل تطبيق Nasro Pro</h2>
            <p className="text-xl mb-8 opacity-90">
              احصل على خدمات السباكة بسرعة وسهولة من خلال تطبيقنا
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs">متوفر على</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </button>
              
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs">متوفر على</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </button>
            </div>
            
            <p className="text-sm opacity-75">
              قريباً على متاجر التطبيقات | الويب متاح الآن
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نسعد بالرد على استفساراتك ومساعدتك</p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">الاسم</label>
                <input 
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-600 focus:outline-none transition"
                  placeholder="أدخل اسمك"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني</label>
                <input 
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-600 focus:outline-none transition"
                  placeholder="example@email.com"
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">رقم الجوال</label>
              <input 
                type="tel"
                required
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-600 focus:outline-none transition"
                placeholder="05xxxxxxxx"
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">الرسالة</label>
              <textarea 
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                rows={5}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-600 focus:outline-none transition resize-none"
                placeholder="اكتب رسالتك هنا..."
              ></textarea>
            </div>
            
            {formSubmitted ? (
              <div className="bg-green-100 text-green-700 px-6 py-4 rounded-xl flex items-center gap-3">
                <CheckCircle className="w-6 h-6" />
                <span className="font-semibold">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً</span>
              </div>
            ) : (
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                إرسال الرسالة
              </button>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-8 h-8 text-cyan-400" />
                <span className="text-2xl font-bold">Nasro Pro</span>
              </div>
              <p className="text-gray-400">
                حلول السباكة المنزلية الاحترافية على مدار الساعة
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-cyan-400 transition">الرئيسية</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-cyan-400 transition">الخدمات</button></li>
                <li><button onClick={onNavigateToBlog} className="hover:text-cyan-400 transition">المدونة</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 transition">تواصل معنا</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-gray-400">
                <li>📧 info@sarosibakapro.shop</li>
                <li>📱 +966 50 123 4567</li>
                <li>📍 الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">تابعنا</h3>
              <div className="flex gap-4">
                <a href="https://facebook.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-cyan-600 transition">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-cyan-600 transition">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-cyan-600 transition">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-cyan-600 transition">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p className="mb-2">
              © 2024 Nasro Pro. جميع الحقوق محفوظة | <a href="http://nasropro.shop" className="hover:text-cyan-400 transition">nasropro.shop</a>
            </p>
            <p className="text-sm">
              تم التطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline font-semibold">Hoska Dev</a>
              {' '}- شركة متخصصة في تطوير الحلول الرقمية والتطبيقات المبتكرة
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}