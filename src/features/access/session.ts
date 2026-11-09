// Sessão simulada no navegador. Na versão real, o link mágico traz um token assinado e o servidor libera a biblioteca.
const KEY = 'ebookmeadow:access';

export type Session = { email: string; since: string };

export function readSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ email, since: new Date().toISOString() }));
  } catch {
    // Navegação privada sem storage: a biblioteca abre só nesta visita.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}
