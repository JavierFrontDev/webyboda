// =========================================
//  MAPA INTERACTIVO + MODAL CENTRADA
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // -----------------------------------------
  // 1) IMAGEN DEL MAPA
  // -----------------------------------------
  const img = document.getElementById('mapImage') || document.querySelector('.map-image');
  const wrapper = document.querySelector('.map-wrapper');
  const points = Array.from(document.querySelectorAll('.map-point'));

  if (!img || !wrapper) return;

  // Ocultamos puntos hasta posicionarlos
  points.forEach(p => p.style.visibility = 'hidden');


  // -----------------------------------------
  // 2) POSICIONAMIENTO RESPONSIVE DE LOS PUNTOS
  // -----------------------------------------
  function positionPoints() {
    const imgRect = img.getBoundingClientRect();
    const naturalW = img.naturalWidth || 1100;
    const naturalH = img.naturalHeight || 600;

    const wrapRect = wrapper.getBoundingClientRect();

    points.forEach(pt => {
      let xPx = parseFloat(pt.getAttribute('data-x'));
      let yPx = parseFloat(pt.getAttribute('data-y'));

      // Si el punto NO tiene data-x/y, convertimos su left/top % actual a px en imagen natural
      if (isNaN(xPx) || isNaN(yPx)) {
        const leftStyle = (pt.style.left || '').trim();
        const topStyle  = (pt.style.top || '').trim();

        if (leftStyle.endsWith('%') && topStyle.endsWith('%')) {
          const leftPct = parseFloat(leftStyle);
          const topPct  = parseFloat(topStyle);

          xPx = (leftPct / 100) * naturalW;
          yPx = (topPct  / 100) * naturalH;

          pt.setAttribute('data-x', Math.round(xPx));
          pt.setAttribute('data-y', Math.round(yPx));
        } else {
          xPx = 0;
          yPx = 0;
        }
      }

      // Escala real de la imagen visible respecto a la imagen original
      const scaleX = imgRect.width / naturalW;
      const scaleY = imgRect.height / naturalH;

      // Posición absoluta en píxeles de la imagen visible
      const absLeftPx = imgRect.left + xPx * scaleX;
      const absTopPx  = imgRect.top  + yPx * scaleY;

      // Convertir a porcentajes respecto al wrapper
      const leftPct = ((absLeftPx - wrapRect.left) / wrapRect.width) * 100;
      const topPct  = ((absTopPx  - wrapRect.top)  / wrapRect.height) * 100;

      pt.style.left = `${leftPct}%`;
      pt.style.top  = `${topPct}%`;
      pt.style.visibility = 'visible';
    });
  }


  // Debounce
  function debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  if (img.complete) positionPoints();
  else img.addEventListener('load', positionPoints);

  window.addEventListener('resize', debounce(positionPoints, 80));


  // =========================================
  // 3) MODAL (ABRIR / CERRAR)
  // =========================================

  const modal = document.getElementById('photoModal');
  const modalImg = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalImg.src = '';
  }

  function openModal(photoSrc, captionText, altText) {
    if (!modal) return;

    // Mover modal a <body> para evitar bugs con transform
    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    const modalContent = modal.querySelector('.modal-content');

    // Limpiar estilos problemáticos
    if (modalContent) {
      modalContent.style.top = '';
      modalContent.style.transform = '';
      modalContent.style.marginTop = '';
      modalContent.style.position = '';
      modalContent.scrollTop = 0;
    }

    modalImg.src = photoSrc || '';
    modalImg.alt = altText || captionText || 'Foto';
    modalCaption.textContent = captionText || '';

    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Forzar centrado tras pintar
    requestAnimationFrame(() => {
      try {
        modalContent.scrollIntoView({ block: 'center', inline: 'center', behavior: 'auto' });
      } catch (e) {}

      const closeBtn = modal.querySelector('.modal-close') || modal.querySelector('[data-close]');
      if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
    });
  }

  // Hacer la función accesible globalmente
  window.openModalFromMap = openModal;

  // Cerrar modal por overlay y botones
  modal.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) closeModal();
  });

  modal.querySelectorAll('[data-close], .modal-close')
       .forEach(btn => btn.addEventListener('click', closeModal));

  document.addEventListener('keyup', e => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });


  // =========================================
  // 4) CLICK EN LOS PUNTOS → ABRIR MODAL
  // =========================================
  points.forEach(pt => {
    pt.addEventListener('click', () => {
      const photo = pt.getAttribute('data-photo');
      const caption = pt.getAttribute('data-caption') || '';
      const aria = pt.getAttribute('aria-label') || caption;

      if (photo) openModal(photo, caption, aria);
    });

    // Teclado accesible
    pt.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pt.click();
      }
    });
  });


  // =========================================
  // 5) SELECTOR INTELIGENTE EN MÓVIL
  //    (cuando varios puntos están muy juntos)
  // =========================================

  const RADIUS_PX = 36;

  const selector = document.createElement('div');
  selector.id = 'nearbySelector';
  Object.assign(selector.style, {
    position: 'fixed',
    zIndex: 3000,
    background: '#fff',
    borderRadius: '10px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    padding: '6px',
    display: 'none',
    minWidth: '140px'
  });
  document.body.appendChild(selector);

  function hideSelector() {
    selector.style.display = 'none';
    selector.innerHTML = '';
  }

  document.addEventListener('click', ev => {
    const pt = ev.target.closest('.map-point');
    if (!pt) {
      hideSelector();
      return;
    }

    // Solo activar en móvil
    if (window.innerWidth > 700) return;

    ev.preventDefault();
    ev.stopPropagation();

    const clickX = ev.clientX;
    const clickY = ev.clientY;

    const nearby = points.filter(el => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = cx - clickX;
      const dy = cy - clickY;
      return Math.sqrt(dx * dx + dy * dy) <= RADIUS_PX;
    });

    // Si solo hay uno → abrir modal normal
    if (nearby.length <= 1) {
      const photo = pt.getAttribute('data-photo');
      const caption = pt.getAttribute('data-caption') || '';
      const aria = pt.getAttribute('aria-label') || caption;
      openModal(photo, caption, aria);
      hideSelector();
      return;
    }

    // Si hay varios → mostrar selector
    selector.innerHTML = '';
    nearby.forEach(el => {
      const name = el.getAttribute('data-caption') || el.getAttribute('aria-label') || 'Lugar';
      const line = document.createElement('button');
      line.textContent = name;
      Object.assign(line.style, {
        display:'block',
        width:'100%',
        padding:'8px 10px',
        border:'none',
        textAlign:'left',
        background:'transparent',
        cursor:'pointer'
      });
      line.addEventListener('click', e => {
        e.stopPropagation();
        const photo = el.getAttribute('data-photo');
        const caption = el.getAttribute('data-caption') || '';
        openModal(photo, caption, name);
        hideSelector();
      });
      selector.appendChild(line);
    });

    // Posicionar el selector
    let left = clickX + 8;
    let top = clickY - 20;
    const sw = window.innerWidth, sh = window.innerHeight;

    if (left + selector.offsetWidth > sw) left = sw - selector.offsetWidth - 8;
    if (top + selector.offsetHeight > sh) top = sh - selector.offsetHeight - 8;

    selector.style.left = left + 'px';
    selector.style.top = top + 'px';
    selector.style.display = 'block';
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#nearbySelector')) hideSelector();
  });

  window.addEventListener('resize', hideSelector);

});
