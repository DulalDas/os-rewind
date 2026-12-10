/* OS Rewind - Android 5.0 Lollipop signature interiors (Material), drawn from scratch.
   References: GSMArena "Motorola Nexus 6 review" (review-1164) Android 5.0 screenshots,
   shots 041-045 (Gmail), 031-035 (Contacts), 028-029 (Settings). */
(function(){
  function llBar(b,title,acts,accent){
    b.innerHTML='';
    const bar=document.createElement('div');
    bar.style.cssText='height:56px;display:flex;align-items:center;padding:0 14px;background:'+(accent||'#fff')+';color:'+(accent?'#fff':'#212121')+';box-shadow:0 2px 4px rgba(0,0,0,.16);flex:0 0 auto';
    const t=document.createElement('div'); t.textContent=title;
    t.style.cssText='font-size:20px;font-weight:500;flex:1';
    bar.appendChild(t);
    (acts||[]).forEach(function(a){const d=document.createElement('div');d.innerHTML=a.h;d.style.cssText='padding:0 9px;line-height:0;cursor:pointer';d.onclick=a.f;bar.appendChild(d);});
    b.appendChild(bar);
    const body=document.createElement('div');
    body.style.cssText='flex:1;min-height:0;overflow-y:auto;background:#fff;position:relative';
    b.appendChild(body);
    b.style.display='flex'; b.style.flexDirection='column'; b.style.height='100%'; b.style.overflow='hidden'; b.style.background='#fff';
    return body;
  }
  function llFab(b,col,glyph,fn){
    const f=document.createElement('div');
    f.innerHTML=glyph;
    f.style.cssText='position:absolute;right:18px;bottom:78px;width:58px;height:58px;border-radius:50%;background:'+col+';box-shadow:0 3px 8px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5';
    f.onclick=fn; b.appendChild(f); return f;
  }
  const ICO={
    search:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#5f6368"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
    menu:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#5f6368"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
    plus:'<svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:#fff"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>',
    send:'<svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:#5f6368"><path d="M2 21 23 12 2 3v7l15 2-15 2z"/></svg>',
    star:'<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#bdbdbd"><path d="M12 17.3l-6.2 3.7 1.6-7-5.4-4.7 7.1-.6L12 2l2.9 6.7 7.1.6-5.4 4.7 1.6 7z"/></svg>',
    back:'<svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:#5f6368"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
    wifi:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#757575"><path d="M12 21l3-4a4 4 0 0 0-6 0zm0-8a8 8 0 0 1 5.7 2.4l2-2.5A11 11 0 0 0 12 10a11 11 0 0 0-7.7 2.9l2 2.5A8 8 0 0 1 12 13z"/></svg>',
    bt:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#757575"><path d="M17.7 7.7 12 2h-1v7.6L6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l4.6-4.6V22h1l5.7-5.7L13.4 12z"/></svg>',
    data:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#757575"><path d="M3 20h18v-2H3zm2-4h3V9H5zm5 0h3V4h-3zm5 0h3v-8h-3z"/></svg>',
    more:'<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#757575"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>',
    personadd:'<svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:#fff"><path d="M15 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3 0-9 1.5-9 4.5V21h18v-2.5c0-3-6-4.5-9-4.5zM6 8H4v3H1v2h3v3h2v-3h3v-2H6z"/></svg>'
  };

  function llGmail(b){
    const mails=[
      ['G','#db4437','GitHub','Your weekly digest','9:12 AM'],
      ['A','#0f9d58','Amazon.in','Your order has been dispatched','8:40 AM'],
      ['S','#4285f4','Sundar','Re: Nexus photos','Yesterday'],
      ['B','#f4b400','BookMyShow','Booking confirmed','Yesterday'],
      ['P','#7b1fa2','Priya','Dinner on Saturday?','Nov 9']
    ];
    function inbox(){
      const body=llBar(b,'Inbox',[{h:ICO.search,f:function(){toast('Search mail');}}],null);
      const bar=b.firstChild;
      const m=document.createElement('div'); m.innerHTML=ICO.menu;
      m.style.cssText='padding-right:14px;line-height:0;cursor:pointer';
      m.onclick=function(){toast('Folders');}; bar.insertBefore(m,bar.firstChild);
      mails.forEach(function(x){
        const r=document.createElement('div');
        r.style.cssText='display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #eee;cursor:pointer';
        const av=document.createElement('div'); av.textContent=x[0];
        av.style.cssText='width:38px;height:38px;border-radius:50%;background:'+x[1]+';color:#fff;font:500 17px Roboto,Arial;display:flex;align-items:center;justify-content:center;flex:0 0 auto';
        const mid=document.createElement('div'); mid.style.cssText='flex:1;min-width:0';
        const head=document.createElement('div'); head.style.cssText='display:flex;justify-content:space-between';
        const nmEl=document.createElement('b'); nmEl.textContent=x[2]; nmEl.style.cssText='font-size:15px;color:#212121';
        const tm=document.createElement('span'); tm.textContent=x[4]; tm.style.cssText='font-size:12px;color:#9e9e9e';
        head.appendChild(nmEl); head.appendChild(tm);
        const sub=document.createElement('div'); sub.textContent=x[3];
        sub.style.cssText='font-size:14px;color:#424242;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
        mid.appendChild(head); mid.appendChild(sub);
        r.appendChild(av); r.appendChild(mid);
        const st=document.createElement('div'); st.innerHTML=ICO.star;
        st.style.cssText='line-height:0;padding-left:8px;cursor:pointer';
        st.onclick=function(e){e.stopPropagation();snd('tick');toast('Starred');};
        r.appendChild(st);
        r.onclick=function(){snd('tick');read(x);};
        body.appendChild(r);
      });
      llFab(b,'#db4437',ICO.plus,function(){snd('tick');compose();});
    }
    function read(x){
      const body=llBar(b,'',[{h:ICO.search,f:function(){toast('Search mail');}}],null);
      const bar=b.firstChild;
      const bk=document.createElement('div'); bk.innerHTML=ICO.back;
      bk.style.cssText='padding-right:14px;line-height:0;cursor:pointer';
      bk.onclick=function(){snd('tick');inbox();}; bar.insertBefore(bk,bar.firstChild);
      const head=document.createElement('div'); head.style.cssText='padding:16px 16px 10px';
      const ti=document.createElement('div'); ti.textContent=x[3]; ti.style.cssText='font-size:20px;color:#212121';
      head.appendChild(ti);
      const row=document.createElement('div');
      row.style.cssText='display:flex;align-items:center;gap:10px;margin-top:12px';
      row.innerHTML='<div style="width:36px;height:36px;border-radius:50%;background:'+x[1]+';color:#fff;display:flex;align-items:center;justify-content:center;font:500 16px Roboto,Arial">'+x[0]+'</div>'+
        '<div><div style="font-size:14px;color:#212121">'+x[2]+'</div><div style="font-size:12px;color:#9e9e9e">to me \u00b7 '+x[4]+'</div></div>';
      head.appendChild(row);
      const bodyTxt=document.createElement('div');
      bodyTxt.style.cssText='padding:0 16px 16px;font-size:14px;line-height:1.6;color:#424242';
      bodyTxt.textContent='Hi, this is the message from '+x[2]+'. Use the back arrow to return to the inbox.';
      body.appendChild(head); body.appendChild(bodyTxt);
      back=function(){inbox();};
    }
    function compose(){
      const body=llBar(b,'Compose',[{h:ICO.send,f:function(){snd('tick');toast('Message sent');inbox();}}],null);
      const bar=b.firstChild;
      const cl=document.createElement('div'); cl.innerHTML=ICO.back;
      cl.style.cssText='padding-right:14px;line-height:0;cursor:pointer';
      cl.onclick=function(){snd('tick');inbox();}; bar.insertBefore(cl,bar.firstChild);
      ['To','Subject'].forEach(function(lbl){
        const d=document.createElement('div'); d.textContent=lbl;
        d.style.cssText='padding:12px 16px;border-bottom:1px solid #eee;color:#9e9e9e;font-size:15px';
        body.appendChild(d);
      });
      const bodyTxt=document.createElement('div'); bodyTxt.textContent='Compose email';
      bodyTxt.style.cssText='padding:14px 16px;color:#9e9e9e;font-size:15px';
      body.appendChild(bodyTxt);
      back=function(){inbox();};
    }
    inbox();
  }

  function llContacts(b){
    const ppl=[['Dee Dee','#00897b','Mobile \u00b7 +91 98300 11223'],['Dexter','#5e35b1','Work \u00b7 +91 98300 44556'],
      ['Duck Dodgers','#1e88e5','Mobile \u00b7 +91 98300 77889'],['Emily Andberg','#c2185b','Work \u00b7 emily@example.com'],
      ['Invisible Man','#455a64','Mobile \u00b7 +91 98300 33445'],['Mandark','#f4511e','Work \u00b7 +91 98300 66778'],
      ['Priya','#43a047','Mobile \u00b7 +91 98300 99001'],['Superman','#e53935','Work \u00b7 +91 98300 22334']];
    const body=llBar(b,'Contacts',[{h:ICO.search,f:function(){toast('Search contacts');}}],'#00897b');
    const bar=b.firstChild;
    const m=document.createElement('div'); m.innerHTML=ICO.menu;
    m.style.cssText='padding-right:14px;line-height:0;cursor:pointer';
    m.firstChild.style.fill='#fff'; m.onclick=function(){toast('Groups');};
    bar.insertBefore(m,bar.firstChild);
    let letter='';
    ppl.forEach(function(x){
      if(x[0][0]!==letter){
        letter=x[0][0];
        const h=document.createElement('div'); h.textContent=letter;
        h.style.cssText='padding:10px 16px 6px;font-size:14px;color:#00897b;font-weight:500';
        body.appendChild(h);
      }
      const r=document.createElement('div');
      r.style.cssText='display:flex;align-items:center;gap:14px;padding:10px 16px;cursor:pointer';
      const av=document.createElement('div');
      av.textContent=x[0].split(' ').map(function(w){return w[0];}).slice(0,2).join('');
      av.style.cssText='width:40px;height:40px;border-radius:50%;background:'+x[1]+';color:#fff;display:flex;align-items:center;justify-content:center;font:500 15px Roboto,Arial';
      const mid=document.createElement('div');
      mid.innerHTML='<div style="font-size:16px;color:#212121">'+x[0]+'</div><div style="font-size:13px;color:#9e9e9e">'+x[2]+'</div>';
      r.appendChild(av); r.appendChild(mid);
      r.onclick=function(){snd('tick');toast(x[0]+' \u00b7 '+x[2]);};
      body.appendChild(r);
    });
    llFab(b,'#00897b',ICO.personadd,function(){snd('tick');toast('New contact');});
  }

  function llSettings(b){
    const rows=[['Wi-Fi','Home-5G',ICO.wifi],['Bluetooth','On',ICO.bt],['Data usage','1.2 GB used',ICO.data],['More','',ICO.more]];
    const body=llBar(b,'Settings',[{h:ICO.search,f:function(){toast('Search settings');}}],'#3f51b5');
    rows.forEach(function(r){
      const d=document.createElement('div');
      d.style.cssText='display:flex;align-items:center;gap:18px;padding:16px;border-bottom:1px solid #eee;cursor:pointer';
      d.innerHTML='<div style="line-height:0">'+r[2]+'</div><div style="flex:1"><div style="font-size:16px;color:#212121">'+r[0]+'</div>'+(r[1]?'<div style="font-size:13px;color:#9e9e9e">'+r[1]+'</div>':'')+'</div>';
      d.onclick=function(){snd('tick');toast(r[0]);};
      body.appendChild(d);
    });
    ['Sound & notification','Display','Storage','Battery','Apps','Users','Location','Security','Accounts','Language & input','Backup & reset','About phone'].forEach(function(n){
      const d=document.createElement('div');
      d.textContent=n;
      d.style.cssText='padding:16px;border-bottom:1px solid #eee;font-size:16px;color:#212121;cursor:pointer';
      d.onclick=function(){snd('tick');toast(n);};
      body.appendChild(d);
    });
  }

  B.gmail=llGmail; B.contacts=llContacts; B.settings=llSettings;
  ['gmail','contacts','settings'].forEach(function(id){
    const base=B[id];
    B[id]=function(b){
      $('at').style.display='none'; $('ab').style.top='34px';
      back=function(){ $('at').style.display=''; $('ab').style.top='90px'; show('home'); };
      base(b);
    };
  });
})();
