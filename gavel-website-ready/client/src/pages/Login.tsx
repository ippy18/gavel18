import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { Eyebrow, GoldRule, Card, TextInput, Field, Button } from '@/components/Primitives';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/app';

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    signIn(email, name || undefined);
    navigate(from, { replace: true });
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md">
        <Eyebrow>Sign in</Eyebrow>
        <h1 className="mt-4 font-display text-4xl">Enter the <span className="italic gold-text">command center.</span></h1>
        <GoldRule className="mt-6" />
        <Card className="mt-8">
          <form onSubmit={submit} className="space-y-4">
            <Field label="Email" required>
              <TextInput
                type="email"
                placeholder="you@delegation.org"
                value={email}
                onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
                required
              />
            </Field>
            <Field label="Display name" hint="optional">
              <TextInput
                placeholder="e.g. M. Rao"
                value={name}
                onChange={(e) => setName((e.target as HTMLInputElement).value)}
              />
            </Field>
            <Button type="submit" className="w-full">Enter</Button>
            <p className="text-[11px] text-ink-400 leading-relaxed">
              MVP uses local-only mock auth. Switch <code className="text-champagne-200">AUTH_MODE</code> to <code className="text-champagne-200">supabase</code> in the server <code className="text-champagne-200">.env</code> to enable production auth (Supabase wiring documented in README §5, §8).
            </p>
          </form>
        </Card>
        <div className="mt-6 text-center text-xs text-ink-400">
          <Link to="/" className="hover:text-champagne-200">← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
