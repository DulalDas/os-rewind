/* OS Rewind - Android 8.0 Oreo interiors, drawn from scratch.
   Sources, read while building these screens:
   - GSMArena, "Android 8.0 Oreo review: The little things", 04 September 2017,
     page 4 "Reorganized Settings, Smart text selection"
     (gsmarena.com/android_80_oreo-review-1653p4.php):
     the top-level Settings list, "a lot more grey and less blue than before", the navigation
     drawer and Support tab gone, "Suggestions for you" at the top with a switch to disable it,
     the two-line rows where the second line explains the section ("Network & Internet" reads
     "Wi-Fi, mobile, data usage, hotspot"), an "Advanced" drop down inside second-level lists,
     and the new Battery menu with a big graphic showing the percentage left and the time left,
     the last full charge, screen-on time, the Battery saver and status-bar-percentage switches,
     and the default "App usage" list with "Show full device usage" in the overflow menu.
   - GSMArena, same review, page 3 "Notifications"
     (gsmarena.com/android_80_oreo-review-1653p3.php):
     notification channels - individually toggleable categories per app, reachable from the app's
     info listing in Settings or by long pressing a notification and choosing "All categories".
   Interiors are hand-built markup, no screenshots pasted in. */
(function(){
  var el=function(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
  var MONO='Roboto, Arial, Helvetica, sans-serif';
  var GREY='#5f6368', INK='#202124', BLUE='#1a73e8', LINE='#e0e0e0', BG='#fafafa';

  function frame(b,title,sub){
    b.innerHTML='';
    b.style.cssText='display:flex;flex-direction:column;height:100%;background:'+BG+';font-family:'+MONO+';overflow:hidden';
    var head=el('div',null,
      '<div style="display:flex;align-items:center;height:52px;padding:0 12px 0 16px;background:'+BG+'">'+
        '<div style="flex:1;font:400 20px '+MONO+';color:'+INK+'">'+title+'</div>'+
        '<div style="width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer" data-act="search">'+
          '<svg viewBox="0 0 24 24" style="width:21px;height:21px;fill:'+GREY+'"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg></div>'+
      '</div>'+
      (sub?'<div style="padding:0 16px 8px;font:400 12px '+MONO+';color:'+GREY+'">'+sub+'</div>':''));
    b.appendChild(head);
    var body=el('div',null,'');
    body.style.cssText='flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch';
    b.appendChild(body);
    return body;
  }

  function row(icon,title,summary,onclick,extra){
    var r=el('div',null,
      '<div style="width:40px;height:40px;border-radius:50%;background:#e8f0fe;display:flex;align-items:center;justify-content:center;margin-right:16px;flex:0 0 auto">'+
        '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:'+BLUE+'"><path d="'+icon+'"/></svg></div>'+
      '<div style="flex:1;min-width:0;padding:13px 0">'+
        '<div style="font:400 16px '+MONO+';color:'+INK+'">'+title+'</div>'+
        (summary?'<div style="font:400 13px '+MONO+';color:'+GREY+';margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+summary+'</div>':'')+
      '</div>'+
      (extra||'<div style="color:#9aa0a6;font-size:18px;padding-left:8px">\u203a</div>'));
    r.style.cssText='display:flex;align-items:center;padding:0 16px 0 16px;min-height:64px;background:'+BG+';cursor:pointer;border-bottom:1px solid #f0f0f0';
    if(onclick)r.onclick=function(){snd('tick');onclick();};
    return r;
  }
  function section(txt){
    var d=el('div',null,txt);
    d.style.cssText='padding:18px 16px 6px;font:500 13px '+MONO+';color:'+BLUE+';letter-spacing:.2px';
    return d;
  }
  function toggle(on,label){
    var d=el('div',null,
      '<div style="flex:1;font:400 15px '+MONO+';color:'+INK+'">'+label+'</div>'+
      '<div class="tg" style="width:40px;height:22px;border-radius:11px;background:'+(on?BLUE:'#bdc1c6')+';position:relative;flex:0 0 auto;transition:background .15s">'+
        '<div style="position:absolute;top:2px;left:'+(on?'20':'2')+'px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:left .15s"></div></div>');
    d.style.cssText='display:flex;align-items:center;padding:14px 16px;background:'+BG+';cursor:pointer;border-bottom:1px solid #f0f0f0';
    d.onclick=function(){
      snd('tick');
      var t=d.querySelector('.tg'), k=t.firstElementChild, on2=t.style.background===BLUE||t.style.background==='rgb(26, 115, 232)';
      t.style.background=on2?'#bdc1c6':BLUE; k.style.left=on2?'2px':'20px';
    };
    return d;
  }

  /* ---------- Settings: the reorganized Oreo top level ---------- */
  function settings(b){
    var body=frame(b,'Settings');
    var sugg=el('div',null,
      '<div style="display:flex;align-items:center;padding:14px 16px 6px">'+
        '<div style="flex:1;font:400 15px '+MONO+';color:'+INK+'">Suggestions for you</div>'+
        '<div style="font:500 13px '+MONO+';color:'+BLUE+';cursor:pointer" data-act="off">Turn off</div></div>'+
      '<div style="padding:0 16px 14px;font:400 13px '+MONO+';color:'+GREY+'">Set up a screen lock to secure your phone</div>');
    sugg.style.cssText='background:#fff;border-radius:10px;margin:8px 12px;box-shadow:0 1px 2px rgba(0,0,0,.08)';
    sugg.querySelector('[data-act="off"]').onclick=function(){snd('tick');sugg.remove();};
    body.appendChild(sugg);
    var items=[
      ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z','Network & Internet','Wi-Fi, mobile, data usage, hotspot',null],
      ['M4 6h16v3H4zm0 5h16v3H4zm0 5h16v3H4z','Connected devices','Bluetooth, cast',null],
      ['M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z','Apps & notifications','Recently opened apps, default apps',function(){B.notifch(b);}],
      ['M16 4H8a2 2 0 0 0-2 2v14h2v-6h8v6h2V6a2 2 0 0 0-2-2zm0 8H8V6h8z','Battery','61% \u00b7 4 hr 12 min left',function(){B.battery(b);}],
      ['M4 5h16v10H4zm2 12h12v2H6z','Display','Adaptive brightness, Sleep',null],
      ['M3 10v4h4l5 4V6L7 10zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z','Sound','Volume, Do Not Disturb',null],
      ['M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5z','Security & Location','Google Play Protect, Screen lock',null],
      ['M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm8.9 4.9.1-1.9-2.2-.4a7 7 0 0 0-.7-1.7l1.3-1.8-1.4-1.4-1.8 1.3a7 7 0 0 0-1.7-.7L12.1 3h-1.9l-.4 2.2a7 7 0 0 0-1.7.7L6.3 4.6 4.9 6l1.3 1.8a7 7 0 0 0-.7 1.7L3.3 10v1.9l2.2.4a7 7 0 0 0 .7 1.7l-1.3 1.8 1.4 1.4 1.8-1.3a7 7 0 0 0 1.7.7l.4 2.2h1.9l.4-2.2a7 7 0 0 0 1.7-.7l1.8 1.3 1.4-1.4-1.3-1.8a7 7 0 0 0 .7-1.7z','System','Languages, gestures, backup',null]
    ];
    items.forEach(function(it){ body.appendChild(row(it[0],it[1],it[2],it[3])); });
    body.appendChild(el('div',null,'<div style="padding:20px 16px;text-align:center;font:400 12px '+MONO+';color:#9aa0a6">Android 8.0.0 \u00b7 Oreo</div>'));
    body.querySelectorAll('[data-act="search"]');
  }
  B.settings=settings;

  /* ---------- Battery: the new glanceable menu ---------- */
  function battery(b){
    var body=frame(b,'Battery');
    var hero=el('div',null,
      '<div style="text-align:center;padding:18px 0 6px;font:300 64px '+MONO+';color:'+INK+'">61<span style="font-size:28px">%</span></div>'+
      '<div style="text-align:center;font:400 14px '+MONO+';color:'+GREY+';padding-bottom:16px">4 hr 12 min left</div>'+
      '<div style="height:10px;margin:0 24px;border-radius:5px;background:#e0e0e0;overflow:hidden"><div style="width:61%;height:100%;background:'+BLUE+'"></div></div>'+
      '<div style="display:flex;justify-content:space-between;padding:10px 24px 18px;font:400 12px '+MONO+';color:'+GREY+'"><span>Last full charge 9:41 AM</span><span>Screen usage 2h 14m</span></div>');
    hero.style.cssText='background:#fff;margin:8px 12px;border-radius:10px;box-shadow:0 1px 2px rgba(0,0,0,.08)';
    body.appendChild(hero);
    body.appendChild(toggle(true,'Battery saver'));
    body.appendChild(toggle(false,'Show battery percentage in status bar'));
    body.appendChild(toggle(true,'Adaptive brightness'));
    body.appendChild(section('App usage since last full charge'));
    [['Chrome','24%','#4285f4'],['Messages','18%','#0f9d58'],['Play Store','11%','#f4b400'],['Photos','7%','#db4437']].forEach(function(a){
      var r=el('div',null,
        '<div style="width:10px;height:10px;border-radius:50%;background:'+a[2]+';margin-right:14px"></div>'+
        '<div style="flex:1;font:400 15px '+MONO+';color:'+INK+'">'+a[0]+'</div>'+
        '<div style="font:400 14px '+MONO+';color:'+GREY+'">'+a[1]+'</div>');
      r.style.cssText='display:flex;align-items:center;padding:13px 16px;background:'+BG+';border-bottom:1px solid #f0f0f0';
      body.appendChild(r);
    });
    var more=el('div',null,'Show full device usage');
    more.style.cssText='padding:16px;font:500 14px '+MONO+';color:'+BLUE+';cursor:pointer';
    more.onclick=function(){snd('tick');toast('Show full device usage');};
    body.appendChild(more);
  }
  B.battery=battery;

  /* ---------- Notification channels: Oreo's per-app categories ---------- */
  function notifch(b){
    var body=frame(b,'Apps & notifications','Messages \u00b7 3 categories');
    body.appendChild(section('Categories'));
    [['Messages from contacts','On'],['Group messages','On'],['Other messages','Off']].forEach(function(c){
      var on=c[1]==='On';
      var r=toggle(on,c[0]);
      r.appendChild(el('div',null,'<div style="font:400 12px '+MONO+';color:'+GREY+';margin-top:2px">'+c[1]+'</div>'));
      body.appendChild(r);
    });
    var note=el('div',null,
      '<div style="font:400 13px '+MONO+';color:'+GREY+';line-height:1.5">'+
      'Each category can be switched on or off on its own. Long press a notification and choose All categories to come straight here.</div>');
    note.style.cssText='padding:16px;background:#fff;margin:14px 12px;border-radius:10px;box-shadow:0 1px 2px rgba(0,0,0,.08)';
    body.appendChild(note);
  }
  B.notifch=notifch;
})();
