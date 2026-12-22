/* =========================================================
   Chai & Charcha — Interactive Blog Logic (Vanilla JS)
   Naye articles add karne ke liye sirf ARTICLES array mein
   ek naya object jodein!
   ========================================================= */

const ARTICLES = [
  {
    id: 'early-morning-sach',
    featured: true,
    category: 'Lifestyle',
    title: 'Subah 6 Baje Uthne Ka Sach: Kya Early Riser Banna Zaroori Hai?',
    excerpt:
      'Har productivity video kehta hai ki 5 AM club join karo, lekin asli kaam tab hota hai jab aapki sleep aur energy cycle sahi ho.',
    author: 'Aarav Sharma',
    authorInitials: 'AS',
    date: '18 Dec 2026',
    readTime: '5 min read',
    image: 'images/chai-morning.jpg',
    imageAlt: 'Subah ki halki dhoop mein lakdi ki table par chai ka cup aur khuli notebook',
    likes: 142,
    content: [
      { type: 'p', text: 'Aajkal social media kholte hi har doosri reel aapko batati hai ki agar aap subah 5 baje nahi uth rahe, toh aap life mein peeche reh gaye hain. Lekin ek simple sawaal: kya sabka dimaag ek hi ghadi par chalta hai?' },
      { type: 'p', text: 'Science aur real-life experience dono yehi kehte hain ki har insaan ka apna "chronotype" hota hai. Kuch log subah ke 6 baje sabse sharp hote hain, aur kuch log raat ke 10 baje shaanti mein apna best kaam nikaalte hain.' },
      { type: 'quote', text: 'Jaldi uthne se zyada zaroori hai — jaagte waqt thakaan na hona aur pehle 60 minute bina phone dekhe bitana.' },
      { type: 'h3', text: 'Asli Badlaav Kahan Se Aata Hai?' },
      { type: 'p', text: 'Maine khud 30 din tak zabardasti 5:30 AM uth kar dekha. Pehle hafte Josh tha, doosre hafte dopahar mein neend aane lagi, aur teesre hafte tak pura din heavy lagne laga. Phir maine ek chhota shift kiya: subah 7 baje uthna, lekin sone se 45 minute pehle phone side par rakh dena.' },
      { type: 'p', text: 'Result surprisingly achha tha. Mere paas roz subah bina jaldbazi ke 40 minute hote hain — ek cup chai, 10 minute journal writing, aur din ke sirf 3 zaroori kaam tay karna.' }
    ],
    takeaways: [
      'Roz kam se kam 7 ghante ki regular neend fix karein — alarm ka time baad mein dekhein.',
      'Uthne ke pehle 30 minute phone aur news scroll karne se bachein.',
      'Raat ko sone se pehle agle din ke 3 main tasks likh kar rakhein.'
    ]
  },
  {
    id: 'ai-tools-daily-work',
    featured: false,
    category: 'Tech',
    title: '5 Practical AI Tools Jo Aapke Daily Kaam Ko Aasaan Bana Sakte Hain',
    excerpt:
      'Hype se hatkar woh simple tools jo writing, research, notes aur boring repetitive tasks mein sach mein time bachate hain.',
    author: 'Priya Verma',
    authorInitials: 'PV',
    date: '14 Dec 2026',
    readTime: '6 min read',
    image: 'images/tech-minimal.jpg',
    imageAlt: 'Saaf modern wooden desk par laptop aur brass table lamp',
    likes: 98,
    content: [
      { type: 'p', text: 'Har hafte 20 naye AI apps launch ho rahe hain, aur un sabko try karne ke chakkar mein log apna kaam hi bhool jaate hain. Achhi khabar ye hai ki aapko sirf 3–5 bharosemand tools chahiye jo aapke daily workflow mein naturally fit ho jaayein.' },
      { type: 'h3', text: '1. Research aur Summary ke liye' },
      { type: 'p', text: 'Lambe PDF reports ya 1 ghante ke podcast ko poora sunne se pehle, uske key points aur questions nikaal lena bahut time bachata hai. Lekin important facts hamesha original source se ek baar zaroor verify karein.' },
      { type: 'quote', text: 'AI ko apna smart junior assistant samjhein — pehla draft woh banaye, final taste aur faisla hamesha aapka ho.' },
      { type: 'h3', text: '2. Meeting Notes aur Email Polishing' },
      { type: 'p', text: 'Rough bullet points ko clear action items mein badalna ya lambe email ko 4 polite lines mein likhwana roz ke 30–40 minute aaraam se bacha deta hai. Dhyan sirf is baat ka rakhein ki aapki apni natural voice na kho jaaye.' }
    ],
    takeaways: [
      'Ek saath 10 tools mat seekhein; kisi ek recurring problem ko pick karein.',
      'AI ko hamesha clear context aur examples dein tabhi output useful hoga.',
      'Client ya personal data kisi unknown tool mein paste karne se bachein.'
    ]
  },
  {
    id: 'budget-himachal-solo',
    featured: false,
    category: 'Travel',
    title: 'Budget Mein Himachal: 5 Din Ka Complete Solo Travel Guide',
    excerpt:
      'Bheed wali tourist places se thoda door, ₹8,000–₹10,000 ke aas-paas shanti, pahadon aur homestays ka asli maza kaise lein.',
    author: 'Kabir Mehta',
    authorInitials: 'KM',
    date: '09 Dec 2026',
    readTime: '7 min read',
    image: 'images/himachal-travel.jpg',
    imageAlt: 'Subah ki dhund mein Himachal Pradesh ki pahadi ghati aur pedon ke beech ghumti sadak',
    likes: 176,
    content: [
      { type: 'p', text: 'Solo travel ka khayal aate hi pehla darr budget ka hota hai aur doosra akele bore hone ka. Sach kaha jaaye toh Himachal Pradesh beginners ke liye India ka sabse aasaan aur safe solo destination hai — bas route thoda smartly choose karna padta hai.' },
      { type: 'h3', text: 'Route jo peaceful bhi hai aur pocket-friendly bhi' },
      { type: 'p', text: 'Delhi se overnight HRTC Volvo ya ordinary bus lekar seedha Bir ya Tirthan Valley ke liye niklein. Off-season (March–April ya October–November) mein hostels aur family homestays ₹500–₹900 per night mein saaf-suthre mil jaate hain.' },
      { type: 'quote', text: 'Fast checklist banane ke bajaye ek gaon mein 3 din ruk kar wahan ki chai, baarish aur raaston ko samjhein.' },
      { type: 'p', text: 'Local dhabon par khana khane se budget bhi control mein rehta hai aur asli Pahadi swad bhi milta hai. Packing light rakhein — ek comfortable pair of shoes aur ek warm layer kaafi hai.' }
    ],
    takeaways: [
      'HRTC government buses private taxis ke mukable kaafi sasti aur reliable hoti hain.',
      'Weekend ke bajaye Tuesday–Friday travel karne par stay prices kam milte hain.',
      'Pahadon mein network kam ho sakta hai, offline maps pehle se download kar lein.'
    ]
  },
  {
    id: 'digital-detox-weekend',
    featured: false,
    category: 'Lifestyle',
    title: 'Digital Detox Weekend: Bina Phone Ke 48 Ghante Kaise Bitayein',
    excerpt:
      'Agar aap din bhar screen dekhne ke baad bhi thaka hua mehsoos karte hain, toh ye practical weekend reset try karke dekhein.',
    author: 'Neha Kapoor',
    authorInitials: 'NK',
    date: '02 Dec 2026',
    readTime: '4 min read',
    image: 'images/digital-detox.jpg',
    imageAlt: 'Dhoop bhari shaant balcony mein kursi, khuli kitaab, chai aur hare paudhe',
    likes: 118,
    content: [
      { type: 'p', text: 'Hum sab ke paas wo moment hota hai jab hum sirf time dekhne ke liye phone uthate hain aur 25 minute baad bhi reels scroll kar rahe hote hain. Thakaan kaam ki nahi hoti — lagataar attention tootne ki hoti hai.' },
      { type: 'p', text: 'Poora phone switch-off karna har kisi ke liye possible nahi hota, isliye maine ek soft rule banaya: Saturday subah se Sunday shaam tak sirf calls aur urgent WhatsApp messages active, baaki sab apps log-out ya muted.' },
      { type: 'quote', text: 'Bore hona buri baat nahi hai; dimaag ko saaf hone ke liye khali jagah chahiye hoti hai.' },
      { type: 'p', text: 'Shuru ke 3 ghante haath baar-baar pocket mein jaata hai. Uske baad achanak waqt dheema chalne lagta hai — khana zyada tasty lagta hai, chai thandi hone se pehle pi li jaati hai, aur neend gehri aati hai.' }
    ],
    takeaways: [
      'Screen-free hours se pehle ghar walon aur kareebi doston ko bata dein.',
      'Phone ki jagah kuch offline option ready rakhein — kitaab, walk ya cooking.',
      'Bedroom se phone ka charger bahar rakh kar sone ki aadat daalein.'
    ]
  },
  {
    id: 'salary-saving-rules',
    featured: false,
    category: 'Finance',
    title: 'Salary Aate Hi Paise Bachane Ke 5 Simple Rules (50-30-20 Formula)',
    excerpt:
      'Mahine ke aakhir mein account khaali na ho — bina heavy spreadsheets ke apni income ko smartly manage karne ka aasaan tarika.',
    author: 'Rohan Desai',
    authorInitials: 'RD',
    date: '25 Nov 2026',
    readTime: '5 min read',
    image: 'images/finance-journal.jpg',
    imageAlt: 'Beige kapde par leather journal, fountain pen aur espresso cup ka flat-lay',
    likes: 164,
    content: [
      { type: 'p', text: 'Zyaadatar log galti yehi karte hain ki poora mahina kharch karne ke baad jo bachta hai, use save karne ki sochte hain. Aur sach baat ye hai ki aakhir mein aksar kuch nahi bachta.' },
      { type: 'h3', text: 'Pay Yourself First Rule' },
      { type: 'p', text: 'Jaise hi salary credit ho, pehle 2 din ke andar saving aur investment automatically alag account mein transfer kar dein. 50-30-20 ek simple starting point hai: 50% zaroorat (rent, ration, bills), 30% shauk aur lifestyle, aur kam se kam 20% future savings.' },
      { type: 'quote', text: 'Amiri zyada kamane se shuru nahi hoti, ye us farq se shuru hoti hai jo aap kamate hain aur jo bacha lete hain.' },
      { type: 'p', text: 'Pehle 6 mahine ke kharchon jitna ek emergency fund alag rakhein. Iske baad chhote market dips ya unexpected bills aapko panic nahi karayenge.' }
    ],
    takeaways: [
      'Salary date ke 2 din baad automatic SIP ya RD schedule kar dein.',
      'Kisi bhi badi online shopping se pehle 48 ghante ruk kar sochein.',
      'Mahine mein ek baar 15 minute nikaal kar apne subscriptions zaroor check karein.'
    ]
  },
  {
    id: 'reading-habit-guide',
    featured: false,
    category: 'Books',
    title: 'Reading Habit Kaise Banayein: Roz Sirf 15 Minute Ka Formula',
    excerpt:
      'Har saal 20 kitaabein padhne ka goal tod kar bhi agar consistency nahi ban rahi, toh ye low-pressure approach kaam aayega.',
    author: 'Meera Joshi',
    authorInitials: 'MJ',
    date: '19 Nov 2026',
    readTime: '4 min read',
    image: 'images/reading-books.jpg',
    imageAlt: 'Khidki ke paas rakhi cloth-bound kitaabon ka stack aur reading glasses',
    likes: 89,
    content: [
      { type: 'p', text: 'Bahut se log isliye padhna chhod dete hain kyunki woh shuru mein hi koi bhaari 500-page ki book utha lete hain aur ek hafte baad guilty mehsoos karte hain.' },
      { type: 'p', text: 'Apna rule badal dijiye: agar koi kitaab 40 pages ke baad bhi boring lage, toh use chhodne ka haq aapka hai. Padhna koi exam nahi hai — woh curiosity aur sukoon ka zariya hai.' },
      { type: 'quote', text: 'Roz 10–15 page padhna saal mein lagbhag 12–15 poori kitaabein hota hai — bina kisi stress ke.' },
      { type: 'p', text: 'Kitaab ko hamesha usi jagah rakhein jahan aap roz baithte hain — bed side table ya sofa. Aur shuruat patli, gripping stories ya essays se karein taaki flow aasani se ban jaaye.' }
    ],
    takeaways: [
      'Goal pages ka nahi, sirf roz 15 minute baithne ka rakhein.',
      'Jo book pasand nahi aa rahi, use zabardasti khatam na karein.',
      'Padhte waqt pasand aayi 1–2 lines apni diary mein note kar lein.'
    ]
  }
];

