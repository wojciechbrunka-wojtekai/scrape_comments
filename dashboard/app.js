// ============================================
// FEEDERS PR ANALYSIS DASHBOARD
// Real-time Comment Feed with Simulated Data
// ============================================

const SAMPLE_COMMENTS = [
    {
        platform: 'facebook',
        author: 'Anna Kowalska',
        post: 'Kampania Wiosenna 2026',
        text: 'Świetna kampania! Bardzo mi się podoba podejście do tematu. Widzę że macie fajny pomysł na komunikację z odbiorcami 💚',
        reactions: 42,
        replies: 5,
        campaign: 'Wiosna 2026',
        kontekst: 'Post o nowej kolekcji'
    },
    {
        platform: 'instagram',
        author: 'Marek Nowak',
        post: 'Reel - Behind The Scenes',
        text: 'Ten produkt naprawdę robi wrażenie. Zamówiłem tydzień temu i jestem mega zadowolony z jakości!',
        reactions: 128,
        replies: 12,
        campaign: 'BTS Launch',
        kontekst: 'Reel producyjny'
    },
    {
        platform: 'tiktok',
        author: 'kasia_style',
        post: 'TikTok Challenge #FeedersVibe',
        text: 'Zrobiłam tutorial z waszym produktem i moje followerski oszalały 🔥🔥🔥 Polecam każdemu!',
        reactions: 2340,
        replies: 89,
        campaign: '#FeedersVibe',
        kontekst: 'Challenge viralowy'
    },
    {
        platform: 'youtube',
        author: 'TechReviewPL',
        post: 'Recenzja Feeders X Pro',
        text: 'Dokładna analiza produktu w moim najnowszym filmie. Muszę przyznać, że jakość wykończenia jest naprawdę premium. Polecam obejrzeć pełen test.',
        reactions: 567,
        replies: 34,
        campaign: 'Recenzje Q1',
        kontekst: 'Recenzja produktowa'
    },
    {
        platform: 'facebook',
        author: 'Piotr Wiśniewski',
        post: 'Post promocyjny - Walentynki',
        text: 'Kupiłem na prezent dla żony i trafiliśmy oboje w gusta. Opakowanie przepiękne, obsługa szybka 👏',
        reactions: 89,
        replies: 7,
        campaign: 'Walentynki 2026',
        kontekst: 'Promocja świąteczna'
    },
    {
        platform: 'instagram',
        author: 'design.lover',
        post: 'Story - Unboxing',
        text: 'Wow ten unboxing to jest coś! Packaging game na najwyższym poziomie 📦✨',
        reactions: 305,
        replies: 22,
        campaign: 'Unboxing Series',
        kontekst: 'Unboxing klienta'
    },
    {
        platform: 'tiktok',
        author: 'fit_bartek',
        post: 'TikTok - Morning Routine',
        text: 'Używam tego codziennie rano i widzę mega efekty. Serio, to zmienia grę 💪',
        reactions: 4521,
        replies: 156,
        campaign: 'Morning Routine',
        kontekst: 'Rutyna poranna'
    },
    {
        platform: 'youtube',
        author: 'VloggerKa',
        post: 'Vlog - Tydzień z Feeders',
        text: 'Po tygodniu testowania mogę powiedzieć jedno - ten produkt został ze mną na stałe. Szczegóły w vlou!',
        reactions: 234,
        replies: 18,
        campaign: 'Vlogger Program',
        kontekst: 'Współpraca z influencerami'
    },
    {
        platform: 'facebook',
        author: 'Zofia Lis',
        post: 'Post klienta',
        text: 'Zamówiłam drugi raz i znowu idealnie. Wysyłka ekspresowa, produkt zgodny z opisem. Super marka!',
        reactions: 67,
        replies: 3,
        campaign: 'Retencja Q1',
        kontekst: 'Opinia powracającego klienta'
    },
    {
        platform: 'instagram',
        author: 'food.diary',
        post: 'Post - Porównanie',
        text: 'Porównałam z konkurencyjnymi markami i Feeders zdecydowanie na topie. No contest! 🏆',
        reactions: 198,
        replies: 41,
        campaign: 'Comparison Series',
        kontekst: 'Porównanie produktów'
    }
];

const PLATFORM_ICONS = {
    facebook: '📘',
    instagram: '📸',
    tiktok: '🎵',
    youtube: '▶️'
};

