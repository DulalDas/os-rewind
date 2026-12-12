/* OS Rewind - Android 6.0 Marshmallow extras: Facebook, WhatsApp, Play Games, plus the
   three signature interiors for this release (Play Store 6.0, Settings, Chrome 46).
   Sources: real Nexus 6P screenshots on Android 6.0 from Android Police -
   "Nexus 6P review" (2015-10-26) shots Screenshot_20151020-205909.png (Settings > Use details),
   Screenshot_20151024-193049.png (Settings > App info), and the browser shot of
   browser.primatelabs.com (Chrome toolbar); "Play Store 6.0" (2015-11-19) shot
   screenshot_2015-10-16-01-52-50.png (category screen).
   Drawn from scratch; no proprietary art. */
(function(){
  function bar(b,title,col,acts){
    b.innerHTML='';
    const h=document.createElement('div');
    h.style.cssText='height:56px;display:flex;align-items:center;padding:0 14px;background:'+col+';color:#fff;box-shadow:0 2px 4px rgba(0,0,0,.18);flex:0 0 auto';
    const t=document.createElement('div'); t.textContent=title; t.style.cssText='font-size:20px;font-weight:500;flex:1';
    h.appendChild(t);
    (acts||[]).forEach(function(a){const d=document.createElement('div');d.textContent=a.t;d.style.cssText='padding:0 8px;font-size:20px;cursor:pointer';d.onclick=a.f;h.appendChild(d);});
    b.appendChild(h);
    const body=document.createElement('div');
    body.style.cssText='flex:1;min-height:0;overflow-y:auto;background:#fff';
    b.appendChild(body);
    b.style.display='flex'; b.style.flexDirection='column'; b.style.height='100%'; b.style.overflow='hidden';
    return body;
  }
  function av(txt,col){
    const d=document.createElement('div'); d.textContent=txt;
    d.style.cssText='width:40px;height:40px;border-radius:50%;background:'+col+';color:#fff;display:flex;align-items:center;justify-content:center;font:500 15px Roboto,Arial;flex:0 0 auto';
    return d;
  }
  function fb(b){
    const body=bar(b,'Facebook','#3b5998',[{t:'\u2315',f:function(){toast('Search Facebook');}}]);
    const posts=[
      ['Priya Sharma','#c2185b','Finally got the Nexus 5X. The camera is a big step up from last year.','12 min'],
      ['Dulal Das','#1565c0','Weekend ride to the hills, the new Doze mode kept the battery alive all day.','1 hr'],
      ['Tech Daily','#00897b','Android 6.0 starts rolling out today with granular app permissions.','3 hrs']
    ];
    posts.forEach(function(p){
      const c=document.createElement('div');
      c.style.cssText='padding:12px 14px;border-bottom:8px solid #eef0f3';
      const top=document.createElement('div');
      top.style.cssText='display:flex;align-items:center;gap:10px';
      top.appendChild(av(p[0].split(' ').map(function(w){return w[0];}).join(''),p[1]));
      const nmWrap=document.createElement('div');
      nmWrap.innerHTML='<div style="font-size:15px;color:#1c1e21;font-weight:500">'+p[0]+'</div><div style="font-size:12px;color:#8d949e">'+p[3]+'</div>';
      top.appendChild(nmWrap);
      c.appendChild(top);
      const txt=document.createElement('div'); txt.textContent=p[2];
      txt.style.cssText='font-size:14px;color:#1c1e21;margin-top:10px;line-height:1.4';
      c.appendChild(txt);
      const acts=document.createElement('div');
      acts.style.cssText='display:flex;gap:26px;margin-top:12px;font-size:13px;color:#6b7278';
      ['Like','Comment','Share'].forEach(function(n){
        const a=document.createElement('div'); a.textContent=n; a.style.cssText='cursor:pointer';
        a.onclick=function(){snd('tick');toast(n+' \u00b7 '+p[0]);};
        acts.appendChild(a);
      });
      c.appendChild(acts);
      body.appendChild(c);
    });
  }
  function wa(b){
    const chats=[
      ['Priya','#43a047','See you at 7 then','10:42 AM','2'],
      ['Dulal Das','#1565c0','Sent the photos','9:58 AM',''],
      ['Family','#00897b','Mummy: call me when free','Yesterday','5'],
      ['Dexter','#5e35b1','Ok noted','Yesterday',''],
      ['Office group','#546e7a','Ravi: meeting moved to 4','Monday','']
    ];
    const body=bar(b,'WhatsApp','#075e54',[{t:'\u22ee',f:function(){toast('New group \u00b7 Settings');}}]);
    chats.forEach(function(c){
      const r=document.createElement('div');
      r.style.cssText='display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid #eee;cursor:pointer';
      r.appendChild(av(c[0][0],c[1]));
      const mid=document.createElement('div'); mid.style.cssText='flex:1;min-width:0';
      mid.innerHTML='<div style="font-size:16px;color:#111">'+c[0]+'</div><div style="font-size:13px;color:#8d949e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+c[2]+'</div>';
      r.appendChild(mid);
      const right=document.createElement('div'); right.style.cssText='text-align:right';
      right.innerHTML='<div style="font-size:12px;color:#8d949e">'+c[3]+'</div>'+(c[4]?'<div style="margin-top:5px;display:inline-block;min-width:20px;padding:1px 6px;border-radius:10px;background:#25d366;color:#fff;font-size:12px">'+c[4]+'</div>':'');
      r.appendChild(right);
      r.onclick=function(){snd('tick');toast('Chat with '+c[0]);};
      body.appendChild(r);
    });
  }
  function games(b){
    const body=bar(b,'Play Games','#0f9d58',[{t:'\u2315',f:function(){toast('Search games');}}]);
    const head=document.createElement('div');
    head.style.cssText='display:flex;align-items:center;gap:14px;padding:18px 16px;background:#e8f5e9';
    head.appendChild(av('DD','#0f9d58'));
    head.innerHTML='<div style="flex:1"><div style="font-size:18px;color:#1b5e20">Dulal Das</div><div style="font-size:13px;color:#4caf50">Level 12 \u00b7 3,480 XP</div></div>';
    head.insertBefore(av('DD','#0f9d58'),head.firstChild);
    body.appendChild(head);
    [['Hill Climb Racing','#f4511e',72],['Shadow Fight','#5e35b1',45],['Candy Crush','#d81b60',90]].forEach(function(g){
      const r=document.createElement('div');
      r.style.cssText='padding:14px 16px;border-bottom:1px solid #eee;cursor:pointer';
      r.innerHTML='<div style="font-size:15px;color:#212121">'+g[0]+'</div>'+
        '<div style="margin-top:8px;height:8px;background:#e0e0e0;border-radius:4px"><div style="height:8px;width:'+g[2]+'%;background:'+g[1]+';border-radius:4px"></div></div>'+
        '<div style="font-size:12px;color:#8d949e;margin-top:6px">'+g[2]+'% of achievements</div>';
      r.onclick=function(){snd('tick');toast(g[0]);};
      body.appendChild(r);
    });
  }
  B.facebook=fb; B.whatsapp=wa; B.games=games;
  ['facebook','whatsapp','games'].forEach(function(id){
    const base=B[id];
    B[id]=function(b){
      $('at').style.display='none'; $('ab').style.top='34px';
      back=function(){ $('at').style.display=''; $('ab').style.top='90px'; show('home'); };
      base(b);
    };
  });
})();

