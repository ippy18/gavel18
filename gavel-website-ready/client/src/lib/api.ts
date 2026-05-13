const API_BASE = import.meta.env.VITE_API_BASE || ''; // same-origin by default for Vercel

export type ToolResponse<T> =
  | { ok: true; data: T; degraded?: boolean; reason?: string }
  | { ok: false; error: string };

export async function runTool<T>(tool: string, input: Record<string, unknown>): Promise<ToolResponse<T>> {
  try {
    const res = await fetch(`${API_BASE}/api/tools/${tool}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { ok: false, error: `Server responded ${res.status}. ${text.slice(0, 200)}` };
    }
    return (await res.json()) as ToolResponse<T>;
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Network error' };
  }
}

export async function health() {
  const res = await fetch(`${API_BASE}/api/health`);
  return res.json();
}
