/* OS Rewind - Android 9 Pie interiors.
   Three screens, each built from that release's own full-resolution captures and matched
   against them panel by panel. Nothing here is drawn from memory.

   Sources (GSMArena, "Android 9 Pie review", Pixel 2 XL, 1080x2160 PNG-quality JPGs):
     https://fdn.gsmarena.com/imgroot/reviews/18/android-9-pixel-2-xl-review/sshots/-1080/gsmarena_029.jpg
       * Settings (top level): white screen under a 34px status bar, a rounded search field
         (height 108px, radius 54px in the capture), then two-line rows on a 189px pitch.
         Row icons are filled 94px circles in the release's own colours, sampled from the
         capture: Network & internet #2094ee, Connected devices #71a334, Apps & notifications
         #ff7d0e, Battery #228a81, Display #ffb504, Sound #02b0af, Storage #c14de4,
         Security & location #129b57, Accounts #f25b8e. Row text starts at 190px, the circles
         at 47px. No dividers anywhere in the list.
     https://fdn.gsmarena.com/imgroot/reviews/18/android-9-pixel-2-xl-review/sshots/-1080/gsmarena_019.jpg
       * Do Not Disturb: light #f8f9fb app bar (back arrow, blue 20sp title, search, help),
         blue section headers "Behavior" / "Exceptions" / "Schedule" at 14sp medium, rows of a
         16sp title over a 14sp grey summary, one hairline #e8e8e8 divider between sections,
         and a blue "Turn on now" button.
     https://fdn.gsmarena.com/imgroot/reviews/18/android-9-pixel-2-xl-review/sshots/-1080/gsmarena_043.jpg
       * Battery Saver: same app bar, "Turn on automatically" with the blue switch, "At 15%"
         with its slider, the blue "Turn on now" button, then the round (i) note.

   Chrome is not taken from the Pixel 2 XL: the status bar glyphs are the poster's own pixels,
   cut to alpha sprites in assets/pie-chrome/ and used as masks, so they are painted in the
   app's own ink colour instead of carrying a foreign device's status bar with them.
   Every measurement above is in the capture's 1080px space and is multiplied by 0.4444 to
   reach this page's 480x968 canvas. */
