/* --------------------------------------------------------------------------
   Project data
   --------------------------------------------------------------------------
   Every project shown on the page comes from this file.

   To add a project, copy one block and edit:
     title         -> { en: "...", ar: "..." }
     description   -> { en: "...", ar: "..." }
     category      -> { en: "...", ar: "..." }
     image         -> path to the cover image (designed projects only)
     imagePosition -> "top" (optional, designed only) keeps the top of the
                      cover in frame when the key artwork sits at the top
     type          -> which filter shows the project:
                        designed: "mobile" | "website"
                        built:    "app"    | "extension"
     url           -> the public link (opens in a new tab)

   "designed" projects appear under "Designed — UI/UX Projects" (Behance) as
   a thumbnail gallery. Each cover is the original thumbnail from its Behance
   project page (or the exact cover supplied by the site owner), stored in
   assets/img/projects/ and shown in a uniform 16:10 frame. Add
   imagePosition: "top" to anchor a cover to its top edge (used when the
   important part of the artwork sits at the top). If an image is missing,
   the card shows a clean fallback instead of a broken image.

   "built" projects appear under "Built — Software & Applications" (GitHub)
   as a compact list.

   Sources (verified from the public profiles):
     https://www.behance.net/mahmoudamiermohamed
     https://github.com/Mahmoudamier?tab=repositories
   -------------------------------------------------------------------------- */
