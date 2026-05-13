import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Plus, Trash2 } from 'lucide-react';
import { Eyebrow, GoldRule, Card, Button, Field, TextInput, TextArea, Badge } from '@/components/Primitives';

type Note = { id: string; type: string; text: string; createdAt: string };
const KEY = 'gavel_conference_notes_v1';

export default function ConferenceMode() {
  const [committee, setCommittee] = useState('');
  const [country, setCountry] = useState('');
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('Speech');
  const [text, setText] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    try { setNotes(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { setNotes([]); }
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(notes)); }, [notes]);

  function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setNotes([{ id: crypto.randomUUID(), type, text, createdAt: new Date().toISOString() }, ...notes]);
    setText('');
  }

  return (
    <div className="space-y-8">
      <div>
        <Eyebrow>Mode · Active committee</Eyebrow>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-ivory leading-tight">Conference Mode</h1>
        <p className="mt-3 max-w-2xl text-ink-300 leading-relaxed">
          A lightweight command desk for tracking speeches, motions, allies, rivals, clauses, and crisis developments. Use this only when your conference allows digital tools; many committees restrict AI/live assistance.
        </p>
        <GoldRule className="mt-6" />
      </div>

      <Card className="border-amber-500/30 bg-amber-950/10">
        <div className="flex gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0" />
          <div>
            <div className="text-amber-100 font-medium">Policy warning</div>
            <p className="text-sm text-amber-100/80 mt-1 leading-relaxed">
              GAVEL is designed for preparation, organization, and debriefing. Do not use AI-generated strategic advice during active committee if your conference, chair, school, or honor code prohibits it.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-[420px_minmax(0,1fr)] gap-6">
        <Card>
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-4">Session setup</div>
          <div className="space-y-4">
            <Field label="Committee"><TextInput value={committee} onChange={e=>setCommittee(e.target.value)} placeholder="DISEC, JCC, UNSC..." /></Field>
            <Field label="Country / Role"><TextInput value={country} onChange={e=>setCountry(e.target.value)} placeholder="Brazil, Secretary-General..." /></Field>
            <Field label="Topic"><TextInput value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Nuclear nonproliferation..." /></Field>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link to="/app/chair" className="rounded-md border border-champagne-400/25 px-3 py-2 text-xs text-champagne-100 hover:bg-champagne-900/20">Chair read →</Link>
            <Link to="/app/motion" className="rounded-md border border-champagne-400/25 px-3 py-2 text-xs text-champagne-100 hover:bg-champagne-900/20">Motion advice →</Link>
            <Link to="/app/awards" className="rounded-md border border-champagne-400/25 px-3 py-2 text-xs text-champagne-100 hover:bg-champagne-900/20">Award path →</Link>
            <Link to="/app/crisis" className="rounded-md border border-champagne-400/25 px-3 py-2 text-xs text-champagne-100 hover:bg-champagne-900/20">Crisis check →</Link>
          </div>
        </Card>

        <Card>
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-4">Committee log</div>
          <form onSubmit={addNote} className="space-y-3">
            <div className="grid md:grid-cols-[160px_1fr_auto] gap-3">
              <select value={type} onChange={e=>setType(e.target.value)} className="input-base"><option>Speech</option><option>Motion</option><option>Ally</option><option>Rival</option><option>Clause</option><option>Crisis update</option><option>Chair note</option></select>
              <TextInput value={text} onChange={e=>setText(e.target.value)} placeholder="Log what just happened..." />
              <Button type="submit"><Plus className="h-4 w-4"/>Add</Button>
            </div>
          </form>
          <div className="mt-6 space-y-3">
            {notes.length === 0 ? <div className="text-sm text-ink-400 italic">No committee notes yet.</div> : notes.map(n => (
              <div key={n.id} className="rounded-lg border border-ink-700 bg-ink-900/40 p-4 flex gap-4 justify-between">
                <div>
                  <Badge tone="blue">{n.type}</Badge>
                  <div className="text-sm text-ivory mt-2">{n.text}</div>
                  <div className="text-[10px] text-ink-400 mt-1">{new Date(n.createdAt).toLocaleString()}</div>
                </div>
                <button onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))} className="text-ink-400 hover:text-red-300"><Trash2 className="h-4 w-4"/></button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="grid md:grid-cols-[1fr_auto] gap-4 items-center">
          <div>
            <div className="font-display text-2xl text-ivory">After session, debrief it.</div>
            <p className="text-sm text-ink-300 mt-2">Copy your strongest notes into Conference Debrief to turn committee patterns into a training plan.</p>
          </div>
          <Link to="/app/debrief" className="inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-5 py-3 text-sm text-champagne-100 hover:bg-champagne-900/20">Open Debrief <ArrowRight className="h-4 w-4"/></Link>
        </div>
      </Card>
    </div>
  );
}