(function(){
  var el=function(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
  var MONO='Roboto, Arial, Helvetica, sans-serif';
  var INK='#202124', SUB='#5f6368', BLUE='#1a73e8', HAIR='#e8e8e8', BARBG='#f8f9fb', WHITE='#fff';
  var LEFT=84;          /* content left edge, 190px in the capture */
  var ICONX=21, ICONSZ=42, ROWPITCH=84, ROW1CY=168;   /* Settings rows */

  function goHome(){
    if(document.getElementById('app'))document.getElementById('app').classList.remove('pieint');
    if(typeof show==='function')show('home');
  }
  function backTo(fn){
    var n=document.getElementById('nbBack');
    return function(){ snd('tick'); if(fn)fn(); else goHome(); };
  }

  function svg(path,size,fill){
    size=size||24;
    return '<svg viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px;fill:'+(fill||WHITE)+';display:block"><path d="'+path+'"/></svg>';
  }

  /* poster-cut status glyph, painted with the app's own ink through a mask */
  function pglyph(name,h,color,left){
    var w=Math.round(h*(name==='wifi'?29/25:name==='signal'?24/25:18/25));
    var d=el('img',null,'');
    d.src='assets/pie-chrome/'+name+'.png';
    d.alt='';
    d.style.cssText='position:absolute;left:'+left+'px;top:'+Math.round((34-h)/2)+'px;width:'+w+'px;height:'+h+'px;'+
      'filter:brightness(0) saturate(100%);opacity:'+((color===WHITE)?'1':'.9');
    return d;
  }

  /* the drawn status bar: the poster's own clock position and the poster's own glyph
     positions, on whatever colour the app screen sits on */
  function statusStrip(time,bg,ink){
    var d=el('div',null,'');
    d.style.cssText='position:relative;height:34px;flex:0 0 auto;background:'+(bg||WHITE);
    var t=el('div',null,time||'3:20');
    t.style.cssText='position:absolute;left:22px;top:0;height:34px;display:flex;align-items:center;'+
      'font:400 20px '+MONO+';color:'+(ink||INK)+';letter-spacing:0';
    d.appendChild(t);
    d.appendChild(pglyph('wifi',20,ink||INK,403));
    d.appendChild(pglyph('signal',20,ink||INK,425));
    d.appendChild(pglyph('battery',20,ink||INK,449));
    return d;
  }

  function appbar(title,o){
    o=o||{};
    var h=el('div',null,
      '<div data-k="back" style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:absolute;left:32px;top:17px">'+
        svg('M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',24,BLUE)+'</div>'+
      '<div style="position:absolute;left:88px;top:0;height:68px;display:flex;align-items:center;'+
        'font:400 24px '+MONO+';color:'+BLUE+'">'+title+'</div>'+
      '<div data-k="search" style="position:absolute;left:381px;top:19px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+
        svg('M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',24,BLUE)+'</div>'+
      '<div data-k="help" style="position:absolute;left:437px;top:19px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer">'+
        svg('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 16h-2v-2h2zm1.8-7.2-.9.9c-.7.7-.9 1.2-.9 2.3h-2v-.5c0-.9.4-1.7 1-2.3l1.2-1.2c.4-.4.6-.8.6-1.4a2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.6-1.2 2.2z',24,BLUE)+'</div>');
    h.style.cssText='position:relative;height:68px;flex:0 0 auto;background:'+BARBG+';'+
      'box-shadow:0 1px 0 rgba(0,0,0,.06)';
    h.querySelector('[data-k="back"]').onclick=function(){snd('tick');(o.onBack||goHome)();};
    h.querySelector('[data-k="search"]').onclick=function(){snd('tick');toast('Search settings');};
    h.querySelector('[data-k="help"]').onclick=function(){snd('tick');toast('Help');};
    return h;
  }

  function frame(b,title,o){
    o=o||{};
    b.innerHTML='';
    b.style.cssText='display:flex;flex-direction:column;height:100%;box-sizing:border-box;'+
      'background:'+(o.bg||WHITE)+';font-family:'+MONO+';overflow:hidden';
    if(document.getElementById('app'))document.getElementById('app').classList.add('pieint');
    b.appendChild(statusStrip(o.time,o.barBg||o.bg||WHITE,o.ink||INK));
    if(title)b.appendChild(appbar(title,o));
    var body=el('div',null,'');
    body.style.cssText='flex:1;overflow-y:auto;background:'+(o.bg||WHITE)+';position:relative';
    b.appendChild(body);
    return body;
  }

  /* ---------- Settings: the Pie top level ---------- */
  function row(cls,iconHTML,title,sub,onclick){
    var r=el('div',null,
      iconHTML+
      '<div style="flex:1;min-width:0;padding-top:18px">'+
        '<div class="rt" style="font:400 20px '+MONO+';color:'+INK+';line-height:26px">'+title+'</div>'+
        (sub?'<div class="rs" style="font:400 17px '+MONO+';color:'+SUB+';line-height:22px">'+sub+'</div>':'')+
      '</div>');
    r.style.cssText='display:flex;align-items:flex-start;height:'+ROWPITCH+'px;box-sizing:border-box;'+
      'background:'+WHITE+';cursor:pointer';
    if(onclick)r.onclick=function(){snd('tick');onclick();};
    return r;
  }

  function disc(color,path){
    return '<div style="width:'+ICONSZ+'px;height:'+ICONSZ+'px;border-radius:50%;background:'+color+';'+
      'margin-left:'+ICONX+'px;margin-right:'+(LEFT-ICONX-ICONSZ)+'px;flex:0 0 auto;'+
      'display:flex;align-items:center;justify-content:center">'+svg(path,26,WHITE)+'</div>';
  }

  var ROWS=[
    ['M12 21 2 9.5a15.5 15.5 0 0 1 20 0z','#2094ee','Network & internet','Wi-Fi, mobile, data usage, hotspot',null],
    ['M3 5h18v11H3zm0 13h6v2H3zm8 0h10v2H11z','#71a334','Connected devices','Bluetooth, NFC',null],
    ['M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z','#ff7d0e','Apps & notifications','Permissions, default apps',null],
    ['M8 5h8a1 1 0 0 1 1 1v15H7V6a1 1 0 0 1 1-1zm1 3v11h6V8zM10 2h4v3h-4z','#228a81','Battery','45% - Should last until about 10:45 PM','batt'],
    ['M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v3h-2zm0 19h2v3h-2zM1 11h3v2H1zm19 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4zM16.3 6.3l1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1z','#ffb504','Display','Wallpaper, sleep, font size',null],
    ['M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z','#02b0af','Sound','Volume, vibration, Do Not Disturb','dnd'],
    ['M4 6h16v5H4zm0 7h16v5H4zM7 8h2v1H7zm0 7h2v1H7z','#c14de4','Storage','15% used - 54.42 GB free',null],
    ['M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z','#129b57','Security & location','Play Protect, screen lock, fingerprint',null],
    ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z','#f25b8e','Accounts','Google',null],
    ['M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm9 5-6 1.5V22h-2v-6h-2v6H9V8.5L3 7V5l6 1.5h6L21 5z','#2094ee','Accessibility','Screen readers, display, interaction controls',null],
    ['M12 11v2h5.5c-.2 1.3-1.5 3.8-5.5 3.8A5.8 5.8 0 1 1 16 7.4l1.5-1.5A8 8 0 1 0 20 12c0-.3 0-.7-.1-1z','#4285f4','Google','Services & preferences',null],
    ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z','#5f6368','System','Languages, time, backup, updates',null],
    ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 16h-2v-2h2zm1.8-7.2-.9.9c-.7.7-.9 1.2-.9 2.3h-2v-.5c0-.9.4-1.7 1-2.3l1.2-1.2c.4-.4.6-.8.6-1.4a2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.6-1.2 2.2z','#2094ee','Tips & support','Help articles, phone & chat support',null]
  ];

  function settings(b){
    var body=frame(b,null,{time:'3:20'});
    /* search field: 108px tall and fully rounded in the capture, 47px in from each edge */
    var pill=el('div',null,
      '<div style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex:0 0 auto">'+
        svg('M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',24,'#5f6368')+'</div>'+
      '<div id="psearch" style="flex:1;font:400 17px '+MONO+';color:'+SUB+';text-align:center;padding-right:44px">Search settings</div>');
    pill.style.cssText='margin:22px 21px 0;height:48px;border-radius:24px;background:'+WHITE+
      ';box-shadow:0 1px 4px rgba(0,0,0,.16);display:flex;align-items:center;cursor:text';
    body.appendChild(pill);
    var list=el('div',null,'');
    list.style.cssText='padding-top:22px';
    body.appendChild(list);
    ROWS.forEach(function(r){
      var target=r[4]==='dnd'?function(){openApp('dnd');}:r[4]==='batt'?function(){openApp('battsaver');}:function(){toast(r[2]);};
      list.appendChild(row('',disc(r[1],r[0]),r[2],r[3],target));
    });
    /* the field really filters: tapping it swaps in an input, typing hides rows */
    pill.onclick=function(){
      snd('tick');
      var box=document.getElementById('psearch');
      if(box.querySelector('input')){box.querySelector('input').focus();return;}
      var inp=el('input',null,'');
      inp.type='text';inp.placeholder='Search settings';
      inp.style.cssText='width:100%;border:0;outline:0;background:transparent;text-align:center;'+
        'font:400 17px '+MONO+';color:'+INK;
      box.innerHTML='';box.appendChild(inp);inp.focus();
      inp.oninput=function(){
        var q=inp.value.toLowerCase();
        Array.prototype.forEach.call(list.children,function(r2){
          var t2=r2.querySelector('.rt').textContent.toLowerCase();
          var s2=r2.querySelector('.rs')?r2.querySelector('.rs').textContent.toLowerCase():'';
          r2.style.display=(t2.indexOf(q)>=0||s2.indexOf(q)>=0)?'flex':'none';
        });
      };
    };
  }
  B.settings=settings;

  /* ---------- Do Not Disturb ---------- */
  function sectionHeader(txt,mt){
    var d=el('div',null,txt);
    d.style.cssText='margin-top:'+(mt==null?26:mt)+'px;padding-left:'+LEFT+'px;'+
      'font:500 17px/12px '+MONO+';color:'+BLUE;
    return d;
  }
  function orow(title,sub,onclick,mt){
    var r=el('div',null,
      '<div style="flex:1;min-width:0">'+
        '<div style="font:400 20px '+MONO+';color:'+INK+';line-height:20px">'+title+'</div>'+
        (sub?'<div style="font:400 17px '+MONO+';color:'+SUB+';line-height:22px;margin-top:5px">'+sub+'</div>':'')+
      '</div>');
    r.style.cssText='display:flex;align-items:flex-start;margin-top:'+(mt==null?38:mt)+'px;'+
      'padding:0 21px 0 '+LEFT+'px;background:'+WHITE+';cursor:pointer';
    r.onclick=function(){snd('tick');if(onclick)onclick();else toast(title);};
    return r;
  }
  function hairline(mt){
    var d=el('div',null,'');
    d.style.cssText='height:1px;background:'+HAIR+';margin:'+(mt||10)+'px 0 0';
    return d;
  }
  function blueBtn(label,onclick,mt){
    var d=el('div',null,label);
    d.style.cssText='display:inline-flex;align-items:center;justify-content:center;height:40px;'+
      'padding:0 12px;margin:'+(mt==null?38:mt)+'px 0 0 '+LEFT+'px;border-radius:4px;background:'+BLUE+';'+
      'color:#fff;font:500 17px '+MONO+';cursor:pointer;align-self:flex-start';
    d.onclick=function(e){e.stopPropagation();snd('tick');onclick();};
    return d;
  }

  function dnd(b){
    var body=frame(b,'Do Not Disturb',{time:'3:19',barBg:BARBG,onBack:function(){openApp('settings');}});
    body.appendChild(sectionHeader('Behavior',26));
    body.appendChild(orow('Sound & vibration','Muted, but allow alarms and media',function(){toast('Muted, but allow alarms and media');},38));
    body.appendChild(orow('Notifications','No visuals or sound from notifications',function(){toast('No visuals or sound from notifications');},38));
    body.appendChild(hairline(13));
    body.appendChild(sectionHeader('Exceptions',31));
    body.appendChild(orow('Calls','From starred contacts and repeat callers',function(){toast('From starred contacts and repeat callers');},38));
    body.appendChild(orow('Messages, events & reminders','None',function(){toast('Messages, events & reminders');},38));
    body.appendChild(hairline(13));
    body.appendChild(sectionHeader('Schedule',31));
    body.appendChild(orow('Duration','Until you turn off (unless turned on automatically)',function(){toast('Until you turn off');},38));
    body.appendChild(orow('Turn on automatically','Never',function(){toast('Turn on automatically');},38));
    var btn=blueBtn('Turn on now',function(){
      on=!on;btn.textContent=on?'Turn off now':'Turn on now';
      toast(on?'Do Not Disturb on':'Do Not Disturb off');
    },38);
    var on=false;
    body.appendChild(btn);
    var pad=el('div',null,'');pad.style.cssText='height:28px';body.appendChild(pad);
    back=backTo(function(){openApp('settings');});
  }
  B.dnd=dnd;

  /* ---------- Battery Saver ---------- */
  function batterySaver(b){
    var body=frame(b,'Battery Saver',{time:'3:29',barBg:BARBG,onBack:function(){openApp('settings');}});
    /* switch row: the capture puts the 81px switch at x 950, y 262 */
    var r=el('div',null,
      '<div style="flex:1;font:400 20px '+MONO+';color:'+INK+'">Turn on automatically</div>'+
      '<div class="tg" style="width:36px;height:26px;border-radius:13px;background:'+BLUE+';position:relative;flex:0 0 auto">'+
        '<div class="kn" style="position:absolute;top:3px;left:13px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:left .15s"></div></div>');
    r.style.cssText='display:flex;align-items:center;padding:14px 21px 14px '+LEFT+'px;background:'+WHITE+';cursor:pointer';
    r.onclick=function(){
      snd('tick');
      var t=r.querySelector('.tg'),k=r.querySelector('.kn');
      var was=t.style.background===BLUE||t.style.background==='rgb(26, 115, 232)';
      t.style.background=was?'#dadce0':BLUE;k.style.left=was?'3px':'13px';
      toast(was?'Turn on automatically off':'Turn on automatically on');
    };
    body.appendChild(r);

    /* At N% with its slider */
    var wrap=el('div',null,'');
    wrap.style.cssText='padding:17px 32px 0 '+LEFT+'px;background:'+WHITE;
    var lab=el('div',null,'At 15%');
    lab.style.cssText='font:400 20px/20px '+MONO+';color:'+INK;
    wrap.appendChild(lab);
    var track=el('div',null,'');
    track.style.cssText='position:relative;height:4px;border-radius:2px;background:#d2e3fc;margin:30px 0 0;cursor:pointer';
    var fill=el('div',null,'');
    fill.style.cssText='position:absolute;left:0;top:0;height:4px;border-radius:2px;background:'+BLUE+';width:15%';
    var knob=el('div',null,'');
    knob.style.cssText='position:absolute;top:-8px;width:20px;height:20px;border-radius:50%;background:'+BLUE+';left:calc(15% - 10px)';
    track.appendChild(fill);track.appendChild(knob);
    var pct=15;
    function setPct(p){
      pct=Math.max(5,Math.min(75,p));
      fill.style.width=pct+'%';knob.style.left='calc('+pct+'% - 10px)';
      lab.textContent='At '+pct+'%';
    }
    track.onclick=function(e){
      snd('tick');
      var rc=track.getBoundingClientRect();
      setPct(Math.round((e.clientX-rc.left)/rc.width*100));
      toast('Battery Saver at '+pct+'%');
    };
    wrap.appendChild(track);
    body.appendChild(wrap);

    var btn=blueBtn('Turn on now',function(){
      on=!on;btn.textContent=on?'Turn off now':'Turn on now';
      toast(on?'Battery Saver on':'Battery Saver off');
    },39);
    var on=false;
    body.appendChild(btn);

    var note=el('div',null,
      '<div style="width:30px;flex:0 0 auto;padding-top:2px">'+
        svg('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z',24,'#5f6368')+'</div>'+
      '<div style="flex:1;font:400 17px/20px '+MONO+';color:'+SUB+'">'+
        'To extend your battery life, Battery Saver turns off some device features and restricts apps.</div>');
    note.style.cssText='display:flex;padding:47px 12px 0 '+LEFT+'px;background:'+WHITE;
    body.appendChild(note);
    var pad=el('div',null,'');pad.style.cssText='height:28px';body.appendChild(pad);
    back=backTo(function(){openApp('settings');});
  }
  B.battsaver=batterySaver;

  /* the Pie-only screens need registry entries so openApp can name them */
  if(typeof APPS!=='undefined'){
    APPS.push(['dnd','Do Not Disturb','\u09a1\u09c1 \u09a8\u099f \u09a1\u09bf\u09b8\u09cd\u099f\u09be\u09b0\u09cd\u09ac'],
              ['battsaver','Battery Saver','\u09ac\u09cd\u09af\u09be\u099f\u09be\u09b0\u09bf \u09b8\u09c7\u09ad\u09be\u09b0']);
  }

  /* the drawer's Battery and Apps & notifications cells open the Pie screens above */
  B.battery=function(b){batterySaver(b);};
  B.notifch=function(b){dnd(b);};

  /* leaving the app layer must restore the shell's own status bar */
  if(typeof show==='function'){
    var _show=show;
    show=function(n){
      if(n!=='app'&&document.getElementById('app'))document.getElementById('app').classList.remove('pieint');
      return _show(n);
    };
  }
})();