// --- State ---
let activeFilter = 'all';
let commentCount = 0;
let stats = {
    facebook: { count: 0, reactions: 0 },
    instagram: { count: 0, reactions: 0 },
    tiktok: { count: 0, reactions: 0 },
    youtube: { count: 0, reactions: 0 }
};

// --- DOM ---
const feedEl = document.getElementById('comment-feed');
const totalEl = document.getElementById('stat-total');
const fbEl = document.getElementById('stat-fb');
const igEl = document.getElementById('stat-ig');
const ttEl = document.getElementById('stat-tt');
const ytEl = document.getElementById('stat-yt');

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    setupFilterTabs();
    setupSearch();
    startSimulation();
});

// --- Filter Tabs ---
function setupFilterTabs() {
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilter = tab.dataset.platform;
            filterComments();
        });
    });
}

// --- Search ---
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.comment-card').forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }
}

// --- Filter ---
function filterComments() {
    document.querySelectorAll('.comment-card').forEach(card => {
        if (activeFilter === 'all') {
            card.style.display = '';
        } else {
            card.style.display = card.dataset.platform === activeFilter ? '' : 'none';
        }
    });
}

// --- Create Comment Card DOM ---
function createCommentCard(comment) {
    const card = document.createElement('div');
    card.className = 'comment-card new';
    card.dataset.platform = comment.platform;

    const initials = comment.author.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    const time = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });

    card.innerHTML = `
    <div class="comment-card__header">
      <div class="comment-card__author">
        <div class="comment-card__avatar">${initials}</div>
        <div>
          <div class="comment-card__name">${comment.author}</div>
          <div class="comment-card__post">${comment.post} · ${time}</div>
        </div>
      </div>
      <span class="comment-card__platform platform--${comment.platform}">
        ${PLATFORM_ICONS[comment.platform]} ${comment.platform.charAt(0).toUpperCase() + comment.platform.slice(1)}
      </span>
    </div>
    <p class="comment-card__body">${comment.text}</p>
    <div class="comment-card__footer">
      <div class="comment-card__metrics">
        <span class="metric"><span class="icon">❤️</span> ${comment.reactions.toLocaleString()}</span>
        ${comment.replies !== undefined ? `<span class="metric"><span class="icon">💬</span> ${comment.replies}</span>` : ''}
      </div>
      <span class="comment-card__campaign">${comment.campaign}</span>
    </div>
  `;

    // Remove the "new" glow after animation
    setTimeout(() => card.classList.remove('new'), 2000);

    return card;
}

// --- Add Comment ---
function addComment(comment) {
    const card = createCommentCard(comment);

    // Check filter
    if (activeFilter !== 'all' && comment.platform !== activeFilter) {
        card.style.display = 'none';
    }

    // Remove empty state if present
    const emptyState = feedEl.querySelector('.empty-state');
    if (emptyState) emptyState.remove();

    feedEl.prepend(card);

    // Update stats
    commentCount++;
    stats[comment.platform].count++;
    stats[comment.platform].reactions += comment.reactions;
    updateStats();
}

// --- Update Stats ---
function updateStats() {
    if (totalEl) {
        animateCounter(totalEl, commentCount);
    }
    if (fbEl) animateCounter(fbEl, stats.facebook.count);
    if (igEl) animateCounter(igEl, stats.instagram.count);
    if (ttEl) animateCounter(ttEl, stats.tiktok.count);
    if (ytEl) animateCounter(ytEl, stats.youtube.count);
}

function animateCounter(el, target) {
    const current = parseInt(el.textContent) || 0;
    if (current === target) return;

    const increment = target > current ? 1 : -1;
    const duration = 300;
    const steps = Math.abs(target - current);
    const stepDuration = duration / steps;

    let count = current;
    const timer = setInterval(() => {
        count += increment;
        el.textContent = count.toLocaleString();
        if (count === target) clearInterval(timer);
    }, stepDuration);
}

// --- Simulation ---
let simIndex = 0;

function startSimulation() {
    // Add initial batch (3 comments quickly)
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            addComment(SAMPLE_COMMENTS[simIndex % SAMPLE_COMMENTS.length]);
            simIndex++;
        }, i * 600);
    }

    // Then add new comments at intervals
    setTimeout(() => {
        setInterval(() => {
            addComment(SAMPLE_COMMENTS[simIndex % SAMPLE_COMMENTS.length]);
            simIndex++;
        }, 4000);
    }, 2500);
}