const CATEGORIES = ['Sabhi', 'Tech', 'Travel', 'Lifestyle', 'Finance', 'Books'];

// LocalStorage Keys
const STORAGE_KEYS = {
  theme: 'chai_charcha_theme',
  bookmarks: 'chai_charcha_bookmarks',
  likes: 'chai_charcha_likes'
};

// App State
const state = {
  activeCategory: 'Sabhi',
  searchQuery: '',
  onlySaved: false,
  bookmarks: new Set(loadJSON(STORAGE_KEYS.bookmarks, [])),
  likedIds: new Set(loadJSON(STORAGE_KEYS.likes, [])),
  currentArticleId: null
};

// DOM References
const elements = {
  featuredContainer: document.getElementById('featured-article'),
  categoryTabs: document.getElementById('category-tabs'),
  articlesGrid: document.getElementById('articles-grid'),
  searchInput: document.getElementById('search-input'),
  resultsMeta: document.getElementById('results-meta'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  savedFilterBtn: document.getElementById('saved-filter-btn'),
  savedCount: document.getElementById('saved-count'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  siteNav: document.getElementById('site-nav'),
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterFeedback: document.getElementById('newsletter-feedback'),
  readerOverlay: document.getElementById('reader-overlay'),
  readerBackdrop: document.getElementById('reader-backdrop'),
  readerCloseBtn: document.getElementById('reader-close-btn'),
  readerScroll: document.getElementById('reader-scroll'),
  readerProgressBar: document.getElementById('reader-progress-bar'),
  readerTopbarCategory: document.getElementById('reader-topbar-category'),
  readerArticle: document.getElementById('reader-article'),
  readerLikeBtn: document.getElementById('reader-like-btn'),
  readerLikeCount: document.getElementById('reader-like-count'),
  readerBookmarkBtn: document.getElementById('reader-bookmark-btn'),
  readerBookmarkLabel: document.getElementById('reader-bookmark-label'),
  readerShareBtn: document.getElementById('reader-share-btn'),
  toast: document.getElementById('toast'),
  currentYear: document.getElementById('current-year')
};

let toastTimer = null;

// Safe JSON Helpers
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing mode fallback
  }
}

