/* ================================================================
   THE CHAMBER GROUP — APP.JS v2.0
   Particles · Parallax · Counter · MagneticCursor · Tilt ·
   Carousel · VideoModal · ClientFilter · ContactForm · ChamberAI
   ================================================================ */

'use strict';

/* ── PAGE LOADER ────────────────────────────────────────────── */
const loader = document.getElementById('pageLoader');
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('done');
        document.body.style.overflow = '';
        revealHeroElements();
    }, 1500);
});
document.body.style.overflow = 'hidden';

function revealHeroElements() {
    document.querySelectorAll('.reveal-hero').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 150);
    });
}

/* ── CUSTOM CURSOR ──────────────────────────────────────────── */
const cursor       = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followX = 0, followY = 0;

if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top  = mouseY + 'px';
    });

    function animateFollower() {
        followX += (mouseX - followX) * 0.12;
        followY += (mouseY - followY) * 0.12;
        cursorFollow.style.left = followX + 'px';
        cursorFollow.style.top  = followY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll('a, button, .client-card, .media-card, .case-card, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            cursorFollow.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            cursorFollow.classList.remove('active');
        });
    });
}

/* ── NAV: SCROLL SHRINK ──────────────────────────────────────── */
const mainNav    = document.getElementById('mainNav');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── NAV: HAMBURGER ──────────────────────────────────────────── */
hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
    });
});

/* ── HERO CANVAS — GOLD PARTICLES ───────────────────────────── */
(function initParticles() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H;
    const particles = [];
    const PARTICLE_COUNT = 55;

    function resize() {
        W = canvas.width  = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function rand(min, max) { return Math.random() * (max - min) + min; }

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x    = rand(0, W);
            this.y    = rand(0, H);
            this.vx   = rand(-0.2, 0.2);
            this.vy   = rand(-0.4, -0.1);
            this.size = rand(0.8, 2.5);
            this.life = rand(0.4, 1);
            this.decay = rand(0.001, 0.003);
            const hue = rand(35, 50);
            this.color = `hsla(${hue}, 65%, 68%, `;
        }
        update() {
            this.x    += this.vx;
            this.y    += this.vy;
            this.life -= this.decay;
            if (this.life <= 0 || this.y < -10) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.life + ')';
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = new Particle();
        p.y   = rand(0, H);
        p.life = rand(0.1, 1);
        particles.push(p);
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(loop);
    }
    loop();
})();

/* ── PARALLAX ────────────────────────────────────────────────── */
const parallaxImages = document.querySelectorAll('.parallax-img');
const parallaxBgs    = document.querySelectorAll('.parallax-bg');

function handleParallax() {
    parallaxImages.forEach(img => {
        const parent = img.closest('section') || img.parentElement;
        const rect   = parent.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const speed  = parseFloat(img.dataset.speed || 0.15);
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        img.style.transform = `translateY(${offset}px)`;
    });
    parallaxBgs.forEach(bg => {
        const rect  = bg.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const speed = parseFloat(bg.dataset.speed || 0.2);
        const offset = window.scrollY * speed * -0.5;
        bg.querySelector('img').style.transform = `translateY(${offset}px)`;
    });
}
window.addEventListener('scroll', handleParallax, { passive: true });
handleParallax();

