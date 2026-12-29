// Solo atiende /api/mapocho. El resto del sitio se sirve igual que siempre desde /public.
// GET: cuántas personas hay. POST: guarda o actualiza una participación. DELETE: la borra.
// POST /cuenta: suma uno a un hito del día, sin guardar quién.
// La lista de nombres nunca sale por aquí: se consulta en la base D1 "flama-juego-mapocho".
const RUTA = '/api/mapocho';
const CUENTA = RUTA + '/cuenta';
const HITOS = new Set(['abre', 'juega', 'dia1', 'dia2', 'dia3', 'dia4', 'dia5', 'dia6', 'dia7', 'etapa', 'historia', 'firma']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const json = (d, status = 200, cache = 'no-store') => Response.json(d, { status, headers: { 'cache-control': cache } });
const num = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v)) || 0));
const limpia = v => typeof v !== 'string' ? '' :
  [...v.normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}<>]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, 30).join('').trim();

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== RUTA && url.pathname !== CUENTA) return env.ASSETS.fetch(req);
    try {
      if (url.pathname === CUENTA && req.method !== 'POST') return json({ error: 'método' }, 405);
      if (req.method === 'GET') {
        const r = await env.DB.prepare('SELECT COUNT(*) AS total FROM participantes').first();
        return json({ total: r.total }, 200, 'public, max-age=60');
      }
      if (req.method !== 'POST' && req.method !== 'DELETE') return json({ error: 'método' }, 405);
      if (req.headers.get('origin') !== url.origin) return json({ error: 'origen' }, 403);
      const { success } = await env.LIMITE.limit({ key: req.headers.get('cf-connecting-ip') || 'x' });
      if (!success) return json({ error: 'espera un minuto' }, 429);
      const txt = await req.text();
      if (txt.length > 600) return json({ error: 'muy largo' }, 413);
      let d; try { d = JSON.parse(txt); } catch { d = null; }
      if (url.pathname === CUENTA) {
        if (!d || !HITOS.has(d.e)) return json({ error: 'datos' }, 400);
        await env.DB.prepare("INSERT INTO conteo (fecha, evento, n) VALUES (date('now', '-3 hours'), ?, 1) ON CONFLICT(fecha, evento) DO UPDATE SET n = n + 1").bind(d.e).run();
        return json({ ok: true });
      }
      if (!d || !UUID.test(d.id)) return json({ error: 'datos' }, 400);
      if (req.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM participantes WHERE id = ?').bind(d.id).run();
        return json({ ok: true });
      }
      const nombre = limpia(d.nombre);
      if (!nombre) return json({ error: 'nombre' }, 400);
      await env.DB.prepare(`INSERT INTO participantes (id, nombre, dias, etapas, puntos) VALUES (?1, ?2, ?3, ?4, ?5)
        ON CONFLICT(id) DO UPDATE SET nombre = ?2, dias = MAX(dias, ?3), etapas = MAX(etapas, ?4), puntos = MAX(puntos, ?5), visto = datetime('now')`)
        .bind(d.id, nombre, num(d.dias, 999), num(d.etapas, 99), num(d.puntos, 9999999)).run();
      return json({ ok: true, nombre });
    } catch (e) {
      console.error(e);
      return json({ error: 'no se pudo' }, 500);
    }
  }
};
