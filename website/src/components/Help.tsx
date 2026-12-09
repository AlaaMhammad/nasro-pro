interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🔧</span>
            <h3 className="text-white">هل تحتاج مساعدة؟</h3>
          </div>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك في حل جميع مشاكل السباكة على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                كيف أطلب خدمة سباكة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الخدمة من خلال الضغط على زر "حجز خدمة" في الشريط السفلي، ثم اختيار نوع الخدمة (إصلاح أنابيب، كشف تسريبات، صيانة سخانات، سباكة حمامات، أو سباكة مطابخ) وملء تفاصيل المشكلة والموعد المناسب.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                ما هي الخدمات المتوفرة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نوفر 5 أنواع من الخدمات: إصلاح الأنابيب (تسريبات وكسور)، كشف التسريبات (بأحدث الأجهزة)، صيانة السخانات (كهربائية وغاز)، سباكة الحمامات (تركيب وصيانة)، وسباكة المطابخ (مغاسل ومواسير).
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل 24 ساعة من موعد الزيارة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي بعد إتمام الخدمة. السعر النهائي يشمل الكشف والعمالة (قطع الغيار منفصلة حسب الحاجة) بالإضافة لضريبة القيمة المضافة 15%.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                كم تستغرق الخدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                مدة الخدمة تختلف حسب المشكلة: إصلاح بسيط (1-2 ساعة)، كشف تسريبات (2-3 ساعات)، صيانة سخانات (1-2 ساعة)، وتركيب تجهيزات (2-4 ساعات). سيتم إبلاغك بالمدة المتوقعة عند الكشف.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل توفرون قطع الغيار؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نوفر قطع غيار أصلية لجميع أنواع السباكة. القطع متوفرة لدى الفني أو يمكن طلبها خلال 24 ساعة. الأسعار منافسة وشاملة للتركيب.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل تقدمون خدمة طوارئ؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نوفر خدمة طوارئ على مدار الساعة للحالات العاجلة مثل التسريبات الكبيرة والانفجارات. فقط اتصل بنا وسنصل إليك في أسرع وقت ممكن.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@nasropro.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="http://nasropro.shop/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-800 hover:underline">
                  nasropro.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🕐</span>
            <h3 className="text-gray-800">ساعات العمل</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">7:00 ص - 11:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">9:00 ص - 11:00 م</span>
            </div>
            <div className="pt-2 border-t border-blue-200">
              <p className="text-xs text-blue-800">
                <strong>خدمة الطوارئ:</strong> متوفرة 24/7 طوال أيام الأسبوع
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