// Theme Handling
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const theme = saved || preferred;
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, next);
  } catch {
    // ignore
  }
  showToast(next === 'dark' ? 'Dark mode chalu ho gaya' : 'Light mode chalu ho gaya');
}

// Toast Notification
function showToast(message) {
  if (toastTimer) clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  toastTimer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2400);
}

// Saved Badge Sync
function updateSavedBadge() {
  const count = state.bookmarks.size;
  elements.savedCount.textContent = String(count);
  elements.savedCount.hidden = count === 0;
  elements.savedFilterBtn.classList.toggle('is-active', state.onlySaved);
}

// Bookmark Toggle
function toggleBookmark(articleId, event) {
  if (event) event.stopPropagation();
  if (state.bookmarks.has(articleId)) {
    state.bookmarks.delete(articleId);
    showToast('Saved list se hata diya gaya');
  } else {
    state.bookmarks.add(articleId);
    showToast('Baad mein padhne ke liye save ho gaya');
  }
  saveJSON(STORAGE_KEYS.bookmarks, Array.from(state.bookmarks));
  updateSavedBadge();
  renderArticles();
  if (state.currentArticleId === articleId) {
    syncReaderButtons(articleId);
  }
}

// Like Toggle
function toggleLike(articleId) {
  if (state.likedIds.has(articleId)) {
    state.likedIds.delete(articleId);
  } else {
    state.likedIds.add(articleId);
    showToast('Shukriya! Aapko ye article pasand aaya');
  }
  saveJSON(STORAGE_KEYS.likes, Array.from(state.likedIds));
  syncReaderButtons(articleId);
}