/* ── HERO IMAGE SUBTLE PARALLAX ─────────────────────────────── */
const heroImg = document.getElementById('heroImg');
function heroParallax() {
    if (!heroImg) return;
    const offset = window.scrollY * 0.25;
    heroImg.style.transform = `scale(1.06) translateY(${offset}px)`;
}
window.addEventListener('scroll', heroParallax, { passive: true });

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${(i % 5) * 0.08}s`;
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── COUNTER ANIMATION ───────────────────────────────────────── */
function animateCount(el, target, duration = 1800) {
    let start = 0;
    const step = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
    };
    requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.target || entry.target.dataset.count);
            animateCount(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ── HERO STATS COUNTER ──────────────────────────────────────── */
const heroStatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.hero__stat-num[data-count]').forEach(el => {
                const target = parseInt(el.dataset.count);
                animateCount(el, target, 2000);
            });
            heroStatObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero__stats');
if (heroStats) heroStatObserver.observe(heroStats);

/* ── MAGNETIC BUTTONS ────────────────────────────────────────── */
if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const dx   = (e.clientX - rect.left - rect.width  / 2) * 0.3;
            const dy   = (e.clientY - rect.top  - rect.height / 2) * 0.3;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
}

/* ── 3D TILT CARDS ───────────────────────────────────────────── */
if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const rx   = ((e.clientY - rect.top  - rect.height / 2) / rect.height) * -10;
            const ry   = ((e.clientX - rect.left - rect.width  / 2) / rect.width)  *  10;
            card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

/* ── VIDEO MODAL ─────────────────────────────────────────────── */
const videoModal    = document.getElementById('videoModal');
const modalFrame    = document.getElementById('modalFrame');
const modalClose    = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');

function openModal(videoId) {
    modalFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    videoModal.classList.remove('open');
    setTimeout(() => { modalFrame.innerHTML = ''; }, 400);
    document.body.style.overflow = '';
}

modalClose    && modalClose.addEventListener('click', closeModal);
modalBackdrop && modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const reelBtn = document.getElementById('reelBtn');
if (reelBtn) reelBtn.addEventListener('click', () => openModal('D0lGFEV144M'));

document.querySelectorAll('.media-card[data-video]').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.video));
});

/* ── MEDIA CAROUSEL ──────────────────────────────────────────── */
(function initCarousel() {
    const track    = document.getElementById('mediaTrack');
    const prevBtn  = document.getElementById('carouselPrev');
    const nextBtn  = document.getElementById('carouselNext');
    const dotsWrap = document.getElementById('carouselDots');
    if (!track || !prevBtn || !nextBtn) return;

    const cards   = Array.from(track.querySelectorAll('.media-card'));
    const VISIBLE = window.innerWidth >= 1280 ? 3 : window.innerWidth >= 700 ? 2 : 1;
    const PAGES   = Math.ceil(cards.length / VISIBLE);
    let   current = 0;

    for (let i = 0; i < PAGES; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Page ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
    }

    function goTo(index) {
        current = Math.max(0, Math.min(index, PAGES - 1));
        cards.forEach((card, i) => {
            card.style.display = Math.floor(i / VISIBLE) === current ? '' : 'none';
        });
        dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
        });
    }

    goTo(0);
    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Touch swipe support for iOS / Android
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
    }, { passive: true });
})();

/* ── CLIENT FILTERS ──────────────────────────────────────────── */
const clientFilterBtns = document.querySelectorAll('.client-filter');
const clientCards      = document.querySelectorAll('.client-card');
const clientFeatured   = document.querySelector('.client-featured');

clientFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        clientFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        clientCards.forEach(card => {
            card.classList.toggle('hidden', filter !== 'all' && !card.dataset.cat.includes(filter));
        });
        if (clientFeatured) {
            clientFeatured.classList.toggle('hidden', filter !== 'all' && !clientFeatured.dataset.cat.includes(filter));
        }
    });
});

/* ── CONTACT FORM ─────────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formSubmit  = document.getElementById('formSubmit');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        formSubmit.textContent = 'Sending…';
        formSubmit.disabled    = true;
        setTimeout(() => {
            contactForm.reset();
            formSubmit.textContent = 'Send Inquiry';
            formSubmit.disabled    = false;
            formSuccess.classList.add('visible');
            setTimeout(() => formSuccess.classList.remove('visible'), 6000);
        }, 1600);
    });
}

/* ── PROCESS STEP ANIMATION ──────────────────────────────────── */
const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.step || 1);
            setTimeout(() => entry.target.classList.add('visible'), (index - 1) * 180);
            processObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.process-step').forEach(step => processObserver.observe(step));

/* ================================================================
   CHAMBER AI — FRIENDLY & INTERACTIVE CHATBOT
   ================================================================ */

const CHAMBER_KB = [
    {
        id: 'greetings',
        patterns: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy', 'sup', 'wassup', 'yo', 'hiya'],
        response: `Hey there! 👋 So glad you stopped by.<br><br>I'm <strong>Chamber AI</strong> — your personal guide to everything The Chamber Group. Think of me as your friendly insider.<br><br>I can help you explore our services, learn about our clients, or get you connected with our team. What's on your mind? 😊`,
        followUps: ['What services do you offer?', 'Who are your clients?', 'I want to start a campaign', 'Tell me about the founder']
    },
    {
        id: 'campaign',
        patterns: ['start a campaign', 'launch', 'campaign', 'new campaign', 'want to start', 'get started', 'kickstart', 'activate', 'work together', 'collaborate'],
        response: `Ooh, love the energy! Let's make something happen. 🎯<br><br>Here's how we kick things off:<br><br>🔍 <strong>Discovery</strong> — We dig deep into your brand, goals, and vision. No templates, just real conversation.<br><br>🗺️ <strong>Strategy</strong> — A custom roadmap built just for you. Every move is intentional.<br><br>🚀 <strong>Execution</strong> — Press. Social. Events. Partnerships. We bring it all to life.<br><br>📈 <strong>Amplification</strong> — We track, adapt, and push until the momentum is undeniable.<br><br>Ready to take that first step? <a href="#contact">Send us a quick message</a> and we'll be in touch within 24–48 hours! ✨`,
        followUps: ['What services do you offer?', 'How much does it cost?', 'Get in touch']
    },
    {
        id: 'services',
        patterns: ['service', 'services', 'what do you do', 'offer', 'provide', 'specialize', 'expertise', 'capabilities', 'what can you do', 'help me with'],
        response: `Great question! Here's what we do best 💼<br><br>🎨 <strong>Brand Strategy</strong> — We don't just build brands, we build cultural institutions<br>📰 <strong>Public Relations</strong> — Premium placements in Vogue, Rolling Stone, The Times & beyond<br>⭐ <strong>Talent & Celebrity Alignment</strong> — The right people at exactly the right moment<br>🎪 <strong>Event Production</strong> — Events that become moments the culture talks about<br>🌍 <strong>Cultural Marketing</strong> — From red carpets to Fashion Week front rows<br>🛡️ <strong>Crisis & Reputation</strong> — Protecting everything you've worked so hard to build<br><br>Which one feels most like what you need? I can go deeper on any of these! 😊`,
        followUps: ['Tell me about Brand Strategy', 'Tell me about PR', 'Tell me about Event Production', 'How do I get started?']
    },
    {
        id: 'brandStrategy',
        patterns: ['brand strategy', 'branding', 'brand identity', 'positioning', 'brand building', 'brand story', 'who am i', 'rebrand'],
        response: `Brand Strategy is honestly one of my favorite things to talk about! 🎨<br><br>We start by asking the real questions:<br><em>"Who are you, really? What does your brand stand for? Where does culture need you to show up?"</em><br><br>From there, we build an identity so clear and compelling that every touchpoint — from press mentions to your social presence — feels unmistakably <strong>you</strong>. Just louder, sharper, and more intentional.<br><br>Think of us as your brand's strategic backbone. 💪<br><br>Want to explore what this could look like for you?`,
        followUps: ['How do I get started?', 'What does PR look like?', 'What does the process look like?']
    },
    {
        id: 'pr',
        patterns: ['public relations', 'pr', 'press release', 'media relations', 'editorial', 'journalist', 'vogue', 'rolling stone', 'billboard', 'coverage', 'press'],
        response: `PR is literally in our DNA! 🗞️<br><br>Our founder Chris Chambers spent 20+ years building <em>real</em> media relationships — not transactional ones. We're talking editors, producers, and journalists who actually want to hear from us.<br><br>That translates into placements in <strong>Vogue, Rolling Stone, Billboard, The Times, NPR</strong> — wherever your audience lives.<br><br>We don't spam press releases into the void. We tell your story in the right room, at the right moment, with the right framing. 🎯<br><br>Want to know what a press campaign would look like for you?`,
        followUps: ['How do I get started?', 'Who have you worked with?', 'Tell me about Cultural Marketing']
    },
    {
        id: 'clients',
        patterns: ['client', 'roster', 'who have you worked with', 'portfolio', 'case study', 'case studies', 'your work', 'examples', 'celebrities', 'who do you represent', 'show me your work'],
        response: `Oh, I love showing off our roster! ⭐<br><br>🎵 <strong>Music:</strong> Usher, Erykah Badu, Mariah Carey, Jon Batiste, Drake, Lil Wayne, Big Sean, Future, Toni Braxton, Saweetie<br>👗 <strong>Fashion:</strong> Naomi Campbell, Teyana Taylor, Jeremy O. Harris, Pat McGrath<br>🏢 <strong>Brands:</strong> Netflix, HBO, Starz, Versace, Gucci, Ford Lincoln, Bacardi, Belvedere, the NHL<br><br>And that's just the highlight reel 😄<br><br>Check out our <a href="#work">Case Studies section</a> to see the stories behind the biggest campaigns!`,
        followUps: ['Tell me about a case study', 'What industries do you work in?', 'How do I get on your roster?']
    },
    {
        id: 'lifestyle',
        patterns: ['lifestyle', 'fashion week', 'red carpet', 'celebrity placement', 'vip', 'front row', 'access', 'exclusive events'],
        response: `Okay, this is the fun part! 🌟<br><br>Lifestyle Marketing is all about being in the <em>right place</em>, at the <em>right time</em>, with the <em>right eyes watching</em>.<br><br>Fashion Week front rows. Exclusive premieres. Culture-defining brand events.<br><br>When we place you in those rooms, it's not random — it's <strong>strategic</strong>. The kind of editorial coverage we generate can't be bought through ads. It has to be <em>earned</em>. And we know exactly how.<br><br>Sounds like something your brand needs? 👀`,
        followUps: ['How do I get started?', 'Tell me about Event Production', 'What\'s your process?']
    },
    {
        id: 'events',
        patterns: ['event', 'events', 'production', 'venue', 'launch event', 'party', 'gala', 'activation', 'premiere', 'concert', 'show', 'celebration'],
        response: `Event production is where we really get to flex! 🎪<br><br>Here's the thing — anyone can throw a party. What we produce are <strong>moments that become cultural references</strong>.<br><br>We build everything from scratch:<br>✅ Full end-to-end production<br>✅ PR and press integration from <em>day one</em> (never an afterthought)<br>✅ Social media woven through every phase<br>✅ VIP and celebrity coordination<br>✅ Post-event media coverage that keeps the story alive<br><br>What kind of experience are you envisioning? I'd love to help you think it through! 🎉`,
        followUps: ['Book a consultation', 'Tell me about Lifestyle Marketing', 'What\'s your process?']
    },
    {
        id: 'about',
        patterns: ['about', 'who are you', 'history', 'founded', 'background', 'chris chambers', 'founder', 'origin story', 'why chamber', 'tell me about chamber'],
        response: `Ooh, story time! 📖 I love this one.<br><br><strong>The Chamber Group</strong> was founded in 2006 by <strong>Chris Chambers</strong> — and this guy has <em>serious</em> credentials.<br><br>Before launching TCG, he was doing PR at Mercury Records, EMI, Interscope, and Arista — managing rosters with Whitney Houston, Eminem, Usher, OutKast, and P. Diddy. 🎤<br><br>He took all of that — the relationships, the instincts, the hustle — and built a boutique firm where every single client gets what only a 20-year network can provide.<br><br>Result? <strong>500+ campaigns. 15 billion+ impressions. A roster of icons.</strong> 🏆<br><br>Pretty remarkable, right?`,
        followUps: ['See your client roster', 'How do I work with you?', 'What services do you offer?']
    },
    {
        id: 'process',
        patterns: ['process', 'how does it work', 'how do you work', 'workflow', 'steps', 'what happens', 'timeline', 'what to expect'],
        response: `Love that you asked — our process is thoughtful by design! Here's the breakdown 👇<br><br>🔍 <strong>Discovery</strong> — We learn everything: your brand DNA, your goals, your audience, your cultural white space.<br><br>🗺️ <strong>Strategy</strong> — We design a bespoke roadmap. Every tactic is intentional, every beat is timed.<br><br>🚀 <strong>Execution</strong> — We activate across press, social, events, and partnerships with genuine precision.<br><br>📈 <strong>Amplification</strong> — We measure, adapt, and scale what's working — building momentum that lasts.<br><br>No templates. No one-size-fits-all. Just strategy actually built for <em>you</em>. 🙌`,
        followUps: ['How do I get started?', 'What does it cost?', 'What services do you offer?']
    },
    {
        id: 'contact',
        patterns: ['contact', 'email', 'reach out', 'find you', 'instagram', 'twitter', 'social media', 'location', 'address', 'office', 'new york'],
        response: `Here's how to find us! 📍<br><br>✉️ <strong>info@thechambergroup.com</strong><br>📸 <a href="https://www.instagram.com/thechambergroup_experience/" target="_blank">@thechambergroup_experience</a> on Instagram<br>🐦 @thechambergroup on Twitter/X<br>📍 80 Broad Street, 5th Floor, New York, NY 10004<br><br>Or the easiest way — <a href="#contact">fill out our contact form</a> right on this page! We typically reply within 24–48 hours 😄`,
        followUps: ['Fill out the contact form', 'Book a discovery call', 'What\'s your process?']
    },
    {
        id: 'pricing',
        patterns: ['price', 'cost', 'rate', 'fee', 'how much', 'budget', 'package', 'retainer', 'pay', 'invest', 'afford', 'expensive', 'money'],
        response: `Totally fair question — and I'll be real with you! 💬<br><br>We don't do one-size-fits-all pricing because every client's situation is genuinely unique. The scope, the goals, the timeline — it all shapes what makes sense.<br><br>What I <em>can</em> tell you: we typically work on <strong>monthly retainer agreements</strong>, and we always start with a <strong>free discovery call</strong> to understand your needs before talking numbers.<br><br>The best move? <a href="#contact">Reach out</a> and let's have a real conversation. No hard sell — just honest talk about what's possible! 😊`,
        followUps: ['Book a free discovery call', 'What\'s your process?', 'What services do you offer?']
    },
    {
        id: 'crisis',
        patterns: ['crisis', 'reputation management', 'damage control', 'scandal', 'controversy', 'emergency', 'urgent', 'bad press', 'negative coverage', 'problem'],
        response: `Hey — first of all, take a breath. You came to the right place. 💪<br><br>Our Crisis & Reputation team is calm under pressure and moves <em>fast</em>. Here's what we bring:<br><br>⚡ Rapid narrative control<br>📱 Strategic media management across every channel<br>🕐 Around-the-clock response when it matters most<br>🎯 Precision messaging that protects your brand and your future<br><br>If this is time-sensitive, please email <strong>info@thechambergroup.com</strong> directly and mark it <strong>urgent</strong>. Someone will get back to you ASAP. 🙏`,
        followUps: ['Contact the team now', 'Tell me more about PR', 'What\'s your process?']
    },
    {
        id: 'industries',
        patterns: ['industry', 'music industry', 'film industry', 'fashion industry', 'sports', 'athlete', 'entertainment', 'niche', 'sector', 'vertical', 'do you work with'],
        response: `We're pretty versatile — here's where we play! 🎯<br><br>🎵 <strong>Music</strong> — Artists, labels, tours, album drops, award campaigns<br>🎬 <strong>Film & TV</strong> — Premieres, award season, streaming releases<br>👗 <strong>Fashion</strong> — Designers, brands, stylists, and models<br>🏆 <strong>Sports</strong> — Athletes, teams, and sports orgs<br>🏢 <strong>Corporate / Fortune 500</strong> — Brand comms at scale<br>📺 <strong>Entertainment Brands</strong> — Studios, networks, streaming platforms<br><br>Which of these is your world? I can point you to the most relevant info! 🙌`,
        followUps: ['Tell me about music clients', 'Tell me about fashion clients', 'How do I get started?']
    },
    {
        id: 'consultation',
        patterns: ['consult', 'schedule', 'meeting', 'book a call', 'appointment', 'discovery call', 'free call', 'talk to someone', 'speak with'],
        response: `Yes, let's chat! 📞<br><br>The easiest way to kick things off is our <a href="#contact">contact form</a> — just share a quick overview of your goals and we'll schedule a complimentary discovery call within 48 hours.<br><br>Or reach us directly:<br>✉️ <strong>info@thechambergroup.com</strong><br><br>That first call is always relaxed — we're just getting to know each other, no pressure at all! 😊`,
        followUps: ['What should I expect on the call?', 'What\'s your process?', 'How much does it cost?']
    },
    {
        id: 'thankyou',
        patterns: ['thank you', 'thanks', 'thank', 'appreciate', 'helpful', 'great', 'awesome', 'perfect', 'love it', 'amazing', 'cool', 'nice', 'wonderful'],
        response: `Aww, that honestly made my day! 😊<br><br>I'm here whenever you need me — no question too big or too small. And whenever you're ready to take that next step, The Chamber Group will be right here waiting.<br><br>You've got something special. Let's tell the world about it. ✨`,
        followUps: ['Book a consultation', 'See our services', 'View client work']
    },
    {
        id: 'negative',
        patterns: ['not interested', 'no thanks', 'maybe later', 'not right now', 'nope', 'not sure', 'unsure', 'hesitant', 'nervous', 'not ready'],
        response: `Totally understood — absolutely no pressure! 😊<br><br>Feel free to browse around at your own pace. Our <a href="#work">case studies</a>, <a href="#clients">client roster</a>, and <a href="#services">services</a> are all worth a peek when you're ready.<br><br>And I'll be right here if any questions pop up — just say hi! 👋`,
        followUps: ['Tell me about your clients', 'Show me your case studies', 'How does it all work?']
    }
];

