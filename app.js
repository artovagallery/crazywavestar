/* Crazy Waves Star Diving Club — language picker and page-turning catalogue.
   Content comes from data.js (window.CW_DATA). No build step, no dependencies. */
(function () {
    'use strict';

    var D = window.CW_DATA;
    var root = document.getElementById('cw-root');
    var html = document.documentElement;

    var SEA = '<div class="cw-sea" aria-hidden="true"><svg class="cw-sea-rays" viewBox="0 0 390 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false"><defs><linearGradient id="cwBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff" stop-opacity="0.38"/><stop offset="0.5" stop-color="#cfe6ff" stop-opacity="0.1"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></linearGradient><filter id="cwSoft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="11"/></filter></defs><g filter="url(#cwSoft)" fill="url(#cwBeam)"><polygon points="30,-60 110,-60 220,560 110,560"/><polygon points="148,-60 196,-60 316,560 224,560"/><polygon points="252,-60 312,-60 400,470 318,470"/></g><g fill="#9fd9ec" opacity="0.42"><path d="M296,300 c9,-7 20,-7 29,0 c-9,7 -20,7 -29,0 Z M325,300 l11,-8 v16 Z"/><path d="M270,320 c6,-4 13,-4 19,0 c-6,4 -13,4 -19,0 Z M289,320 l7,-5 v10 Z"/><path d="M314,330 c5,-3 11,-3 15,0 c-5,3 -11,3 -15,0 Z M329,330 l6,-4 v8 Z"/><path d="M74,392 c9,-7 20,-7 29,0 c-9,7 -20,7 -29,0 Z M103,392 l11,-8 v16 Z"/><path d="M54,410 c6,-4 13,-4 19,0 c-6,4 -13,4 -19,0 Z M73,410 l7,-5 v10 Z"/></g></svg> <svg class="cw-sea-reef" viewBox="0 0 390 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><linearGradient id="cwReefA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14618f" stop-opacity="0.55"/><stop offset="1" stop-color="#0a3452" stop-opacity="0.75"/></linearGradient><linearGradient id="cwReefB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#072438"/><stop offset="1" stop-color="#020c17"/></linearGradient></defs><g fill="url(#cwReefA)"><path d="M-20,260 L-20,108 C10,92 26,66 46,56 C66,46 74,66 92,72 C112,78 120,56 140,50 C160,44 172,66 190,72 C210,78 224,60 246,58 C268,56 282,76 300,80 C322,84 338,66 360,62 C380,58 396,72 410,80 L410,260 Z"/><path d="M60,108 C56,72 44,56 52,34 C58,18 72,16 76,30 C80,44 72,56 76,72 C78,82 76,96 74,108 Z"/><path d="M300,80 C296,42 306,16 320,6 C332,-2 342,12 336,26 C330,40 318,48 316,66 C315,74 314,78 312,84 Z"/><path d="M196,72 C190,50 196,32 208,26 C216,22 222,32 218,40 C214,48 206,54 206,72 Z"/></g><g fill="url(#cwReefB)"><path d="M-20,260 L-20,166 C24,154 46,174 78,178 C110,182 130,162 162,166 C196,170 214,190 246,186 C278,182 300,164 332,168 C366,172 388,186 410,178 L410,260 Z"/><path d="M120,178 C118,148 128,128 140,122 C150,118 156,128 150,138 C144,148 136,156 136,178 Z"/><path d="M232,186 C230,158 240,138 252,132 C262,128 268,138 262,148 C256,158 248,166 248,186 Z"/></g><g fill="#cfeaff" opacity="0.22"><circle cx="96" cy="120" r="3"/><circle cx="104" cy="96" r="2"/><circle cx="286" cy="82" r="3.5"/><circle cx="294" cy="56" r="2.2"/><circle cx="52" cy="60" r="2.4"/><circle cx="330" cy="120" r="2.6"/></g></svg></div>';

    var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>';
    var CHEV_R = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>';

    var FLAGS = {
        en: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="4"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="8"/></svg>',
        ru: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#fff"/><rect y="13.33" width="60" height="13.34" fill="#0039a6"/><rect y="26.67" width="60" height="13.33" fill="#d52b1e"/></svg>',
        ar: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#fff"/><rect width="60" height="13.33" fill="#ce1126"/><rect y="26.67" width="60" height="13.33" fill="#000"/><path d="M30 14.2c1.7 0 2.9 1.1 2.9 2.7 0 .9-.4 1.6-1 2.1l1.5 3.4h-6.8l1.5-3.4c-.6-.5-1-1.2-1-2.1 0-1.6 1.2-2.7 2.9-2.7z" fill="#c09300"/></svg>',
        de: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#000"/><rect y="13.33" width="60" height="13.34" fill="#dd0000"/><rect y="26.67" width="60" height="13.33" fill="#ffce00"/></svg>',
        fr: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#0055a4"/><rect x="40" width="20" height="40" fill="#ef4135"/></svg>',
        it: '<svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#009246"/><rect x="40" width="20" height="40" fill="#ce2b37"/></svg>'
    };

    var ICONS = {
        facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.6 21v-7.1h2.4l.4-2.8h-2.8V9.3c0-.8.2-1.4 1.4-1.4h1.5V5.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.8h2.5V21z"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm0 16.3c-1.3 0-2.6-.4-3.7-1l-.3-.2-2.6.7.7-2.5-.2-.3A7.3 7.3 0 1 1 12 19.3zm4.2-5.4c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-2.9-2.5c-.1-.2 0-.3.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.7.4 0 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.6 3c.3 1.9 1.4 3.3 3.4 3.6v2.6c-1.2.1-2.3-.2-3.4-.9v6.2c0 3.4-2.4 5.6-5.5 5.6A5.4 5.4 0 0 1 5.5 14c0-3.3 2.9-5.8 6.2-5.2v2.8c-.4-.1-.8-.2-1.2-.2-1.4 0-2.5 1.1-2.5 2.5s1.1 2.6 2.5 2.6c1.5 0 2.6-1.1 2.6-2.7V3z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.9" d="M8 3.6h8a4.4 4.4 0 0 1 4.4 4.4v8a4.4 4.4 0 0 1-4.4 4.4H8A4.4 4.4 0 0 1 3.6 16V8A4.4 4.4 0 0 1 8 3.6z"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="16.9" cy="7.1" r="1.2" fill="currentColor"/></svg>',
        page: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3.6 12h16.8M12 3.4c2.4 2.4 3.6 5.3 3.6 8.6s-1.2 6.2-3.6 8.6c-2.4-2.4-3.6-5.3-3.6-8.6S9.6 5.8 12 3.4z"/></svg>',
        review: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3.6l2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8z"/></svg>'
    };

    var LINK_ORDER = ['facebook', 'instagram', 'tiktok', 'page', 'review'];

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function pages(t) {
        var list = [{ kind: 'club' }];
        var n = 0;
        var daily = t.trips.slice(0, 3);
        var sea = t.trips.slice(3, 6);
        var numbered = function (items) {
            return items.map(function (item) {
                n += 1;
                return { n: n, key: item.key, name: item.name, detail: item.detail, price: item.price, extra: item.extra };
            });
        };
        if (daily.length) list.push({ kind: 'trips', title: t.s1, items: numbered(daily) });
        if (sea.length) list.push({ kind: 'trips', title: t.s2, items: numbered(sea) });
        var yacht = t.trips.slice(6).concat([t.yacht]);
        if (yacht.length) list.push({ kind: 'trips', title: t.s3, items: numbered(yacht) });
        return list;
    }

    /* ---------------------------------------------------------------- picker */

    function coverLang() {
        try {
            var saved = localStorage.getItem('cw-lang');
            if (saved && D.copy[saved]) return saved;
        } catch (e) {}
        return 'en';
    }

    function pickerHTML(code) {
        var t = D.copy[code] || D.copy.en;
        var bubbles = D.langs.map(function (code) {
            var t = D.copy[code];
            return '<a class="cw-bubble" href="#/' + code + '" data-lang="' + code + '">' +
                '<span class="cw-bubble-flag">' + FLAGS[code] + '</span>' +
                '<span class="cw-bubble-name" lang="' + code + '">' + esc(t.langName) + '</span>' +
                '</a>';
        }).join('');
        return '<div class="cw-face">' +
            '<img class="cw-logo cw-logo--entry" src="photos/logo-raised.png" alt="' + esc(D.club.name) + '">' +
            '<p class="cw-kick">CRAZY WAVES STAR DIVING CLUB</p>' +
            '<h1 class="cw-head">' + esc(t.coverHead) + '</h1>' +
            '<p class="cw-sub">' + esc(t.coverSub) + '</p>' +
            '</div>' +
            '<div class="cw-bubbles">' + bubbles + '</div>' +
            '<div class="cw-coverbot">' +
            '<div class="cw-crow"><span class="cw-bar"></span><span><span class="cw-cl">' + esc(t.phone) + '</span><span class="cw-cv" dir="ltr"><bdi>' + esc(D.contact.phone) + '</bdi></span></span></div>' +
            '<div class="cw-crow"><span class="cw-bar"></span><span><span class="cw-cl">' + esc(t.whatsapp) + '</span><span class="cw-cv" dir="ltr"><bdi>' + esc(D.contact.whatsapp) + '</bdi></span></span></div>' +
            '<div class="cw-crow"><span class="cw-bar"></span><span><span class="cw-cl">' + esc(t.address) + '</span><span class="cw-cv">' + esc(D.contact.address) + '</span></span></div>' +
            '<div class="cw-qrrow"><img class="cw-qr" src="photos/qr.png" alt="">' +
            '<div class="cw-qrside"><p class="cw-qrcap">' + esc(t.scan) + '</p>' +
            '<a class="cw-gbtn" href="' + esc(D.links.review) + '" target="_blank" rel="noopener noreferrer"><span class="cw-gico">G</span>' + esc(t.links.review) + '</a>' +
            '<p class="cw-qrcap cw-qrcap--rev">' + esc(t.reviewLine) + '</p></div></div>' +
            '</div>';
    }

    function renderPicker() {
        var code = coverLang();
        html.lang = code;
        html.dir = D.rtl.indexOf(code) >= 0 ? 'rtl' : 'ltr';
        document.title = D.club.name + ' — sea trips in six languages';
        root.className = 'cw cw-water cw-water--page cw-water--photo';
        root.innerHTML = '<div class="cw-inner cw-anim-in">' + pickerHTML(code) + '</div>';
        window.scrollTo(0, 0);
        var links = root.querySelectorAll('.cw-bubble');
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function () {
                var c = this.getAttribute('data-lang');
                try { localStorage.setItem('cw-lang', c); } catch (e) {}
            });
        }
        bindPickerSwipe();
    }

    /* swipe left on the entry screen opens the first language, same feel as a page turn */
    function bindPickerSwipe() {
        var inner = root.querySelector('.cw-inner');
        if (!inner) return;
        var start = null;
        inner.addEventListener('pointerdown', function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            start = { x: e.clientX, y: e.clientY, t: Date.now() };
        });
        inner.addEventListener('pointerup', function (e) {
            if (!start) return;
            var dx = e.clientX - start.x;
            var dy = e.clientY - start.y;
            var horizontal = Math.abs(dx) > Math.abs(dy) * 1.3;
            if (horizontal && dx < -60) {
                var target = root.querySelector('.cw-bubble');
                if (target) leaveTo(target.getAttribute('href'));
            }
            start = null;
        });
        inner.addEventListener('pointercancel', function () { start = null; });
        inner.addEventListener('click', function (e) {
            var a = e.target && e.target.closest ? e.target.closest('.cw-bubble') : null;
            if (!a) return;
            e.preventDefault();
            leaveTo(a.getAttribute('href'));
        });
    }

    function leaveTo(href) {
        var inner = root.querySelector('.cw-inner');
        if (!inner) { location.hash = href.replace('#', ''); return; }
        inner.classList.remove('cw-anim-in');
        inner.classList.add('cw-anim-out');
        setTimeout(function () { location.hash = href.replace('#', ''); }, 240);
    }

    /* ------------------------------------------------------------------ book */

    function coverHTML(t) {
        return '<div class="cw-page cw-cover">' +
            '<img class="cw-logo cw-logo--cover" src="photos/logo-raised.png" alt="' + esc(D.club.name) + '">' +
            '<p class="cw-cover-line">' + esc(t.coverHead) + '</p>' +
            '<p class="cw-cover-fact">' + esc(t.coverSub) + '</p>' +
            '<div class="cw-cover-contact">' +
            '<span>' + esc(t.phone) + ': <b><bdi>' + esc(D.contact.phone) + '</bdi></b></span>' +
            '<span>' + esc(t.whatsapp) + ': <b><bdi>' + esc(D.contact.whatsapp) + '</bdi></b></span>' +
            '<span>' + esc(t.website) + ': <b>' + esc(t.toBeAdded) + '</b></span>' +
            '</div>' +
            '</div>';
    }

    function tripsHTML(t, page) {
        var rows = page.items.map(function (item) {
            var photo = item.key ? '<img class="cw-trip-photo" src="photos/t-' + item.key + '.jpg" alt="" loading="lazy">' : '';
            return '<li class="cw-trip">' +
                '<button type="button" class="cw-trip-open" data-trip="' + esc(item.key || '') + '">' +
                photo +
                '<span class="cw-trip-body">' +
                '<span class="cw-trip-n">' + item.n + '</span>' +
                '<h3 class="cw-trip-name">' + esc(item.name) + '</h3>' +
                '<span class="cw-price"><bdi>' + esc(item.price) + '</bdi></span>' +
                '<p class="cw-trip-detail">' + esc(item.detail) + '</p>' +
                '</span>' +
                '<span class="cw-trip-go">' + CHEV_R + '</span>' +
                '</button></li>';
        }).join('');
        return '<div class="cw-page">' +
            '<h2 class="cw-page-title">' + esc(page.title) + '</h2>' +
            '<ul class="cw-trips' + (page.items.length <= 2 ? ' cw-trips--roomy' : '') + '">' + rows + '</ul>' +
            '</div>';
    }

    function tripByKey(t, key) {
        var all = t.trips.slice(0).concat([t.yacht]);
        for (var i = 0; i < all.length; i++) if (all[i].key === key) return all[i];
        return null;
    }

    function openTripSheet(key, t) {
        var item = tripByKey(t, key);
        if (!item) return;
        var lab = t.tripLabels || {};
        var ex = item.extra || {};
        var row = function (label, value) {
            return '<div class="cw-trow"><span class="cw-tlabel">' + esc(label) + '</span>' +
                (value ? '<span class="cw-tvalue">' + esc(value) + '</span>'
                       : '<span class="cw-todo">' + esc(lab.toAdd || '') + '</span>') + '</div>';
        };
        var block = function (title, items) {
            return '<div class="cw-tblock"><h4 class="cw-tblock-title">' + esc(title) + '</h4>' +
                (items && items.length
                    ? '<ul class="cw-tlist">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
                    : '<p class="cw-todo">' + esc(lab.toAdd || '') + '</p>') + '</div>';
        };
        var wrap = document.createElement('div');
        wrap.className = 'cw-sheet-wrap';
        wrap.innerHTML = '<div class="cw-sheetpage">' +
            '<button type="button" class="cw-sheet-back" data-close="1">' + CHEV + '<span>' + esc(lab.back || '') + '</span></button>' +
            '<div class="cw-sheet-hero"><img src="photos/t-' + esc(item.key) + '.jpg" alt="' + esc(item.name) + '"></div>' +
            '<div class="cw-sheet-head"><h3 class="cw-sheet-name">' + esc(item.name) + '</h3>' +
            '<span class="cw-price cw-price--big"><bdi>' + esc(item.price) + '</bdi></span></div>' +
            '<p class="cw-sheet-detail">' + esc(item.detail) + '</p>' +
            '<div class="cw-tmeta">' + row(lab.duration, ex.duration) + row(lab.depart, ex.depart) + row(lab.return, ex.return) + '</div>' +
            block(lab.included, ex.included) + block(lab.notIncluded, ex.notIncluded) +
            '</div>';
        root.appendChild(wrap);
        var page = wrap.querySelector('.cw-sheetpage');
        var close = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
        wrap.querySelector('[data-close]').addEventListener('click', close);
        var start = null;
        page.addEventListener('pointerdown', function (e) { start = { x: e.clientX, y: e.clientY }; });
        page.addEventListener('pointerup', function (e) {
            if (!start) return;
            var dx = e.clientX - start.x, dy = e.clientY - start.y;
            start = null;
            if (Math.abs(dx) > Math.abs(dy) * 1.3 && dx > 60) close();
        });
        page.addEventListener('pointercancel', function () { start = null; });
    }

    function linksHTML(t) {
        return LINK_ORDER.map(function (key) {
            var label = t.links[key];
            var href = D.links[key];
            var inner = ICONS[key] + '<span>' + esc(label) + '</span>';
            if (!href) {
                return '<button type="button" class="cw-link" data-state="todo" disabled>' +
                    inner + '<span class="cw-link-sub">' + esc(t.toBeAdded) + '</span></button>';
            }
            return '<a class="cw-link" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
                inner + '</a>';
        }).join('');
    }

    function clubHTML(t) {
        var anyTodo = LINK_ORDER.some(function (k) { return !D.links[k]; });
        return '<div class="cw-page cw-page--scroll cw-page--photo">' +
            '<h2 class="cw-page-title">' + esc(t.clubTitle) + '</h2>' +
            '<div class="cw-blurb">' + (t.clubText || []).map(function (p) { return '<p class="cw-club-text">' + esc(p) + '</p>'; }).join('') + '</div>' +
            '<div class="cw-links">' + linksHTML(t) + '</div>' +
            '<p class="cw-note cw-note--rev">' + esc(t.reviewLine) + '</p>' +
            '<p class="cw-note">' + esc(t.address) + ': ' + esc(D.contact.address) + '</p>' +
            '</div>';
    }

    function pageHTML(t, page) {
        if (page.kind === 'club') return clubHTML(t);
        return tripsHTML(t, page);
    }

    function bookHTML(code) {
        var t = D.copy[code];
        var list = pages(t);
        var sheets = list.map(function (page, i) {
            return '<div class="cw-sheet' + (page.kind === 'club' ? ' cw-sheet--photo' : '') + '" data-o="' + (i) + '"><div class="cw-sheet-inner">' +
                pageHTML(t, page) + '</div></div>';
        }).join('');
        var dots = list.map(function (_, i) {
            return '<span class="cw-dot' + (i === 0 ? ' is-on' : '') + '"></span>';
        }).join('');
        return '<div class="cw-bar">' +
            '<a class="cw-back" href="#/">' + CHEV + '<span>' + esc(t.nav.languages) + '</span></a>' +
            '<span class="cw-count"><span class="cw-count-now">1</span> / ' + list.length + '</span>' +
            '<span class="cw-arrows">' +
            '<button type="button" class="cw-arrow" data-act="prev" aria-label="' + esc(t.nav.prev) + '">' + CHEV + '</button>' +
            '<button type="button" class="cw-arrow" data-act="next" aria-label="' + esc(t.nav.next) + '">' + CHEV_R + '</button>' +
            '</span>' +
            '</div>' +
            '<div class="cw-viewport"><div class="cw-stage">' + sheets + '</div></div>' +
            '<div class="cw-dots" aria-hidden="true">' + dots + '</div>' +
            '<p class="cw-hint">' + esc(t.nav.hint) + '</p>' +
            '<p class="cw-foot">' + esc(t.priceNote) + '</p>';
    }

    var S = { code: null, pages: 0, index: 0, dx: 0, moving: false, width: 0, dirSign: -1 };
    var stage = null, sheets = [], countEl = null, dots = [], prevBtn = null, nextBtn = null;
    var drag = null;

    function apply() {
        var W = S.width || 360;
        var prog = Math.max(-1, Math.min(1, (S.dx * S.dirSign) / W));
        var k = Math.abs(prog);
        var rotSign = S.dirSign < 0 ? 1 : -1;
        for (var i = 0; i < sheets.length; i += 1) {
            var sheet = sheets[i];
            var o = Number(sheet.getAttribute('data-o'));
            if (o === 0) {
                sheet.style.transform = 'translate3d(' + S.dx + 'px,0,0) rotateY(' + (rotSign * prog * 18) + 'deg)';
                sheet.style.opacity = '1';
                sheet.style.zIndex = '3';
                sheet.style.setProperty('--cw-lift', String(Math.min(1, k)));
                sheet.style.boxShadow = '0 ' + (6 + 22 * k) + 'px ' + (18 + 44 * k) + 'px rgba(18,48,94,' + (0.05 + 0.14 * k).toFixed(3) + ')';
                sheet.style.pointerEvents = 'auto';
            } else if (Math.abs(o) === 1) {
                var q = o > 0 ? Math.max(0, Math.min(1, prog)) : Math.max(0, Math.min(1, -prog));
                sheet.style.transform = 'translate3d(0,' + ((1 - q) * 10).toFixed(1) + 'px,0) scale(' + (0.945 + 0.055 * q).toFixed(3) + ')';
                sheet.style.opacity = '1';
                sheet.style.zIndex = '2';
                sheet.style.setProperty('--cw-lift', '0');
                sheet.style.boxShadow = '0 4px 14px rgba(18,48,94,0.06)';
                sheet.style.pointerEvents = 'none';
            } else {
                sheet.style.transform = 'translate3d(0,0,0) scale(0.9)';
                sheet.style.opacity = '0';
                sheet.style.zIndex = '1';
                sheet.style.pointerEvents = 'none';
            }
        }
    }

    function relabel() {
        for (var i = 0; i < sheets.length; i += 1) {
            sheets[i].setAttribute('data-o', String(i - S.index));
        }
        if (countEl) countEl.textContent = String(S.index + 1);
        dots.forEach(function (dot, i) { dot.className = 'cw-dot' + (i === S.index ? ' is-on' : ''); });
        if (prevBtn) prevBtn.disabled = S.index === 0;
        if (nextBtn) nextBtn.disabled = S.index >= S.pages - 1;
    }

    function measure() {
        if (!stage) return;
        S.width = stage.clientWidth || 360;
    }

    function setMoving(on) {
        S.moving = on;
        sheets.forEach(function (s) { s.classList.toggle('is-moving', on); });
    }

    function updateHash() {
        var next = '#/' + S.code + (S.index ? '/' + S.index : '');
        if (location.hash !== next) history.replaceState(null, '', next);
    }

    function commit(dir) {
        if (S.moving) return;
        var target = S.index + dir;
        if (target < 0 || target >= S.pages) {
            setMoving(true);
            S.dx = 0;
            apply();
            window.setTimeout(function () { setMoving(false); }, 320);
            return;
        }
        setMoving(true);
        S.dx = dir * S.dirSign * (S.width || 360);
        apply();
        window.setTimeout(function () {
            S.index = target;
            S.dx = 0;
            setMoving(false);
            relabel();
            apply();
            updateHash();
        }, 470);
    }

    function endDrag(pointerId) {
        if (!drag || drag.id !== pointerId) return;
        var vFwd = drag.v * S.dirSign;
        var prog = (S.dx * S.dirSign) / (S.width || 360);
        drag = null;
        if (stage) stage.style.cursor = '';
        if (prog > 0.26 || vFwd > 0.45) commit(1);
        else if (prog < -0.26 || vFwd < -0.45) commit(-1);
        else {
            setMoving(true);
            S.dx = 0;
            apply();
            window.setTimeout(function () { setMoving(false); }, 470);
        }
    }

    function wire(code) {
        stage = root.querySelector('.cw-stage');
        sheets = Array.prototype.slice.call(root.querySelectorAll('.cw-sheet'));
        countEl = root.querySelector('.cw-count-now');
        dots = Array.prototype.slice.call(root.querySelectorAll('.cw-dot'));
        prevBtn = root.querySelector('.cw-arrow[data-act="prev"]');
        nextBtn = root.querySelector('.cw-arrow[data-act="next"]');
        S.code = code;
        S.pages = sheets.length;
        S.dirSign = html.dir === 'rtl' ? 1 : -1;

        measure();
        relabel();
        apply();

        if (prevBtn) prevBtn.addEventListener('click', function () { commit(-1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { commit(1); });

        Array.prototype.forEach.call(root.querySelectorAll('.cw-trip-open'), function (btn) {
            btn.addEventListener('click', function () {
                openTripSheet(btn.getAttribute('data-trip'), D.copy[code]);
            });
        });

        stage.addEventListener('pointerdown', function (e) {
            if (S.moving || S.pages < 2) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            drag = { id: e.pointerId, x: e.clientX, lastX: e.clientX, t: performance.now(), v: 0 };
            try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            stage.style.cursor = 'grabbing';
        });
        stage.addEventListener('pointermove', function (e) {
            if (!drag || drag.id !== e.pointerId) return;
            var raw = e.clientX - drag.x;
            var forward = raw * S.dirSign > 0;
            var atEdge = (forward && S.index >= S.pages - 1) || (!forward && S.index === 0);
            var d = atEdge ? raw * 0.3 : raw;
            var now = performance.now();
            var dt = Math.max(1, now - drag.t);
            drag.v = (e.clientX - drag.lastX) / dt;
            drag.lastX = e.clientX;
            drag.t = now;
            var W = S.width || 360;
            S.dx = Math.max(-W, Math.min(W, d));
            apply();
        });
        stage.addEventListener('pointerup', function (e) { endDrag(e.pointerId); });
        stage.addEventListener('pointercancel', function (e) { endDrag(e.pointerId); });
        stage.addEventListener('lostpointercapture', function (e) { endDrag(e.pointerId); });

        window.addEventListener('keydown', onKey);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(function () { measure(); apply(); });
        }
        window.scrollTo(0, 0);
    }

    function onKey(e) {
        if (!stage || S.moving) return;
        var tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        var fwdKey = html.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
        var backKey = html.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === fwdKey) { commit(1); e.preventDefault(); }
        else if (e.key === backKey) { commit(-1); e.preventDefault(); }
    }

    function renderBook(code, startIndex) {
        var t = D.copy[code];
        if (!t) { renderPicker(); return; }
        window.removeEventListener('keydown', onKey);
        html.lang = code;
        html.dir = D.rtl.indexOf(code) >= 0 ? 'rtl' : 'ltr';
        document.title = D.club.name + ' — ' + t.langName;
        root.className = 'cw cw-water cw-water--page';
        root.innerHTML = SEA + '<div class="cw-inner cw-anim-in">' + bookHTML(code) + '</div>';
        S.index = Math.max(0, Math.min(startIndex || 0, S.pages - 1));
        wire(code);
        // index may be clamped before wire() knows the page count
        if (startIndex) {
            S.index = Math.min(startIndex, sheets.length - 1);
            relabel();
            apply();
        }
        updateHash();
    }

    function route() {
        var raw = location.hash.replace(/^#\/?/, '');
        var parts = raw.split('/').filter(function (p) { return p.length > 0; });
        window.removeEventListener('keydown', onKey);
        if (!parts.length) { renderPicker(); return; }
        var code = parts[0];
        var idx = parts.length > 1 ? parseInt(parts[1], 10) : 0;
        if (!D.copy[code]) { renderPicker(); return; }
        renderBook(code, isNaN(idx) ? 0 : idx);
    }

    window.addEventListener('hashchange', route);
    window.addEventListener('resize', function () {
        if (!stage) return;
        measure();
        apply();
    });

    route();
})();