/* Android 6.0 Marshmallow signature apps - Play Store 6.0, Settings, Chrome 46 */
(function(){
  var TEAL='#00897b';
  function svg(d,sz,fill){return '<svg viewBox="0 0 24 24" style="width:'+sz+'px;height:'+sz+'px;fill:'+fill+'"><path d="'+d+'"/></svg>';}
  var P={
    backW:'M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',
    backD:'M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',
    search:'M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',
    dots:'M12 8a2 2 0 1 0-2-2 2 2 0 0 0 2 2zm0 2a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm0 6a2 2 0 1 0 2 2 2 2 0 0 0-2-2z',
    refresh:'M17.65 6.35A8 8 0 1 0 20 12h-2a6 6 0 1 1-1.76-4.24L13 11h7V4z',
    gear:'M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3H11l-.3 2.6a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 11a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.3-2.6a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.4zM13 15.5A3.5 3.5 0 1 1 16.5 12 3.5 3.5 0 0 1 13 15.5z',
    bag:'M9 6a3 3 0 0 1 6 0h-1.6a1.4 1.4 0 0 0-2.8 0zm-4 2h14l-1.3 12H6.3zM10 9.5l4.6 3-4.6 3z',
    ticket:'M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zm7 1v8h2V8z',
    cart:'M7 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm10 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2zM3 3h2l3.2 9h9.4l2-6H6.6',
    person:'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3 0-9 1.5-9 4.5V21h18v-2.5c0-3-6-4.5-9-4.5z',
    watch:'M9 1h6v3H9zm0 19h6v3H9zM7 5h10v14H7zm2 2v10h6V7z',
    book:'M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zm2 2v11h8V7z',
    chart:'M4 20h3v-7H4zm6 0h3V6h-3zm6 0h3v-11h-3z',
    chat:'M4 4h16v12H8l-4 4z',
    mail:'M3 6h18v12H3zm9 7 7-4.5V6l-7 4.5L5 6v2.5z',
    grad:'M12 4 2 9l10 5 10-5zM6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5l-6 3z',
    star:'M12 17.3l-6.2 3.7 1.6-7-5.4-4.7 7.1-.6L12 2l2.9 6.7 7.1.6-5.4 4.7 1.6 7z',
    money:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-1.2a3 3 0 0 1-2.4-2.4h2a1.1 1.1 0 0 0 1.2 1c.7 0 1-.3 1-.8s-.4-.7-1.5-1c-1.4-.3-2.6-.8-2.6-2.3a2.6 2.6 0 0 1 2.3-2.5V6h2v1.8a2.9 2.9 0 0 1 2.3 2.3h-2a1 1 0 0 0-1.1-.9c-.6 0-.9.3-.9.7s.5.6 1.6.9c1.4.3 2.5.9 2.5 2.4a2.7 2.7 0 0 1-2.4 2.5z',
    game:'M7 7h10a5 5 0 0 1 5 5 5 5 0 0 1-5 5H7a5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 3v2H5v2h2v2h2v-2h2v-2H9v-2zm9 2a1.3 1.3 0 1 0 1.3 1.3A1.3 1.3 0 0 0 16 12z',
    heart:'M12 21s-8-4.7-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.3-8 10-8 10z',
    home:'M12 3 2 12h3v9h6v-6h2v6h6v-9h3z',
    wifi:'M12 21l3-4a4 4 0 0 0-6 0zm0-8a8 8 0 0 1 5.7 2.4l2-2.5A11 11 0 0 0 12 10a11 11 0 0 0-7.7 2.9l2 2.5A8 8 0 0 1 12 13z',
    bt:'M17.7 7.7 12 2h-1v7.6L6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l4.6-4.6V22h1l5.7-5.7L13.4 12z',
    data:'M3 20h18v-2H3zm2-4h3V9H5zm5 0h3V4h-3zm5 0h3v-8h-3z',
    display:'M3 5h18v11H3zm2 2v7h14V7zm4 11h6v2H9z',
    bell:'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z',
    volume:'M5 9v6h4l5 5V4L9 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z',
    apps:'M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z',
    storage:'M4 5h16v4H4zm0 5h16v4H4zm0 5h16v4H4z',
    battery:'M2 8h16v8H2zm18 2v4h2v-4zM4 10v4h12v-4z',
    chip:'M8 2h2v2h4V2h2v2h2v2h2v2h-2v4h2v2h2v2h-2v2h-2v2h-2v-2h-4v2H8v-2H6v-2H4v-2h2v-4H4V9h2V7h2zm2 6v8h4V8z',
    pin:'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z',
    lock:'M6 10V8a6 6 0 0 1 12 0v2h1v12H5V10zm2 0h8V8a4 4 0 0 0-8 0z',
    user:'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3 0-9 1.5-9 4.5V21h18v-2.5c0-3-6-4.5-9-4.5z',
    g:'M12 11v2.5h5.9A6 6 0 1 1 12 6a5.9 5.9 0 0 1 4.1 1.6l1.8-1.8A8.5 8.5 0 1 0 12 20.5c4.9 0 8.1-3.4 8.1-8.2 0-.5 0-.9-.1-1.3z',
    lang:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.9 6h-2.5a13 13 0 0 0-1-2.6A8 8 0 0 1 18.9 8zM12 4.2A11 11 0 0 1 13.7 8h-3.4A11 11 0 0 1 12 4.2zM4.3 14A8 8 0 0 1 4 12a8 8 0 0 1 .3-2h2.9a16 16 0 0 0 0 4zm.8 2h2.5a13 13 0 0 0 1 2.6A8 8 0 0 1 5.1 16zm2.5-8H5.1a8 8 0 0 1 3.5-2.6A13 13 0 0 0 7.6 8zM12 19.8A11 11 0 0 1 10.3 16h3.4A11 11 0 0 1 12 19.8zm2.1-5.8H9.9a14 14 0 0 1 0-4h4.2a14 14 0 0 1 0 4zm.4 4.6a13 13 0 0 0 1-2.6h2.5a8 8 0 0 1-3.5 2.6zm1.3-4.6a16 16 0 0 0 0-4h2.9a8 8 0 0 1 0 4z',
    backup:'M12 3a9 9 0 0 0-9 9h3l4 4-4 4H3a9 9 0 1 0 9-17z',
    clock:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4V6h-2v7.4l5.2 3.1 1-1.7z',
    access:'M12 2a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18z',
    print:'M6 3h12v4H6zm-2 6h16v7h-3v5H7v-5H4zm5 5h6v4H9z',
    info:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z',
    arrowR:'M8.6 4.6 16 12l-7.4 7.4L7.2 18l6-6-6-6z'
  };
  function mk(tag,css,html){var d=document.createElement(tag);if(css)d.style.cssText=css;if(html!==undefined)d.innerHTML=html;return d;}
  function screen(b,bg){
    b.innerHTML='';
    b.style.cssText='display:flex;flex-direction:column;height:100%;overflow:hidden;background:'+(bg||'#fff')+';font-family:Roboto,Arial,sans-serif';
    return b;
  }
  function topbar(opt){
    var h=mk('div','flex:0 0 auto;height:52px;display:flex;align-items:center;gap:10px;padding:0 12px;background:'+opt.bg+';color:'+(opt.fg||'#fff'));
    if(opt.back){var a=mk('div','line-height:0;cursor:pointer',svg(P.backW,24,opt.fg||'#fff'));a.onclick=function(){snd('tick');opt.backFn();};h.appendChild(a);}
    if(opt.lead){h.appendChild(mk('div','line-height:0',opt.lead));}
    var t=mk('div','flex:1;font-size:'+(opt.size||'20px')+';font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis');t.textContent=opt.title;h.appendChild(t);
    (opt.acts||[]).forEach(function(x){var d=mk('div','line-height:0;cursor:pointer',x.h);d.onclick=function(){snd('tick');x.f();};h.appendChild(d);});
    return h;
  }
  function scrollable(bg){return mk('div','flex:1;min-height:0;overflow-y:auto;padding-bottom:12px;background:'+(bg||'#fff'));}

  /* ---------- Play Store 6.0 ---------- */
  var CATS=[
    ['Entertainment',P.ticket,'#00897b'],
    ['Shopping',P.cart,'#00897b'],
    ['Personalization',P.person,'#00897b'],
    ['Tools',P.gear,'#00897b']
  ];
  var ROWS=[
    ['Android Wear',P.watch],['Books & Reference',P.book],['Business',P.chart],
    ['Comics',P.chat],['Communication',P.mail],['Education',P.grad],
    ['Entertainment',P.ticket],['Family',P.star],['Finance',P.money],
    ['Games',P.game],['Health & Fitness',P.heart],['Lifestyle',P.home]
  ];
  var APPDATA={
    'Entertainment':[['Netflix','#b71c1c','4.3','Free'],['Spotify','#1db954','4.4','Free'],['Play Movies','#e53935','4.1','Free'],['Hotstar','#0d47a1','4.0','Free']],
    'Shopping':[['Amazon','#ff9900','4.2','Free'],['Flipkart','#2874f0','4.1','Free'],['Myntra','#ff3f6c','4.0','Free'],['eBay','#1565c0','4.1','Free']],
    'Personalization':[['Nova Launcher','#00bcd4','4.5','Free'],['Zedge','#00897b','4.3','Free'],['KWGT','#5e35b1','4.2','Free'],['Wallpapers','#43a047','4.0','Free']],
    'Tools':[['Files','#4285f4','4.4','Free'],['Clean Master','#ffa000','4.1','Free'],['Speedtest','#0f9d58','4.5','Free'],['Adobe Scan','#d32f2f','4.2','Free']]
  };
  function appList(b,cat){
    screen(b,'#eceff1');
    b.appendChild(topbar({bg:'#0f9d58',title:cat,back:1,backFn:function(){playStore(b);}}));
    var body=scrollable('#fff');
    (APPDATA[cat]||APPDATA['Entertainment']).forEach(function(x,i){
      var r=mk('div','display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid #e0e0e0;cursor:pointer');
      var ic=mk('div','width:46px;height:46px;border-radius:8px;background:'+x[1]+';color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:500',x[0][0]);
      var mid=mk('div','flex:1;min-width:0');
      mid.innerHTML='<div style="font-size:16px;color:#212121">'+x[0]+'</div>'+
        '<div style="font-size:13px;color:#757575;margin-top:3px">'+x[2]+' \u2605 \u00b7 '+x[3]+'</div>';
      var btn=mk('div','font-size:13px;font-weight:500;color:#0f9d58;letter-spacing:.4px','INSTALL');
      r.append(ic,mid,btn);
      r.onclick=function(){snd('tick');toast(x[0]+' \u00b7 '+x[2]+' \u2605');};
      body.appendChild(r);
    });
    b.appendChild(body);
  }
  function playStore(b){
    screen(b,'#eceff1');
    b.appendChild(topbar({bg:'#0f9d58',title:'Google Play',size:'20px',
      lead:svg(P.bag,24,'#fff'),
      acts:[{h:svg(P.search,22,'#fff'),f:function(){toast('Search Play');}},{h:svg(P.dots,22,'#fff'),f:function(){toast('Play menu');}}]}));
    var body=scrollable('#eceff1');
    var row=mk('div','display:flex;gap:16px;padding:16px 16px 10px;overflow:hidden');
    CATS.forEach(function(c){
      var w=mk('div','display:flex;flex-direction:column;align-items:center;gap:8px;width:78px;flex:0 0 auto;cursor:pointer');
      var ring=mk('div','width:64px;height:64px;border-radius:50%;background:'+c[2]+';border:3px solid #fff;box-shadow:0 1px 2px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center',svg(c[1],30,'#fff'));
      var lb=mk('div','font-size:12.5px;color:#212121;text-align:center;line-height:1.2');lb.textContent=c[0];
      w.append(ring,lb);
      w.onclick=function(){snd('tick');appList(b,c[0]);};
      row.appendChild(w);
    });
    body.appendChild(row);
    var card=mk('div','background:#fff;margin-top:6px;border-top:1px solid #e0e0e0');
    card.appendChild(mk('div','font-size:18px;color:#212121;padding:16px 16px 8px','All categories'));
    ROWS.forEach(function(r0){
      var r=mk('div','display:flex;align-items:center;gap:16px;padding:13px 16px;border-bottom:1px solid #eeeeee;cursor:pointer');
      var ic=mk('div','width:34px;height:34px;border-radius:50%;background:#00897b;display:flex;align-items:center;justify-content:center',svg(r0[1],18,'#fff'));
      var lb=mk('div','flex:1;font-size:16px;color:#212121');lb.textContent=r0[0];
      r.append(ic,lb,mk('div','line-height:0;opacity:.45',svg(P.arrowR,16,'#000')));
      r.onclick=function(){snd('tick');appList(b,APPDATA[r0[0]]?r0[0]:'Entertainment');};
      card.appendChild(r);
    });
    body.appendChild(card);
    b.appendChild(body);
  }

  /* ---------- Settings 6.0 ---------- */
  var SECTIONS=[
    ['WIRELESS & NETWORKS',[
      ['Wi-Fi','#26a69a',P.wifi,'HOME-5G'],
      ['Bluetooth','#5c6bc0',P.bt,'On'],
      ['Data usage','#26a69a',P.data,'1.2 GB used']
    ]],
    ['DEVICE',[
      ['Display','#26a69a',P.display,'Adaptive brightness'],
      ['Notifications','#5c6bc0',P.bell,'On for all apps'],
      ['Sound & notification','#5c6bc0',P.volume,''],
      ['Apps','#26a69a',P.apps,''],
      ['Storage & USB','#26a69a',P.storage,'9.1 GB free'],
      ['Battery','#43a047',P.battery,'81%, not charging'],
      ['Memory','#5c6bc0',P.chip,'']
    ]],
    ['PERSONAL',[
      ['Location','#26a69a',P.pin,'High accuracy'],
      ['Security','#26a69a',P.lock,''],
      ['Accounts','#5c6bc0',P.user,''],
      ['Google','#4285f4',P.g,''],
      ['Language & input','#26a69a',P.lang,'English (India)'],
      ['Backup & reset','#5c6bc0',P.backup,'']
    ]],
    ['SYSTEM',[
      ['Date & time','#5c6bc0',P.clock,''],
      ['Accessibility','#26a69a',P.access,''],
      ['Printing','#5c6bc0',P.print,''],
      ['About phone','#5c6bc0',P.info,'Android 6.0']
    ]]
  ];
  function useDetails(b,item){
    screen(b,'#fff');
    b.appendChild(topbar({bg:'#37474f',title:'Use details',back:1,backFn:function(){settingsRoot(b);},
      acts:[{h:svg(P.refresh,22,'#fff'),f:function(){toast('Refreshed');}},{h:svg(P.dots,22,'#fff'),f:function(){toast('More options');}}]}));
    var sub=mk('div','flex:0 0 auto;height:56px;display:flex;align-items:center;gap:14px;padding:0 16px;background:#455a64;color:#fff');
    sub.appendChild(mk('div','line-height:0',svg(P.gear,28,'#fff')));
    var st=mk('div','font-size:20px;font-weight:500');st.textContent=item;sub.appendChild(st);
    b.appendChild(sub);
    var body=scrollable('#fff');
    body.style.padding='14px 16px 0';
    body.appendChild(mk('div','font-size:15px;color:#00897b;margin-bottom:4px','Adjust power use'));
    body.appendChild(mk('div','font-size:15px;color:#212121;line-height:1.35','Reduce the screen brightness and/or screen timeout'));
    body.appendChild(mk('div','font-size:15px;color:#00897b;margin:18px 0 8px','Use details'));
    [['Time on','3h 8m 48s'],['Computed power use','544 mAh']].forEach(function(r){
      var line=mk('div','display:flex;justify-content:space-between;font-size:15px;color:#212121;padding:4px 0');
      line.appendChild(mk('div','',r[0]));
      line.appendChild(mk('div','color:#424242',r[1]));
      body.appendChild(line);
    });
    b.appendChild(body);
    back=function(){settingsRoot(b);};
  }
  function settingsDetail(b,item,sub2){
    if(item==='Display'||item==='Battery'){useDetails(b,item);return;}
    screen(b,'#fafafa');
    b.appendChild(topbar({bg:'#fff',fg:'#212121',title:item,back:1,backFn:function(){settingsRoot(b);},acts:[{h:svg(P.search,22,'#5f6368'),f:function(){toast('Search settings');}}]}));
    var body=scrollable('#fafafa');
    var card=mk('div','background:#fff;margin-top:8px');
    var rows=item==='About phone'
      ? [['Model','OS Rewind Nexus 5X'],['Android version','6.0'],['Android security patch level','October 1, 2015'],['Baseband version','n/a'],['Kernel version','3.10.73'],['Build number','MRA58K']]
      : [[item+' switch','On'],[item+' preferences','Default'],[item+' advanced','']];
    rows.forEach(function(r){
      var line=mk('div','display:flex;justify-content:space-between;gap:14px;padding:15px 16px;border-bottom:1px solid #eeeeee;font-size:15px;color:#212121;cursor:pointer');
      line.appendChild(mk('div','',r[0]));
      line.appendChild(mk('div','color:#757575;text-align:right',r[1]));
      line.onclick=function(){snd('tick');toast(r[0]);};
      card.appendChild(line);
    });
    body.appendChild(card);
    b.appendChild(body);
    back=function(){settingsRoot(b);};
  }
  function settingsRoot(b){
    screen(b,'#fafafa');
    b.appendChild(topbar({bg:'#fff',fg:'#212121',title:'Settings',back:0,acts:[{h:svg(P.search,22,'#5f6368'),f:function(){toast('Search settings');}}]}));
    var body=scrollable('#fafafa');
    SECTIONS.forEach(function(sec){
      body.appendChild(mk('div','font-size:12px;letter-spacing:.6px;color:#607d8b;font-weight:500;padding:16px 16px 8px',sec[0]));
      var card=mk('div','background:#fff');
      sec[1].forEach(function(r){
        var line=mk('div','display:flex;align-items:center;gap:16px;padding:13px 16px;border-bottom:1px solid #eeeeee;cursor:pointer');
        var ic=mk('div','width:30px;height:30px;border-radius:50%;background:'+r[1]+';display:flex;align-items:center;justify-content:center',svg(r[2],17,'#fff'));
        var mid=mk('div','flex:1;min-width:0');
        mid.innerHTML='<div style="font-size:16px;color:#212121">'+r[0]+'</div>'+
          (r[3]?'<div style="font-size:13px;color:#757575;margin-top:2px">'+r[3]+'</div>':'');
        line.append(ic,mid);
        line.onclick=function(){snd('tick');settingsDetail(b,r[0],r[3]);};
        card.appendChild(line);
      });
      body.appendChild(card);
    });
    b.appendChild(body);
    back=function(){$('at').style.display='';$('ab').style.top='90px';show('home');};
  }

  /* ---------- Chrome 46 ---------- */
  function chromeMenu(b,close){
    var m=mk('div','position:absolute;right:8px;top:54px;width:196px;background:#fff;border-radius:2px;box-shadow:0 4px 14px rgba(0,0,0,.3);z-index:20;padding:6px 0;font-size:14px;color:#212121');
    ['New tab','New incognito tab','Bookmarks','Recent tabs','History','Share\u2026','Settings','Help & feedback'].forEach(function(t){
      var it=mk('div','padding:11px 16px;cursor:pointer',t);
      it.onclick=function(e){e.stopPropagation();snd('tick');toast(t);close();};
      m.appendChild(it);
    });
    b.appendChild(m);
    return m;
  }
  function chrome46(b){
    screen(b,'#fff');
    b.style.position='relative';
    var tb=mk('div','flex:0 0 auto;height:52px;display:flex;align-items:center;gap:10px;padding:0 10px;background:#fff;border-bottom:1px solid #e0e0e0');
    var url=mk('div','flex:1;height:34px;border:1px solid #dadce0;border-radius:3px;display:flex;align-items:center;padding:0 10px;font-size:13px;color:#3c4043;cursor:text','android-developers.googleblog.com');
    url.onclick=function(){snd('tick');toast('Search or type URL');};
    var tabs=mk('div','width:22px;height:22px;border:2px solid #5f6368;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#5f6368;cursor:pointer','2');
    tabs.onclick=function(){snd('tick');toast('2 tabs');};
    var dots=mk('div','line-height:0;cursor:pointer',svg(P.dots,22,'#5f6368'));
    tb.append(url,tabs,dots);
    b.appendChild(tb);
    var prog=mk('div','flex:0 0 auto;height:2px;background:#1a73e8;width:38%');
    b.appendChild(prog);
    var body=scrollable('#fff');
    var site=mk('div','background:#455a64;color:#fff;font-size:13px;padding:10px 14px','Android Developers Blog');
    body.appendChild(site);
    var art=mk('div','padding:16px 14px 30px');
    art.innerHTML='<div style="font-size:20px;color:#202124;line-height:1.25">Android 6.0 Marshmallow is here</div>'+
      '<div style="font-size:12px;color:#5f6368;margin:6px 0 14px">Posted by the Android Team \u00b7 October 5, 2015</div>'+
      '<div style="font-size:13.5px;color:#3c4043;line-height:1.55">Marshmallow is rolling out to Nexus devices this week. The release focuses on two things people asked for: control over what apps can do with their data, and battery that lasts longer.</div>'+
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">App permissions</div>'+
      '<div style="font-size:13.5px;color:#3c4043;line-height:1.55">Apps now ask for permission the first time they need it, instead of all at once when you install them. You can change any of those answers later in Settings.</div>'+
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">Doze and App Standby</div>'+
      '<div style="font-size:13.5px;color:#3c4043;line-height:1.55">When the phone is sitting still and the screen is off, Doze puts background work on hold. In testing on a Nexus 5X this stretched standby time by roughly a third.</div>'+
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">Now on Tap</div>'+
      '<div style="font-size:13.5px;color:#3c4043;line-height:1.55">Hold the home button and Google reads the screen you are on to offer cards about what is in front of you.</div>';
    body.appendChild(art);
    b.appendChild(body);
    dots.onclick=function(e){
      e.stopPropagation(); snd('tick');
      var open=b.querySelector('div[data-cm]');
      if(open){open.remove();return;}
      var m=chromeMenu(b,function(){var x=b.querySelector('div[data-cm]');if(x)x.remove();});
      m.setAttribute('data-cm','1');
    };
    back=function(){$('at').style.display='';$('ab').style.top='90px';show('home');};
  }

  B.play=playStore; B.settings=settingsRoot; B.chrome=chrome46;
  ['play','settings','chrome'].forEach(function(id){
    var base=B[id];
    B[id]=function(b){
      $('at').style.display='none'; $('ab').style.top='34px'; $('ab').style.bottom='56px';
      back=function(){ $('at').style.display=''; $('ab').style.top='90px'; $('ab').style.bottom='0'; show('home'); };
      base(b);
    };
  });
})();
