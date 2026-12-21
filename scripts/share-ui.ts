/**
 * Mobile side share pop-up (user decisions, 12 Dec 2026).
 *
 * Floating straight-edged SHARE button on the right edge, PHONE/MOBILE
 * ONLY (hidden at desktop widths >=768px) and share-only — the DOWNLOAD
 * button was removed the same day ("download ka koi kaam hai hi nahi").
 * Share: native share sheet where supported, plus WhatsApp, Facebook, X,
 * Pinterest and copy link, and LivWorthy's own social profiles.
 * No circle/round elements.
 *
 * Injected once per page: section/tool pages include it in bodyContent and
 * renderPageHtml in generate-seo.ts adds it site-wide to static pages that
 * do not already carry it (guarded by the lw-share-ui id).
 */

import { getDictionary } from '../src/lib/i18n';
import { siInstagram, siFacebook, siYoutube, siPinterest, siTiktok, siX, siReddit, siQuora } from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

const SOCIALS: { label: string; url: string; icon: SimpleIcon }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/livworthyglobal', icon: siInstagram },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430', icon: siFacebook },
  { label: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal', icon: siYoutube },
  { label: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/', icon: siPinterest },
  { label: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal', icon: siTiktok },
  { label: 'X', url: 'https://x.com/JamesRio7y', icon: siX },
  { label: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/', icon: siReddit },
  { label: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal', icon: siQuora },
];


/**
 * Pin-save prompt (competitor-gap, 21 Dec 2026): one light line under the
 * featured image on article pages — FinSavvy Panda-style "pin this" prompt,
 * adapted: straight edges, live palette, exactly one per article. The link
 * carries url + media (featured image, absolute) + description so Pinterest
 * creates a proper pin instead of guessing an image.
 */
export function pinSavePrompt(pageUrl: string, mediaUrl: string, title: string): string {
  const href =
    'https://pinterest.com/pin/create/button/?url=' + encodeURIComponent(pageUrl) +
    '&media=' + encodeURIComponent(mediaUrl) +
    '&description=' + encodeURIComponent(title + ' — LivWorthy');
  return `<p class="lw-pin-save" style="margin:-12px 0 28px;padding:10px 14px;background:#E8F3F1;border:1px solid #BCE1DC;border-left:3px solid #167D75;font-size:13px;color:#334D4A;line-height:1.5">Save this for later — <a href="${href.replace(/&/g, '&amp;')}" target="_blank" rel="noopener noreferrer" style="color:#0D524D;font-weight:700;text-decoration:underline;text-underline-offset:2px">pin it on Pinterest</a> so the numbers are there when you need them. We update our figures as official data changes.</p>`;
}

export function shareDownloadUi(locale: string = 'en'): string {
  const g = getDictionary(locale).growth;
  const socialLinks = SOCIALS.map(
    (s) =>
      `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="LivWorthy on ${s.label} (opens in a new tab)" title="${s.label}" style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;text-decoration:none"><svg viewBox="0 0 24 24" width="24" height="24" fill="#${s.icon.hex}" aria-hidden="true" focusable="false"><path d="${s.icon.path}"/></svg></a>`,
  ).join('');
  return `
<div id="lw-share-ui">
  <style>
    #lw-share-ui .lw-bottom-bar{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:flex;background:#102A2E;border-top:3px solid #167D75;box-shadow:0 -2px 8px rgba(16,42,46,.25)}
    #lw-share-ui .lw-bar-item{flex:1;display:flex;align-items:center;justify-content:center;padding:13px 4px;font-size:14px;font-weight:700;color:#fff;background:transparent;border:none;text-decoration:none;cursor:pointer;font-family:inherit}
    #lw-share-ui .lw-bar-item:hover,#lw-share-ui .lw-bar-item:focus-visible{background:#167D75;outline:2px solid #102A2E;outline-offset:-2px}
    #lw-share-ui .lw-bar-mid{border-left:1px solid #334D4A;border-right:1px solid #334D4A}
    @media (min-width:768px){#lw-share-ui{display:none}}
    #lw-share-panel{position:fixed;right:16px;bottom:64px;z-index:9999;width:min(300px,calc(100vw - 64px));background:#fff;border:1px solid #BCE1DC;box-shadow:0 8px 28px rgba(16,42,46,.22);padding:16px;display:none}
    #lw-share-panel h2{font-size:15px;font-weight:800;color:#102A2E;margin:0 0 4px}
    #lw-share-panel p{font-size:12px;color:#60706D;margin:0 0 10px;line-height:1.5}
    #lw-share-panel .lw-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
    #lw-share-panel .lw-share-link{display:inline-block;padding:8px 12px;background:#167D75;color:#fff;font-size:13px;font-weight:700;text-decoration:none;border:none;cursor:pointer}
    #lw-share-panel .lw-share-link:hover{background:#102A2E}
    #lw-share-close{position:absolute;top:6px;right:8px;background:none;border:none;font-size:18px;line-height:1;color:#60706D;cursor:pointer;padding:4px}
    #lw-share-status{font-size:12px;color:#167D75;font-weight:600;min-height:16px}
  </style>
  <nav class="lw-bottom-bar" aria-label="Quick actions"><a class="lw-bar-item" href="/tools">${getDictionary(locale).footer.calculatorsTitle.split(' &')[0]}</a><a class="lw-bar-item lw-bar-mid" href="/search">${getDictionary(locale).languageSelector.searchPlaceholder.split(' ')[0].replace('...', '')}</a><button id="lw-share-btn" class="lw-bar-item" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="lw-share-panel">${g.shareButton}</button></nav>
  <div id="lw-share-panel" role="dialog" aria-label="${g.shareThisPage}">
    <button id="lw-share-close" type="button" aria-label="${g.closeSharePanel}">&times;</button>
    <h2>${g.shareThisPage}</h2>
    <p>${g.sharePageBlurb}</p>
    <div class="lw-row">
      <button type="button" class="lw-share-link" data-lw-share="native">Share…</button>
      <a class="lw-share-link" data-lw-share="whatsapp" target="_blank" rel="noopener noreferrer" href="#">WhatsApp</a>
      <a class="lw-share-link" data-lw-share="facebook" target="_blank" rel="noopener noreferrer" href="#">Facebook</a>
      <a class="lw-share-link" data-lw-share="x" target="_blank" rel="noopener noreferrer" href="#">X</a>
      <a class="lw-share-link" data-lw-share="pinterest" target="_blank" rel="noopener noreferrer" href="#">Pinterest</a>
      <button type="button" class="lw-share-link" data-lw-share="copy">${g.copyLink}</button>
    </div>
    <p style="margin-bottom:6px"><strong style="color:#102A2E">${g.followLivworthy}</strong> — ${g.followTagline}:</p>
    <div class="lw-row">${socialLinks}</div>
    <div id="lw-share-status" aria-live="polite"></div>
  </div>
  <script>
  (function(){
    var btn=document.getElementById('lw-share-btn'),panel=document.getElementById('lw-share-panel'),
        status=document.getElementById('lw-share-status');
    if(!btn||!panel)return;
    var url=window.location.href,title=document.title.replace(/\\s*\\|.*$/,'');
    function setStatus(t){status.textContent=t;}
    function toggle(open){panel.style.display=open?'block':'none';btn.setAttribute('aria-expanded',open?'true':'false');}
    btn.addEventListener('click',function(){toggle(panel.style.display!=='block');});
    document.getElementById('lw-share-close').addEventListener('click',function(){toggle(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false);});
    var enc=encodeURIComponent;
    panel.querySelector('[data-lw-share="whatsapp"]').href='https://wa.me/?text='+enc(title+' — '+url);
    panel.querySelector('[data-lw-share="facebook"]').href='https://www.facebook.com/sharer/sharer.php?u='+enc(url);
    panel.querySelector('[data-lw-share="x"]').href='https://twitter.com/intent/tweet?text='+enc(title)+'&url='+enc(url);
    panel.querySelector('[data-lw-share="pinterest"]').href='https://pinterest.com/pin/create/button/?url='+enc(url)+'&description='+enc(title);
    panel.querySelector('[data-lw-share="native"]').addEventListener('click',function(){
      if(navigator.share){navigator.share({title:title,url:url}).catch(function(){});}
      else setStatus(${JSON.stringify(g.nativeShareUnavailable)});
    });
    panel.querySelector('[data-lw-share="copy"]').addEventListener('click',function(){
      function done(){setStatus(${JSON.stringify(g.linkCopied)});}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){fallback();});}
      else fallback();
      function fallback(){var t=document.createElement('textarea');t.value=url;document.body.appendChild(t);t.select();try{document.execCommand('copy');done();}catch(e){setStatus(url);}document.body.removeChild(t);}
    });
  })();
  </script>
</div>`;
}
