interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-blue-800 mt-2">
              مرحباً بك في Nasro Pro. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق Nasro Pro، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Nasro Pro هو تطبيق لطلب خدمات السباكة المنزلية في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>إصلاح وصيانة الأنابيب والمواسير</li>
              <li>كشف التسريبات باستخدام أحدث الأجهزة</li>
              <li>صيانة وإصلاح السخانات (كهربائية وغاز)</li>
              <li>تركيب وصيانة تجهيزات الحمامات</li>
              <li>تركيب وصيانة مغاسل ومواسير المطابخ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الطلب:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الطلب المطلوبة بدقة</li>
                <li>الطلب يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي طلب</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الطلب</li>
                <li>الأسعار تشمل الكشف والعمالة (قطع الغيار منفصلة حسب الحاجة)</li>
                <li>جميع الأسعار تشمل ضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط بعد إتمام الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 24 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>6-24 ساعة:</strong> رسوم إلغاء 50 ريال</li>
              <li><strong>أقل من 6 ساعات:</strong> رسوم إلغاء 100 ريال</li>
              <li><strong>عدم التواجد:</strong> تُحتسب رسوم الزيارة كاملة</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، لا توجد أي رسوم</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام الفنيين والعاملين لدينا</li>
              <li>توفير وصف دقيق للمشكلة</li>
              <li>السماح للفني بالوصول إلى مكان المشكلة</li>
              <li>عدم التدخل في عمل الفني</li>
              <li>الإبلاغ عن أي أضرار أو مشاكل فور اكتشافها</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نحن غير مسؤولين عن الأضرار الناتجة عن سوء استخدام التركيبات</li>
              <li>المشاكل القديمة قد تحتاج لأعمال إضافية غير مشمولة في السعر الأولي</li>
              <li>بعض الإصلاحات قد تتطلب قطع غيار إضافية (بتكلفة منفصلة)</li>
              <li>قد يتم تأجيل الزيارة بسبب ظروف طارئة أو ظروف جوية سيئة</li>
              <li>نحن لسنا مسؤولين عن مشاكل البنية التحتية خارج نطاق عملنا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. الضمان</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نوفر ضمان على جميع أعمالنا لمدة تتراوح بين 3-12 شهر (حسب نوع الخدمة)</li>
              <li>الضمان لا يشمل الأضرار الناتجة عن سوء الاستخدام</li>
              <li>قطع الغيار المستبدلة تحمل ضمان الشركة المصنعة</li>
              <li>يجب الإبلاغ عن أي مشاكل خلال فترة الضمان فوراً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. خدمة العملاء</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نوفر خدمة عملاء على مدار الساعة</li>
              <li>يمكنك التواصل معنا عبر التطبيق أو الهاتف</li>
              <li>نلتزم بالرد على جميع الاستفسارات خلال 24 ساعة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@nasropro.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> http://nasropro.shop/</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Nasro Pro - جميع الحقوق محفوظة © 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
