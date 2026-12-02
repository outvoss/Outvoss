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
    if (error) { console.warn('OUTVOSS Dotaciones: no fue posible cargar los medios.', error.message); return; }
    (data || []).forEach(media => {
      const selector = sections[media.section_key];
      if (!selector || !media.url) return;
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
        const source = document.createElement('source');
        source.src = media.url;
        source.type = 'video/mp4';
        video.append(source);
        video.load();
        video.play().catch(() => {});
      } else {
        const overlay = section.querySelector('.section-overlay');
        if (overlay) {
          overlay.style.backgroundImage = `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.55)),url("${media.url.replace(/["\\]/g, '')}")`;
          overlay.style.backgroundSize = 'cover';
          overlay.style.backgroundPosition = 'center';
        }
      }
    });
  }
  loadDotacionesMedia();
})();