const DEFAULT_RESPONSES = [
    {
        text: `Hmm, good one! I want to make sure I point you in exactly the right direction. 🤔<br><br>The best bet is to <a href="#contact">reach out to our team directly</a> — they're super helpful and respond quickly. Is there something specific I can try to clarify?`,
        followUps: ['What services do you offer?', 'Who are your clients?', 'How does the process work?']
    },
    {
        text: `That's a great topic! I might need a bit more context to give you the best answer. 😊<br><br>Are you asking about our <strong>services</strong>, our <strong>clients</strong>, or how to <strong>get started</strong> with us?`,
        followUps: ['Tell me about services', 'Show me client work', 'How do I get started?']
    },
    {
        text: `Love a specific question! Let me send you somewhere useful. 🎯<br><br>Our team at <strong>info@thechambergroup.com</strong> can answer pretty much anything in detail. Or <a href="#contact">use the contact form</a> — someone will respond within 24–48 hours!`,
        followUps: ['What services do you offer?', 'Book a consultation', 'View case studies']
    }
];

let defaultIdx = 0;

function getChamberAIResponse(userMsg) {
    const msg = userMsg.toLowerCase().trim();
    for (const kb of CHAMBER_KB) {
        if (kb.patterns.some(p => msg.includes(p))) {
            return { text: kb.response, followUps: kb.followUps || [] };
        }
    }
    const fallback = DEFAULT_RESPONSES[defaultIdx % DEFAULT_RESPONSES.length];
    defaultIdx++;
    return fallback;
}

function formatTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ── CHATBOT DOM ─────────────────────────────────────────────── */
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotClose  = document.getElementById('chatbotClose');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatMessages  = document.getElementById('chatMessages');
const chatInput     = document.getElementById('chatInput');
const chatSend      = document.getElementById('chatSend');
const iconOpen      = chatbotToggle.querySelector('.chatbot__toggle-icon--open');
const iconClose     = chatbotToggle.querySelector('.chatbot__toggle-icon--close');

let chatOpen = false;

function openChat() {
    chatOpen = true;
    chatbotWindow.classList.add('open');
    iconOpen.style.display  = 'none';
    iconClose.style.display = 'flex';
    setTimeout(() => chatInput.focus(), 300);
}

function closeChat() {
    chatOpen = false;
    chatbotWindow.classList.remove('open');
    iconOpen.style.display  = 'flex';
    iconClose.style.display = 'none';
}

chatbotToggle.addEventListener('click', () => chatOpen ? closeChat() : openChat());
chatbotClose  && chatbotClose.addEventListener('click', e => { e.stopPropagation(); closeChat(); });

function appendMsg(content, type, isThinking = false) {
    const msgEl   = document.createElement('div');
    msgEl.className = `chatbot__msg chatbot__msg--${type}${isThinking ? ' chatbot__thinking' : ''}`;

    const bubble = document.createElement('div');
    bubble.className = 'chatbot__bubble';
    bubble.innerHTML = isThinking
        ? '<span class="dot-typing"></span><span class="dot-typing"></span><span class="dot-typing"></span>'
        : content;

    const time = document.createElement('div');
    time.className = 'chatbot__time';
    time.textContent = formatTime();

    msgEl.appendChild(bubble);
    msgEl.appendChild(time);
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgEl;
}