window.SITE_PROJECTS = {
  designed: [
    {
      title: { en: "Food Delivery App | Blaban App", ar: "تطبيق توصيل الطعام | بلبن" },
      description: {
        en: "A mobile UI/UX project for Blaban, a food delivery app.",
        ar: "مشروع تصميم تجربة وواجهة مستخدم لتطبيق توصيل الطعام «بلبن»."
      },
      category: { en: "Mobile App", ar: "تطبيق جوال" },
      image: "assets/img/projects/blaban.webp",
      imagePosition: "top",
      type: "mobile",

      url: "https://www.behance.net/gallery/222029151/Food-Delivery-App-Blaban-App(-)"
    },
    {
      title: {
        en: "Redesigning an Online Learning Platform for Islamic",
        ar: "إعادة تصميم منصة تعلّم إلكتروني إسلامية"
      },
      description: {
        en: "A redesign project for an Islamic online learning platform.",
        ar: "مشروع إعادة تصميم لمنصة تعلّم إلكتروني إسلامية."
      },
      category: { en: "Web Platform", ar: "منصة ويب" },
      image: "assets/img/projects/islamic-learning.webp",
      type: "website",

      url: "https://www.behance.net/gallery/220237895/Redesigning-an-Online-Learning-Platform-for-Islamic"
    },
    {
      title: { en: "Case Study: Hotel Booking App – BookNest", ar: "دراسة حالة: تطبيق حجز الفنادق – BookNest" },
      description: {
        en: "A UI/UX case study for BookNest, a hotel booking app.",
        ar: "دراسة حالة في تصميم تجربة وواجهة المستخدم لتطبيق BookNest لحجز الفنادق."
      },
      category: { en: "Case Study", ar: "دراسة حالة" },
      image: "assets/img/projects/booknest.webp",
      imagePosition: "top",
      type: "mobile",

      url: "https://www.behance.net/gallery/219033343/Case-Study-Hotel-Booking-App-BookNest"
    },
    {
      title: { en: "Ecommerce Website MegaZotre!", ar: "موقع تجارة إلكترونية — MegaZotre!" },
      description: {
        en: "An e-commerce website design project for MegaZotre.",
        ar: "مشروع تصميم موقع تجارة إلكترونية لـ MegaZotre."
      },
      category: { en: "Web Design", ar: "تصميم ويب" },
      image: "assets/img/projects/megazotre.webp",
      imagePosition: "top",
      type: "website",

      url: "https://www.behance.net/gallery/209104115/Ecommerce-Website-MegaZotre"
    },
    {
      title: { en: "Toy Shop — E-commerce Website", ar: "موقع تجارة إلكترونية — Toy Shop" },
      description: {
        en: "An e-commerce website design for Toy Shop, a kids' toys and gifts store.",
        ar: "تصميم موقع تجارة إلكترونية لمتجر Toy Shop لألعاب الأطفال والهدايا."
      },
      category: { en: "Web Design", ar: "تصميم ويب" },
      image: "assets/img/projects/toy-shop.webp",
      type: "website",

      url: "https://www.behance.net/gallery/206229873/E-commerce-website-(-Toy-Shop-)"
    },
    {
      title: { en: "AliBook", ar: "AliBook" },
      description: {
        en: "A mobile app redesign for AliBook, a reading and books app.",
        ar: "إعادة تصميم تجربة وواجهة تطبيق AliBook للقراءة والكتب."
      },
      category: { en: "Mobile App", ar: "تطبيق جوال" },
      image: "assets/img/projects/alibook.webp",
      imagePosition: "top",
      type: "mobile",

      url: "https://www.behance.net/gallery/221025951/Redesign-AliBook-"
    },
    {
      title: { en: "Dark Mode Finance Dashboard", ar: "لوحة تحكم مالية بالوضع الداكن" },
      description: {
        en: "A dark-mode dashboard UI for a finance product.",
        ar: "واجهة لوحة تحكم داكنة لمنتج مالي."
      },
      category: { en: "Dashboard UI", ar: "واجهة لوحة تحكم" },
      image: "assets/img/projects/finance-dashboard.webp",
      type: "website",

      url: "https://www.behance.net/gallery/208077301/Dark-Mode-Finance-Dashboard"
    },
    {
      title: { en: "Business & SaaS Landing Page", ar: "صفحة هبوط للأعمال وSaaS" },
      description: {
        en: "A landing page design for a business and SaaS product.",
        ar: "تصميم صفحة هبوط لمنتج أعمال وSaaS."
      },
      category: { en: "Landing Page", ar: "صفحة هبوط" },
      image: "assets/img/projects/saas-landing.webp",
      type: "website",

      url: "https://www.behance.net/gallery/206483337/Business-SaaS-Landing-Page"
    },
    {
      title: { en: "TaskFlow: Smart Task Management", ar: "TaskFlow: إدارة مهام ذكية" },
      description: {
        en: "A UI/UX project for TaskFlow, a smart task management app.",
        ar: "مشروع تصميم تجربة وواجهة مستخدم لتطبيق TaskFlow لإدارة المهام بذكاء."
      },
      category: { en: "Task Management App", ar: "تطبيق إدارة مهام" },
      image: "assets/img/projects/taskflow.webp",
      type: "mobile",

      url: "https://www.behance.net/gallery/213838749/TaskFlow-Smart-Task-Management"
    },
    {
      title: { en: "Grocery Store App", ar: "تطبيق متجر بقالة" },
      description: {
        en: "A mobile app UI/UX project for a grocery store.",
        ar: "مشروع تصميم تجربة وواجهة مستخدم لتطبيق متجر بقالة."
      },
      category: { en: "Mobile App", ar: "تطبيق جوال" },
      image: "assets/img/projects/grocery-app.webp",
      type: "mobile",

      url: "https://www.behance.net/gallery/207855329/Grocery-Store-App"
    },
    {
      title: { en: "Creative Tech Ads Collection", ar: "مجموعة إعلانات تقنية إبداعية" },
      description: {
        en: "A collection of creative tech advertising designs.",
        ar: "مجموعة من التصاميم الإعلانية الإبداعية لقطاع التقنية."
      },
      category: { en: "Graphic & Ad Design", ar: "تصميم جرافيك وإعلانات" },
      image: "assets/img/projects/tech-ads.webp",
      imagePosition: "top",
      type: "website",

      url: "https://www.behance.net/gallery/234011019/Creative-Tech-Ads-Collection"
    },
    {
      title: {
        en: "UX Improvement: Heuristic Analysis of UXGate Website",
        ar: "تحسين تجربة المستخدم: تحليل إرشادي لموقع UXGate"
      },
      description: {
        en: "A heuristic analysis project focused on improving the UX of the UXGate website.",
        ar: "مشروع تحليل إرشادي يهدف إلى تحسين تجربة المستخدم لموقع UXGate."
      },
      category: { en: "UX Research", ar: "أبحاث تجربة المستخدم" },
      image: "assets/img/projects/uxgate-audit.webp",
      type: "website",

      url: "https://www.behance.net/gallery/206782365/UX-Improvement-Heuristic-Analysis-of-UXGate-Website"
    }
  ],

  built: [
    {
      title: { en: "Iqaz — Automatic Calling", ar: "إيقاظ — الاتصال التلقائي" },
      description: {
        en: "An Android app that automates daily call lists, with short-ring and full-ring contact groups, call scheduling, speaker control, and Arabic and English support.",
        ar: "تطبيق أندرويد لأتمتة الاتصالات الهاتفية وتنفيذ قوائم الاتصالات اليومية تلقائيًا، مع مجموعتي رنين قصير وكامل وجدولة اتصالات، والتحكم في مكبر الصوت، ودعم العربية والإنجليزية."
      },
      category: { en: "Android App", ar: "تطبيق أندرويد" },
      type: "app",
      url: "https://github.com/Mahmoudamier/Iqaz-Automatic-Calling"
    },
    {
      title: { en: "Mihrab", ar: "مِحراب" },
      description: {
        en: "An Arabic Windows app for prayer times, the Hijri calendar, azkar, and tasbeeh that works fully offline.",
        ar: "تطبيق ويندوز عربي لمواقيت الصلاة والتقويم الهجري والأذكار والمسبحة، يعمل دون اتصال بالإنترنت."
      },
      category: { en: "Windows App", ar: "تطبيق ويندوز" },
      type: "app",
      url: "https://github.com/Mahmoudamier/mihrab"
    },
    {
      title: { en: "Rasd", ar: "رَصْد" },
      description: {
        en: "A desktop YouTube channel tracker with a complete Arabic interface, search and filtering, dark mode, and silent background updates.",
        ar: "متابع قنوات يوتيوب لسطح المكتب بواجهة عربية كاملة، مع البحث والفلترة والوضع الليلي والتحديث الصامت في الخلفية."
      },
      category: { en: "Desktop App", ar: "تطبيق سطح مكتب" },
      type: "app",
      url: "https://github.com/Mahmoudamier/rasd"
    },
    {
      title: { en: "LinkToClip", ar: "LinkToClip" },
      description: {
        en: "An Arabic media downloader for YouTube, Facebook, Instagram, TikTok, and X — available for Android, Windows, macOS, and Linux.",
        ar: "تطبيق عربي لتنزيل الوسائط من يوتيوب وفيسبوك وإنستغرام وتيك توك وإكس، متاح لأندرويد وويندوز وماك ولينكس."
      },
      category: { en: "Cross-platform App", ar: "تطبيق متعدد المنصات" },
      type: "app",
      url: "https://github.com/Mahmoudamier/LinkToClip"
    },
    {
      title: { en: "MediaFlow", ar: "ميديا فلو (MediaFlow)" },
      description: {
        en: "A video, audio, and playlist downloader with an Arabic RTL interface, bundled with yt-dlp and FFmpeg; runs portably on Windows 10/11 with no installation.",
        ar: "منزّل فيديو وصوت وقوائم تشغيل بواجهة عربية RTL، مع yt-dlp وFFmpeg مضمّنين، يعمل مباشرة على ويندوز 10/11 بدون تثبيت."
      },
      category: { en: "Windows App", ar: "تطبيق ويندوز" },
      type: "app",
      url: "https://github.com/Mahmoudamier/MediaFlow"
    },
    {
      title: { en: "Kateb", ar: "كاتِب" },
      description: {
        en: "A Windows tool that places clear Arabic text at the center of images, with an Arabic interface and support for batches of 10 images — no install or internet needed.",
        ar: "أداة ويندوز تكتب نصًا عربيًا واضحًا في منتصف الصورة، بواجهة عربية، وتدعم 10 صور دفعة واحدة، بدون تثبيت أو إنترنت."
      },
      category: { en: "Windows Tool", ar: "أداة ويندوز" },
      type: "app",
      url: "https://github.com/Mahmoudamier/Kateb"
    },
    {
      title: { en: "Rakkeb", ar: "رَكّب" },
      description: {
        en: "Turns an image and a voice recording into a ready-to-publish MP4 video on Windows, with audio merging and quality options.",
        ar: "يحوّل صورة وتسجيلًا صوتيًا إلى فيديو MP4 جاهز على ويندوز، مع دمج الصوتيات واختيار الجودة."
      },
      category: { en: "Windows Tool", ar: "أداة ويندوز" },
      type: "app",
      url: "https://github.com/Mahmoudamier/rakkeb"
    },
    {
      title: { en: "SoundCloud Downloader", ar: "منزّل SoundCloud" },
      description: {
        en: "Converts SoundCloud links into MP3 files at the best available quality, with support for multiple links and playlists.",
        ar: "يحوّل روابط SoundCloud إلى ملفات MP3 بأفضل جودة تلقائيًا، مع دعم عدة روابط وقوائم تشغيل."
      },
      category: { en: "Desktop App", ar: "تطبيق سطح مكتب" },
      type: "app",
      url: "https://github.com/Mahmoudamier/soundcloud-downloader"
    },
    {
      title: { en: "Facebook Bulk Delete", ar: "حذف منشورات فيسبوك" },
      description: {
        en: "A Chrome extension that deletes old Facebook posts automatically in batches of 50 through Manage Posts; runs locally and sends no data.",
        ar: "إضافة كروم تحذف منشورات فيسبوك القديمة تلقائيًا دفعات من 50 عبر Manage Posts، تعمل محليًا ولا ترسل أي بيانات."
      },
      category: { en: "Chrome Extension", ar: "إضافة كروم" },
      type: "extension",
      url: "https://github.com/Mahmoudamier/fb-bulk-delete"
    },
    {
      title: { en: "Facebook Comment Cleaner", ar: "منظف تعليقات فيسبوك" },
      description: {
        en: "A Chrome extension that automatically deletes your Facebook comments from Activity Log; works locally without sending any data.",
        ar: "إضافة كروم تحذف تعليقاتك من سجل النشاطات تلقائيًا، وتعمل محليًا دون إرسال أي بيانات."
      },
      category: { en: "Chrome Extension", ar: "إضافة كروم" },
      type: "extension",
      url: "https://github.com/Mahmoudamier/fb-comment-cleaner"
    },
    {
      title: { en: "Naqsh Desktop", ar: "نقش" },
      description: {
        en: "A desktop app for writing Arabic text onto images, built with Python and CustomTkinter.",
        ar: "تطبيق سطح مكتب لكتابة النصوص العربية على الصور، مبني باستخدام Python وCustomTkinter."
      },
      category: { en: "Desktop App", ar: "تطبيق سطح مكتب" },
      type: "app",
      url: "https://github.com/Mahmoudamier/naqsh-desktop"
    },
    {
      title: { en: "Muntaqa", ar: "مُنتقى" },
      description: {
        en: "A private, offline short-video library for Android that turns the videos already on your phone into a calm vertical feed — no accounts, no internet, and no ads, with Arabic and English support.",
        ar: "مكتبة فيديوهات قصيرة خاصة تعمل دون اتصال على أندرويد، تحوّل الفيديوهات الموجودة على هاتفك إلى خلاصة عمودية مريحة — بدون حسابات أو إنترنت أو إعلانات، مع دعم العربية والإنجليزية."
      },
      category: { en: "Android App", ar: "تطبيق أندرويد" },
      type: "app",
      url: "https://github.com/Mahmoudamier/Muntaqa"
    },
    {
      title: { en: "Mudhakker", ar: "مُذَكِّر" },
      description: {
        en: "A calm dhikr reminder companion for the Windows desktop, with floating non-focus-stealing notifications, a verified azkar library, and a personal widget — fully offline.",
        ar: "رفيق هادئ لتذكيرك بذكر الله على سطح مكتب Windows، بإشعارات عائمة لا تسرق التركيز، ومكتبة أذكار موثّقة، وويدجت شخصية — يعمل دون اتصال بالإنترنت."
      },
      category: { en: "Windows App", ar: "تطبيق ويندوز" },
      type: "app",
      url: "https://github.com/Mahmoudamier/Mudhakker"
    },
    {
      title: { en: "Fahrasa — Link Indexing", ar: "فهرسة — Link Indexing" },
      description: {
        en: "Turns a YouTube playlist, a Telegram post range, or hand-picked links into a numbered list with each lesson's link inside its title — ready to paste into Telegram. Available for Windows and macOS (Apple Silicon and Intel), with inline title editing, drag-to-reorder, a Telegram-style preview, custom emoji numbering, and TXT/CSV/Markdown export.",
        ar: "يحوّل قائمة تشغيل يوتيوب أو سلسلة منشورات تيليجرام أو روابط مختارة إلى قائمة مرقّمة، رابط كل درس فيها داخل عنوانه — جاهزة للصق في تيليجرام. متاح لويندوز وماك (Apple Silicon وIntel)، مع تحرير العناوين مباشرة، وإعادة الترتيب بالسحب، ومعاينة بشكل رسالة تيليجرام، وترقيم مخصص بالإيموجي، وتصدير TXT وCSV وMarkdown."
      },
      category: { en: "Cross-platform App", ar: "تطبيق متعدد المنصات" },
      type: "app",
      url: "https://github.com/Mahmoudamier/fahrasa"
    },
    {
      title: { en: "Facebook Comment Manager", ar: "مدير تعليقات فيسبوك" },
      description: {
        en: "A Manifest V3 Chrome extension that applies your chosen comment setting to every post on your Facebook Page automatically, verifying each result — with pause/resume, a configurable daily cap, and no network calls at all.",
        ar: "إكستنشن كروم (Manifest V3) بيطبّق إعداد التعليقات اللي تختاره على كل منشورات صفحتك على فيسبوك تلقائيًا مع التحقق من كل نتيجة — مع إيقاف واستكمال، وحدّ يومي قابل للتعديل، ومن غير أي اتصال بالإنترنت."
      },
      category: { en: "Chrome Extension", ar: "إكستنشن كروم" },
      type: "extension",
      url: "https://github.com/Mahmoudamier/fb-comment-manager"
    }
  ]
};