// Render Featured Hero Article
function renderFeatured() {
  const hero = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  if (!hero) return;

  elements.featuredContainer.innerHTML = `
    <div class="featured-media">
      <img src="${hero.image}" alt="${hero.imageAlt}" />
    </div>
    <div class="featured-content">
      <div class="meta-row">
        <span class="category-label">Featured &middot; ${hero.category}</span>
        <span class="meta-dot">&bull;</span>
        <span>${hero.readTime}</span>
      </div>
      <h2 class="featured-title">${hero.title}</h2>
      <p class="featured-excerpt">${hero.excerpt}</p>
      <div class="featured-footer">
        <div class="author-inline">
          <span class="author-avatar" aria-hidden="true">${hero.authorInitials}</span>
          <div>
            <span class="author-name">${hero.author}</span>
            <div class="meta-row" style="font-size: 0.78rem;">${hero.date}</div>
          </div>
        </div>
        <span class="read-link">Poora Padhein <span aria-hidden="true">&rarr;</span></span>
      </div>
    </div>
  `;

  elements.featuredContainer.setAttribute('tabindex', '0');
  elements.featuredContainer.setAttribute('role', 'button');
  elements.featuredContainer.setAttribute('aria-label', `Padhein: ${hero.title}`);
  elements.featuredContainer.onclick = () => openReader(hero.id);
  elements.featuredContainer.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openReader(hero.id);
    }
  };
}