function appendFollowUps(suggestions) {
    if (!suggestions || suggestions.length === 0) return;
    const container = document.createElement('div');
    container.className = 'chatbot__quick-replies';
    suggestions.forEach(s => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply';
        btn.textContent = s;
        btn.addEventListener('click', () => {
            container.remove();
            sendMessage(s);
        });
        container.appendChild(btn);
    });
    chatMessages.appendChild(container);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function clearQuickReplies() {
    chatMessages.querySelectorAll('.chatbot__quick-replies').forEach(el => el.remove());
}

function sendMessage(text) {
    const msg = text.trim();
    if (!msg) return;

    clearQuickReplies();
    appendMsg(msg, 'user');
    chatInput.value = '';

    const thinkingEl = appendMsg('', 'bot', true);
    const delay = 600 + Math.random() * 600;

    setTimeout(() => {
        thinkingEl.remove();
        const { text: responseText, followUps } = getChamberAIResponse(msg);
        appendMsg(responseText, 'bot');
        if (followUps && followUps.length > 0) {
            setTimeout(() => appendFollowUps(followUps), 350);
        }
    }, delay);
}

chatSend.addEventListener('click', () => sendMessage(chatInput.value));
chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(chatInput.value); }
});

// Wire up initial quick reply buttons
document.querySelectorAll('.quick-reply').forEach(btn => {
    btn.addEventListener('click', () => {
        clearQuickReplies();
        sendMessage(btn.dataset.msg);
    });
});

/* Notification badge after 5s */
setTimeout(() => {
    if (!chatOpen) {
        const styleEl = document.createElement('style');
        styleEl.textContent = `@keyframes pulseBadge { 0%,100%{transform:scale(1)} 50%{transform:scale(1.3)} }`;
        document.head.appendChild(styleEl);
        const badge = document.createElement('div');
        badge.style.cssText = `position:absolute;top:-5px;right:-5px;width:14px;height:14px;background:#ef4444;border-radius:50%;border:2px solid #080808;animation:pulseBadge 2s ease-in-out infinite;pointer-events:none;`;
        chatbotToggle.style.position = 'relative';
        chatbotToggle.appendChild(badge);
        chatbotToggle.addEventListener('click', () => badge.remove(), { once: true });
    }
}, 5000);

/* ── ACTIVE NAV HIGHLIGHT ────────────────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinkEls.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

/* ── SMOOTH SCROLL ───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - mainNav.offsetHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});
