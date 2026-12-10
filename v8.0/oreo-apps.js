/* OS Rewind - Android 8.0 Oreo interiors, drawn from scratch.
   Every screen below is matched against the release's own screenshots, not from memory:
   - GSMArena, "Android 8.0 Oreo review: The little things", 04 September 2017,
     page 4 (gsmarena.com/android_80_oreo-review-1653p4.php), screenshots 19, 20, 22 and 23:
       * Reorganized Settings: blue "Settings" app bar with a search button, a grey "Suggestions"
         band with the chevron and "On-body detection", then a plain white list of two-line rows.
         The row icons are single-colour grey glyphs on the list itself - no coloured or filled
         circles anywhere. Rows run Network & Internet, Connected devices, Apps & notifications,
         Battery ("86% - about 20 hrs left"), Display, Sound, Storage ("38% used - 79.11 GB free"),
         Security & Location, Users & accounts, Accessibility, Google, System, Support.
         There is no version line or footer at the bottom of that list.
       * Battery: big light percentage with "About 20 hrs left" and the blue battery glyph,
         Last full charge / Screen usage since full charge, a blue "Power management" header with
         Battery saver, Battery percentage, Adaptive brightness and Sleep, then a blue
         "App usage since full charge (3h 7m ago)" header whose rows carry the app's own icon,
         a "Screen usage 25m" second line and the percentage on the right.
   - GSMArena, same review, page 3 (gsmarena.com/android_80_oreo-review-1653p3.php),
     screenshots 51 and 52: the per-app Notifications screen - blue "Notifications" app bar with
     back arrow and help, a grey band with the app icon and name, an "On" master row, an
     "Allow notification dot" row, then a blue "Categories" header and the individually
     toggleable categories with their "Make sound" / "Let the app decide" second lines.
   Interiors are hand-built markup. App icons in the usage list are this page's own poster-cut
   icons, not pasted screenshots. */
