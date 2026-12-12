/**
 * Mobile side share/download pop-up (user decision, 12 Dec 2026).
 *
 * Floating straight-edged SHARE and DOWNLOAD buttons on the right edge
 * (mobile-first, also usable on desktop). Share: native share sheet where
 * supported, plus WhatsApp, Facebook, X, Pinterest and copy link, and
 * LivWorthy's own social profiles. Download: a shareable PNG result card
 * (page title + calculator result when present + livworthy.com) and a
 * plain-text summary. No circle/round elements.
 *
 * Injected once per page: section/tool pages include it in bodyContent and
 * renderPageHtml in generate-seo.ts adds it site-wide to static pages that
 * do not already carry it (guarded by the lw-share-ui id).
 */

import { getDictionary } from '../src/lib/i18n';

const SOCIALS: { label: string; url: string }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/livworthyglobal' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430' },
  { label: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal' },
  { label: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal' },
  { label: 'X', url: 'https://x.com/JamesRio7y' },
  { label: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/' },
  { label: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal' },
];

export function shareDownloadUi(locale: string = 'en'): string {
  const g = getDictionary(locale).growth;
  const socialLinks = SOCIALS.map(
    (s) =>
      `<a href="${s.url}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:6px 10px;background:#F1F5F4;color:#102A2E;font-size:12px;font-weight:600;text-decoration:none;border:1px solid #DCE3E0">${s.label}</a>`,
  ).join('');
  return `
<div id="lw-share-ui">
  <style>
    #lw-share-ui .lw-side-btn{position:fixed;right:0;z-index:9998;background:#102A2E;color:#fff;border:none;border-left:3px solid #167D75;padding:9px 6px;font-size:10px;font-weight:800;letter-spacing:.08em;writing-mode:vertical-rl;cursor:pointer;box-shadow:-2px 2px 8px rgba(16,42,46,.25)}
    #lw-share-ui .lw-side-btn:hover,#lw-share-ui .lw-side-btn:focus-visible{background:#167D75;outline:2px solid #102A2E;outline-offset:1px}
    #lw-share-btn{top:38%}
    #lw-download-btn{top:calc(38% + 64px)}
    #lw-share-panel{position:fixed;right:32px;top:34%;z-index:9999;width:min(300px,calc(100vw - 64px));background:#fff;border:1px solid #BCE1DC;box-shadow:0 8px 28px rgba(16,42,46,.22);padding:16px;display:none}
    #lw-share-panel h2{font-size:15px;font-weight:800;color:#102A2E;margin:0 0 4px}
    #lw-share-panel p{font-size:12px;color:#60706D;margin:0 0 10px;line-height:1.5}
    #lw-share-panel .lw-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
    #lw-share-panel .lw-share-link{display:inline-block;padding:8px 12px;background:#167D75;color:#fff;font-size:13px;font-weight:700;text-decoration:none;border:none;cursor:pointer}
    #lw-share-panel .lw-share-link:hover{background:#102A2E}
    #lw-share-close{position:absolute;top:6px;right:8px;background:none;border:none;font-size:18px;line-height:1;color:#60706D;cursor:pointer;padding:4px}
    #lw-share-status{font-size:12px;color:#167D75;font-weight:600;min-height:16px}
  </style>
  <button id="lw-share-btn" class="lw-side-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="lw-share-panel">${g.shareButton}</button>
  <button id="lw-download-btn" class="lw-side-btn" type="button">${g.downloadButton}</button>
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
        dl=document.getElementById('lw-download-btn'),status=document.getElementById('lw-share-status');
    if(!btn||!panel||!dl)return;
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
    function resultText(){
      var el=document.querySelector('[data-lw-result]');
      return el?el.innerText.trim():'';
    }
    dl.addEventListener('click',function(){
      var result=resultText();
      var lines=[title,'',result,result?'':'Verified salary, rent and cost-of-living numbers.','',url,'LivWorthy — Live Better. Learn Smarter.'];
      var text=lines.filter(function(l,i){return l!==''||i===1;}).join('\\n');
      // Shareable PNG result card (straight edges, brand colours).
      try{
        var c=document.createElement('canvas');c.width=1200;c.height=630;
        var x=c.getContext('2d');
        x.fillStyle='#102A2E';x.fillRect(0,0,1200,630);
        x.fillStyle='#167D75';x.fillRect(0,0,24,630);x.fillRect(0,606,1200,24);
        x.fillStyle='#FFFFFF';x.font='800 54px Arial, sans-serif';
        var words=title.split(' '),line='',yy=120;
        words.forEach(function(w){if((line+' '+w).length>34){x.fillText(line,72,yy);yy+=66;line=w;}else line=line?line+' '+w:w;});
        if(line){x.fillText(line,72,yy);yy+=86;}
        x.font='400 34px Arial, sans-serif';x.fillStyle='#BCE1DC';
        var body=(result||'Verified salary, rent and cost-of-living numbers, sourced at every claim.');
        body.split('\\n').slice(0,5).forEach(function(l){x.fillText(l.slice(0,58),72,yy);yy+=48;});
        x.font='700 30px Arial, sans-serif';x.fillStyle='#FFFFFF';
        x.fillText('livworthy.com',72,560);
        var a=document.createElement('a');
        a.download='livworthy-result-card.png';a.href=c.toDataURL('image/png');a.click();
      }catch(e){}
      var blob=new Blob([text],{type:'text/plain'});
      var b=document.createElement('a');
      b.download='livworthy-summary.txt';b.href=URL.createObjectURL(blob);b.click();
      setTimeout(function(){URL.revokeObjectURL(b.href);},4000);
      toggle(true);setStatus(${JSON.stringify(g.downloadedSummary)});
    });
  })();
  </script>
</div>`;
}
