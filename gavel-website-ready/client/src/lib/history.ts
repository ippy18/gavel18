// Local-only history of tool runs. Will move to Supabase when wired.
import { useEffect, useState } from 'react';

export type SavedRun = {
  id: string;
  tool: string;
  toolLabel: string;
  title: string;
  createdAt: number;
  input: Record<string, unknown>;
  output: unknown;
};

const KEY = 'gavel.history';

function read(): SavedRun[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}
function write(rows: SavedRun[]) {
  localStorage.setItem(KEY, JSON.stringify(rows.slice(0, 100)));
}

export function useHistory() {
  const [rows, setRows] = useState<SavedRun[]>(read);

  useEffect(() => {
    const onStorage = () => setRows(read());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function save(run: Omit<SavedRun, 'id' | 'createdAt'>) {
    const full: SavedRun = { ...run, id: crypto.randomUUID(), createdAt: Date.now() };
    const next = [full, ...read()];
    write(next);
    setRows(next);
    return full;
  }
  function clear() {
    write([]);
    setRows([]);
  }
  function remove(id: string) {
    const next = read().filter((r) => r.id !== id);
    write(next);
    setRows(next);
  }
  return { rows, save, clear, remove };
}
