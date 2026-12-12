/* 호텔 아벤트리 여의도 · 디지털 컨시어지
   모든 화면과 링크는 index.html에 정적으로 들어 있습니다.
   이 스크립트는 언어 전환(textContent), 화면 전환, 검색, 복사, 지도 핀 이동만 합니다.
   링크를 코드로 만들거나 innerHTML로 화면을 갈아끼우지 않습니다. */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'ja', 'zh', 'zh-Hant', 'id', 'de', 'ms', 'fil', 'th', 'ne', 'vi', 'ru'];

  var TITLES = {
    ko: '호텔 아벤트리 여의도 | 디지털 컨시어지',
    en: 'Hotel Aventree Yeouido | Digital Concierge',
    ja: 'ホテル・アベンツリー汝矣島 | デジタルコンシェルジュ',
    zh: '汝矣岛艾文特里酒店 | 数字礼宾',
    'zh-Hant': '汝矣島艾文特里酒店 | 數位禮賓',
    id: 'Hotel Aventree Yeouido | Concierge Digital',
    de: 'Hotel Aventree Yeouido | Digitaler Concierge',
    ms: 'Hotel Aventree Yeouido | Konsierj Digital',
    fil: 'Hotel Aventree Yeouido | Digital na Concierge',
    th: 'โรงแรมอเวนทรี ยออีโด | คอนเซียร์จดิจิทัล',
    ne: 'होटल अभेन्ट्री योइडो | डिजिटल कन्सियर्ज',
    vi: 'Khách sạn Aventree Yeouido | Lễ tân số',
    ru: 'Отель «Авентри» Йоидо | Цифровой консьерж'
  };

  var HOTEL = {
    lat: 37.526335, lng: 126.909113, zoom: 16,
    tel: '+82226788808', telText: '02-2678-8808',
    email: 'galaxyht@gmail.com',
    addrKo: '서울특별시 영등포구 버드나루로 90',
    addrEn: '90 Beodeunaru-ro, Yeongdeungpo-gu, Seoul',
    addrShort: '90 Beodeunaru-ro'
  };

  /* 검색에만 쓰는 추가 낱말 (화면에는 나오지 않음) */
  var KW = {
    checkin: 'check in checkin checkout check-out luggage baggage late arrival チェックイン 荷物 入住 退房 daftar masuk bagasi daftar keluar einchecken auschecken gepäck check-in check-out bagahe nhận phòng trả phòng hành lý เช็กอิน เช็กเอาต์ ฝากกระเป๋า चेक-इन चेक-आउट सामान заезд выезд багаж',
    wifi: 'wi fi wifi internet password network 無線 无线 インターネット wlan passwort netzwerk wifi kata laluan rangkaian koneksi wi-fi password jaringan wifi password mạng mật khẩu ไวไฟ รหัสผ่าน वाइफाइ पासवर्ड вайфай wi-fi пароль',
    breakfast: 'breakfast morning meal b1 朝食 早餐 早饭 sarapan frühstück almusal agahan อาหารเช้า बिहानको खाना завтрак',
    parking: 'parking car suv sedan 駐車場 停车 停車 parkir parken parkplatz tempat letak kereta paradahan pumarada ที่จอดรถ पार्किङ парковка',
    delivery: 'delivery baemin shuttle food order 出前 外送 pesan antar lieferung penghantaran pagpapadeliver delivery giao đồ ăn สั่งอาหาร डेलिभरी доставка',
    taxi: 'taxi uber k.ride lacha 1644-2255 ride pickup タクシー 出租车 計程車 taksi teksi taxi เรียกแท็กซี่ ट्याक्सी такси',
    transit: 'subway station bus transit 地铁 地下鉄 電車 bahnhof stesen estasyon สถานี санай स्टेसन метро станция',
    airport: 'airport bus incheon 6007 timetable 空港 机场 機場 bandara flughafen lapangan terbang paliparan สนามบิน аэропорт एयरपोर्ट',
    room: 'room borrow umbrella adapter charger deposit hair straightener 部屋 客房 zimmer bilik kwarto kuwarto ห้องพัก कोठा номер',
    laundry: 'laundry washing coin laundromat 洗濯 洗衣 wäscherei waschsalon dobi labahan giặt là ซักรีด लन्ड्री прачечная',
    pharmacy: 'convenience store pharmacy medicine hospital コンビニ 薬局 药局 药店 便利商店 apotek minimarket drogerie farmasi botika ร้านขายยา औषधि аптека',
    front: 'front desk phone email contact フロント 前台 櫃檯 resepsionis rezeption e-mel ฝ่ายต้อนรับ रिसेप्सन ресепшн'
  };

  var lang = 'ko';
  var currentView = 'home';
  var currentSheet = null;

  function t(key) {
    var dict = (window.I18N && I18N[lang]) || null;
    if (dict && dict[key] != null) return dict[key];
    if (window.I18N && I18N.ko && I18N.ko[key] != null) return I18N.ko[key];
    return '';
  }

  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }

  function nodeText(el) {
    if (!el) return '';
    return String(el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---------------- language ---------------- */

  function applyStatic() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.title = TITLES[lang] || TITLES.ko;

    each(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    each(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    each(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-lang') === lang));
    });

    var input = document.getElementById('searchInput');
    if (input) input.placeholder = t('ui.searchPlaceholder');
    var brandBtn = document.getElementById('brandBtn');
    if (brandBtn) brandBtn.setAttribute('aria-label', t('ui.brand'));
    var back = document.getElementById('backBtn');
    if (back) back.setAttribute('aria-label', t('ui.close'));
    var closeBtn = document.querySelector('.sheet-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('ui.close'));
    var frame = document.getElementById('gmap-frame');
    if (frame) frame.setAttribute('aria-label', t('ui.hotelMap'));
    if (map) {
      var openPop = null;
      map.eachLayer(function (l) { if (l.isPopupOpen && l.isPopupOpen()) openPop = l; });
      if (openPop) openPop.openPopup();
    }

    if (currentSheet) {
      var sec = document.getElementById('sec-' + currentSheet);
      var title = document.getElementById('sheetTitle');
      if (sec && title) title.textContent = t(sec.getAttribute('data-i18n-title'));
    }
  }

  function setLanguage(next, keepOpen) {
    if (LANGS.indexOf(next) < 0) next = 'ko';
    lang = next;
    try { sessionStorage.setItem('aventree.lang', next); } catch (e) { }
    applyStatic();
    if (keepOpen && currentSheet) openSheet(currentSheet);
    var q = document.getElementById('searchInput');
    if (q && q.value && q.value.replace(/\s/g, '')) runSearch(q.value);
  }

  /* ---------------- views ---------------- */

  function switchView(name) {
    currentView = name;
    each(document.querySelectorAll('.view'), function (v) {
      if (v.getAttribute('data-view') === name) v.classList.add('is-active');
      else v.classList.remove('is-active');
    });
    each(document.querySelectorAll('.tab'), function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === name));
    });
    var back = document.getElementById('backBtn');
    if (back) back.hidden = (name === 'home') && !currentSheet;
    if (name === 'nearby') ensureMap();
    if (window.innerWidth && window.innerWidth > 480) {
      var input = document.getElementById('searchInput');
      if (name === 'search' && input && input.focus) input.focus();
    }
  }

  function showSection(id) {
    each(document.querySelectorAll('.sheet-sec'), function (sec) {
      sec.hidden = sec.id !== 'sec-' + id;
    });
  }

  function openSheet(id) {
    var sec = document.getElementById('sec-' + id);
    if (!sec) return;
    currentSheet = id;
    showSection(id);
    var title = document.getElementById('sheetTitle');
    if (title) title.textContent = t(sec.getAttribute('data-i18n-title'));
    var sheet = document.getElementById('sheet');
    if (sheet) sheet.hidden = false;
    document.body.classList.add('no-scroll');
    var body = document.getElementById('sheetBody');
    if (body) body.scrollTop = 0;
    var back = document.getElementById('backBtn');
    if (back) back.hidden = false;
  }

  function closeSheet() {
    var sheet = document.getElementById('sheet');
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    currentSheet = null;
    document.body.classList.remove('no-scroll');
    var back = document.getElementById('backBtn');
    if (back) back.hidden = (currentView === 'home');
  }

  /* ---------------- map (Leaflet + OpenStreetMap) ----------------
     일반 웹(GitHub Pages)용 지도. 두 손가락·휠로 확대·이동하고, 장소 버튼/핀을 누르면
     그 위치로 이동해 이름 팝업이 뜽니다. */

  var TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  var TILE_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 기여자';
  var map = null;
  var mapTried = false;

  function pinButtons() {
    return Array.prototype.slice.call(document.querySelectorAll('.pin-b'));
  }

  function pinGroup(btn) {
    var g = btn.closest ? btn.closest('.pin-g') : null;
    var lab = g ? g.querySelector('.pin-g-label') : null;
    return lab ? nodeText(lab) : '';
  }

  function hotelIcon() {
    return L.divIcon({
      className: 'hotel-pin',
      html: '<svg viewBox="0 0 30 40" width="30" height="40" aria-hidden="true">' +
        '<path d="M15 38.4C15 38.4 27.4 24.4 27.4 15.1A12.4 12.4 0 1 0 2.6 15.1C2.6 24.4 15 38.4 15 38.4Z" fill="#1c5f56" stroke="#d8b878" stroke-width="2"/>' +
        '<circle cx="15" cy="15" r="5.2" fill="#f6f1e6"/>' +
        '</svg>',
      iconSize: [30, 40],
      iconAnchor: [15, 38],
      popupAnchor: [0, -33]
    });
  }

  function popupHtml(btn) {
    var name = nodeText(btn);
    var group = pinGroup(btn);
    var sub = (group && group !== name) ? '<span>' + escapeHtml(group) + '</span>' : '';
    return '<div class="map-pop-inner"><strong>' + escapeHtml(name) + '</strong>' + sub + '</div>';
  }

  function highlightPin(active) {
    each(pinButtons(), function (b) {
      var on = (b === active);
      b.setAttribute('aria-pressed', String(on));
      if (on) b.classList.add('is-on');
      else b.classList.remove('is-on');
      var mk = b._marker;
      if (!mk) return;
      if (mk.setStyle) {
        mk.setStyle({
          radius: on ? 9.5 : 7,
          color: on ? '#1c5f56' : '#fffdf7',
          weight: on ? 3 : 2,
          fillColor: on ? '#1c5f56' : '#b3863c'
        });
        if (on && mk.bringToFront) mk.bringToFront();
      } else if (mk.getElement && mk.getElement()) {
        var node = mk.getElement();
        if (on) node.classList.add('is-on');
        else node.classList.remove('is-on');
      }
    });
  }

  function mapFailed(host) {
    if (!host) return;
    host.classList.add('gmap-failed');
    host.innerHTML = '<p class="map-off-p">' + escapeHtml(t('c.mapHint')) + '</p>' +
      '<a class="btn btn--solid" href="https://www.google.com/maps/search/?api=1&amp;query=Hotel+Aventree+Yeouido%2C+Seoul" target="_blank" rel="noopener">Google Maps</a>';
  }

  function initMap() {
    var host = document.getElementById('gmap-frame');
    if (!host || map || mapTried) return;
    mapTried = true;
    if (!window.L || typeof window.L.map !== 'function' || typeof window.L.tileLayer !== 'function') {
      mapFailed(host);
      return;
    }
    try {
      map = L.map(host, {
        center: [HOTEL.lat, HOTEL.lng],
        zoom: HOTEL.zoom,
        minZoom: 12,
        maxZoom: 19,
        zoomSnap: 0.5,
        scrollWheelZoom: false,
        worldCopyJump: true
      });
    } catch (e) {
      map = null;
      mapFailed(host);
      return;
    }
    L.tileLayer(TILE_URL, { maxZoom: 19, attribution: TILE_ATTR, detectRetina: true }).addTo(map);

    map.scrollWheelZoom.disable();
    map.on('focus', function () { map.scrollWheelZoom.enable(); });
    map.on('blur', function () { map.scrollWheelZoom.disable(); });

    each(pinButtons(), function (btn) {
      var la = Number(btn.getAttribute('data-lat'));
      var ln = Number(btn.getAttribute('data-lng'));
      if (!isFinite(la) || !isFinite(ln)) return;
      var isHotel = Math.abs(la - HOTEL.lat) < 1e-5 && Math.abs(ln - HOTEL.lng) < 1e-5;
      var mk = isHotel
        ? L.marker([la, ln], { icon: hotelIcon(), riseOnHover: true, zIndexOffset: 900, keyboard: true })
        : L.circleMarker([la, ln], { radius: 7, color: '#fffdf7', weight: 2, fillColor: '#b3863c', fillOpacity: 1 });
      mk.addTo(map);
      mk.bindPopup(function () { return popupHtml(btn); }, {
        closeButton: true, maxWidth: 250, autoPan: true, autoPanPadding: [26, 26], className: 'hotel-pop'
      });
      mk.on('click', function () { highlightPin(btn); });
      btn._marker = mk;
      btn.setAttribute('aria-pressed', 'false');
    });
  }

  function flushPopup() {
    if (!map) return;
    var p = map._pendingPopup;
    if (!p) return;
    map._pendingPopup = null;
    if (p.openPopup) p.openPopup();
  }

  function ensureMap() {
    if (!map && !mapTried) initMap();
    if (map) {
      map.invalidateSize();
      setTimeout(function () { if (map) map.invalidateSize(); }, 240);
    }
  }

  function setMap(lat, lng, zoom, pressed) {
    var la = Number(lat), ln = Number(lng);
    var z = Number(String(zoom || 17).replace(/[^0-9]/g, '')) || 17;
    if (!isFinite(la) || !isFinite(ln)) return;
    highlightPin(pressed || null);
    ensureMap();
    highlightPin(pressed || null);
    if (map) {
      map.flyTo([la, ln], Math.max(z, 15), { duration: 0.65 });
      var mk = pressed && pressed._marker;
      if (mk) {
        map._pendingPopup = mk;
        map.once('moveend', flushPopup);
        setTimeout(flushPopup, 950);
      }
    }
    var mapCard = document.getElementById('nb-map');
    if (mapCard && mapCard.scrollIntoView) mapCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- search ---------------- */

  function buildIndex() {
    var out = [];
    each(document.querySelectorAll('.sheet-sec'), function (sec) {
      var id = sec.id.replace(/^sec-/, '');
      out.push({
        id: 'sec-' + id, group: t('ui.brand'), title: t(sec.getAttribute('data-i18n-title')),
        body: nodeText(sec), kw: KW[id] || '', act: { type: 'sheet', id: id }
      });
    });
    each(document.querySelectorAll('#view-nearby .place'), function (p) {
      out.push({
        id: p.id, group: t(p.getAttribute('data-group') || 'ui.brand'),
        title: t(p.getAttribute('data-title') || ''), body: nodeText(p), kw: '',
        act: { type: 'place', id: p.id }
      });
    });
    out.push({
      id: 'sec-driver', group: t('ui.brand'), title: t('t.driver'),
      body: nodeText(document.getElementById('view-driver')), kw: KW.front,
      act: { type: 'view', id: 'driver' }
    });
    return out;
  }

  function norm(s) {
    return String(s).toLowerCase().replace(/[.,!?'"()·:;]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function runSearch(q) {
    var host = document.getElementById('results');
    var hint = document.getElementById('searchHint');
    if (!host) return;
    var query = norm(q);
    if (!query) {
      host.innerHTML = '';
      if (hint) hint.hidden = false;
      return;
    }
    if (hint) hint.hidden = true;
    var tokens = query.split(' ').filter(Boolean);
    var index = buildIndex();
    var need = Math.max(1, Math.ceil(tokens.length / 2));
    var hits = [];
    index.forEach(function (item) {
      var hay = norm(item.title + ' ' + item.body + ' ' + item.kw);
      var score = 0;
      tokens.forEach(function (tk) { if (hay.indexOf(tk) >= 0) score++; });
      if (score < need) return;
      var bodyNorm = norm(item.body);
      var pos = tokens[0] ? bodyNorm.indexOf(tokens[0]) : -1;
      var snippet = item.body;
      if (snippet.length > 110) {
        var start = pos > 46 ? pos - 30 : 0;
        snippet = (start > 0 ? '…' : '') + snippet.slice(start, start + 108) + '…';
      }
      hits.push({ item: item, snippet: snippet, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    if (!hits.length) {
      host.innerHTML = '<p class="no-result">' + escapeHtml(t('ui.searchNone')) + '</p>';
      return;
    }
    host.innerHTML = hits.slice(0, 14).map(function (h, i) {
      return '<button class="result" type="button" data-result="' + i + '">' +
        '<em>' + escapeHtml(h.item.group) + '</em><b>' + escapeHtml(h.item.title) + '</b>' +
        '<span>' + escapeHtml(h.snippet) + '</span></button>';
    }).join('');
    host._hits = hits.slice(0, 14);
  }

  /* ---------------- toast + copy ---------------- */

  var toastTimer = null;

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }

  function copyValue(kind) {
    if (kind === 'en') return HOTEL.addrEn;
    if (kind === 'short') return HOTEL.addrShort;
    if (kind === 'email') return HOTEL.email;
    return HOTEL.addrKo;
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'readonly');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      if (ta.select) ta.select();
      var ok = false;
      try { ok = !!(document.execCommand && document.execCommand('copy')); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    } catch (e2) { return false; }
  }

  function copy(kind) {
    var text = copyValue(kind);
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        toast(t('ui.copied'));
      }, function () {
        if (legacyCopy(text)) toast(t('ui.copied'));
        else toast(t('ui.copyFail'));
      });
      return;
    }
    if (legacyCopy(text)) toast(t('ui.copied'));
    else toast(t('ui.copyFail'));
  }

  /* ---------------- bus board ---------------- */

  function kstMinutes() {
    var now = new Date();
    var utc = now.getTime() + now.getTimezoneOffset() * 60000;
    var kst = new Date(utc + 9 * 3600000);
    return kst.getHours() * 60 + kst.getMinutes();
  }

  function busBoard() {
    var now = kstMinutes();
    var chips = document.querySelectorAll('.times .time');
    var next = -1;
    each(chips, function (c, i) {
      var parts = String(c.textContent).split(':');
      var mins = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      if (next < 0 && mins >= now) next = i;
    });
    each(chips, function (c, i) {
      if (i === next) c.classList.add('next');
      else c.classList.remove('next');
    });
  }

  /* ---------------- events ---------------- */

  function onClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var el;

    if ((el = target.closest('#langBtn'))) {
      var menu = document.getElementById('langMenu');
      if (!menu) return;
      menu.hidden = !menu.hidden;
      el.setAttribute('aria-expanded', String(!menu.hidden));
      return;
    }
    if ((el = target.closest('[data-lang]'))) {
      setLanguage(el.getAttribute('data-lang'), true);
      var m = document.getElementById('langMenu');
      if (m) m.hidden = true;
      var lb = document.getElementById('langBtn');
      if (lb) lb.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!target.closest('.lang-wrap')) {
      var mm = document.getElementById('langMenu');
      if (mm && !mm.hidden) {
        mm.hidden = true;
        var b = document.getElementById('langBtn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    }

    if ((el = target.closest('[data-close-sheet]'))) { closeSheet(); return; }
    if ((el = target.closest('#backBtn'))) {
      if (currentSheet) closeSheet();
      else switchView('home');
      return;
    }
    if ((el = target.closest('[data-open]'))) { openSheet(el.getAttribute('data-open')); return; }
    if ((el = target.closest('[data-go]'))) {
      switchView(el.getAttribute('data-go'));
      if (el.getAttribute('data-close-after')) closeSheet();
      return;
    }
    if ((el = target.closest('[data-tab]'))) { switchView(el.getAttribute('data-tab')); return; }
    if ((el = target.closest('[data-copy]'))) { copy(el.getAttribute('data-copy')); return; }
    if ((el = target.closest('.pin-b'))) {
      setMap(el.getAttribute('data-lat'), el.getAttribute('data-lng'), el.getAttribute('data-zoom'), el);
      return;
    }
    if ((el = target.closest('[data-jump]'))) {
      var node = document.getElementById(el.getAttribute('data-jump'));
      if (node && node.scrollIntoView) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if ((el = target.closest('[data-result]'))) {
      var hits = document.getElementById('results')._hits;
      var hit = hits && hits[Number(el.getAttribute('data-result'))];
      if (!hit) return;
      if (hit.item.act.type === 'sheet') openSheet(hit.item.act.id);
      else if (hit.item.act.type === 'view') switchView(hit.item.act.id);
      else {
        switchView('nearby');
        var place = document.getElementById(hit.item.act.id);
        if (place && place.scrollIntoView) place.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      if (currentSheet) { closeSheet(); return; }
      var menu = document.getElementById('langMenu');
      if (menu && !menu.hidden) {
        menu.hidden = true;
        var b = document.getElementById('langBtn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    }
  }

  /* ---------------- boot ---------------- */

  var saved = null;
  try { saved = sessionStorage.getItem('aventree.lang'); } catch (e) { }
  var initial = saved;
  if (!initial) {
    var nav = (navigator.language || 'ko').toLowerCase().replace('_', '-');
    if (/^zh-(hant|tw|hk|mo)/.test(nav)) initial = 'zh-Hant';
    else {
      var base = nav.split('-')[0];
      initial = LANGS.indexOf(base) >= 0 ? base : 'en';
    }
  }

  document.addEventListener('click', onClick, false);
  document.addEventListener('keydown', onKeydown, false);

  var form = document.getElementById('searchForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    runSearch(document.getElementById('searchInput').value);
  });
  var input = document.getElementById('searchInput');
  if (input) input.addEventListener('input', function (e) { runSearch(e.target.value); });

  switchView('home');
  setLanguage(initial || 'ko');
  busBoard();

  /* testing hook: lets automated checks switch language, open every sheet and search */
  window.__aventree = {
    LANGS: LANGS, setLanguage: setLanguage, openSheet: openSheet, closeSheet: closeSheet,
    runSearch: runSearch, switchView: switchView, setMap: setMap, getLang: function () { return lang; },
    initMap: initMap, getMap: function () { return map; }, pinButtons: pinButtons,
    sheetIds: function () {
      var ids = [];
      each(document.querySelectorAll('.sheet-sec'), function (s) { ids.push(s.id.replace(/^sec-/, '')); });
      return ids;
    },
    sheetTitle: function () {
      var el = document.getElementById('sheetTitle');
      return el ? el.textContent : '';
    },
    sectionText: function (id) {
      var el = document.getElementById('sec-' + id);
      return el ? el.textContent : '';
    },
    results: function () {
      var el = document.getElementById('results');
      return el ? el.innerHTML : '';
    },
    HOTEL: HOTEL
  };
})();
