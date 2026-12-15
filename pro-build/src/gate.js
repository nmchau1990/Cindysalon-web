// Khóa trang: phải đăng nhập + tài khoản còn hạn. Mọi fetch('data/...') được đọc từ kho khóa Supabase.
(() => {
  const C = window.PRO, sb = window.supabase.createClient(C.url, C.key);
  window.SB = sb;
  const go = p => { location.replace(p + '?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash)); };
  const ready = (async () => {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { go('login.html'); throw new Error('login'); }
    const { data: me } = await sb.from('th_profiles').select('paid_until,is_admin').eq('id', session.user.id).single();
    const ok = me && (me.is_admin || (me.paid_until && new Date(me.paid_until) > new Date()));
    if (!ok) { go('login.html'); throw new Error('inactive'); }
    window.PRO_ME = Object.assign({ email: session.user.email }, me);
    return true;
  })();
  const nf = window.fetch.bind(window);
  window.fetch = async (u, o) => {
    const s = typeof u === 'string' ? u : (u && u.url) || '';
    const m = s.match(/^(?:\.\/)?data\/([^?#]+)/);
    if (!m) return nf(u, o);
    await ready;
    const { data, error } = await sb.storage.from(C.bucket).download(m[1]);
    if (error || !data) return new Response('', { status: 404 });
    return new Response(data, { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  document.addEventListener('DOMContentLoaded', () => {
    ready.then(() => {
      const h = document.querySelector('header .mk');
      if (!h) return;
      const a = document.createElement('a'); a.href = 'login.html'; a.textContent = 'Tài khoản'; h.appendChild(a);
      if (window.PRO_ME.is_admin) { const b = document.createElement('a'); b.href = 'admin.html'; b.textContent = 'Quản lý'; h.appendChild(b); }
    }).catch(() => {});
  });
})();
