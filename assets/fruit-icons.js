/* Fruit AI style icons: black, white or gray; soft fill + thick rounded outline.
   Swaps Font Awesome <i> glyphs and restyles the small inline SVG icons. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  // name: [soft fill shape, outline]
  var C = function (x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0z'; };
  var BOX = 'M8 4h8a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z';
  var BELL = 'M12 3a6 6 0 0 0-6 6c0 6-2.5 7-2.5 8h17c0-1-2.5-2-2.5-8a6 6 0 0 0-6-6z';
  var EYE = 'M2.5 12Q6 5.5 12 5.5T21.500 12Q18 18.500 12 18.500T2.500 12z';
  var LOCK = 'M8 10.500h8a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3z';
  var PIN = 'M8.500 3.500h7l-1 6 3 3.500v1.500h-11V13l3-3.500z';
  var SPK = 'M4 9.500h3l5-4.500v14l-5-4.500H4z';
  var CAM = 'M8.500 6l1.500-2.500h4L15.500 6H18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z';
  var ICONS = {
    'thumbtack': [PIN, PIN + 'M12 14.500V21'],
    'arrow-right': ['', 'M4 12h15M13 6l6 6-6 6'],
    'arrow-left': ['', 'M20 12H5M11 6l-6 6 6 6'],
    'arrow-up': ['', 'M12 20V5M6 11l6-6 6 6'],
    'chevron-up': ['', 'M6 15l6-6 6 6'],
    'trash': ['M6 7h12l-1 11a3 3 0 0 1-3 2.500h-4A3 3 0 0 1 7 18z', 'M4 7h16M9 7V4.500h6V7M6 7l1 11a3 3 0 0 0 3 2.500h4a3 3 0 0 0 3-2.500l1-11M10 11v5M14 11v5'],
    'xmark': ['', 'M7 7l10 10M17 7L7 17'],
    'columns': [BOX, BOX + 'M12 4v16'],
    'image': [BOX, BOX + 'M4 17l5-5 4 4 2.500-2.500 4.500 4.500M15.500 9h.01'],
    'eye': [EYE, EYE + C(12, 12, 2.5)],
    'eye-slash': [EYE, EYE + 'M4 4l16 16'],
    'external-link-alt': ['M7 6h5v12H7z', 'M11 5H7a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-4M14 3.500h6.500V10M20 4l-8.500 8.500'],
    'desktop': ['M6 4h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z', 'M6 4h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 16v4M8 20.500h8'],
    'check': ['', 'M5 12.500l4.500 4.500L19 7.500'],
    'bolt': ['M13 2.500L5 13.500h6l-1 8 9-12h-6z', 'M13 2.500L5 13.500h6l-1 8 9-12h-6z'],
    'bell': [BELL, BELL + 'M10 20.500a2.500 2 0 0 0 4 0'],
    'bell-slash': [BELL, BELL + 'M10 20.500a2.500 2 0 0 0 4 0M4 3l16 18'],
    'window-restore': ['M5 9h10v10H5z', 'M6 8.500h8a3 3 0 0 1 3 3V17a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-5.500a3 3 0 0 1 3-3zM8 5q1-1.500 3-1.500h6a4 4 0 0 1 4 4v5q0 2-1.500 3'],
    'volume-up': [SPK, SPK + 'M15.500 9a4.500 4.500 0 0 1 0 6M18 6a8.500 8.500 0 0 1 0 12'],
    'lock': [LOCK, LOCK + 'M8 10.500V8a4 4 0 0 1 8 0v2.500M12 15v2'],
    'unlock': [LOCK, LOCK + 'M8 10.500V8a4 4 0 0 1 7.700-1.500M12 15v2'],
    'rotate-right': ['', 'M19.500 9A8 8 0 1 0 20 13M20 4v5.500h-5.500'],
    'sun': [C(12, 12, 4), C(12, 12, 4) + 'M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19'],
    'search': [C(10.5, 10.5, 6.5), C(10.5, 10.5, 6.5) + 'M15.500 15.500L20.500 20.500'],
    'magnifying-glass-minus': [C(10.5, 10.5, 6.5), C(10.5, 10.5, 6.5) + 'M15.500 15.500L20.500 20.500M8 10.500h5'],
    'play': ['M7 4.500l12 7.500-12 7.500z', 'M7 4.500l12 7.500-12 7.500z'],
    'minus': ['', 'M5 12h14'],
    'expand-alt': ['', 'M14 4h6v6M20 4l-6 6M10 20H4v-6M4 20l6-6'],
    'compress-alt': ['', 'M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6'],
    'eraser': ['M9 8l7 7-4 4.500H8L4.500 16a2 2 0 0 1 0-2.800z', 'M13.500 4.500l6 6a2 2 0 0 1 0 2.800L13 19.500H8L4.500 16a2 2 0 0 1 0-2.800l6.200-8.7a2 2 0 0 1 2.800 0zM8 9.500l7 7M13 20h8'],
    'ellipsis-h': ['', 'M5 12h.01M12 12h.01M19 12h.01'],
    'edit': ['M15 4.500l4.500 4.500L10 18.500 4 20l1.500-6z', 'M15 4.500a2 2 0 0 1 3-.2l1.700 1.700a2 2 0 0 1-.2 3L10 18.500 4 20l1.500-6zM13 6.500l4.500 4.500'],
    'cog': [C(12, 12, 7), 'M10.500 3h3l.5 2.500 2 1 2.400-1 1.500 2.600-1.900 1.800v2.200l1.900 1.800-1.500 2.600-2.400-1-2 1-.5 2.500h-3l-.5-2.500-2-1-2.4 1-1.500-2.6L6 13.100v-2.200L4.100 9.100l1.500-2.600 2.4 1 2-1z' + C(12, 12, 3)],
    'camera': [CAM, CAM + C(12, 13, 3.5)],
    'arrows-alt': ['', 'M12 3v18M3 12h18M9.500 5.500L12 3l2.500 2.500M9.500 18.500L12 21l2.500-2.500M5.500 9.500L3 12l2.500 2.500M18.500 9.500L21 12l-2.500 2.500']
  };
  ICONS.times = ICONS.xmark; ICONS['sync-alt'] = ICONS['rotate-right'];

  // Icons on coloured buttons stay the button's text colour
  var SOLID = '.btn-liquid,#send,#hang,#answer';

  function swap(i) {
    if (i.closest('.win-header')) return; // app windows keep their original icons
    var name = null;
    i.classList.forEach(function (c) { if (c.indexOf('fa-') === 0 && ICONS[c.slice(3)]) name = c.slice(3); });
    if (!name || (i.getAttribute('data-fi') === name && i.firstElementChild)) return;
    var svg = document.createElementNS(NS, 'svg'), solid = i.closest(SOLID);
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'fi-svg'); svg.setAttribute('aria-hidden', 'true');
    var paint = 'currentColor';
    if (solid) svg.style.filter = 'none';
    [[ICONS[name][0], 'fill:' + paint + ';fill-opacity:.34;stroke:none'],
     [ICONS[name][1], 'fill:none;stroke:' + paint + ';stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round']].forEach(function (p) {
      if (!p[0]) return;
      var e = document.createElementNS(NS, 'path'); e.setAttribute('d', p[0]); e.setAttribute('style', p[1]); svg.appendChild(e);
    });
    i.setAttribute('data-fi', name); i.textContent = ''; i.appendChild(svg);
  }

  function restyle(svg) {
    if (svg.closest('.win-header') || svg.classList.contains('fi-svg') || svg.hasAttribute('data-fi') || svg.closest(SOLID)) return;
    var v = (svg.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number);
    // only small icons: leave logos, artwork and charts alone
    if (v.length !== 4 || v[2] > 48 || v[3] > 48 || svg.querySelector('defs,linearGradient,image,text,use,[fill^="#"],[stroke^="#"]')) return;
    if (svg.getBoundingClientRect().width > 64) return;
    var shapes = [].slice.call(svg.querySelectorAll('path,circle,rect,line,polyline,polygon,ellipse'));
    var styles = shapes.map(function (s) { var c = getComputedStyle(s); return [c.stroke, c.fill]; });
    if (!shapes.length || !styles[0][0]) return;
    svg.setAttribute('data-fi', '1');
    var paint = 'currentColor';
    svg.classList.add('fi-mono');
    shapes.forEach(function (s, k) {
      var line = styles[k][0] !== 'none', filled = styles[k][1] !== 'none';
      if (line) {
        s.style.stroke = paint; s.style.strokeWidth = String(2.2 * v[2] / 24);
        s.style.strokeLinecap = 'round'; s.style.strokeLinejoin = 'round';
        var closed = /circle|rect|polygon|ellipse/.test(s.tagName) || /z\s*$/i.test(s.getAttribute('d') || '');
        if (closed) { s.style.fill = paint; s.style.fillOpacity = '.34'; }
      } else if (filled) s.style.fill = paint;
    });
  }

  function run() {
    document.querySelectorAll('i[class*="fa-"]').forEach(swap);
    document.querySelectorAll('svg').forEach(restyle);
  }
  function start() {
    var css = document.createElement('style');
    css.textContent = 'i[data-fi]::before,i[data-fi]::after{content:none!important}.fi-svg{width:1.15em;height:1.15em;vertical-align:-.2em;display:inline-block;overflow:visible}.fi-svg,.fi-mono{filter:grayscale(1)}';
    document.head.appendChild(css);
    var queued = false;
    run();
    new MutationObserver(function () {
      if (queued) return; queued = true;
      requestAnimationFrame(function () { queued = false; run(); });
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
