/* ==========================================================
   SITE DATA: كل بيانات المحل في مكان واحد

   mode (وضع الموقع):
   - "dev"  = وضع التطوير (ليكي): كل حاجة تجريبية ظاهرة وعليها علامة SAMPLE
   - "demo" = وضع العرض على صاحب المحل: الشكل كامل (صور ستوك وبيانات مثال) من غير علامات، وفيه شريط صغير "نسخة تجريبية"
   - "live" = النسخة النهائية: أي حاجة مش مؤكدة أو صورة مش حقيقية بتتخفي
   ========================================================== */
window.SITE = {
  mode: "demo",
  previewBadge: true,   // شريط "نسخة تجريبية" في وضع demo

  business: {
    name: "AI Hair Studio",
    city: "Hurghada",
    phone: "+201110866641",
    phoneDisplay: "+20 111 086 6641",
    whatsapp: "201110866641",
    confirmed: true
  },

  social: {
    instagram: "https://www.instagram.com/ai.hairstudio/",
    tiktok: "https://www.tiktok.com/@ai.hairstudio",
    facebook: "https://www.facebook.com/profile.php?id=61591968997131"
  },

  // العنوان (على مستوى المنطقة مؤكد). TODO: لينك Google Maps بالدبوس الحقيقي من صاحب المحل
  address: { confirmed: true, mapsUrl: "" },

  // TODO: مواعيد العمل الحقيقية (null = مقفول). المفاتيح = getDay() (0 الأحد ... 6 السبت)
  hours: {
    confirmed: false,
    week: {
      0: ["10:00", "22:00"], 1: ["10:00", "22:00"], 2: ["10:00", "22:00"], 3: ["10:00", "22:00"],
      4: ["10:00", "22:00"], 5: ["14:00", "22:00"], 6: ["10:00", "22:00"]
    }
  },

  booking: { maxDaysAhead: 60 },

  // TODO: الخدمات والأسعار والمدد الحقيقية (السعر بالجنيه)
  services: [
    { id: "haircut",  nameConfirmed: true,  price: 300, priceConfirmed: false, minutes: 45, minutesConfirmed: false },
    { id: "beard",    nameConfirmed: true,  price: 200, priceConfirmed: false, minutes: 30, minutesConfirmed: false },
    { id: "combo",    nameConfirmed: false, price: 450, priceConfirmed: false, minutes: 70, minutesConfirmed: false },
    { id: "styling",  nameConfirmed: true,  price: 150, priceConfirmed: false, minutes: 20, minutesConfirmed: false },
    { id: "skincare", nameConfirmed: true,  price: 400, priceConfirmed: false, minutes: 45, minutesConfirmed: false },
    { id: "massage",  nameConfirmed: true,  price: 250, priceConfirmed: false, minutes: 20, minutesConfirmed: false },
    { id: "grooming", nameConfirmed: true,  price: 650, priceConfirmed: false, minutes: 90, minutesConfirmed: false },
    { id: "color",    nameConfirmed: false, price: 500, priceConfirmed: false, minutes: 60, minutesConfirmed: false }
  ],

  /* ----------------------------------------------------------
     الصور. لكل صورة:
     - src: ملف محلي (احتياطي لو صورة الإنترنت ماتحملتش)
     - pexels: رقم الصورة على Pexels (الرقم اللي في آخر لينك الصورة) = صورة ستوك مؤقتة
     - status: "stock" (ستوك) | "placeholder" (مربع مؤقت) | "real" (صورة حقيقية للمحل)
     لما صاحب المحل يبعت صورة حقيقية: حطيها بنفس الاسم في images/gallery/، وغيّري status إلى "real" وامسحي pexels
     ---------------------------------------------------------- */
  gallery: [
    { src: "images/gallery/gallery-01.webp", w: 900, h: 1200, status: "stock", pexels: 3992850, credit: "cottonbro studio / Pexels" },
    { src: "images/gallery/gallery-02.webp", w: 900, h: 1200, status: "stock", pexels: 3998426, credit: "cottonbro studio / Pexels" },
    { src: "images/gallery/gallery-03.webp", w: 900, h: 1200, status: "stock", pexels: 5912294, credit: "Pexels" },
    { src: "images/gallery/gallery-04.webp", w: 900, h: 1200, status: "stock", pexels: 19482851, credit: "Pexels" },
    { src: "images/gallery/gallery-05.webp", w: 900, h: 1200, status: "stock", pexels: 7518730, credit: "Pexels" },
    { src: "images/gallery/gallery-06.webp", w: 900, h: 1200, status: "stock", pexels: 8867550, credit: "Pexels" },
    { src: "images/gallery/gallery-07.webp", w: 900, h: 1200, status: "stock", pexels: 39559269, credit: "Pexels" },
    { src: "images/gallery/gallery-08.webp", w: 900, h: 1200, status: "stock", pexels: 7518728, credit: "Pexels" }
  ],

  studioImage: { src: "images/studio/studio-wide-01.webp", w: 1200, h: 900, status: "stock", pexels: 1813272, credit: "Th2city Santana / Pexels" },

  // TODO: الحلاقين الحقيقيين { name, role, confirmed: true }. القسم بيظهر بس لما يبقى فيه بيانات مؤكدة
  barbers: []
};
