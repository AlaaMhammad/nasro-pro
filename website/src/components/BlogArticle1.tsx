import { ArrowRight, Calendar, Clock, User, ExternalLink, Share2 } from 'lucide-react';

interface BlogArticle1Props {
  onBack: () => void;
}

export function BlogArticle1({ onBack }: BlogArticle1Props) {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition"
          >
            <ArrowRight className="w-5 h-5" />
            <span className="font-semibold">العودة للمدونة</span>
          </button>
        </div>
      </header>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Hero Image */}
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 h-96 flex items-center justify-center">
            <div className="text-9xl">💻</div>
          </div>

          {/* Article Content */}
          <div className="p-8 md:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>فريق Hoska Dev</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>25 ديسمبر 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10 دقائق قراءة</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              دليل شامل لتطوير تطبيقات الويب الحديثة باستخدام React و TypeScript
            </h1>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                في عالم تطوير الويب المتسارع، أصبحت تقنيات React و TypeScript من الأدوات الأساسية التي لا غنى عنها لبناء تطبيقات ويب حديثة وقابلة للتطوير. في{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Hoska Dev
                  <ExternalLink className="w-4 h-4" />
                </a>
                ، نستخدم هذه التقنيات المتقدمة لتطوير حلول رقمية مبتكرة لعملائنا في جميع أنحاء المملكة العربية السعودية والعالم العربي.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">لماذا React؟</h2>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                React هي مكتبة JavaScript تم تطويرها بواسطة فيسبوك (Meta حالياً) وأصبحت المعيار الذهبي لتطوير واجهات المستخدم التفاعلية. في شركة{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                ، نختار React لعدة أسباب جوهرية:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. المكونات القابلة لإعادة الاستخدام</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                أحد أهم مميزات React هو نظام المكونات (Components). كل مكون هو وحدة مستقلة يمكن إعادة استخدامها في أماكن متعددة من التطبيق. على سبيل المثال، عند تطوير تطبيق Nasro Pro، قمنا ببناء مكونات مثل ServiceCard و OrderForm التي يمكن استخدامها بسهولة في صفحات مختلفة. هذا النهج يوفر الوقت ويقلل من تكرار الكود ويسهل الصيانة المستقبلية.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                في{' '}
                <a 
                  href="https://hoskadev.com/services" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  خدماتنا في Hoska Dev
                </a>
                ، نضع تركيزاً كبيراً على بناء مكتبة مكونات شاملة لكل مشروع، مما يضمن التناسق في التصميم وسرعة التطوير.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Virtual DOM لأداء أفضل</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                React تستخدم تقنية Virtual DOM الذكية التي تحدث الصفحة بكفاءة عالية. بدلاً من تحديث DOM الحقيقي مباشرة (وهو عملية بطيئة)، React تقوم بإنشاء نسخة افتراضية من DOM في الذاكرة، تقارن التغييرات، ثم تحدث فقط العناصر التي تغيرت. هذا يجعل التطبيقات أسرع وأكثر استجابة حتى مع البيانات الضخمة والتفاعلات المعقدة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. مجتمع ضخم ونظام بيئي غني</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                React تمتلك واحداً من أكبر المجتمعات في عالم تطوير الويب. هذا يعني وجود آلاف المكتبات والأدوات الجاهزة التي يمكن دمجها مع React. في مشاريعنا في{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                ، نستفيد من مكتبات مثل React Router للتنقل، React Query لإدارة البيانات، و Framer Motion للرسوم المتحركة الرائعة.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">لماذا TypeScript؟</h2>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                TypeScript هي لغة برمجة مبنية على JavaScript لكنها تضيف نظام أنواع ثابت (Static Typing). هذا قد يبدو تعقيداً إضافياً في البداية، لكن الفوائد طويلة المدى هائلة، خاصة للمشاريع الكبيرة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. اكتشاف الأخطاء مبكراً</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                مع TypeScript، يتم اكتشاف العديد من الأخطاء أثناء الكتابة وليس أثناء التشغيل. إذا حاولت تمرير نوع بيانات خاطئ لدالة ما، سيخبرك المحرر فوراً. هذا يقلل بشكل كبير من الأخطاء ويوفر ساعات من التصحيح. في تطبيق Nasro Pro، على سبيل المثال، كل طلب (Order) له نوع محدد يضمن أن جميع البيانات المطلوبة موجودة وبالتنسيق الصحيح.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. إكمال تلقائي ذكي (IntelliSense)</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                عند استخدام TypeScript مع محررات مثل VS Code، تحصل على إكمال تلقائي دقيق جداً. المحرر يعرف بالضبط ما هي الخصائص والدوال المتاحة لكل كائن. هذا يزيد من سرعة التطوير ويقلل من الحاجة للرجوع للوثائق باستمرار. فريقنا في{' '}
                <a 
                  href="https://hoskadev.com/about" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                {' '}يقدر هذه الميزة كثيراً حيث تساعدنا على تسليم المشاريع بجودة عالية وفي وقت أقصر.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. توثيق ذاتي للكود</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                الأنواع في TypeScript تعمل كتوثيق حي للكود. عندما ترى دالة تقبل معامل من نوع User، تعرف فوراً ما هي الخصائص المتوقعة. هذا مفيد جداً عند العمل في فريق أو العودة لكود قديم بعد فترة طويلة.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الجمع بين React و TypeScript</h2>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                عندما تجمع بين قوة React في بناء واجهات المستخدم وأمان TypeScript في كتابة الكود، تحصل على تجربة تطوير استثنائية. في{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                ، نستخدم هذه الثنائية القوية في جميع مشاريعنا الحديثة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">مثال عملي: مكون حجز الخدمة</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                دعونا نلقي نظرة على مثال من تطبيق Nasro Pro. لدينا مكون ServiceBooking الذي يسمح للمستخدم بحجز خدمة سباكة. باستخدام TypeScript، نحدد بوضوح أنواع البيانات المتوقعة:
              </p>

              <div className="bg-gray-900 text-gray-100 p-6 rounded-xl mb-6 overflow-x-auto">
                <pre className="text-sm"><code>{`interface BookingProps {
  serviceType: 'pipe-repair' | 'leak-detection' | 'water-heater';
  onSubmit: (data: BookingData) => void;
  isUrgent?: boolean;
}

interface BookingData {
  address: string;
  phoneNumber: string;
  problemDescription: string;
  urgencyLevel: 'normal' | 'urgent' | 'emergency';
}

function ServiceBooking({ serviceType, onSubmit, isUrgent = false }: BookingProps) {
  // React component logic here
}`}</code></pre>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                هذا النوع من التحديد الدقيق يضمن أن أي مطور في الفريق يفهم بوضوح كيفية استخدام المكون وما هي البيانات المطلوبة. هذا النهج الاحترافي هو ما يميز مشاريع{' '}
                <a 
                  href="https://hoskadev.com/portfolio" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                .
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">أدوات ومكتبات أساسية</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Tailwind CSS للتصميم</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Tailwind CSS هو إطار عمل CSS يعتمد على فكرة utility-first. بدلاً من كتابة CSS مخصص لكل عنصر، تستخدم فئات (classes) جاهزة. هذا يسرع التطوير بشكل كبير ويضمن تناسق التصميم. في تطبيق Nasro Pro، استخدمنا Tailwind لبناء واجهة مستخدم جميلة ومتجاوبة بسرعة قياسية.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. React Hook Form لإدارة النماذج</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                النماذج جزء أساسي من معظم التطبيقات، وإدارتها بشكل صحيح يمكن أن تكون معقدة. React Hook Form تجعل هذا سهلاً جداً مع الحفاظ على الأداء العالي. في Nasro Pro، استخدمناها لإدارة نماذج الحجز والتواصل بكفاءة.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Zustand أو Redux لإدارة الحالة</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                عندما يكبر التطبيق، تصبح إدارة الحالة (State Management) ضرورية. Zustand هي مكتبة خفيفة وسهلة الاستخدام لهذا الغرض. البديل الأقدم والأكثر شهرة هو Redux، لكن Zustand أصبحت خياراً شائعاً للمشاريع الحديثة بفضل بساطتها.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">أفضل الممارسات من Hoska Dev</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. تقسيم المكونات بذكاء</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                تجنب المكونات الضخمة التي تفعل كل شيء. قسّم تطبيقك إلى مكونات صغيرة ومتخصصة. كل مكون يجب أن يكون له مسؤولية واحدة واضحة. في{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  Hoska Dev
                </a>
                ، نتبع قاعدة "إذا كان المكون يزيد عن 200 سطر، فكر في تقسيمه".
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. استخدم Custom Hooks</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Custom Hooks طريقة رائعة لإعادة استخدام المنطق بين المكونات. مثلاً، في Nasro Pro، لدينا useLocalStorage hook يسهل التعامل مع localStorage، و useAuth hook لإدارة حالة تسجيل الدخول.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. التعليقات والتوثيق</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                مع أن TypeScript يوفر الكثير من التوثيق الذاتي، لا تهمل التعليقات المفيدة. اشرح "لماذا" وليس "ماذا". الكود يوضح ماذا تفعل، لكن التعليقات توضح لماذا اتخذت هذا القرار التصميمي.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. الاختبارات ضرورية</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                الاختبارات ليست رفاهية، بل ضرورة. استخدم مكتبات مثل Jest و React Testing Library لكتابة اختبارات شاملة. في{' '}
                <a 
                  href="https://hoskadev.com/services/quality-assurance" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  خدمات ضمان الجودة في Hoska Dev
                </a>
                ، نضمن أن كل مشروع يخضع لاختبارات صارمة قبل التسليم.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الأداء والتحسين</h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Code Splitting</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                لا تحمّل كل الكود دفعة واحدة. استخدم React.lazy و Suspense لتحميل المكونات فقط عند الحاجة. هذا يقلل حجم الحزمة الأولية ويحسن سرعة تحميل التطبيق بشكل ملحوظ.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Memoization الذكية</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                استخدم React.memo و useMemo و useCallback بحكمة لتجنب إعادة الرسم غير الضرورية. لكن لا تبالغ - الاستخدام المفرط يمكن أن يضر الأداء بدلاً من تحسينه.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. الصور والأصول</h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                ضغط الصور واستخدام تنسيقات حديثة مثل WebP يمكن أن يحدث فرقاً كبيراً في سرعة التحميل. استخدم أيضاً lazy loading للصور التي تظهر في أسفل الصفحة.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخاتمة</h2>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                تطوير تطبيقات الويب الحديثة باستخدام React و TypeScript يوفر تجربة تطوير ممتازة ومنتج نهائي عالي الجودة. في{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-600 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Hoska Dev
                  <ExternalLink className="w-4 h-4" />
                </a>
                ، نستخدم هذه التقنيات المتقدمة لتحويل أفكار عملائنا إلى تطبيقات واقعية ناجحة.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                سواء كنت مطوراً مبتدئاً تتعلم الأساسيات أو محترفاً يبحث عن أفضل الممارسات، نأمل أن يكون هذا الدليل مفيداً لك. تذكر أن التطوير هو رحلة تعلم مستمرة، والتقنيات تتطور باستمرار.
              </p>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl mt-12 border-2 border-purple-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">هل تحتاج لتطوير تطبيقك؟</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  فريق{' '}
                  <a 
                    href="https://hoskadev.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-600 font-semibold hover:underline"
                  >
                    Hoska Dev
                  </a>
                  {' '}جاهز لمساعدتك في تحويل فكرتك إلى تطبيق احترافي باستخدام أحدث التقنيات. نحن متخصصون في تطوير تطبيقات الويب والجوال، تصميم واجهات المستخدم، وتقديم حلول رقمية متكاملة.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://hoskadev.com/contact" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition inline-flex items-center gap-2"
                  >
                    تواصل معنا
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://hoskadev.com/portfolio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-purple-600 border-2 border-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-50 transition inline-flex items-center gap-2"
                  >
                    شاهد أعمالنا
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold">شارك المقال:</span>
                <div className="flex gap-3">
                  <button className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <a 
                    href="https://twitter.com/hoskadev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-900 transition"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://linkedin.com/company/hoskadev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-700 text-white p-3 rounded-full hover:bg-blue-800 transition"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">مقالات ذات صلة</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">كيف تبني تطبيق جوال احترافي</h3>
            <p className="text-gray-600 text-sm">قصة تطوير تطبيق Nasro Pro مع Hoska Dev</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">أفضل الممارسات في UI/UX</h3>
            <p className="text-gray-600 text-sm">دليل تصميم التطبيقات العربية</p>
          </div>
        </div>
      </section>
    </div>
  );
}
