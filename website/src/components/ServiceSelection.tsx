import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'pipe-repair' as ServiceType,
      name: 'إصلاح الأنابيب',
      description: 'إصلاح تسريبات وكسور الأنابيب',
      icon: '🔧',
      price: 'من 200 ريال',
      color: 'from-blue-600 to-cyan-600',
      features: ['كشف التسريبات', 'إصلاح الكسور', 'استبدال الأنابيب', 'ضمان سنة']
    },
    {
      id: 'leak-detection' as ServiceType,
      name: 'كشف التسريبات',
      icon: '💧',
      description: 'كشف تسريبات المياه بأحدث الأجهزة',
      price: 'من 250 ريال',
      color: 'from-cyan-600 to-teal-600',
      features: ['أجهزة حديثة', 'تقرير مفصل', 'حلول فورية', 'دقة عالية']
    },
    {
      id: 'water-heater' as ServiceType,
      name: 'صيانة السخانات',
      icon: '🔥',
      description: 'صيانة وإصلاح السخانات الكهربائية والغاز',
      price: 'من 300 ريال',
      color: 'from-orange-600 to-red-600',
      features: ['تنظيف شامل', 'فحص كامل', 'قطع أصلية', 'ضمان 6 أشهر']
    },
    {
      id: 'bathroom-plumbing' as ServiceType,
      name: 'سباكة الحمامات',
      icon: '🚿',
      description: 'تركيب وصيانة تجهيزات الحمامات',
      price: 'من 250 ريال',
      color: 'from-purple-600 to-pink-600',
      features: ['تركيب خلاطات', 'صيانة دش', 'تركيب مراحيض', 'تنظيف مجاري']
    },
    {
      id: 'kitchen-plumbing' as ServiceType,
      name: 'سباكة المطابخ',
      icon: '🚰',
      description: 'تركيب وصيانة مغاسل ومواسير المطبخ',
      price: 'من 220 ريال',
      color: 'from-green-600 to-teal-700',
      features: ['تركيب مغاسل', 'صيانة خلاطات', 'فلاتر مياه', 'تصليح أحواض']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">حدد الخدمة التي تحتاجها من خدمات السباكة المنزلية</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  احجز الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-blue-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🌟</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">خدمة احترافية مضمونة</p>
            <p className="text-xs text-gray-600">
              فنيون مدربون وخبرة طويلة في جميع أعمال السباكة المنزلية
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
