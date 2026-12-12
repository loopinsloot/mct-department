(function () {
  const THEME_KEY = 'mct_dept_theme';
  const LANG_KEY = 'mct_dept_lang';

  const translations = {
    en: {
      dept_name: 'Department of MCT',
      dept_sub: 'Daffodil International University',
      nav_home: 'Home',
      nav_academics: 'Academics',
      nav_events: 'Events & News',
      nav_resources: 'Resources',
      nav_contact: 'Contact',
      lang_btn: 'বাংলা',
      hero_pill: 'Faculty of Science & Information Technology · DIU',
      hero_title: 'Multimedia & Creative Technology (MCT) Departmental Hub',
      hero_desc: 'Empowering creative technologists in 3D animation, game design, web engineering, VR/AR, and interactive digital storytelling.',
      hero_btn_acad: 'Explore Academics',
      hero_btn_events: 'Latest Events',
      stat_students: 'Active Students',
      stat_labs: 'Specialized Media Labs',
      stat_courses: 'Core & Elective Courses',
      stat_projects: 'Annual Showcase Works',
      home_highlights_title: 'Why Study MCT at DIU?',
      home_highlights_desc: 'An interdisciplinary curriculum combining computer science, creative media, and modern web engineering.',
      hl_1_tag: 'Creative Tech',
      hl_1_title: '3D Animation & VFX',
      hl_1_desc: 'Hands-on training in Blender, Maya, Unreal Engine, and real-time rendering pipelines.',
      hl_2_tag: 'Engineering',
      hl_2_title: 'Web & Game Development',
      hl_2_desc: 'Full-stack web engineering, Three.js 3D web apps, and interactive browser/mobile games.',
      hl_3_tag: 'Exhibition',
      hl_3_title: 'MCT Media Fest & Showcase',
      hl_3_desc: 'Annual creative tech showcase connecting student portfolios with industry studios.',
      acad_title: 'Academic Programs & Curriculum',
      acad_desc: 'Structured B.Sc. in Multimedia & Creative Technology combining artistic foundations with software engineering.',
      events_title: 'Department Events & News',
      events_desc: 'Stay updated with MCT workshops, lab showcases, hackathons, and official notices.',
      res_title: 'Student Resources & Lab Manuals',
      res_desc: 'Access course syllabi, lab guides, open-source tools, and departmental support links.',
      contact_title: 'Contact & Departmental Desk',
      contact_desc: 'Reach the MCT Departmental Office at Daffodil Smart City for admissions, advising, or collaborations.',
      footer_copy: '© 2026 Department of Multimedia & Creative Technology (MCT), DIU. All rights reserved.',
      ai_btn: 'MCT AI Help',
      ai_title: 'MCT Smart Assistant'
    },
    bn: {
      dept_name: 'এমসিটি বিভাগ (MCT)',
      dept_sub: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি',
      nav_home: 'হোম',
      nav_academics: 'একাডেমিক্স',
      nav_events: 'ইভেন্ট ও সংবাদ',
      nav_resources: 'রিসোর্স',
      nav_contact: 'যোগাযোগ',
      lang_btn: 'English',
      hero_pill: 'বিজ্ঞান ও তথ্যপ্রযুক্তি অনুষদ · ডিআইইউ',
      hero_title: 'মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি (MCT) বিভাগীয় পোর্টাল',
      hero_desc: 'থ্রিডি অ্যানিমেশন, গেম ডিজাইন, ওয়েব ইঞ্জিনিয়ারিং, ভিআর/এআর এবং ইন্টারঅ্যাক্টিভ ডিজিটাল মিডিয়ায় দক্ষ নির্মাতা গড়ে তোলার কেন্দ্র।',
      hero_btn_acad: 'একাডেমিক তথ্য দেখুন',
      hero_btn_events: 'সাম্প্রতিক ইভেন্ট',
      stat_students: 'বর্তমান শিক্ষার্থী',
      stat_labs: 'বিশেষায়িত মিডিয়া ল্যাব',
      stat_courses: 'কোর ও ইলেকটিভ কোর্স',
      stat_projects: 'বার্ষিক প্রদর্শিত প্রজেক্ট',
      home_highlights_title: 'ডিআইইউ-তে এমসিটি কেন পড়বেন?',
      home_highlights_desc: 'কম্পিউটার বিজ্ঞান, সৃজনশীল মিডিয়া এবং আধুনিক ওয়েব ইঞ্জিনিয়ারিংয়ের সমন্বিত পাঠ্যক্রম।',
      hl_1_tag: 'ক্রিয়েটিভ টেক',
      hl_1_title: 'থ্রিডি অ্যানিমেশন ও ভিএফএক্স',
      hl_1_desc: 'ব্লেন্ডার, মায়া, আনরিয়েল ইঞ্জিন এবং রিয়েল-টাইম রেন্ডারিং পাইপলাইনে হাতে-কলমে প্রশিক্ষণ।',
      hl_2_tag: 'ইঞ্জিনিয়ারিং',
      hl_2_title: 'ওয়েব ও গেম ডেভেলপমেন্ট',
      hl_2_desc: 'ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং, Three.js থ্রিডি ওয়েব অ্যাপ এবং ইন্টারঅ্যাক্টিভ গেম নির্মাণ।',
      hl_3_tag: 'প্রদর্শনী',
      hl_3_title: 'এমসিটি মিডিয়া ফেস্ট',
      hl_3_desc: 'শিক্ষার্থীদের পোর্টফোলিও ইন্ডাস্ট্রি স্টুডিওগুলোর সাথে যুক্ত করার বার্ষিক সৃজনশীল উৎসব।',
      acad_title: 'একাডেমিক প্রোগ্রাম ও পাঠ্যক্রম',
      acad_desc: 'সৃজনশীল শিল্পকলা ও সফটওয়্যার ইঞ্জিনিয়ারিংয়ের সমন্বয়ে গঠিত বি.এসসি. ইন এমসিটি প্রোগ্রাম।',
      events_title: 'বিভাগীয় ইভেন্ট ও সাম্প্রতিক সংবাদ',
      events_desc: 'এমসিটি ওয়ার্কশপ, ল্যাব প্রদর্শনী, হ্যাকাথন এবং জরুরি নোটিশ সম্পর্কে আপডেট থাকুন।',
      res_title: 'শিক্ষার্থী রিসোর্স ও ল্যাব ম্যানুয়াল',
      res_desc: 'কোর্স সিলেবাস, ল্যাব গাইড, ওপেন-সোর্স সফটওয়্যার এবং বিভাগীয় সহায়তার লিংক।',
      contact_title: 'যোগাযোগ ও বিভাগীয় ডেস্ক',
      contact_desc: 'ভর্তি, একাডেমিক পরামর্শ বা প্রজেক্ট সহযোগিতার জন্য ডিআইইউ স্মার্ট সিটির এমসিটি অফিসে যোগাযোগ করুন।',
      footer_copy: '© ২০২৬ মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি (MCT) বিভাগ, ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি।',
      ai_btn: 'এমসিটি এআই সহায়ক',
      ai_title: 'এমসিটি স্মার্ট অ্যাসিস্ট্যান্ট'
    }
  };

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '☀ Light' : '☾ Dark';
    themeBtn.setAttribute('aria-pressed', String(isDark));
  }
  syncThemeLabel();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      syncThemeLabel();
    });
  }

  // Language (EN / Bangla) initialization & toggle
  let currentLang = localStorage.getItem(LANG_KEY) || 'en';
  const langBtn = document.getElementById('langToggle');

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
    const dict = translations[lang] || translations.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = dict.lang_btn;
  }

  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'bn' : 'en');
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById('menuBtn');
  const siteNav = document.getElementById('siteNav');
  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Event / Resource filtering if present on page
  document.querySelectorAll('[data-filter-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-row');
      group.querySelectorAll('[data-filter-btn]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.getAttribute('data-filter-btn');
      document.querySelectorAll('[data-filter-item]').forEach((item) => {
        item.classList.toggle('hidden', val !== 'all' && item.getAttribute('data-filter-item') !== val);
      });
    });
  });

  // Contact form feedback if present
  const deptForm = document.getElementById('deptContactForm');
  const deptFeedback = document.getElementById('deptFormFeedback');
  if (deptForm && deptFeedback) {
    deptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      deptFeedback.textContent =
        currentLang === 'bn'
          ? 'ধন্যবাদ! আপনার বার্তা এমসিটি অফিসে পাঠানো হয়েছে।'
          : 'Thank you! Your inquiry has been received by the MCT Departmental Desk.';
      deptForm.reset();
    });
  }

  // Integrated MCT AI Assistant Widget (per Exam PDF Note)
  function injectChatbot() {
    const fab = document.createElement('button');
    fab.className = 'ai-fab';
    fab.type = 'button';
    fab.setAttribute('data-i18n', 'ai_btn');
    fab.textContent = translations[currentLang].ai_btn;

    const box = document.createElement('div');
    box.className = 'ai-chatbox';
    box.hidden = true;
    box.innerHTML = `
      <div class="ai-chat-head">
        <span data-i18n="ai_title">${translations[currentLang].ai_title}</span>
        <button type="button" id="aiCloseBtn" aria-label="Close AI assistant">&times;</button>
      </div>
      <div class="ai-messages" id="aiMessages">
        <div class="msg bot">Hi! Ask me about MCT courses (e.g., 0613-228 Web Engineering), labs, events, or Bangla/Dark Mode features.</div>
      </div>
      <form class="ai-chat-form" id="aiChatForm">
        <input type="text" id="aiPromptInput" placeholder="Ask about MCT..." required />
        <button type="submit">Send</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(box);

    const closeBtn = box.querySelector('#aiCloseBtn');
    const form = box.querySelector('#aiChatForm');
    const input = box.querySelector('#aiPromptInput');
    const messages = box.querySelector('#aiMessages');

    fab.addEventListener('click', () => {
      box.hidden = !box.hidden;
      if (!box.hidden) input.focus();
    });
    closeBtn.addEventListener('click', () => { box.hidden = true; });

    function replyFor(query) {
      const q = query.toLowerCase();
      if (q.includes('web') || q.includes('0613-228') || q.includes('course')) {
        return 'Course 0613-228 (Web Engineering Lab) covers HTML5, CSS3, JavaScript, Three.js 3D web graphics, and WordPress customization.';
      }
      if (q.includes('event') || q.includes('fest') || q.includes('workshop')) {
        return 'Upcoming highlight: MCT Creative Tech Expo & 3D Web Showcase at DIU Smart City. Check the Events & News page for dates.';
      }
      if (q.includes('bangla') || q.includes('বাংলা') || q.includes('dark')) {
        return 'Use the top-right header buttons to switch between English/বাংলা and Light/Dark themes — your choice is saved automatically!';
      }
      if (q.includes('lab') || q.includes('resource') || q.includes('syllabus')) {
        return 'Visit the Resources page for lab manuals, syllabus guides, Blender/Three.js starter kits, and academic advising links.';
      }
      return 'The MCT Department (DIU) offers B.Sc. in Multimedia & Creative Technology across 3D, Game Dev, Web Engineering, and Digital Media. Explore Academics or Contact for details!';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      const uMsg = document.createElement('div');
      uMsg.className = 'msg user';
      uMsg.textContent = text;
      messages.appendChild(uMsg);

      const bMsg = document.createElement('div');
      bMsg.className = 'msg bot';
      bMsg.textContent = replyFor(text);
      messages.appendChild(bMsg);

      messages.scrollTop = messages.scrollHeight;
      input.value = '';
    });
  }

  injectChatbot();
})();
