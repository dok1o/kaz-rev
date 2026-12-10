// Слой хранения: Firebase Realtime Database, а если ключей нет — демо через localStorage.
import { CONFIG } from './config.js?v=3';

const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';

export const isDemo = !(CONFIG.firebase && CONFIG.firebase.apiKey && CONFIG.firebase.databaseURL);

export function sessionId() {
  const raw = new URLSearchParams(location.search).get('s') || CONFIG.session || 'default';
  return raw.replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 40) || 'default';
}

export function deviceId() {
  let id = localStorage.getItem('kazrev:device');
  if (!id) {
    id = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36))
      .replace(/[^a-zA-Z0-9]/g, '').slice(0, 24);
    localStorage.setItem('kazrev:device', id);
  }
  return id;
}

let api;

export async function connect() {
  if (api) return api;
  if (!isDemo) {
    const { initializeApp } = await import(FB + 'firebase-app.js');
    const db = await import(FB + 'firebase-database.js');
    const d = db.getDatabase(initializeApp(CONFIG.firebase));
    const path = (sid) => `sessions/${sid}/responses`;
    api = {
      submit: (sid, id, data) => db.set(db.ref(d, `${path(sid)}/${id}`), { ...data, t: db.serverTimestamp() }),
      subscribe: (sid, cb) => db.onValue(db.ref(d, path(sid)), (s) => cb(s.val() || {})),
      // удаляет ответы по id (правила разрешают удалять только поштучно — делаем одним update)
      remove: (sid, ids) => ids.length && db.update(db.ref(d, path(sid)), Object.fromEntries(ids.map((id) => [id, null]))),
      onConnection: (cb) => db.onValue(db.ref(d, '.info/connected'), (s) => cb(!!s.val())),
    };
  } else {
    const key = (sid) => `kazrev:demo:${sid}`;
    const read = (sid) => JSON.parse(localStorage.getItem(key(sid)) || '{}');
    const bc = 'BroadcastChannel' in window ? new BroadcastChannel('kazrev') : null;
    const local = new Set();
    api = {
      async submit(sid, id, data) {
        const all = read(sid);
        all[id] = { ...data, t: Date.now() };
        localStorage.setItem(key(sid), JSON.stringify(all));
        bc && bc.postMessage(sid);
        local.forEach((f) => f(sid));
      },
      async remove(sid, ids) {
        const all = read(sid);
        ids.forEach((id) => delete all[id]);
        localStorage.setItem(key(sid), JSON.stringify(all));
        bc && bc.postMessage(sid);
        local.forEach((f) => f(sid));
      },
      subscribe(sid, cb) {
        const fire = () => cb(read(sid));
        local.add((s) => s === sid && fire());
        fire();
        window.addEventListener('storage', (e) => e.key === key(sid) && fire());
        bc && bc.addEventListener('message', (e) => e.data === sid && fire());
      },
      onConnection: (cb) => cb(true),
    };
  }
  return api;
}