(function(){
  var el=function(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
  var MONO='Roboto, Arial, Helvetica, sans-serif';
  var GREY='#5f6368', INK='#212121', SUB='#757575', BLUE='#1a73e8', TOG='#4285f4',
      HAIR='#e0e0e0', BAND='#f2f2f2', WHITE='#fff';
  var SBH=34; /* the shell's status bar sits over the top of the app layer */

  /* back: the shell's own nav-bar back button, so the app bar matches it */
  function goBack(){
    var n=document.getElementById('nbBack');
    if(n){n.click();return;}
    if(typeof show==='function')show('home');
  }

  function icon(path,size,fill){
    size=size||24;
    return '<svg viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px;fill:'+(fill||GREY)+';display:block"><path d="'+path+'"/></svg>';
  }

  /* white app bar, blue title, optional back / help / overflow / search */
  function appbar(title,o){
    o=o||{};
    var left=o.back
      ? '<div class="ab" data-k="back" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+icon('M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',22,BLUE)+'</div>'
      : '<div style="width:10px"></div>';
    var right='';
    if(o.help)right+='<div class="ab" data-k="help" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+icon('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 16h-2v-2h2zm1.8-7.2-.9.9c-.7.7-.9 1.2-.9 2.3h-2v-.5c0-.9.4-1.7 1-2.3l1.2-1.2c.4-.4.6-.8.6-1.4a2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.6-1.2 2.2z',22,BLUE)+'</div>';
    if(o.overflow)right+='<div class="ab" data-k="more" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+icon('M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',20,BLUE)+'</div>';
    if(o.search)right+='<div class="ab" data-k="search" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+icon('M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',22,BLUE)+'</div>';
    var h=el('div',null,
      left+'<div style="flex:1;font:400 28px '+MONO+';color:'+BLUE+'">'+title+'</div>'+right);
    h.style.cssText='height:66px;display:flex;align-items:center;background:'+WHITE+
      ';box-shadow:0 1px 2px rgba(0,0,0,.18);position:relative;z-index:2;flex:0 0 auto';
    h.querySelectorAll('[data-k="back"]').forEach(function(x){x.onclick=function(){snd('tick');goBack();};});
    h.querySelectorAll('[data-k="help"]').forEach(function(x){x.onclick=function(){snd('tick');toast('Help');};});
    h.querySelectorAll('[data-k="more"]').forEach(function(x){x.onclick=function(){snd('tick');toast('More');};});
    h.querySelectorAll('[data-k="search"]').forEach(function(x){x.onclick=function(){snd('tick');toast('Search settings');};});
    return h;
  }

  /* the grey strip the source screenshots carry above the app bar:
     signal, wifi, battery, percentage and the clock, right aligned */
  function statusbar(time,pct){
    /* the captures put the whole cluster on the right, in this order:
       wifi, signal, percentage, battery, clock - and leave the left empty */
    var d=el('div',null,
      '<div style="position:absolute;right:18px;top:8px;display:flex;gap:5px;align-items:center">'+
        icon('M12 20.5 1.5 8.5a16 16 0 0 1 21 0z',17,'#3c4043')+
        icon('M2 20h20L12 4z',17,'#3c4043')+
        '<span style="font:400 15px '+MONO+';color:#3c4043">'+(pct||'61%')+'</span>'+
        icon('M8 5h8a1 1 0 0 1 1 1v15H7V6a1 1 0 0 1 1-1zm1 3v11h6V8zM10 2h4v3h-4z',15,'#3c4043')+
        '<span style="font:400 19px '+MONO+';color:#3c4043;margin-left:4px">'+(time||'15:46')+'</span>'+
      '</div>');
    d.style.cssText='position:relative;height:34px;background:#ededed;flex:0 0 auto';
    return d;
  }

  function frame(b,title,o){
    o=o||{};
    b.innerHTML='';
    b.style.cssText='display:flex;flex-direction:column;height:100%;box-sizing:border-box;'+
      'background:'+WHITE+';font-family:'+MONO+';overflow:hidden';
    b.appendChild(statusbar(o.time,o.pct));
    b.appendChild(appbar(title,o));
    var body=el('div',null,'');
    body.style.cssText='flex:1;overflow-y:auto;background:'+WHITE;
    b.appendChild(body);
    return body;
  }

  /* plain Settings row: single-colour grey glyph, two lines, no chevron */
  function srow(path,title,sub,onclick){
    var r=el('div',null,
      '<div style="width:36px;flex:0 0 auto;margin:0 22px 0 18px">'+icon(path,36,GREY)+'</div>'+
      '<div style="flex:1;min-width:0;padding:12px 0">'+
        '<div style="font:400 26px '+MONO+';color:'+INK+';line-height:1.25">'+title+'</div>'+
        (sub?'<div style="font:400 20px '+MONO+';color:'+SUB+';line-height:1.3;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+sub+'</div>':'')+
      '</div>');
    r.style.cssText='display:flex;align-items:center;min-height:98px;background:'+WHITE+';cursor:pointer';
    if(onclick)r.onclick=function(){snd('tick');onclick();};
    return r;
  }

  function header(txt,top){
    var d=el('div',null,txt);
    d.style.cssText='padding:'+(top||24)+'px 20px 10px;font:400 23px '+MONO+';color:'+BLUE;
    return d;
  }

  /* row with a switch and the thin divider the source shows to its left */
  function trow(on,label,sub,onchange){
    var r=el('div',null,
      '<div style="flex:1;min-width:0;padding:12px 16px 12px 0">'+
        '<div style="font:400 24px '+MONO+';color:'+INK+';line-height:1.25">'+label+'</div>'+
        (sub?'<div style="font:400 20px '+MONO+';color:'+SUB+';line-height:1.35;margin-top:4px">'+sub+'</div>':'')+
      '</div>'+
      '<div style="width:1px;height:52px;background:#dadce0;margin-right:22px;flex:0 0 auto"></div>'+
      '<div class="tg" style="width:48px;height:26px;border-radius:13px;background:'+(on?TOG:'#dadce0')+';position:relative;flex:0 0 auto;transition:background .15s">'+
        '<div class="kn" style="position:absolute;top:3px;left:'+(on?'25':'3')+'px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:left .15s"></div></div>');
    r.style.cssText='display:flex;align-items:center;padding:12px 22px;min-height:116px;background:'+WHITE+';cursor:pointer';
    r.onclick=function(){
      snd('tick');
      var t=r.querySelector('.tg'),k=r.querySelector('.kn');
      var was=t.style.background===TOG||t.style.background==='rgb(66, 133, 244)';
      t.style.background=was?'#dadce0':TOG; k.style.left=was?'3px':'25px';
      if(onchange)onchange(!was);
    };
    return r;
  }

  /* ---------- Settings: the reorganized Oreo top level ---------- */
  function settings(b){
    var body=frame(b,'Settings',{search:true,time:'15:46'});
    var band=el('div',null,'');
    band.style.cssText='background:'+BAND+';padding:2px 0 4px';
    var head=el('div',null,
      '<div style="width:32px;display:flex;justify-content:center">'+icon('M12 8l-6 6h12z',24,INK)+'</div>'+
      '<div style="flex:1;font:400 20px '+MONO+';color:'+BLUE+'">Suggestions</div>');
    head.style.cssText='display:flex;align-items:center;height:52px;padding:0 20px 0 14px';
    band.appendChild(head);
    var sug=srow('M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7',
      'On-body detection','Keep your device unlocked while it\u2019s on you',function(){toast('On-body detection');});
    sug.querySelector('svg').style.fill=BLUE;
    sug.style.background=BAND;
    band.appendChild(sug);
    body.appendChild(band);
    var items=[
      ['M12 21 2 9.5a15.5 15.5 0 0 1 20 0z','Network & Internet','Wi-Fi, mobile, data usage, hotspot',function(){toast('Network & Internet');}],
      ['M3 5h18v11H3zm0 13h6v2H3zm8 0h10v2H11z','Connected devices','Bluetooth, Cast, NFC',function(){toast('Connected devices');}],
      ['M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z','Apps & notifications','Permissions, default apps',function(){B.notifch(b);}],
      ['M8 5h8a1 1 0 0 1 1 1v15H7V6a1 1 0 0 1 1-1zm1 3v11h6V8zM10 2h4v3h-4z','Battery','61% - about 20 hrs left',function(){B.battery(b);}],
      ['M4 5h16v11H4zm0 13h16v2H4z','Display','Wallpaper, sleep, font size',function(){toast('Display');}],
      ['M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z','Sound','Volume, vibration, Do Not Disturb',function(){toast('Sound');}],
      ['M4 6h16v5H4zm0 7h16v5H4zM7 8h2v1H7zm0 7h2v1H7z','Storage','38% used - 79.11 GB free',function(){toast('Storage');}],
      ['M17 9V7a5 5 0 0 0-10 0v2H5v12h14V9zm-8-2a3 3 0 0 1 6 0v2H9z','Security & Location','Play Protect, screen lock, fingerprint',function(){toast('Security & Location');}],
      ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z','Users & accounts','Current user: Vlad',function(){toast('Users & accounts');}],
      ['M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm9 5-6 1.5V22h-2v-6h-2v6H9V8.5L3 7V5l6 1.5h6L21 5z','Accessibility','Screen readers, display, interaction controls',function(){toast('Accessibility');}],
      ['M12 11v2h5.5c-.2 1.3-1.5 3.8-5.5 3.8A5.8 5.8 0 1 1 16 7.4l1.5-1.5A8 8 0 1 0 20 12c0-.3 0-.7-.1-1z','Google','Services & preferences',function(){toast('Google');}],
      ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z','System','Languages, time, backup, updates',function(){toast('System');}],
      ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 16h-2v-2h2zm1.8-7.2-.9.9c-.7.7-.9 1.2-.9 2.3h-2v-.5c0-.9.4-1.7 1-2.3l1.2-1.2c.4-.4.6-.8.6-1.4a2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.6-1.2 2.2z','Support','Help articles, phone & chat support',function(){toast('Support');}]
    ];
    items.forEach(function(it){body.appendChild(srow(it[0],it[1],it[2],it[3]));});
  }
  B.settings=settings;

  /* ---------- Battery: the new glanceable menu ---------- */
  function battery(b){
    var body=frame(b,'Battery',{back:true,help:true,overflow:true,time:'15:48'});
    var hero=el('div',null,
      '<div style="flex:1">'+
        '<div style="font:300 53px '+MONO+';color:'+GREY+';line-height:1.1">61<span style="font-size:28px">%</span></div>'+
        '<div style="font:400 21px '+MONO+';color:'+GREY+';margin-top:12px">About 20 hrs left</div>'+
      '</div>'+
      '<div style="width:72px;flex:0 0 auto">'+
        '<svg viewBox="0 0 44 62" style="width:72px;height:102px">'+
          '<rect x="15" y="0" width="14" height="4" fill="#9db8e8"/>'+
          '<rect x="2" y="4" width="40" height="58" fill="#a8c7fa"/>'+
          '<rect x="2" y="16" width="40" height="46" fill="#4285f4"/>'+
        '</svg></div>');
    hero.style.cssText='display:flex;align-items:center;padding:20px 24px 24px 20px;background:#f5f5f5';
    body.appendChild(hero);
    var lf=el('div',null,
      '<div style="display:flex;justify-content:space-between;padding:20px 22px;font:400 24px '+MONO+';color:'+INK+'"><span>Last full charge</span><span style="color:'+SUB+'">3h 7m ago</span></div>'+
      '<div style="display:flex;justify-content:space-between;padding:0 22px 20px;font:400 24px '+MONO+';color:'+INK+'"><span>Screen usage since full charge</span><span style="color:'+SUB+'">1h 18m</span></div>');
    lf.style.cssText='background:'+WHITE+';border-bottom:1px solid '+HAIR;
    body.appendChild(lf);
    body.appendChild(header('Power management'));
    body.appendChild(trow(false,'Battery saver','Off / Never turn on automatically'));
    body.appendChild(trow(true,'Battery percentage','Show battery percentage in status bar'));
    body.appendChild(trow(true,'Adaptive brightness','Optimize brightness level for available light'));
    body.appendChild(trow(false,'Sleep','After 1 minute of inactivity'));
    body.appendChild(header('App usage since full charge (3h 7m ago)',20));
    [['chrome','Chrome','Screen usage 25m','24%'],['messaging','Messages','Screen usage 12m','18%'],
     ['playstore','Play Store','Screen usage 8m','11%'],['photos','Photos','Screen usage 5m','7%'],
     ['gmail','Gmail','Screen usage 4m','4%']].forEach(function(a){
      var r=el('div',null,
        '<img src="assets/icons/'+a[0]+'.png" alt="" style="width:44px;height:44px;border-radius:22px;margin-right:22px;flex:0 0 auto">'+
        '<div style="flex:1;min-width:0;padding:8px 0">'+
          '<div style="font:400 24px '+MONO+';color:'+INK+'">'+a[1]+'</div>'+
          '<div style="font:400 20px '+MONO+';color:'+SUB+';margin-top:2px">'+a[2]+'</div>'+
        '</div>'+
        '<div style="font:400 21px '+MONO+';color:'+SUB+'">'+a[3]+'</div>');
      r.style.cssText='display:flex;align-items:center;padding:10px 20px;min-height:88px;background:'+WHITE+';cursor:pointer';
      r.onclick=function(){snd('tick');toast(a[1]+' usage');};
      body.appendChild(r);
    });
    var more=el('div',null,'Show full device usage');
    more.style.cssText='padding:22px 22px 28px;font:500 23px '+MONO+';color:'+BLUE+';cursor:pointer';
    more.onclick=function(){snd('tick');toast('Show full device usage');};
    body.appendChild(more);
  }
  B.battery=battery;

  /* ---------- Notification channels: Oreo's per-app categories ---------- */
  function notifch(b){
    var body=frame(b,'Notifications',{back:true,help:true,time:'16:50'});
    var band=el('div',null,
      '<img src="assets/icons/messaging.png" alt="" style="width:62px;height:62px;border-radius:31px;margin-right:26px">'+
      '<div style="font:400 26px '+MONO+';color:'+INK+'">Messages</div>');
    band.style.cssText='display:flex;align-items:center;padding:18px 20px;background:'+BAND;
    body.appendChild(band);
    var on=trow(true,'On','',function(v){toast(v?'Notifications on':'Notifications off');});
    on.style.background=BAND;
    on.querySelector('div').style.font='400 26px '+MONO;
    body.appendChild(on);
    body.appendChild(trow(true,'Allow notification dot',''));
    body.appendChild(header('Categories',22));
    [['Uncategorized','Let the app decide'],['Chat suggestions','Make sound'],
     ['Contact updates','Make sound'],['Messages','Make sound and pop on screen']].forEach(function(c){
      body.appendChild(trow(true,c[0],c[1]));
    });
  }
  B.notifch=notifch;

  /* ---------- Play Store: light interior so the poster's store tiles open something ---------- */
  function play(b){
    var body=frame(b,'Google Play',{search:true,time:'15:46'}); /* not sourced: a light filler screen */
    var tabs=el('div',null,
      '<div style="flex:1;text-align:center;font:500 13px '+MONO+';color:#01875f;padding-bottom:10px;border-bottom:2px solid #01875f">APPS &amp; GAMES</div>'+
      '<div style="flex:1;text-align:center;font:500 13px '+MONO+';color:'+SUB+';padding-bottom:10px">MOVIES &amp; TV</div>'+
      '<div style="flex:1;text-align:center;font:500 13px '+MONO+';color:'+SUB+';padding-bottom:10px">BOOKS</div>');
    tabs.style.cssText='display:flex;padding:12px 8px 0;background:'+WHITE+';border-bottom:1px solid '+HAIR;
    body.appendChild(tabs);
    body.appendChild(header('Recommended for you'));
    [['chrome','Chrome','Google LLC \u00b7 Everyone','4.2'],['photos','Photos','Google LLC \u00b7 Everyone','4.4'],
     ['maps','Maps','Google LLC \u00b7 Everyone','4.3'],['youtube','YouTube','Google LLC \u00b7 Teen','4.1']].forEach(function(a){
      var r=el('div',null,
        '<img src="assets/icons/'+a[0]+'.png" alt="" style="width:38px;height:38px;border-radius:19px;margin-right:14px;flex:0 0 auto">'+
        '<div style="flex:1;min-width:0;padding:5px 0">'+
          '<div style="font:400 15px '+MONO+';color:'+INK+'">'+a[1]+'</div>'+
          '<div style="font:400 12px '+MONO+';color:'+SUB+';margin-top:1px">'+a[2]+'</div>'+
        '</div>'+
        '<div style="font:400 13px '+MONO+';color:'+SUB+'">'+a[3]+' \u2605</div>');
      r.style.cssText='display:flex;align-items:center;padding:8px 16px;min-height:60px;background:'+WHITE+';cursor:pointer';
      r.onclick=function(){snd('tick');toast(a[1]);};
      body.appendChild(r);
    });
  }
  B.play=play;
  B.chrome=function(b){B.browser(b);};
})();
