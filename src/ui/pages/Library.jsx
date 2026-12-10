import { useState } from 'react';
import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { Resource } from '../Resource.jsx';
import { makeItem, addItem, removeItem } from '../../core/library.js';

const lessonTitle = (id) => pack.lessons.find((l) => l.id === id)?.title;

/** Ask YouTube (from the browser) for a video's title and channel, and whether it can be embedded. */
async function lookUpVideo(url) {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`);
    if (res.status === 401 || res.status === 403) return { embeddable: false };
    if (!res.ok) return {};
    const j = await res.json();
    return { title: j.title, author: j.author_name, embeddable: true };
  } catch {
    return {}; // offline: save it anyway
  }
}

export default function Library() {
  const { state, update } = useApp();
  const mine = state.library || [];
  const curated = pack.resources || [];
  const groups = pack.resourceGroups || {};

  return (
    <div className="page">
      <header className="page-head">
        <div className="kicker">Library</div>
        <h1>More to learn from</h1>
      </header>
      <p className="lead">
        Hand-picked courses, phrases and stories from Deaf-led and trusted sources, plus anything you save yourself. Videos play here when their owner allows it; everything
        else opens on its own site.
      </p>

      <section className="card">
        <h2>My library</h2>
        <p className="fine">
          Save any lesson page or video you find useful: it stays on this device only (and in your backup file), never in the app's public code.
        </p>
        <AddForm onAdd={(item) => update('library', (list) => addItem(list || [], item))} />
        {mine.length > 0 && (
          <ul className="resources">
            {mine.map((it) => (
              <Resource key={it.id} item={it} mine lessonTitle={lessonTitle(it.lesson)} onRemove={() => update('library', (list) => removeItem(list || [], it.id))} />
            ))}
          </ul>
        )}
      </section>

      {Object.entries(groups).map(([g, info]) => {
        const items = curated.filter((r) => r.group === g);
        if (!items.length) return null;
        return (
          <section className="card" key={g}>
            <h2>{info.title}</h2>
            <p className="fine">{info.text}</p>
            <ul className="resources">
              {items.map((r) => (
                <Resource key={r.id} item={r} />
              ))}
            </ul>
          </section>
        );
      })}
      <p className="fine">Every link and video above was checked on {pack.checkedOn}. Videos are played with YouTube's own player and never copied.</p>
    </div>
  );
}

function AddForm({ onAdd }) {
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [lesson, setLesson] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const { item, error } = makeItem({ url, note, lesson });
    if (error) return setMsg(error);
    setBusy(true);
    let extra = {};
    if (item.videoId) {
      const v = await lookUpVideo(item.url);
      if (v.embeddable === false) extra = { videoId: null, title: item.title, note: [item.note, 'Its owner does not allow playing it in other apps: it opens on YouTube.'].filter(Boolean).join(' ') };
      else extra = { title: v.title || item.title, author: v.author || '' };
    }
    onAdd({ ...item, ...extra });
    setBusy(false);
    setUrl('');
    setNote('');
    setMsg(`Saved: ${extra.title || item.title}`);
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <label className="field stack">
        <span>Link (a YouTube video or any page)</span>
        <input type="url" inputMode="url" placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)} required />
      </label>
      <div className="add-row">
        <label className="field stack">
          <span>Lesson (optional)</span>
          <select value={lesson} onChange={(e) => setLesson(e.target.value)}>
            <option value="">General</option>
            {pack.lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
        </label>
        <label className="field stack grow">
          <span>Note (optional)</span>
          <input type="text" placeholder="e.g. good for questions" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} />
        </label>
      </div>
      <div className="row">
        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save to my library'}
        </button>
        {msg && <span className="fine">{msg}</span>}
      </div>
    </form>
  );
}
