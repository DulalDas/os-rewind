/* OS Rewind - Android 7.0 Nougat signature interiors, drawn from scratch.
   References:
   - GSMArena, "Android 7.0 Nougat review: Something to look forward to", 2016
     p2 "Look and feel, changes in Settings" (gsmarena.com/android_v70_nougat-review-1491p2.php):
     the new Settings list with glanceable summaries and the slide-in navigation drawer,
     and the Google Now screen.
   - same review p3 "Notifications, Quick Settings"
     (gsmarena.com/android_v70_nougat-review-1491p3.php): bundled notifications and
     the inline quick reply that Messages answers from.
   Interiors are hand-built markup; no screenshots are pasted in. */
(function(){
  var el=function(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
  var CSS=''
  +'.ng{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff;color:#212121;font-family:Roboto,Arial,sans-serif;overflow:hidden}'
  +'.ng .nbar{flex:0 0 auto;height:56px;display:flex;align-items:center;padding:0 8px;gap:6px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.18);position:relative;z-index:3}'
  +'.ng .nbar.blue{background:#1976d2;color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}'
  +'.ng .nbar .ti{flex:1;font-size:20px;font-weight:500}'
  +'.ng .nbar .ic{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:20px}'
  +'.ng .nbar .ic:active{background:rgba(0,0,0,.08)}'
  +'.ng .nbar svg{width:22px;height:22px;fill:#5f6368}'
  +'.ng .nbar.blue svg{fill:#fff}'
  +'.ng .nbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}'
  +'.ng .card{background:#fff;border-radius:3px;margin:10px;box-shadow:0 1px 3px rgba(0,0,0,.18);overflow:hidden;cursor:pointer}'
  +'.ng .card:active{background:#f7f7f7}'
  +'.ng .chd{display:flex;align-items:center;gap:10px;padding:12px 14px 4px;font-size:13px;letter-spacing:.4px;color:#9aa0a6;text-transform:uppercase}'
  +'.ng .cbd{padding:2px 14px 14px;font-size:15px;color:#3c4043;line-height:1.35}'
  +'.ng .big{font-size:44px;font-weight:300;color:#202124;line-height:1}'
  +'.ng .sub{font-size:14px;color:#5f6368;margin-top:4px}'
  +'.ng ul{margin:6px 0 0;padding-left:18px}'
  +'.ng li{margin:5px 0;font-size:14px;color:#3c4043}'
  +'.ng .gnow{background:#f1f3f4}'
  +'.ng .srow{display:flex;align-items:center;gap:16px;padding:14px 16px;cursor:pointer;background:#fff}'
  +'.ng .srow:active{background:#f2f2f2}'
  +'.ng .srow .sic{width:24px;height:24px;flex:0 0 24px;display:flex;align-items:center;justify-content:center}'
  +'.ng .srow .sic svg{width:24px;height:24px;fill:#5f6368}'
  +'.ng .srow .stx{flex:1;font-size:16px;color:#212121}'
  +'.ng .srow .ssub{font-size:13px;color:#9aa0a6;margin-top:2px}'
  +'.ng .shead{padding:16px 16px 6px;font-size:13px;letter-spacing:.5px;color:#1a73e8;text-transform:uppercase}'
  +'.ng .sdiv{height:1px;background:#e8eaed;margin-left:56px}'
  +'.ng .drawer{position:absolute;left:0;top:0;bottom:0;width:272px;background:#fff;z-index:9;box-shadow:2px 0 8px rgba(0,0,0,.25);transform:translateX(-100%);transition:transform .22s ease;overflow-y:auto}'
  +'.ng .drawer.on{transform:none}'
  +'.ng .drawer .dh{background:#fff;padding:16px 16px 14px;border-bottom:1px solid #e8eaed}'
  +'.ng .drawer .dav{width:44px;height:44px;border-radius:22px;background:#1a73e8;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:500;margin-bottom:8px}'
  +'.ng .drawer .dn{font-size:15px;color:#202124}'
  +'.ng .drawer .de{font-size:12px;color:#9aa0a6;margin-top:2px}'
  +'.ng .drawer .di{display:flex;align-items:center;gap:16px;padding:13px 16px;font-size:15px;color:#3c4043;cursor:pointer}'
  +'.ng .drawer .di:active{background:#f2f2f2}'
  +'.ng .drawer .di svg{width:22px;height:22px;fill:#5f6368}'
  +'.ng .scrim{position:absolute;inset:0;background:rgba(0,0,0,.35);z-index:8;display:none}'
  +'.ng .scrim.on{display:block}'
  +'.ng .mrow{display:flex;align-items:center;gap:14px;padding:12px 16px;cursor:pointer;background:#fff;border-bottom:1px solid #f0f0f0}'
  +'.ng .mrow:active{background:#f2f2f2}'
  +'.ng .mav{width:42px;height:42px;border-radius:21px;flex:0 0 42px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;font-weight:500}'
  +'.ng .mmid{flex:1;min-width:0}'
  +'.ng .mnm{font-size:16px;color:#202124}'
  +'.ng .msn{font-size:13px;color:#80868b;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'.ng .mtm{font-size:12px;color:#9aa0a6}'
  +'.ng .conv{flex:1;overflow-y:auto;background:#f1f3f4;padding:12px 10px}'
  +'.ng .bub{max-width:76%;margin:6px 0;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.35;color:#202124;background:#fff;box-shadow:0 1px 1px rgba(0,0,0,.12);clear:both}'
  +'.ng .bub.me{background:#cfe9ff;float:right}'
  +'.ng .qr{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:8px 10px;background:#fff;border-top:1px solid #e0e0e0}'
  +'.ng .qr input{flex:1;height:40px;border:1px solid #dadce0;border-radius:20px;padding:0 14px;font-family:inherit;font-size:14px;outline:none;color:#202124}'
  +'.ng .qr input:focus{border-color:#1976d2}'
  +'.ng .qr .snd{width:56px;height:40px;border:0;border-radius:20px;background:#1976d2;color:#fff;font-family:inherit;font-size:14px;cursor:pointer}'
  +'.ng .qr .snd:active{background:#1565c0}';
  function inject(){if(document.getElementById('ng-css'))return;var s=document.createElement('style');s.id='ng-css';s.textContent=CSS;document.head.appendChild(s);}
  var I={
    menu:'<svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
    back:'<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
    search:'<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
    wifi:'<svg viewBox="0 0 24 24"><path d="M12 21l3-4a4 4 0 0 0-6 0zm0-8a8 8 0 0 1 5.7 2.4l2-2.5A11 11 0 0 0 12 10a11 11 0 0 0-7.7 2.9l2 2.5A8 8 0 0 1 12 13z"/></svg>',
    bt:'<svg viewBox="0 0 24 24"><path d="M17.7 7.7 12 2h-1v7.6L6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l4.6-4.6V22h1l5.7-5.7L13.4 12z"/></svg>',
    data:'<svg viewBox="0 0 24 24"><path d="M3 20h18v-2H3zm2-4h3V9H5zm5 0h3V4h-3zm5 0h3v-8h-3z"/></svg>',
    more:'<svg viewBox="0 0 24 24"><path d="M6 10a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm6 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm6 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/></svg>',
    phone:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1z"/></svg>',
    cloud:'<svg viewBox="0 0 24 24" style="width:34px;height:34px;fill:#fbbc04"><path d="M19.4 10.1a7 7 0 0 0-13.2-2A5.5 5.5 0 0 0 6.5 19h12.2a4.5 4.5 0 0 0 .7-8.9z"/></svg>',
    gear:'<svg viewBox="0 0 24 24"><path d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3H11l-.3 2.6a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.8 7.8 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1L11 21h4l.3-2.6a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4zM13 15.5A3.5 3.5 0 1 1 16.5 12 3.5 3.5 0 0 1 13 15.5z"/></svg>',
    shield:'<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z"/></svg>',
    acct:'<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3 0-9 1.5-9 4.5V21h18v-2.5c0-3-6-4.5-9-4.5z"/></svg>',
    info:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg>',
    disp:'<svg viewBox="0 0 24 24"><path d="M21 4H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h7v2H8v2h8v-2h-2v-2h7a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"/></svg>',
    sound:'<svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6L7 10zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
    apps:'<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>',
    storage:'<svg viewBox="0 0 24 24"><path d="M3 5h18v5H3zm0 9h18v5H3z"/></svg>',
    batt:'<svg viewBox="0 0 24 24"><path d="M16 4h-2V2h-4v2H8a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"/></svg>',
    lang:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.9 6h-2.6a15 15 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4a13 13 0 0 1 1.9 4h-3.8A13 13 0 0 1 12 4zM4.3 14a8 8 0 0 1 0-4h3a19 19 0 0 0 0 4zm.8 2h2.6a15 15 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm2.6-8H5.1a8 8 0 0 1 4-3.6A15 15 0 0 0 7.7 8zM12 20a13 13 0 0 1-1.9-4h3.8A13 13 0 0 1 12 20zm2.3-6H9.7a17 17 0 0 1 0-4h4.6a17 17 0 0 1 0 4zm.4 5.6A15 15 0 0 0 16.1 16h2.6a8 8 0 0 1-4 3.6zm1.4-5.6a19 19 0 0 0 0-4h3a8 8 0 0 1 0 4z"/></svg>'
  };
  function shell(b,opts){
    inject();
    var w=el('div','ng');
    var bar=el('div','nbar'+(opts&&opts.blue?' blue':''));
    var body=el('div','nbody');
    w.append(bar,body); b.appendChild(w);
    return {root:w,bar:bar,body:body};
  }
  function act(html,fn,title){var d=el('div','ic',html);if(title)d.title=title;d.onclick=function(e){e.stopPropagation();snd('tick');fn();};return d;}

  /* ---------- Google Now ---------- */
  function now(b){
    $('at').style.display='none'; $('ab').style.top='34px';
    var s=shell(b);
    s.bar.append(act(I.menu,function(){toast('Cards');},'Menu'));
    var ti=el('div','ti','Google Now'); ti.style.color='#5f6368';
    s.bar.append(ti,act(I.search,function(){toast(t('search'));},'Search'));
    s.body.classList.add('gnow');
    function card(head,inner,msg){
      var c=el('div','card'); c.append(el('div','chd',head),el('div','cbd',inner));
      c.onclick=function(){snd('tick');toast(msg);};
      s.body.appendChild(c); return c;
    }
    var w=card('<span style="color:#fbbc04">Weather</span>',
      '<div style="display:flex;align-items:center;gap:14px">'+I.cloud+
      '<div><div class="big">24&deg;</div><div class="sub">Mostly cloudy &middot; feels like 26&deg;</div></div></div>',
      '24 degrees, mostly cloudy');
    w.querySelector('.chd').innerHTML='<span style="color:#fbbc04">Weather</span>';
    card('Android 7.0 Nougat',
      'Everything this phone can do arrived in one update.'+
      '<ul><li>Split screen: two apps side by side</li>'+
      '<li>Reply straight from a notification</li>'+
      '<li>Bundled notifications you can expand one at a time</li>'+
      '<li>Doze on the go, so the battery lasts through a commute</li>'+
      '<li>Quick Settings tiles you can rearrange</li></ul>',
      'Android 7.0 Nougat');
    card('Released',
      '<div class="big" style="font-size:28px">22 August 2016</div>'+
      '<div class="sub">Nougat reached Nexus phones first, then everyone else.</div>',
      'Android 7.0, August 2016');
    card('This museum',
      'Every screen on this page is built to the poster beside it. Nothing here talks to the internet.',
      'Museum note');
    back=function(){show('home');};
  }

  /* ---------- Settings ---------- */
  function settings(b){
    $('at').style.display='none'; $('ab').style.top='34px';
    var s=shell(b);
    var drawer=el('div','drawer');
    var scrim=el('div','scrim');
    s.bar.append(act(I.menu,function(){drawer.classList.add('on');scrim.classList.add('on');},'Menu'));
    var ti=el('div','ti','Settings'); ti.style.color='#202124';
    s.bar.append(ti,act(I.search,function(){toast(t('search')+' settings');},'Search'));
    var dh=el('div','dh','<div class="dav">D</div><div class="dn">Dulal Das</div><div class="de">Owner</div>');
    drawer.appendChild(dh);
    [['Wi-Fi',I.wifi],['Bluetooth',I.bt],['Data usage',I.data],['Display',I.disp],['Sound',I.sound],['Apps',I.apps],['Storage',I.storage],['Battery',I.batt],['Security',I.shield],['Accounts',I.acct],['Language & input',I.lang],['About phone',I.info]].forEach(function(r){
      var d=el('div','di',r[1]+'<span>'+r[0]+'</span>');
      d.onclick=function(){snd('tick');drawer.classList.remove('on');scrim.classList.remove('on');if(r[0]==='About phone'){about();}else{toast(r[0]);}};
      drawer.appendChild(d);
    });
    scrim.onclick=function(){drawer.classList.remove('on');scrim.classList.remove('on');};
    s.root.append(scrim,drawer);

    function row(icon,title,sub,msg){
      var r=el('div','srow');
      r.append(el('div','sic',icon));
      var tx=el('div','stx',title+(sub?'<div class="ssub">'+sub+'</div>':''));
      r.append(tx);
      r.onclick=function(){snd('tick');toast(msg||title);};
      s.body.appendChild(r); return r;
    }
    row(I.wifi,'Wi-Fi','Home-5G');
    row(I.bt,'Bluetooth','On');
    row(I.data,'Data usage','1.2 GB used this month');
    row(I.more,'More','Airplane mode, hotspot, tethering');
    s.body.appendChild(el('div','shead','Device'));
    row(I.disp,'Display','Brightness, wallpaper, sleep');
    row(I.sound,'Sound &amp; notification','Media volume, ringtone');
    row(I.apps,'Apps','Installed and downloaded');
    row(I.storage,'Storage &amp; memory','22.4 GB used of 32 GB');
    row(I.batt,'Battery','82%, about 15 hours left');
    s.body.appendChild(el('div','shead','Personal'));
    row(I.shield,'Security','Screen lock, encryption');
    row(I.acct,'Accounts','Google, one account');
    row(I.lang,'Language &amp; input','English (India)');
    s.body.appendChild(el('div','shead','System'));
    var ab=row(I.info,'About phone','Android 7.0');
    ab.onclick=function(){snd('tick');about();};

    function about(){
      s.body.innerHTML='';
      var bk=el('div','srow');
      bk.append(el('div','sic',I.back));
      bk.append(el('div','stx','About phone'));
      bk.onclick=function(){snd('tick');openApp('settings');};
      s.body.appendChild(bk);
      [['Model','Nexus 5X'],['Android version','7.0 Nougat'],['Museum build','Built from the poster, not from a phone']].forEach(function(r){
        var d=el('div','srow');
        d.append(el('div','stx',r[0]+'<div class="ssub">'+r[1]+'</div>'));
        d.onclick=function(){snd('tick');toast(r[0]+': '+r[1]);};
        s.body.appendChild(d);
      });
    }
    back=function(){ if(drawer.classList.contains('on')){drawer.classList.remove('on');scrim.classList.remove('on');return;} show('home'); };
  }

  /* ---------- Messages, with the Nougat quick reply ---------- */
  function messaging(b){
    $('at').style.display='none'; $('ab').style.top='34px';
    var s=shell(b,{blue:true});
    var THREADS=[['Rafi','I can do after 6, does that work?','10:04','#1e88e5'],
                 ['Mom','Come by 1, I made your favourite','9:30','#43a047'],
                 ['Pizza House','Order #4821 left the kitchen','8:08','#e53935']];
    function list(){
      s.bar.innerHTML=''; s.bar.classList.add('blue');
      s.bar.append(act(I.menu,function(){toast('Conversations');},'Menu'));
      s.bar.append(el('div','ti','Messages'),act(I.search,function(){toast(t('search'));},'Search'));
      s.body.innerHTML='';
      THREADS.forEach(function(t){
        var r=el('div','mrow');
        var av=el('div','mav',t[0][0]); av.style.background=t[3];
        r.append(av,el('div','mmid','<div class="mnm">'+t[0]+'</div><div class="msn">'+t[1]+'</div>'),el('div','mtm',t[2]));
        r.onclick=function(){snd('tick');thread(t);};
        s.body.appendChild(r);
      });
    }
    function thread(t){
      s.bar.innerHTML='';
      s.bar.append(act(I.back,list,'Back'),el('div','ti',t[0]),act(I.phone,function(){toast('Calling '+t[0]);},'Call'));
      s.body.innerHTML=''; s.body.style.overflow='hidden';
      var w=el('div','ng'); w.style.position='absolute'; w.style.inset='0';
      var conv=el('div','conv');
      conv.append(el('div','bub',t[1]));
      var qr=el('div','qr');
      var inp=el('input'); inp.placeholder='Quick reply';
      var sb=el('button','snd','Send');
      sb.onclick=function(){
        if(!inp.value.trim()){toast(t('na'));return;}
        snd('tick');
        var m=el('div','bub me'); m.textContent=inp.value;
        conv.appendChild(m); conv.scrollTop=conv.scrollHeight; inp.value=''; toast('Sent');
      };
      inp.onkeydown=function(e){if(e.key==='Enter')sb.click();};
      qr.append(inp,sb);
      var host=el('div','');
      host.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;background:#f1f3f4';
      host.append(conv,qr);
      s.root.appendChild(host);
      back=function(){host.remove();list();};
    }
    list();
    back=function(){show('home');};
  }

  B.now=now; B.settings=settings; B.messaging=messaging;
})();
