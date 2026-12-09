import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    phoneNumber: '',
    details: '',
    problemDescription: '',
    urgencyLevel: '',
    specialRequests: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'pipe-repair' ? 'إصلاح الأنابيب' : 
    serviceType === 'leak-detection' ? 'كشف التسريبات' : 
    serviceType === 'water-heater' ? 'صيانة السخانات' :
    serviceType === 'bathroom-plumbing' ? 'سباكة الحمامات' :
    'سباكة المطابخ';

  const serviceIcon = 
    serviceType === 'pipe-repair' ? '🔧' : 
    serviceType === 'leak-detection' ? '💧' : 
    serviceType === 'water-heater' ? '🔥' :
    serviceType === 'bathroom-plumbing' ? '🚿' :
    '🚰';

  const urgencyLevels = ['عادي', 'عاجل', 'عاجل جداً', 'طوارئ'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الخدمة
    if (serviceType === 'pipe-repair') {
      basePrice = 200;
      if (formData.urgencyLevel === 'عاجل') basePrice = 250;
      if (formData.urgencyLevel === 'عاجل جداً') basePrice = 300;
      if (formData.urgencyLevel === 'طوارئ') basePrice = 350;
    } else if (serviceType === 'leak-detection') {
      basePrice = 250;
      if (formData.urgencyLevel === 'عاجل') basePrice = 300;
      if (formData.urgencyLevel === 'عاجل جداً') basePrice = 350;
      if (formData.urgencyLevel === 'طوارئ') basePrice = 400;
    } else if (serviceType === 'water-heater') {
      basePrice = 300;
      if (formData.urgencyLevel === 'عاجل') basePrice = 350;
      if (formData.urgencyLevel === 'عاجل جداً') basePrice = 400;
      if (formData.urgencyLevel === 'طوارئ') basePrice = 450;
    } else if (serviceType === 'bathroom-plumbing') {
      basePrice = 250;
      if (formData.urgencyLevel === 'عاجل') basePrice = 300;
      if (formData.urgencyLevel === 'عاجل جداً') basePrice = 350;
      if (formData.urgencyLevel === 'طوارئ') basePrice = 400;
    } else if (serviceType === 'kitchen-plumbing') {
      basePrice = 220;
      if (formData.urgencyLevel === 'عاجل') basePrice = 270;
      if (formData.urgencyLevel === 'عاجل جداً') basePrice = 320;
      if (formData.urgencyLevel === 'طوارئ') basePrice = 370;
    }
    
    // إضافة ضريبة القيمة المضافة 15%
    const totalPrice = basePrice * 1.15;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  // حساب السعر عند تغيير مستوى الأولوية
  useEffect(() => {
    if (formData.urgencyLevel) {
      calculatePrice();
    }
  }, [formData.urgencyLevel, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.urgencyLevel || !formData.phoneNumber) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.phoneNumber.length < 10) {
      alert('الرجاء إدخال رقم جوال صحيح');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      phoneNumber: formData.phoneNumber,
      details: formData.details || `${serviceName} - ${formData.urgencyLevel}`,
      problemDescription: formData.problemDescription,
      urgencyLevel: formData.urgencyLevel,
      specialRequests: formData.specialRequests,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{serviceIcon}</span>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600">احجز خدمتك الآن</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* وصف المشكلة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">وصف المشكلة *</label>
          <textarea
            required
            value={formData.problemDescription}
            onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
            placeholder="مثال: تسريب مياه من أسفل الحوض، السخان لا يعمل، انسداد في المجاري..."
            rows={3}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none resize-none"
          />
        </div>

        {/* مستوى الأولوية */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">مستوى الأولوية *</label>
          <select
            required
            value={formData.urgencyLevel}
            onChange={(e) => setFormData({ ...formData, urgencyLevel: e.target.value })}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر مستوى الأولوية</option>
            {urgencyLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-2">
            * خدمة الطوارئ متوفرة على مدار الساعة
          </p>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* العنوان */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">العنوان *</label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: حي النرجس، شارع التحلية، الرياض"
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* رقم الجوال */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">رقم الجوال *</label>
          <input
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="05XXXXXXXX"
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* ملاحظات إضافية */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">ملاحظات إضافية (اختياري)</label>
          <textarea
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            placeholder="مثال: يفضل الحضور في الصباح الباكر، يوجد مصعد، الشقة في الدور الثالث..."
            rows={3}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">الخدمة:</span>
                <span className="text-gray-800">{serviceName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">مستوى الأولوية:</span>
                <span className="text-gray-800">{formData.urgencyLevel}</span>
              </div>
              <div className="border-t border-blue-300 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-800">الإجمالي (شامل الضريبة 15%):</span>
                  <span className="text-blue-700 text-lg">{formData.price} ريال</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                * السعر يشمل: الكشف والعمالة (قطع الغيار منفصلة حسب الحاجة)
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.urgencyLevel || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.urgencyLevel && formData.price > 0
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الطلب
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💰</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً بعد إتمام الخدمة
              </p>
              <p className="text-xs text-gray-600 mt-1">
                قريباً سنضيف طرق دفع إلكترونية آمنة
              </p>
            </div>
          </div>
        </div>

        {/* ملاحظة الضمان */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">✅</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>ضمان على جميع الأعمال</strong>
              </p>
              <p className="text-xs text-gray-600 mt-1">
                نوفر ضمان من 3 إلى 12 شهر حسب نوع الخدمة
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
