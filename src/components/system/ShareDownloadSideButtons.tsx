import { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { siInstagram, siFacebook, siYoutube, siPinterest, siTiktok, siX, siReddit, siQuora } from 'simple-icons';

/**
 * Mobile sticky bottom bar for React app pages (Nick approved
 * 21 Dec 2026 night, layout point 8): Calculators · Search · Share,
 * PHONE/MOBILE ONLY (md:hidden), straight edges, desktop none.
 * Replaces the old side SHARE button; share panel unchanged.
 * Static pages get the same bar injected by scripts/share-ui.ts.
 */
const SOCIALS = [
  { label: 'Instagram', url: 'https://www.instagram.com/livworthyglobal', icon: siInstagram },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430', icon: siFacebook },
  { label: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal', icon: siYoutube },
  { label: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/', icon: siPinterest },
  { label: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal', icon: siTiktok },
  { label: 'X', url: 'https://x.com/JamesRio7y', icon: siX },
  { label: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/', icon: siReddit },
  { label: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal', icon: siQuora },
];

export function ShareDownloadSideButtons() {
  const { dict } = useI18n();
  const g = dict.growth;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const url = typeof window !== 'undefined' ? window.location.href : 'https://www.livworthy.com';
  const title = typeof document !== 'undefined' ? document.title.replace(/\s*\|.*$/, '') : 'LivWorthy';
  const enc = encodeURIComponent;

  const barItem: React.CSSProperties = {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '13px 4px', fontSize: 14, fontWeight: 700, color: '#fff',
    background: 'transparent', border: 'none', textDecoration: 'none', cursor: 'pointer',
  };
  const shareLink: React.CSSProperties = {
    display: 'inline-block', padding: '8px 12px', background: '#167D75', color: '#fff',
    fontSize: 13, fontWeight: 700, textDecoration: 'none', border: 'none', cursor: 'pointer',
  };

  return (
    <div id="lw-share-ui-react" className="md:hidden">
      <nav aria-label={dict.footer.calculatorsTitle} style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 9998, display: 'flex', background: '#102A2E', borderTop: '3px solid #167D75', boxShadow: '0 -2px 8px rgba(16,42,46,.25)' }}>
        <a href="/tools" style={barItem}>{dict.footer.calculatorsTitle.split(' &')[0]}</a>
        <a href="/search" style={{ ...barItem, borderLeft: '1px solid #334D4A', borderRight: '1px solid #334D4A' }}>{dict.languageSelector.searchPlaceholder.split(' ')[0].replace('...','')}</a>
        <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)} style={barItem}>{g.shareButton}</button>
      </nav>
      {open && (
        <div role="dialog" aria-label={g.shareThisPage} style={{ position: 'fixed', right: 16, bottom: 64, zIndex: 9999, width: 'min(300px,calc(100vw - 64px))', background: '#fff', border: '1px solid #BCE1DC', boxShadow: '0 8px 28px rgba(16,42,46,.22)', padding: 16 }}>
          <button type="button" aria-label={g.closeSharePanel} onClick={() => setOpen(false)} style={{ position: 'absolute', top: 6, right: 8, background: 'none', border: 'none', fontSize: 18, lineHeight: 1, color: '#60706D', cursor: 'pointer', padding: 4 }}>&times;</button>
          <h2 style={{ fontSize: 15, fontWeight: 800, color: '#102A2E', margin: '0 0 4px' }}>{g.shareThisPage}</h2>
          <p style={{ fontSize: 12, color: '#60706D', margin: '0 0 10px', lineHeight: 1.5 }}>{g.sharePageBlurb}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            <button type="button" style={shareLink} onClick={() => {
              if (navigator.share) navigator.share({ title, url }).catch(() => {});
              else setStatus(g.nativeShareUnavailable);
            }}>Share…</button>
            <a style={shareLink} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(title + ' — ' + url)}`}>WhatsApp</a>
            <a style={shareLink} target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}>Facebook</a>
            <a style={shareLink} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}>X</a>
            <a style={shareLink} target="_blank" rel="noopener noreferrer" href={`https://pinterest.com/pin/create/button/?url=${enc(url)}&description=${enc(title)}`}>Pinterest</a>
            <button type="button" style={shareLink} onClick={() => {
              if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => setStatus(g.linkCopied), () => setStatus(url));
              else setStatus(url);
            }}>{g.copyLink}</button>
          </div>
          <p style={{ fontSize: 12, color: '#60706D', margin: '0 0 6px' }}><strong style={{ color: '#102A2E' }}>{g.followLivworthy}</strong> — {g.followTagline}:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${g.followLivworthy} — ${s.label}`} title={s.label} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, textDecoration: 'none' }}><svg viewBox="0 0 24 24" width="24" height="24" fill={`#${s.icon.hex}`} aria-hidden="true" focusable="false"><path d={s.icon.path} /></svg></a>
            ))}
          </div>
          <div aria-live="polite" style={{ fontSize: 12, color: '#167D75', fontWeight: 600, minHeight: 16 }}>{status}</div>
        </div>
      )}
    </div>
  );
}
