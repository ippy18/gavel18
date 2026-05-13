// Mock auth. Swap with Supabase client when ready (see README §5, §8).
import { useEffect, useState } from 'react';

type User = { id: string; email: string; displayName: string };

const KEY = 'gavel.user';

function read(): User | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => read());

  useEffect(() => {
    const onStorage = () => setUser(read());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function signIn(email: string, displayName?: string) {
    const u: User = {
      id: crypto.randomUUID(),
      email,
      displayName: displayName || email.split('@')[0],
    };
    localStorage.setItem(KEY, JSON.stringify(u));
    setUser(u);
    return u;
  }

  function signOut() {
    localStorage.removeItem(KEY);
    setUser(null);
  }

  return { user, signIn, signOut };
}
