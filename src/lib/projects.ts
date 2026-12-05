export interface L10n {
  en: string;
  ar: string;
}

export type ProjectType = "web" | "mobile" | "erp" | "desktop";

export type ProjectIconKey = "server" | "mobile" | "cube" | "bolt" | "chart" | "bag";

export interface ProjectSection {
  title: L10n;
  items: L10n[];
}

export interface Project {
  slug: string;
  title: L10n;
  subtitle: L10n;
  desc: L10n;
  type: ProjectType;
  tags: string[];
  icon: ProjectIconKey;
  badge: L10n;
  demoUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  videoEmbedId?: string;
  videoAspect?: "horizontal" | "vertical";
  featured?: boolean;
  sections?: ProjectSection[];
}

export const PROJECTS: Project[] = [
  {
    slug: "viatica",
    title: { en: "Viatica", ar: "فياتيكا" },
    subtitle: {
      en: "Pharmacy–Warehouse Ecosystem & ERP",
      ar: "منظومة ربط الصيدليات بالمستودعات",
    },
    desc: {
      en: "A comprehensive ERP system that bridges the gap between pharmacies and pharmaceutical warehouses. The platform handles real-time inventory synchronization, complex order workflows, financial ledger management, and multi-platform delivery.",
      ar: "نظام ERP شامل يربط الصيدليات بمستودعات الأدوية. يتضمن مزامنة فورية للمخزون، وسير عمل معقد للطلبات، وإدارة دفاتر مالية، وتوصيل عبر منصات متعددة.",
    },
    type: "erp",
    icon: "server",
    badge: { en: "Live System", ar: "نظام مباشر" },
    demoUrl: "https://viatica-enterprise.vercel.app/",
    githubUrl: "https://github.com/cachuvidetto/viaitica-project",
    videoUrl: "https://youtu.be/5O5SCzk0-lo",
    videoEmbedId: "5O5SCzk0-lo",
    featured: true,
    tags: [
      "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT",
      "Flutter", "Dart", "Dio", "React", "TypeScript",
      "Tailwind CSS", "Firebase", "REST API", "Vercel",
    ],
    sections: [
      {
        title: { en: "Platform Architecture", ar: "هندسة المنظومة" },
        items: [
          {
            en: "19+ modular Express.js routes: Auth, Orders, Inventory, Ledger, Drugs, Suppliers, Invoices, Returns, Expenses, Reports and Notifications.",
            ar: "أكثر من 19 مسار Express.js modular: المصادقة، الطلبات، المخزون، الدفتر المالي، الأدوية، الموردون، الفواتير، المرتجعات، المصاريف، التقارير والإشعارات.",
          },
          {
            en: "JWT authentication with OTP verification, token interceptors and role-based access for admin, warehouse and pharmacy users.",
            ar: "مصادقة JWT مع تحقق OTP واعتراضات توكن وصلاحيات حسب الدور للمدير والمستودع والصيدلية.",
          },
          {
            en: "Flutter app with a Singleton API service, secure storage, automatic token refresh and structured error handling.",
            ar: "تطبيق Flutter بخدمة API بنمط Singleton وتخزين آمن وتحديث تلقائي للتوكن ومعالجة منظمة للأخطاء.",
          },
          {
            en: "React/TypeScript admin dashboard with real-time alerts, P&L reporting and order tracking, plus FCM push notifications.",
            ar: "لوحة تحكم React/TypeScript مع تنبيهات فورية وتقارير أرباح وخسائر وتتبع طلبات، إضافة إلى إشعارات FCM.",
          },
        ],
      },
    ],
  },
  {
    slug: "matjar",
    title: { en: "Matjar", ar: "متجر" },
    subtitle: {
      en: "Offline-First Store Management & Point of Sale",
      ar: "إدارة متجر ونقاط بيع تعمل بدون إنترنت",
    },
    desc: {
      en: "An offline-first store management app for small shops. Prices are linked to the US dollar and follow the daily exchange rate, with weighted-goods sales, purchases and supplier debts, cash-drawer reconciliation, real profit reports and one-tap backups.",
      ar: "تطبيق إدارة متجر يعمل بدون إنترنت للمحلات الصغيرة. الأسعار مرتبطة بالدولار وتتبع سعر الصرف اليومي، مع بيع الأصناف الوزنية، والمشتريات وذمم الموردين، وجرد الدرج، وتقارير أرباح حقيقية، ونسخ احتياطي بضغطة زر.",
    },
    type: "web",
    icon: "bolt",
    badge: { en: "Live App", ar: "تطبيق مباشر" },
    demoUrl: "https://matjar-six.vercel.app/",
    tags: ["PWA", "Offline-First", "POS", "Inventory", "USD Pricing", "Arabic RTL"],
    sections: [
      {
        title: { en: "Quick Start & Installation", ar: "البداية السريعة وتثبيت التطبيق" },
        items: [
          {
            en: "Install it to the home screen so the app runs offline like a native app.",
            ar: "ثبّت التطبيق على الشاشة الرئيسية ليعمل بدون إنترنت كأنه تطبيق عادي.",
          },
          {
            en: "Tap the exchange rate in the top bar to update it daily, at any moment.",
            ar: "اضغط سعر الصرف في الشريط الأعلى لتعديله يومياً في أي لحظة.",
          },
          {
            en: "Change the shop name and activate your subscription from the settings icon.",
            ar: "غيّر اسم المحل وفعّل اشتراكك من أيقونة الإعدادات.",
          },
        ],
      },
      {
        title: { en: "Items & Dollar-Linked Pricing", ar: "الأصناف وربط الأسعار بالدولار" },
        items: [
          {
            en: "Add items by piece or by weight, or import a full list from an Excel file.",
            ar: "أضف الأصناف بالقطعة أو بالوزن (كغ)، أو استورد قائمة كاملة من ملف Excel.",
          },
          {
            en: "Every price is stored in USD, so selling prices follow today's exchange rate automatically when it changes.",
            ar: "كل سعر مربوط بالدولار، فيتحدّث سعر البيع بالليرة تلقائياً عند تغيير سعر الصرف.",
          },
          {
            en: "Use the stock-count action to correct the real quantity on the shelf without touching the ledger.",
            ar: "استخدم زر «جرد» لتعديل الكمية الفعلية على الرف بدقة دون تلاعب بالسجل.",
          },
        ],
      },
      {
        title: { en: "Fast Checkout, Weights & Returns", ar: "البيع السريع والوزن والمرتجعات" },
        items: [
          {
            en: "Tap an item to add it to the cart; weighted goods sell by kilo, gram, or by value (e.g. spices for 50 SYP).",
            ar: "اضغط على الصنف لإضافته للسلة، وأصناف الوزن تُباع بالكيلو أو الغرام أو بالقيمة (مثلاً بهارات بـ 50 ل.س).",
          },
          {
            en: "Hold a customer's cart to serve someone else, sell on credit with a partial payment, then share the invoice on WhatsApp or print it.",
            ar: "علّق سلة زبون مؤقتاً لخدمة زبون آخر، أو بِع آجلاً بدفعة جزئية، ثم شارك الفاتورة على واتساب أو اطبعها.",
          },
          {
            en: "Issue full or partial returns from the invoices tab and choose whether the money leaves the drawer or reduces the customer's debt.",
            ar: "نفّذ مرتجعاً كلياً أو جزئياً من تبويب الفواتير واختر رد المبلغ كاش من الصندوق أو خصمه من دين الزبون.",
          },
        ],
      },
      {
        title: { en: "Purchasing & Suppliers", ar: "المشتريات والموردون" },
        items: [
          {
            en: "Record purchase invoices in USD for imports or in SYP for local suppliers.",
            ar: "سجّل فواتير الشراء بالدولار للمستورد أو بالليرة للمحلي.",
          },
          {
            en: "The app recalculates the new weighted-average cost and increases stock automatically.",
            ar: "يحسب البرنامج متوسط التكلفة الجديد ويزيد المخزون تلقائياً.",
          },
          {
            en: "Paying a USD invoice settles from the SYP drawer at the day's rate, or in cash dollars if you choose.",
            ar: "دفع فاتورة الدولار يُخصم من صندوق الليرة حسب سعر الصرف، أو نقداً بالدولار عند اختيارك.",
          },
        ],
      },
      {
        title: { en: "Cash Drawer & Daily Close", ar: "صندوق الكاش (الدرج) وجرد نهاية اليوم" },
        items: [
          {
            en: "Set the opening balance that actually sits in the drawer so the system matches reality from day one.",
            ar: "عيّن الرصيد الافتتاحي الموجود في الدرج ليطابق النظام الواقع بدقة.",
          },
          {
            en: "Personal withdrawals and transfers to the safe reduce the drawer without reducing net profit.",
            ar: "السحب الشخصي وترحيل الغلة للخزنة ينقّصان الصندوق دون أن ينقّصا صافي الربح.",
          },
          {
            en: "Count the drawer at the end of the shift to see instantly whether it matches, is over, or is short.",
            ar: "جرّد الدرج عند نهاية الشيفت ليظهر فوراً إن كان مطابقاً 100% أو فيه زيادة أو عجز.",
          },
        ],
      },
      {
        title: { en: "Reports & Real Profit", ar: "التقارير والأرباح" },
        items: [
          {
            en: "Track net sales, cost, expenses and real net profit in both SYP and USD, each invoice at its own day's rate.",
            ar: "راقب صافي المبيعات والتكلفة والمصاريف وصافي الربح الحقيقي بالليرة وبالدولار، كل فاتورة بسعر صرف يومها.",
          },
          {
            en: "Follow best-selling items, plus what customers owe you and what you owe suppliers.",
            ar: "تابع الأصناف الأكثر مبيعاً، والذمم لك على الزبائن وعليك للموردين.",
          },
        ],
      },
      {
        title: { en: "Backup & Data Safety", ar: "حماية البيانات والنسخ الاحتياطي" },
        items: [
          {
            en: "Data lives on the device only, so the app keeps working with no internet.",
            ar: "البيانات محفوظة على جهازك فقط ليعمل التطبيق بدون إنترنت.",
          },
          {
            en: "Create and share a backup file every couple of days — restore all your accounts in one tap on a new phone.",
            ar: "أنشئ نسخة احتياطية وشاركها كل يومين — تستعيد كل حساباتك بضغطة زر عند تبديل الهاتف.",
          },
        ],
      },
    ],
  },
  {
    slug: "boutiquo",
    title: { en: "Boutiquo", ar: "بوتيك" },
    subtitle: {
      en: "Clothing Store Management & Point of Sale",
      ar: "إدارة متجر ملابس ونقاط بيع تعمل بدون إنترنت",
    },
    desc: {
      en: "An offline-first management app built for clothing shops. Items are priced in US dollars and follow the daily exchange rate, with barcode checkout, size and colour variants, purchases and supplier debts, cash-drawer reconciliation, real profit reports and one-tap backups.",
      ar: "تطبيق إدارة متجر ملابس يعمل بدون إنترنت. الأسعار مرتبطة بالدولار وتتبع سعر الصرف اليومي، مع بيع بالباركود، وتنويعات المقاس واللون، والمشتريات وذمم الموردين، وجرد الدرج، وتقارير أرباح حقيقية، ونسخ احتياطي بضغطة زر.",
    },
    type: "web",
    icon: "bag",
    badge: { en: "Live App", ar: "تطبيق مباشر" },
    demoUrl: "https://boutiquo.vercel.app/",
    videoUrl: "https://www.youtube.com/shorts/AYUer4T2w5k",
    videoEmbedId: "AYUer4T2w5k",
    videoAspect: "vertical",
    tags: ["PWA", "Offline-First", "POS", "Barcode", "Apparel", "USD Pricing", "Arabic RTL"],
    sections: [
      {
        title: { en: "Quick Start & Installation", ar: "البداية السريعة وتثبيت التطبيق" },
        items: [
          {
            en: "Install it to the home screen so the app runs offline like a native app.",
            ar: "ثبّت التطبيق على الشاشة الرئيسية ليعمل بدون إنترنت كأنه تطبيق عادي.",
          },
          {
            en: "Tap the exchange rate in the top bar to update it daily, at any moment.",
            ar: "اضغط سعر الصرف في الشريط الأعلى لتعديله يومياً في أي لحظة.",
          },
          {
            en: "Change the shop name and activate your subscription from the settings icon.",
            ar: "غيّر اسم المحل وفعّل اشتراكك من أيقونة الإعدادات.",
          },
        ],
      },
      {
        title: { en: "Clothing Items & Dollar-Linked Pricing", ar: "أصناف الملابس وربط الأسعار بالدولار" },
        items: [
          {
            en: "Add clothing items by piece, with size and colour in the name or category, or import a full list from an Excel file.",
            ar: "أضف أصناف الملابس بالقطعة مع المقاس واللون في الاسم أو القسم، أو استورد قائمة كاملة من ملف Excel.",
          },
          {
            en: "Every price is stored in USD, so selling prices follow today's exchange rate automatically when it changes.",
            ar: "كل سعر مربوط بالدولار، فيتحدّث سعر البيع بالليرة تلقائياً عند تغيير سعر الصرف.",
          },
          {
            en: "Use the stock-count action to correct the real quantity in the shop without touching the ledger.",
            ar: "استخدم زر «جرد» لتعديل الكمية الفعلية الموجودة في المحل بدقة دون تلاعب بالسجل.",
          },
        ],
      },
      {
        title: { en: "Fast Checkout & Returns", ar: "البيع السريع والمرتجعات" },
        items: [
          {
            en: "Tap an item to add it to the cart by piece, or scan its barcode to add it instantly.",
            ar: "اضغط على الصنف لإضافته للسلة بالقطعة، أو امسح الباركود لإضافته فوراً.",
          },
          {
            en: "Hold a customer's cart to serve someone else, sell on credit with a partial payment, then share the invoice on WhatsApp or print it.",
            ar: "علّق سلة زبون مؤقتاً لخدمة زبون آخر، أو بِع آجلاً بدفعة جزئية، ثم شارك الفاتورة على واتساب أو اطبعها.",
          },
          {
            en: "Issue full or partial returns from the invoices tab and choose whether the money leaves the drawer or reduces the customer's debt.",
            ar: "نفّذ مرتجعاً كلياً أو جزئياً من تبويب الفواتير واختر رد المبلغ كاش من الصندوق أو خصمه من دين الزبون.",
          },
        ],
      },
      {
        title: { en: "Purchasing & Suppliers", ar: "المشتريات والموردون" },
        items: [
          {
            en: "Record purchase invoices in USD for imports or in SYP for local suppliers.",
            ar: "سجّل فواتير الشراء بالدولار للمستورد أو بالليرة للمحلي.",
          },
          {
            en: "The app recalculates the new weighted-average cost and increases stock automatically.",
            ar: "يحسب البرنامج متوسط التكلفة الجديد ويزيد المخزون تلقائياً.",
          },
          {
            en: "Paying a USD invoice settles from the SYP drawer at the day's rate, or in cash dollars if you choose.",
            ar: "دفع فاتورة الدولار يُخصم من صندوق الليرة حسب سعر الصرف، أو نقداً بالدولار عند اختيارك.",
          },
        ],
      },
      {
        title: { en: "Cash Drawer & Daily Close", ar: "صندوق الكاش (الدرج) وجرد نهاية اليوم" },
        items: [
          {
            en: "Set the opening balance that actually sits in the drawer so the system matches reality from day one.",
            ar: "عيّن الرصيد الافتتاحي الموجود في الدرج ليطابق النظام الواقع بدقة.",
          },
          {
            en: "Personal withdrawals and transfers to the safe reduce the drawer without reducing net profit.",
            ar: "السحب الشخصي وترحيل الغلة للخزنة ينقّصان الصندوق دون أن ينقّصا صافي الربح.",
          },
          {
            en: "Count the drawer at the end of the day or shift to see instantly whether it matches, is over, or is short.",
            ar: "جرّد الدرج عند نهاية اليوم أو تسليم الشيفت ليظهر فوراً إن كان مطابقاً 100% أو فيه زيادة أو عجز.",
          },
        ],
      },
      {
        title: { en: "Reports & Real Profit", ar: "التقارير والأرباح" },
        items: [
          {
            en: "Track net sales, cost, expenses and real net profit in both SYP and USD, each invoice at its own day's rate.",
            ar: "راقب صافي المبيعات والتكلفة والمصاريف وصافي الربح الحقيقي بالليرة وبالدولار، كل فاتورة بسعر صرف يومها.",
          },
          {
            en: "Follow best-selling items, plus what customers owe you and what you owe suppliers.",
            ar: "تابع الأصناف الأكثر مبيعاً، والذمم لك على الزبائن وعليك للموردين.",
          },
        ],
      },
      {
        title: { en: "Backup & Data Safety", ar: "حماية البيانات والنسخ الاحتياطي" },
        items: [
          {
            en: "Data lives on the device only, so the app keeps working with no internet.",
            ar: "البيانات محفوظة على جهازك فقط ليعمل التطبيق بدون إنترنت.",
          },
          {
            en: "Create and share a backup file every couple of days — restore all your accounts in one tap on a new phone.",
            ar: "أنشئ نسخة احتياطية وشاركها كل يومين — تستعيد كل حساباتك بضغطة زر عند تبديل الهاتف.",
          },
        ],
      },
    ],
  },
  {
    slug: "menu-app",
    title: { en: "Menu App", ar: "تطبيق القوائم (Menu App)" },
    subtitle: {
      en: "Interactive Restaurant Menu Platform",
      ar: "منصة تفاعلية لقوائم طعام المطاعم",
    },
    desc: {
      en: "A high-performance digital restaurant menu web application built with React, Vite and Tailwind CSS, featuring fast navigation, category filtering and mobile optimization.",
      ar: "تطبيق ويب عالي الأداء لعرض قوائم الطعام التفاعلية للمطاعم مبني بتقنيات React و Vite و Tailwind CSS مع سرعة فائقة وتوافق تام مع الهواتف.",
    },
    type: "web",
    icon: "bolt",
    badge: { en: "Vercel Live", ar: "مباشر على Vercel" },
    demoUrl: "https://menu-app-three-ecru.vercel.app/",
    githubUrl: "https://github.com/cachuvidetto/menu-app",
    tags: ["React", "Vite", "Tailwind CSS", "Vercel"],
    sections: [
      {
        title: { en: "What It Does", ar: "ما يقدمه" },
        items: [
          {
            en: "Category filtering and instant navigation between menu sections.",
            ar: "فلترة حسب الفئة وتنقل فوري بين أقسام القائمة.",
          },
          {
            en: "Mobile-first layout tuned for customers scanning a QR code at the table.",
            ar: "تصميم موجّه للهواتف ليتناسب مع الزبون الذي يمسح رمز QR على الطاولة.",
          },
        ],
      },
    ],
  },
  {
    slug: "daratia",
    title: { en: "Daratia Website", ar: "موقع شركة دارتيا (Daratia)" },
    subtitle: {
      en: "Electronics Company Web Portal",
      ar: "الموقع الرسمي لشركة دارتيا للإلكترونيات",
    },
    desc: {
      en: "Official web platform for Daratia Electronics company, presenting electronic products, technical services and the company profile with a modern UX.",
      ar: "منصة ويب رسمية لشركة دارتيا للإلكترونيات، تستعرض المنتجات والحلول الصناعية والتقنية وخدمات الشركة بواجهة مستخدم حديثة وسلسة.",
    },
    type: "web",
    icon: "cube",
    badge: { en: "Vercel Live", ar: "مباشر على Vercel" },
    demoUrl: "https://daratia.vercel.app/",
    githubUrl: "https://github.com/cachuvidetto/daratia-website",
    tags: ["React", "Vercel", "Tailwind CSS", "Corporate"],
    sections: [
      {
        title: { en: "What It Does", ar: "ما يقدمه" },
        items: [
          {
            en: "Product showcase with technical service sections and a full company profile.",
            ar: "عرض للمنتجات مع أقسام الخدمات التقنية وملف تعريفي كامل عن الشركة.",
          },
          {
            en: "Responsive corporate design deployed and served from Vercel.",
            ar: "تصميم مؤسسي متوافق مع كل الشاشات ومنشور على Vercel.",
          },
        ],
      },
    ],
  },
  {
    slug: "sanad",
    title: { en: "Sanad Mobile App", ar: "تطبيق سند (Sanad App)" },
    subtitle: {
      en: "Cross-Platform Flutter Application",
      ar: "تطبيق موبايل عبر المنصات بتقنية Flutter",
    },
    desc: {
      en: "A cross-platform mobile application built with Flutter and Dart, integrated with Appwrite backend services for real-time authentication, storage and cloud data.",
      ar: "تطبيق موبايل متكامل مبني باستخدام Flutter و Dart ومدعوم بخدمات Appwrite السحابية لتسجيل الدخول الفوري وقواعد البيانات وإدارة الملفات.",
    },
    type: "mobile",
    icon: "mobile",
    badge: { en: "Mobile App", ar: "تطبيق موبايل" },
    githubUrl: "https://github.com/cachuvidetto/sanad-mobile-app",
    tags: ["Flutter", "Dart", "Appwrite", "Mobile App", "BaaS"],
    sections: [
      {
        title: { en: "What It Does", ar: "ما يقدمه" },
        items: [
          {
            en: "One Flutter codebase running on both iOS and Android.",
            ar: "قاعدة كود واحدة بـ Flutter تعمل على iOS و Android معاً.",
          },
          {
            en: "Appwrite handles authentication, file storage and cloud data.",
            ar: "Appwrite يتولى المصادقة وتخزين الملفات والبيانات السحابية.",
          },
        ],
      },
    ],
  },
  {
    slug: "bike-shop-manager",
    title: { en: "Bike Shop Manager", ar: "مدير متجر الدراجات (Bike Shop)" },
    subtitle: {
      en: "Desktop Inventory & Sales ERP",
      ar: "برنامج ديسكتوب لإدارة المخزون والمبيعات",
    },
    desc: {
      en: "A desktop management application built with Python and PyQt5 for motorcycle spare parts stores, featuring a SQLite database, inventory tracking, invoicing and reporting.",
      ar: "تطبيق حاسوب لإدارة محلات قطع غيار الدراجات النارية مبني بلغة Python وواجهات PyQt5 مع قاعدة بيانات SQLite ونظام فواتير وتقارير متقدم.",
    },
    type: "desktop",
    icon: "server",
    badge: { en: "Desktop App", ar: "تطبيق ديسكتوب" },
    githubUrl: "https://github.com/cachuvidetto/bike_shop_manager",
    videoUrl: "https://youtu.be/n5d-QqQrZGw",
    tags: ["Python", "PyQt5", "SQLite", "Desktop ERP", "Inventory"],
    sections: [
      {
        title: { en: "What It Does", ar: "ما يقدمه" },
        items: [
          {
            en: "Inventory, purchasing and sales for spare-parts shops in a single desktop app.",
            ar: "مخزون ومشتريات ومبيعات لمحلات قطع الغيار في تطبيق واحد على الحاسوب.",
          },
          {
            en: "SQLite storage with invoicing and reporting that runs entirely offline.",
            ar: "تخزين SQLite مع فواتير وتقارير تعمل بالكامل بدون إنترنت.",
          },
        ],
      },
    ],
  },
  {
    slug: "ezar-group",
    title: { en: "Ezar Group Website", ar: "موقع مجموعة إزار (Ezar Group)" },
    subtitle: { en: "Corporate Web Platform", ar: "بوابة الأعمال الرقمية للمجموعة" },
    desc: {
      en: "A corporate business presentation website for Ezar Group, showcasing company ventures, services and strategic industry partnerships.",
      ar: "موقع تعريفي مؤسسي لمجموعة إزار يستعرض مجالات عمل المجموعة وخدماتها وشراكاتها الاستراتيجية ومشاريعها.",
    },
    type: "web",
    icon: "chart",
    badge: { en: "Corporate Web", ar: "موقع مؤسسي" },
    githubUrl: "https://github.com/cachuvidetto/ezar_group_website",
    tags: ["Web", "Corporate", "Frontend", "UI/UX"],
    sections: [
      {
        title: { en: "What It Does", ar: "ما يقدمه" },
        items: [
          {
            en: "Presents the group's ventures, services and strategic partnerships.",
            ar: "يستعرض مجالات عمل المجموعة وخدماتها وشراكاتها الاستراتيجية.",
          },
          {
            en: "Clean corporate layout with responsive sections built for presentation.",
            ar: "تخطيط مؤسسي أنيق بأقسام متجاوبة مخصصة للعرض التعريفي.",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
