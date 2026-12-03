(function () {
  'use strict';
  const URL = 'https://vpncwfbinzmvsplsjubf.supabase.co';
  const KEY = 'sb_publishable_cUU3BIEnmhEXbp6XzQdDLA__0uaGHQW';
  if (!window.supabase) return;
  const sb = window.supabase.createClient(URL, KEY);

  const sections = {
    corporativos: '#uniformes-corporativos',
    operativa: '#ropa-operativa',
    epp: '#proteccion-personal',
    kits: '#kits-negocios'
  };

  async function loadDotacionesMedia() {
    const { data, error } = await sb.from('site_media')
      .select('section_key,media_type,url,is_active')
      .eq('page', 'dotaciones')
      .eq('is_active', true);

    if (error) {
      console.warn('OUTVOSS Dotaciones: no fue posible cargar los medios.', error.message);
      return;
    }

    (data || []).forEach(media => {
      if (!media.url) return;

      // PORTADA PRINCIPAL
      if (media.section_key === 'portada') {
        const hero = document.querySelector('#portada');
        if (!hero) return;

        const previous = hero.querySelector('.dotaciones-portada-media');
        if (previous) previous.remove();

        if (media.media_type === 'video') {
          const video = document.createElement('video');
          video.className = 'dotaciones-portada-media';
          video.src = media.url;
          video.autoplay = true;
          video.muted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = 'metadata';
          video.setAttribute('aria-hidden', 'true');
          Object.assign(video.style, {
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: '.38',
            zIndex: '0',
            pointerEvents: 'none'
          });
          hero.prepend(video);
          video.play().catch(() => {});
        } else {
          const image = document.createElement('img');
          image.className = 'dotaciones-portada-media';
          image.src = media.url;
          image.alt = '';
          Object.assign(image.style, {
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: '.38',
            zIndex: '0',
            pointerEvents: 'none'
          });
          hero.prepend(image);
        }
        return;
      }

      // FONDOS DE LAS CUATRO UNIDADES
      const selector = sections[media.section_key];
      if (!selector) return;
      const section = document.querySelector(selector);
      if (!section) return;

      const old = section.querySelector('.section-bg-video');
      if (media.media_type === 'video') {
        let video = old;
        if (!video) {
          video = document.createElement('video');
          video.className = 'section-bg-video';
          video.muted = true;
          video.loop = true;
          video.playsInline = true;
          section.prepend(video);
        }
        video.innerHTML = '';
        video.src = media.url;
        video.load();
        video.play().catch(() => {});
      } else {
        if (old) old.remove();
        const overlay = section.querySelector('.section-overlay');
        if (overlay) {
          overlay.style.backgroundImage = `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.55)),url("${media.url.replace(/["\\\\]/g, '')}")`;
          overlay.style.backgroundSize = 'cover';
          overlay.style.backgroundPosition = 'center';
        }
      }
    });
  }

  loadDotacionesMedia();
})();
