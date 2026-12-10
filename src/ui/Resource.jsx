import { useState } from 'react';
import { Video } from './Video.jsx';
import { Icon } from './icons.jsx';
import { pack } from './pack.js';

/**
 * One resource: a curated one from the pack, or one from "My library".
 * YouTube videos play (on tap) in YouTube's own player; links open on their own site.
 */
export function Resource({ item, mine = false, onRemove, lessonTitle }) {
  const [open, setOpen] = useState(false);
  const isVideo = Boolean(item.videoId);
  const by = item.author || (!mine && pack.sources[item.source]?.name) || '';
  const refData = item.ref || {
    source: 'youtube',
    url: item.url,
    videoId: item.videoId,
    title: item.title,
    credit: `${item.author || 'YouTube'} (saved by you)`,
  };
  return (
    <li className="resource">
      <div className="resource-head">
        <div className="resource-text">
          <b>{item.title}</b>
          <span className="fine">
            {[by, isVideo ? 'video' : new URL(item.url).hostname.replace(/^www\./, ''), lessonTitle].filter(Boolean).join(' · ')}
          </span>
          {item.note && <span className="resource-note">{item.note}</span>}
        </div>
        <div className="resource-actions">
          {isVideo ? (
            <button className="btn small" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? 'Hide' : 'Play'}
            </button>
          ) : (
            <a className="btn small" href={item.url} target="_blank" rel="noreferrer">
              Open <Icon.external />
            </a>
          )}
          {mine && onRemove && (
            <button className="btn small" onClick={onRemove} aria-label={`Remove ${item.title}`}>
              Remove
            </button>
          )}
        </div>
      </div>
      {open && isVideo && <Video refData={refData} autoplay={false} />}
    </li>
  );
}
