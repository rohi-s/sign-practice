import { useEffect, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { RichText } from '../parts.jsx';
import { packMedia, countSaved, saveAll } from '../media.js';
import { listClips, deleteAllClips } from '../recordings.js';
import { exportAll, checkBackup, importAll } from '../../core/store.js';

export default function Settings() {
  const { state, update, reload, demo, adapter } = useApp();
  const s = state.settings;
  const set = (k, v) => update('settings', (old) => ({ ...old, [k]: v }));
  const file = useRef(null);
  const [msg, setMsg] = useState('');

  const doExport = () => {
    const data = exportAll(adapter);
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sign-language-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg('Backup saved to your downloads.');
  };
  const doImport = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const problems = checkBackup(data);
      if (problems.length) return setMsg(problems.join(' '));
      if (!window.confirm('Replace all progress on this device with this backup?')) return;
      importAll(adapter, data);
      reload();
      setMsg('Backup restored.');
    } catch {
      setMsg("That file couldn't be read as a backup.");
    }
  };

  const Choice = ({ k, options }) => (
    <div className="seg" role="group">
      {options.map(([v, label]) => (
        <button key={v} className={s[k] === v ? 'on' : ''} onClick={() => set(k, v)}>
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="page">
      <header className="page-head">
        <div className="kicker">Settings</div>
        <h1>Settings</h1>
      </header>
      {demo && <p className="banner">Demo mode: changes here are not saved.</p>}

      <section className="card">
        <h2>Look</h2>
        <label className="field">
          <span>Theme</span>
          <Choice k="theme" options={[['system', 'Device'], ['light', 'Light'], ['dark', 'Dark']]} />
        </label>
        <label className="field">
          <span>“Why learn this?” in Hinglish</span>
          <Choice k="hinglish" options={[[false, 'Off'], [true, 'On']]} />
        </label>
      </section>

      <section className="card">
        <h2>Practice</h2>
        <label className="field">
          <span>Round length</span>
          <Choice k="roundSeconds" options={[[60, '1 min'], [120, '2 min'], [180, '3 min']]} />
        </label>
        <label className="field">
          <span>Rounds per session</span>
          <Choice k="sessionRounds" options={[[3, '3'], [5, '5'], [8, '8']]} />
        </label>
        <label className="field">
          <span>Weekly goal (days)</span>
          <Choice k="weeklyTarget" options={[[3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']]} />
        </label>
      </section>

      <OfflineVideos />

      <section className="card">
        <h2>Mirror and recordings</h2>
        <label className="field">
          <span>Show my camera like a mirror</span>
          <Choice k="mirrorView" options={[[true, 'On'], [false, 'Off']]} />
        </label>
        <MyRecordings demo={demo} />
      </section>

      <section className="card">
        <h2>Your data</h2>
        <p>Everything stays on this device. No account, no cloud. Save a backup file now and then, or to move to another device.</p>
        <div className="row">
          <button className="btn" onClick={doExport}>
            Save backup
          </button>
          <button className="btn" onClick={() => file.current?.click()} disabled={demo}>
            Restore backup…
          </button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={doImport} />
        </div>
        {msg && <p className="fine">{msg}</p>}
      </section>

      <section className="card">
        <h2>Sources and credits</h2>
        {pack.ui.credits.map((parts, i) => (
          <p key={i}>
            <RichText parts={parts} />
          </p>
        ))}
        <p className="fine">
          Every video and link was checked on {pack.checkedOn}: {pack.ui.checkNote} Study notes in lessons are this app's own
          guidance and never replace the videos. The app never shows generated or AI-made images of signs.
        </p>
      </section>
    </div>
  );
}

/** Save every sign video on this device, so practice works with no internet at all. */
function OfflineVideos() {
  const { paths, bytes } = packMedia(pack);
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState(null); // { done, total }
  const [msg, setMsg] = useState('');
  useEffect(() => {
    countSaved(paths).then(setSaved, () => setSaved(0));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (paths.length === 0) return null;
  const all = saved === paths.length;
  const run = async () => {
    setMsg('');
    setBusy({ done: 0, total: paths.length });
    try {
      const r = await saveAll(paths, (done, total) => setBusy({ done, total }));
      setMsg(r.failed ? `${r.failed} video${r.failed === 1 ? '' : 's'} could not be saved. Check your connection and try again.` : 'All videos are saved on this device.');
    } catch (e) {
      setMsg(e.message);
    }
    setBusy(null);
    setSaved(await countSaved(paths).catch(() => 0));
  };
  return (
    <section className="card">
      <h2>Videos offline</h2>
      <p>
        Each sign video is saved on this device the first time you watch it. Save them all now (about {Math.max(1, Math.round(bytes / 1e6))} MB) to practise with no internet,
        for example on the phone while travelling.
      </p>
      <div className="row">
        <button className="btn" onClick={run} disabled={Boolean(busy) || all}>
          {busy ? `Saving… ${busy.done} of ${busy.total}` : all ? 'All videos saved' : 'Save all videos for offline'}
        </button>
        {saved !== null && !busy && (
          <span className="fine">
            {saved} of {paths.length} saved
          </span>
        )}
      </div>
      {msg && <p className="fine">{msg}</p>}
    </section>
  );
}

function MyRecordings({ demo }) {
  const [clips, setClips] = useState(null);
  const refresh = () => listClips(pack.id).then(setClips, () => setClips([]));
  useEffect(() => {
    refresh();
  }, []);
  if (!clips) return null;
  const mb = clips.reduce((a, c) => a + (c.size || 0), 0) / 1e6;
  const removeAll = async () => {
    if (!window.confirm(`Delete all ${clips.length} of your recordings? This can't be undone.`)) return;
    await deleteAllClips(pack.id);
    refresh();
  };
  return (
    <>
      <p>
        {clips.length === 0 ? 'No recordings yet.' : `${clips.length} recording${clips.length === 1 ? '' : 's'} (${mb < 0.1 ? 'under 0.1' : mb.toFixed(1)} MB) on this device. `}
        {clips.length > 0 && <a href="#/recordings">Open your recordings</a>}
      </p>
      <p className="fine">
        The camera is only used in Mirror rounds, and video never leaves this device. Recordings are not part of the backup file; download the ones you want to keep from
        Your recordings.{demo ? ' In demo mode they are kept in memory only.' : ''}
      </p>
      {clips.length > 0 && (
        <button className="btn" onClick={removeAll}>
          Delete all recordings
        </button>
      )}
    </>
  );
}
