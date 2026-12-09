import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogArticle1 } from './components/BlogArticle1';
import { BlogArticle2 } from './components/BlogArticle2';
import { BlogArticle3 } from './components/BlogArticle3';

export type ServiceType = 'pipe-repair' | 'leak-detection' | 'water-heater' | 'bathroom-plumbing' | 'kitchen-plumbing';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  problemDescription?: string;
  urgencyLevel?: string;
  phoneNumber?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'pipe-repair',
    date: '2024-12-15',
    time: '10:00',
    address: 'حي النرجس، الرياض',
    status: 'pending',
    price: 280,
    details: 'إصلاح تسريب أنبوب المطبخ',
    problemDescription: 'تسريب مياه من أسفل الحوض',
    urgencyLevel: 'عاجل',
    phoneNumber: '0501234567'
  },
  {
    id: '2',
    serviceType: 'leak-detection',
    date: '2024-12-10',
    time: '14:00',
    address: 'حي الياسمين، الرياض',
    status: 'completed',
    price: 350,
    details: 'كشف تسريبات المياه',
    problemDescription: 'ارتفاع فاتورة المياه بشكل غير طبيعي',
    urgencyLevel: 'عادي'
  },
  {
    id: '3',
    serviceType: 'water-heater',
    date: '2024-12-18',
    time: '09:00',
    address: 'حي العليا، الرياض',
    status: 'pending',
    price: 420,
    details: 'صيانة السخان الكهربائي',
    problemDescription: 'السخان لا يعمل بشكل جيد',
    urgencyLevel: 'عاجل',
    phoneNumber: '0509876543',
    specialRequests: 'يفضل الحضور في الصباح الباكر'
  },
  {
    id: '4',
    serviceType: 'bathroom-plumbing',
    date: '2024-12-05',
    time: '11:00',
    address: 'حي الملقا، الرياض',
    status: 'completed',
    price: 380,
    details: 'تركيب خلاط حمام جديد',
    problemDescription: 'تغيير الخلاط القديم',
    urgencyLevel: 'عادي'
  },
  {
    id: '5',
    serviceType: 'kitchen-plumbing',
    date: '2024-12-20',
    time: '13:00',
    address: 'حي الربوة، الرياض',
    status: 'in-progress',
    price: 450,
    details: 'تركيب مغسلة مطبخ جديدة',
    problemDescription: 'استبدال المغسلة القديمة بأخرى حديثة',
    urgencyLevel: 'عادي',
    phoneNumber: '0551234567'
  },
  {
    id: '6',
    serviceType: 'pipe-repair',
    date: '2024-11-28',
    time: '08:00',
    address: 'حي الورود، الرياض',
    status: 'completed',
    price: 320,
    details: 'إصلاح أنبوب الحمام المكسور',
    problemDescription: 'كسر في أنبوب الماء البارد',
    urgencyLevel: 'عاجل جداً'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@nasropro.shop';

type ViewMode = 'website' | 'app';
type AppScreen = 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms';
type WebsiteScreen = 'landing' | 'blog' | 'article-1' | 'article-2' | 'article-3';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('website');
  const [websiteScreen, setWebsiteScreen] = useState<WebsiteScreen>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setViewMode('app'); // If user is logged in, show app
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setViewMode('app');
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setViewMode('app');
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setViewMode('website');
    setWebsiteScreen('landing');
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
    setViewMode('website');
    setWebsiteScreen('landing');
  };

  // Website Mode
  if (viewMode === 'website') {
    if (websiteScreen === 'landing') {
      return (
        <LandingPage 
          onNavigateToApp={() => setViewMode('app')}
          onNavigateToBlog={() => setWebsiteScreen('blog')}
        />
      );
    }
    
    if (websiteScreen === 'blog') {
      return (
        <Blog 
          onBack={() => setWebsiteScreen('landing')}
          onArticle={(id) => setWebsiteScreen(id as WebsiteScreen)}
        />
      );
    }
    
    if (websiteScreen === 'article-1') {
      return <BlogArticle1 onBack={() => setWebsiteScreen('blog')} />;
    }
    
    if (websiteScreen === 'article-2') {
      return <BlogArticle2 onBack={() => setWebsiteScreen('blog')} />;
    }
    
    if (websiteScreen === 'article-3') {
      return <BlogArticle3 onBack={() => setWebsiteScreen('blog')} />;
    }
  }

  // App Mode - Not Logged In
  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return (
        <ForgotPassword 
          onBack={() => {
            setCurrentScreen('home');
            setViewMode('website');
            setWebsiteScreen('landing');
          }} 
        />
      );
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => {
            setCurrentScreen('home');
            setViewMode('website');
            setWebsiteScreen('landing');
          }}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as AppScreen)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as AppScreen)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onBackToWebsite={() => {
          setViewMode('website');
          setWebsiteScreen('landing');
        }}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  // App Mode - Logged In
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-cyan-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'home' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'home' ? '🏠' : '🏘️'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-cyan-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-orange-500 to-red-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'service' || currentScreen === 'order' ? '🛠️' : '🔧'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجز خدمة
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'history' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'history' ? '📋' : '📄'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'profile' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'profile' ? '👤' : '👥'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'text-purple-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {currentScreen === 'profile' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
