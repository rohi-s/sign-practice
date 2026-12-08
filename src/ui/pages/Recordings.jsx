import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { SignVideos } from '../Video.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { PageHead } from '../parts.jsx';
import { listClips, getClip, deleteClip, clipFileName } from '../recordings.js';
import { thenAndNow, countBySign } from '../../core/mirror.js';

const when = (at) => new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

/** Your own recordings, by sign: the first one beside the latest, so you can see your progress. */
export default function Recordings({ signId }) {
  const { state } = useApp();
  const mirrored = state.settings.mirrorView !== false;
  const [clips, setClips] = useState(null);
  const [picked, setPicked] = useState(null);
  const refresh = useCallback(() => listClips(pack.id).then(setClips, () => setClips([])), []);
  useEffect(() => {
    refresh();
  }, [refresh]);

  if (clips === null) return <div className="page" />;
  const counts = countBySign(clips);
  const sign = signId ? signById[signId] : null;

  if (!sign) {
    const signs = Object.keys(counts).filter((id) => signById[id]);
    return (
      <div className="page">
        <PageHead back={{ href: '#/progress', label: 'Progress' }} kicker="Mirror practice" title="Your recordings" />
        <p className="lead">
          Short clips of you signing, made in Mirror rounds. They stay on this device only. Watch your first try beside your latest to see how far you've come.
        </p>
        {signs.length === 0 ? (
          <section className="card soft">
            <p>No recordings yet. In a Mirror round, turn on your camera and press Record.</p>
            <a className="btn" href="#/practice/mirror">
              Start a Mirror round
            </a>
          </section>
        ) : (
          <section className="card">
            <div className="sign-grid">
              {signs.map((id) => (
                <a key={id} className="sign-chip" href={`#/recordings/${id}`}>
                  <b>{signById[id].meaning.en}</b>
                  <span>
                    {counts[id]} recording{counts[id] === 1 ? '' : 's'}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  const mine = clips.filter((c) => c.signId === signId);
  const { sorted, first, latest } = thenAndNow(mine);
  const shown = picked && mine.some((c) => c.id === picked) ? picked : null;

  const download = async (c) => {
    const full = await getClip(c.id);
    if (!full?.blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(full.blob);
    a.download = clipFileName(c, sign.gloss);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const remove = async (c) => {
    if (!window.confirm(`Delete your recording from ${when(c.at)}? This can't be undone.`)) return;
    await deleteClip(c.id);
    if (picked === c.id) setPicked(null);
    refresh();
  };

  return (
    <div className="page">
      <PageHead back={{ href: '#/recordings', label: 'Your recordings' }} kicker="Your recordings" title={sign.meaning.en} />
      <section className="card">
        <h2>The sign</h2>
        <SignVideos sign={sign} />
      </section>
      {first ? (
        <section className="card">
          <h2>{latest ? 'Then and now' : 'Your recording'}</h2>
          <div className="then-now">
            <ClipPlayer key={`f${first.id}`} id={first.id} mirrored={mirrored} caption={`${latest ? 'First' : 'Recorded'}: ${when(first.at)}`} />
            {latest && <ClipPlayer key={`l${latest.id}`} id={latest.id} mirrored={mirrored} caption={`Latest: ${when(latest.at)}`} />}
          </div>
          <p className="fine">Compare handshape, where it's made, movement, palm direction and face with the video above.</p>
        </section>
      ) : (
        <section className="card soft">
          <p>No recordings of this sign on this device.</p>
        </section>
      )}
      {sorted.length > 0 && (
        <section className="card">
          <h2>All recordings ({sorted.length})</h2>
          {shown && <ClipPlayer key={`p${shown}`} id={shown} mirrored={mirrored} caption={when(mine.find((c) => c.id === shown).at)} />}
          <ul className="clip-list">
            {sorted.map((c) => (
              <li key={c.id} className={c.id === shown ? 'on' : ''}>
                <span>
                  {when(c.at)} · {c.seconds} s
                </span>
                <button className="btn small" onClick={() => setPicked(c.id === shown ? null : c.id)}>
                  {c.id === shown ? 'Hide' : 'Play'}
                </button>
                <button className="btn small" onClick={() => download(c)}>
                  Download
                </button>
                <button className="btn small" onClick={() => remove(c)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
          <p className="fine">Recordings are not in the backup file (they're video). Download any you want to keep elsewhere.</p>
        </section>
      )}
    </div>
  );
}