// Render Category Filter Tabs
function renderCategoryTabs() {
  const gridPool = ARTICLES.filter((a) => !a.featured);
  elements.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const count = cat === 'Sabhi'
      ? gridPool.length
      : ARTICLES.filter((a) => a.category === cat).length;
    const isActive = !state.onlySaved && state.activeCategory === cat;
    return `
      <button
        type="button"
        class="tab-btn ${isActive ? 'active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-category="${cat}"
      >
        ${cat}<span class="tab-count">${count}</span>
      </button>
    `;
  }).join('');

  elements.categoryTabs.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.onlySaved = false;
      state.activeCategory = btn.dataset.category;
      updateSavedBadge();
      renderCategoryTabs();
      renderArticles();
    });
  });
}

// Filter & Render Articles Grid
function renderArticles() {
  const query = state.searchQuery.trim().toLowerCase();
  const isDefaultShowcase =
    state.activeCategory === 'Sabhi' && !query && !state.onlySaved;

  let filtered = isDefaultShowcase
    ? ARTICLES.filter((a) => !a.featured)
    : ARTICLES.slice();

  if (state.onlySaved) {
    filtered = filtered.filter((a) => state.bookmarks.has(a.id));
  } else if (state.activeCategory !== 'Sabhi') {
    filtered = filtered.filter((a) => a.category === state.activeCategory);
  }

  if (query) {
    filtered = filtered.filter((a) => {
      const hay = `${a.title} ${a.excerpt} ${a.category} ${a.author}`.toLowerCase();
      return hay.includes(query);
    });
  }

  // Toggle balanced 2+3 editorial layout only on default view
  elements.articlesGrid.classList.toggle('is-editorial', isDefaultShowcase);

  // Results meta text
  if (state.onlySaved) {
    elements.resultsMeta.textContent = `Aapke saved articles (${filtered.length})`;
  } else if (query || state.activeCategory !== 'Sabhi') {
    elements.resultsMeta.textContent = `${filtered.length} article${filtered.length === 1 ? '' : 's'} mile`;
  } else {
    elements.resultsMeta.textContent = 'Taaza picks & practical guides';
  }

  if (filtered.length === 0) {
    elements.articlesGrid.innerHTML = '';
    elements.emptyState.hidden = false;
    return;
  }

  elements.emptyState.hidden = true;
  elements.articlesGrid.innerHTML = filtered
    .map((article) => {
      const saved = state.bookmarks.has(article.id);
      return `
        <article class="article-card" data-id="${article.id}" tabindex="0" role="button" aria-label="Padhein: ${article.title}">
          <div class="card-media">
            <img src="${article.image}" alt="${article.imageAlt}" loading="lazy" />
            <button
              type="button"
              class="card-bookmark-btn ${saved ? 'is-saved' : ''}"
              data-bookmark="${article.id}"
              aria-label="${saved ? 'Saved list se hatayein' : 'Article save karein'}"
              title="${saved ? 'Saved' : 'Save karein'}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
              </svg>
            </button>
          </div>
          <div class="card-body">
            <div class="meta-row">
              <span class="category-label">${article.category}</span>
              <span class="meta-dot">&bull;</span>
              <span>${article.readTime}</span>
            </div>
            <h3 class="card-title">${article.title}</h3>
            <p class="card-excerpt">${article.excerpt}</p>
            <div class="card-footer">
              <span>${article.author}</span>
              <span>${article.date}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Bind card click & bookmark buttons
  elements.articlesGrid.querySelectorAll('.article-card').forEach((card) => {
    const id = card.dataset.id;
    card.addEventListener('click', () => openReader(id));
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-bookmark]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openReader(id);
      }
    });
  });

  elements.articlesGrid.querySelectorAll('[data-bookmark]').forEach((btn) => {
    btn.addEventListener('click', (e) => toggleBookmark(btn.dataset.bookmark, e));
  });
}

// Article Reader Modal
function openReader(articleId) {
  const article = ARTICLES.find((a) => a.id === articleId);
  if (!article) return;

  state.currentArticleId = articleId;
  elements.readerTopbarCategory.textContent = article.category;

  const contentHTML = article.content
    .map((block) => {
      if (block.type === 'h3') return `<h3>${block.text}</h3>`;
      if (block.type === 'quote') return `<blockquote class="reader-quote">&ldquo;${block.text}&rdquo;</blockquote>`;
      return `<p>${block.text}</p>`;
    })
    .join('');

  const takeawaysHTML = article.takeaways && article.takeaways.length
    ? `
      <div class="takeaways-box">
        <p class="takeaways-title">Is Article Se Khaas Baatein</p>
        <ul class="takeaways-list">
          ${article.takeaways.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  elements.readerArticle.innerHTML = `
    <h2 class="reader-title" id="reader-title">${article.title}</h2>
    <div class="reader-meta">
      <span><strong>${article.author}</strong></span>
      <span class="meta-dot">&bull;</span>
      <span>${article.date}</span>
      <span class="meta-dot">&bull;</span>
      <span>${article.readTime}</span>
    </div>
    <img class="reader-hero-img" src="${article.image}" alt="${article.imageAlt}" />
    ${contentHTML}
    ${takeawaysHTML}
  `;

  syncReaderButtons(articleId);

  elements.readerScroll.scrollTop = 0;
  elements.readerProgressBar.style.width = '0%';
  elements.readerOverlay.hidden = false;
  elements.readerOverlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  elements.readerCloseBtn.focus();
}

function closeReader() {
  elements.readerOverlay.hidden = true;
  elements.readerOverlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  state.currentArticleId = null;
}

function syncReaderButtons(articleId) {
  const article = ARTICLES.find((a) => a.id === articleId);
  if (!article) return;

  const isLiked = state.likedIds.has(articleId);
  const likeTotal = article.likes + (isLiked ? 1 : 0);
  elements.readerLikeBtn.classList.toggle('is-active', isLiked);
  elements.readerLikeCount.textContent = String(likeTotal);

  const isSaved = state.bookmarks.has(articleId);
  elements.readerBookmarkBtn.classList.toggle('is-active', isSaved);
  elements.readerBookmarkLabel.textContent = isSaved ? 'Saved' : 'Save';
}

function updateReaderProgress() {
  const el = elements.readerScroll;
  const max = el.scrollHeight - el.clientHeight;
  const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 100;
  elements.readerProgressBar.style.width = `${pct}%`;
}

// Reset Filters
function resetFilters() {
  state.activeCategory = 'Sabhi';
  state.searchQuery = '';
  state.onlySaved = false;
  elements.searchInput.value = '';
  updateSavedBadge();
  renderCategoryTabs();
  renderArticles();
}

// Newsletter Form Submit
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = elements.newsletterEmail.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    elements.newsletterFeedback.textContent = 'Kripya ek sahi email address enter karein.';
    elements.newsletterFeedback.className = 'form-feedback is-error';
    return;
  }

  elements.newsletterFeedback.textContent = `Shukriya! ${email} par har Sunday naya issue bheja jaayega.`;
  elements.newsletterFeedback.className = 'form-feedback is-success';
  elements.newsletterForm.reset();
  showToast('Newsletter join karne ke liye shukriya!');
}

// Bind Global Events
function bindEvents() {
  elements.themeToggleBtn.addEventListener('click', toggleTheme);

  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderArticles();
  });

  elements.savedFilterBtn.addEventListener('click', () => {
    state.onlySaved = !state.onlySaved;
    updateSavedBadge();
    renderCategoryTabs();
    renderArticles();
    document.getElementById('articles-section').scrollIntoView({ behavior: 'smooth' });
  });

  elements.resetFiltersBtn.addEventListener('click', resetFilters);

  // Mobile Menu
  elements.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = elements.siteNav.classList.toggle('is-open');
    elements.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  elements.siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      elements.siteNav.classList.remove('is-open');
      elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Newsletter
  elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);

  // Reader Modal Controls
  elements.readerCloseBtn.addEventListener('click', closeReader);
  elements.readerBackdrop.addEventListener('click', closeReader);
  elements.readerScroll.addEventListener('scroll', updateReaderProgress);

  elements.readerLikeBtn.addEventListener('click', () => {
    if (state.currentArticleId) toggleLike(state.currentArticleId);
  });

  elements.readerBookmarkBtn.addEventListener('click', () => {
    if (state.currentArticleId) toggleBookmark(state.currentArticleId);
  });

  elements.readerShareBtn.addEventListener('click', async () => {
    const url = `${window.location.href.split('#')[0]}#${state.currentArticleId || ''}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Article link copy ho gaya!');
    } catch {
      showToast('Link share karne ke liye address bar copy karein');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elements.readerOverlay.hidden) {
      closeReader();
    }
  });
}

// Initialize App
function init() {
  initTheme();
  if (elements.currentYear) {
    elements.currentYear.textContent = String(new Date().getFullYear());
  }
  updateSavedBadge();
  renderFeatured();
  renderCategoryTabs();
  renderArticles();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
