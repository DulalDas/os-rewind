/* Android 10 app reconstructions, with offline sample content. Period references in NOTES.md. */
(function () {
  function node(tag, text, cls) {
    var d=document.createElement(tag); if(text)d.textContent=text;if(cls)d.className=cls;return d;
  }
  function btn(label,cb,cls){var d=node('button',label,cls);d.type='button';d.onclick=cb;return d;}
  function bottomTabs(s,names,i,cb){var prior=s.root.querySelector('.rw-bottom-tabs');if(prior)prior.remove();var t=tabs(s.root,names,i,cb);t.classList.add('rw-bottom-tabs');t.style.flexShrink='0';}
  function cap(p,text){p.append(node('div',text,'rwcaption'));}
  function row(p,title,sub,cb){var d=btn(title,cb,'rwrow');if(sub)d.append(node('small',sub));p.append(d);return d;}
  function screen(b,title){var s=TenAppFrame(b);s.bar.append(node('strong',title));back=function(){show('home');};return s;}
  function tabs(p,names,i,cb){var t=node('div','','rwtabs');names.forEach(function(n,k){t.append(btn(n,function(){cb(k);},i===k?'on':''));});p.append(t);return t;}
  function textField(label){var i=node('input');i.setAttribute('aria-label',label);i.placeholder=label;return i;}

  /* Searches the exhibit, without sending a query to Google. */
  B.gsearch=function(b){
    var s=screen(b,'Google'),i=textField('Search the exhibit');s.bar.replaceChildren(i);
    var items=[['Android 10','Dark theme, gestures and privacy','gnews'],['Pixel era','Explore the app drawer','appsfolder'],['Search and browse','Open the Chrome sample','chrome']];
    function results(){s.body.replaceChildren();cap(s.body,i.value?'Museum search results':'Discover · museum sample');var q=i.value.trim().toLowerCase();var hits=items.filter(function(r){return (r[0]+' '+r[1]).toLowerCase().includes(q);});if(!hits.length)cap(s.body,'No matching sample results. Try Android or Pixel.');hits.forEach(function(r){row(s.body,r[0],r[1],function(){if(r[2]==='appsfolder'){show('home');tenDrawer();}else openApp(r[2]);});});}
    i.oninput=results;results();
  };

  B.microsoft=function(b){
    var s=screen(b,'Microsoft Teams'),labels=['Activity','Chat','Teams'],active=1;
    var sample=[['Design team','The review notes are ready.'],['Museum project','I added the new screen to the list.'],['Alex','See you at the next review.']];
    function inbox(k){active=k;s.body.replaceChildren();tabs(s.body,labels,k,inbox);cap(s.body,'Sample workspace · signed out');
      (k===0?sample.slice(0,1):k===2?sample.slice(0,2):sample).forEach(function(d){row(s.body,d[0],d[1],function(){s.body.replaceChildren();cap(s.body,'Sample conversation');var a=node('article');a.append(node('h2',d[0]),node('p',d[1]),btn('Back to '+labels[active],function(){inbox(active);}));s.body.append(a);back=function(){inbox(active);};});});back=function(){show('home');};}
    inbox(1);
  };

  B.translate=function(b){
    var s=screen(b,'Google Translate'),langs=['English','Bengali'];
    var input=textField('Enter text'),out=node('article');
    var pairs=[['hello','হ্যালো'],['thank you','ধন্যবাদ'],['good morning','সুপ্রভাত']];
    var band=node('div','','rwtabs'),left=btn(langs[0],swap),right=btn(langs[1],swap);band.append(left,btn('⇄',swap),right);
    var source=node('div','','rwbar');source.append(input);s.body.append(band,source,out);
    function swap(){langs.reverse();left.textContent=langs[0];right.textContent=langs[1];input.value='';render();}
    function render(){var idx=langs[0]==='English'?0:1,q=input.value.trim().toLowerCase(),hit=pairs.find(function(p){return p[idx].toLowerCase()===q;});out.textContent=hit?hit[1-idx]:q?'No offline sample for that phrase.':'Try hello, thank you, or good morning.';}
    input.oninput=render;render();cap(s.body,'Offline translation samples. Camera and microphone are not connected.');
  };

  B.ytmusic=function(b){
    var s=screen(b,'YouTube Music'),names=['Home','Hotlist','Library'],active=0;
    var tracks=[['City lights','Evening mix'],['Across the skyline','New releases'],['Night drive','Saved song']];
    function list(k){active=k;s.body.replaceChildren();cap(s.body,'Sample songs');(k===0?tracks:tracks.slice(k,k+1)).forEach(function(d){row(s.body,d[0],d[1],function(){var a=node('article');a.append(node('h2',d[0]),node('p',d[1]),node('small','Offline preview · no audio is played'),btn('Back to '+names[active],function(){list(active);}));s.body.replaceChildren(a);back=function(){list(active);};});});bottomTabs(s,names,k,list);back=function(){show('home');};}
    list(0);
  };

  B.playgames=function(b){
    var s=screen(b,'Play Games'),groups=[['Snake','Solitaire','Minesweeper'],['Snake','Minesweeper'],['Player profile']];
    function list(k){s.body.replaceChildren();tabs(s.body,['Home','Library','Profile'],k,list);cap(s.body,'Offline sample library');groups[k].forEach(function(name){row(s.body,name,k===2?'Signed out':'Google Play Games',function(){s.body.replaceChildren();var a=node('article');a.append(node('h2',name),node('p',k===2?'No Google account is linked.':'Sample game page. Games are not installed in the exhibit.'),btn('Back to Play Games',function(){list(k);}));s.body.append(a);back=function(){list(k);};});});back=function(){show('home');};}
    list(0);
  };

  B.sheets=function(b){
    var s=screen(b,'Google Sheets'),docs=['Museum checklist','Device inventory','Trip expenses'];
    function list(){s.body.replaceChildren();cap(s.body,'Recent · sample files');docs.forEach(function(d){row(s.body,d,'Spreadsheet',function(){sheet(d);});});back=function(){show('home');};}
    function sheet(name){s.body.replaceChildren();cap(s.body,name+' · changes stay in this view');var table=node('table');table.style.cssText='border-collapse:collapse;width:100%;margin:8px 0';
      [['A','B','C'],['Item','Count','Status'],['Posters','15','Ready'],['Devices','3','Review']].forEach(function(r,i){var tr=node('tr');r.forEach(function(c,j){var td=node(i===0?'th':'td',i===0?c:'');td.style.cssText='border:1px solid #62666a;padding:6px;text-align:center';if(i>0){var input=textField('Row '+i+', column '+(j+1));input.value=c;input.style.cssText='width:100%;padding:6px';td.append(input);}tr.append(td);});table.append(tr);});s.body.append(table,btn('Back to sample files',list));back=list;}
    list();
  };

  B.googlehome=function(b){
    var s=screen(b,'Home'),lights=false,homeTabs=['Home','Feed'];
    function list(k){s.body.replaceChildren();cap(s.body,'Sample home · no devices connected');if(!k){row(s.body,'Living Room','Lights are '+(lights?'on':'off'),function(){lights=!lights;list(k);});row(s.body,'Kitchen','Speaker · offline demo',function(){detail(k);});}else row(s.body,'No recent activity','No devices connected',function(){detail(k);});bottomTabs(s,homeTabs,k,list);back=function(){show('home');};}
    function detail(k){s.body.replaceChildren();cap(s.body,'Nothing is connected to the museum demo.');s.body.append(btn('Back to Home',function(){list(k);}));back=function(){list(k);};}
    list(0);
  };

  B.photos=function(b){
    var s=screen(b,'Google Photos'),pictures=[['Dark wallpaper','assets/wallpapers/wallpaper.jpg'],['Canyon landscape','../v5.0/assets/wallpapers/canyon-p.jpg']];
    function gallery(k){s.body.replaceChildren();cap(s.body,k===0?'Today · sample pictures':'Sample album');var grid=node('div');grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:4px';pictures.forEach(function(p){var d=btn('',function(){showPhoto(p,k);});d.setAttribute('aria-label',p[0]);d.style.padding='0';var im=node('img');im.src=p[1];im.alt=p[0];im.style.cssText='display:block;width:100%;height:160px;object-fit:cover';d.append(im);grid.append(d);});s.body.append(grid);bottomTabs(s,['Photos','Albums'],k,gallery);back=function(){show('home');};}
    function showPhoto(p,k){s.body.replaceChildren();var im=node('img');im.src=p[1];im.alt=p[0];im.style.cssText='display:block;width:100%;max-height:620px;object-fit:contain';s.body.append(im,btn('Back to gallery',function(){gallery(k);}));back=function(){gallery(k);};}
    gallery(0);
  };

  /* 2019 Gmail, Drive, and Play Store navigation, using offline museum samples. */
  B.gmail=function(b){
    var s=screen(b,'Gmail'),q=textField('Search mail'),folder=0;
    var messages=[['Museum team','Android 10 exhibit','The new app screens are ready to review.','Sep 24'],['Alex','Poster references','The reference images are in the exhibit archive.','Sep 19'],['Sam','Welcome to the museum','This inbox contains fictional messages.','Sep 3']];
    var saved=[];
    s.bar.replaceChildren(btn('☰',function(){folder=folder?0:1;inbox();}),q);
    q.oninput=inbox;
    function inbox(){s.body.replaceChildren();cap(s.body,folder?'Drafts · local samples':'Primary · sample inbox');
      var data=(folder?saved:messages).filter(function(m){return m.join(' ').toLowerCase().includes(q.value.toLowerCase());});
      if(!data.length)cap(s.body,'No matching mail.');
      data.forEach(function(m){row(s.body,m[0]+' · '+m[3],m[1]+' — '+m[2],function(){detail(m);});});
      var composeBtn=btn('+',compose,'rwfab');composeBtn.setAttribute('aria-label','Compose');s.body.append(composeBtn);back=function(){show('home');};}
    function detail(m){s.body.replaceChildren();var a=node('article');a.append(node('h2',m[1]),node('small',m[0]+' · '+m[3]),node('p',m[2]),btn('Back to mail',inbox));s.body.append(a);back=inbox;}
    function compose(){s.body.replaceChildren();var a=node('article'),subject=textField('Subject'),text=textField('Message');a.append(node('h2','New draft'),subject,node('p'),text,node('p'),btn('Save draft',function(){if(!subject.value&&!text.value)return;saved.unshift(['Me',subject.value||'(No subject)',text.value,'Draft']);folder=1;q.value='';inbox();}),btn('Discard',inbox));s.body.append(a);cap(s.body,'Nothing is sent. Drafts are held only while this screen is open.');back=inbox;}
    inbox();
  };

  B.drive=function(b){
    var s=screen(b,'Drive'),q=textField('Search Drive'),mode=0;
    var files=[['Museum checklist','Document',true,false],['Exhibit posters','Folder',false,true],['Device inventory','Spreadsheet',false,false]];
    s.bar.replaceChildren(q);q.oninput=function(){list(mode);};
    function list(k){mode=k;s.body.replaceChildren();cap(s.body,'Google Drive · sample files');var data=files.filter(function(f){return (k===1?f[2]:k===2?f[3]:true)&&f[0].toLowerCase().includes(q.value.toLowerCase());});
      if(!data.length)cap(s.body,'No matching files.');data.forEach(function(f){row(s.body,f[0],f[1],function(){details(f);});});
      bottomTabs(s,['Home','Starred','Shared','Files'],k,list);back=function(){show('home');};}
    function details(f){s.body.replaceChildren();var a=node('article');a.append(node('h2',f[0]),node('p',f[1]+' · Offline sample'),btn(f[2]?'Remove star':'Star file',function(){f[2]=!f[2];details(f);}),btn('Back to files',function(){list(mode);}));s.body.append(a);back=function(){list(mode);};}
    list(0);
  };

  B.play=function(b){
    var s=screen(b,'Google Play'),q=textField('Search Google Play'),mode=0;
    var names=['Games','Apps','Movies & TV','Books'];
    var picks=[[['Grid puzzle','Puzzle'],['Retro racer','Racing']],[['Note Pad','Productivity'],['Field Guide','Reference']],[['The Red Planet','Science fiction']],[['The Museum Guide','Nonfiction']]];
    s.bar.replaceChildren(q);q.oninput=function(){list(mode);};
    function list(k){mode=k;s.body.replaceChildren();cap(s.body,'Google Play · offline sample catalog');
      var hit=picks[k].filter(function(d){return d[0].toLowerCase().includes(q.value.toLowerCase());});if(!hit.length)cap(s.body,'No matching items.');
      hit.forEach(function(d){row(s.body,d[0],d[1],function(){s.body.replaceChildren();var a=node('article');a.append(node('h2',d[0]),node('p',d[1]+' · Museum listing'),node('small','This sample cannot install, purchase, or stream content.'),btn('Back to '+names[k],function(){list(k);}));s.body.append(a);back=function(){list(k);};});});
      bottomTabs(s,names,k,list);back=function(){show('home');};}
    list(0);
  };

  B.contacts=function(b){
    var s=screen(b,'Contacts'),q=textField('Search contacts');
    var people=[['Alex Rivera','A','#2276ae'],['Jordan Lee','J','#9c477d'],['Sam Patel','S','#417d60'],['Taylor Park','T','#8c573b']];
    s.bar.replaceChildren(q);q.oninput=list;
    function list(){s.body.replaceChildren();cap(s.body,'Contacts · sample directory');var hits=people.filter(function(v){return v[0].toLowerCase().includes(q.value.trim().toLowerCase());});if(!hits.length)cap(s.body,'No sample contacts found.');hits.forEach(function(v){var r=row(s.body,v[0],null,function(){detail(v);});var icon=node('span',v[1]);icon.style.cssText='display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;margin-right:16px;background:'+v[2];r.prepend(icon);});back=function(){show('home');};}
    function detail(v){s.body.replaceChildren();var a=node('article');a.append(node('h2',v[0]),node('p','Sample contact · no linked accounts'),btn('Back to contacts',list));s.body.append(a);back=list;}
    list();
  };

  B.messaging=function(b){
    var s=screen(b,'Messages'),q=textField('Search messages');
    var conversations=[['Alex',['The museum is open for a preview.']],['Sam',['The poster is ready to compare.']],['Taylor',['Can we check the home screen next?']]];
    function bubble(text,local){var a=node('p',text);a.style.cssText='max-width:78%;padding:12px 16px;border-radius:22px;background:'+(local?'#a8c7fa;color:#17181c;margin-left:auto':'#303136;color:#e8eaed');return a;}
    function list(){if(!s.bar.contains(q))s.bar.replaceChildren(q);s.body.replaceChildren();cap(s.body,'Messages · fictional conversations');var hits=conversations.filter(function(m){return (m[0]+' '+m[1].join(' ')).toLowerCase().includes(q.value.trim().toLowerCase());});if(!hits.length)cap(s.body,'No matching sample conversations.');hits.forEach(function(m){row(s.body,m[0],m[1][m[1].length-1],function(){thread(m);});});back=function(){show('home');};}
    function thread(m){s.bar.replaceChildren(btn('‹',list),node('strong',m[0]));s.body.replaceChildren();cap(s.body,'Demo only · nothing is sent');var a=node('article');m[1].forEach(function(t,i){a.append(bubble(t,i>0));});var reply=textField('Write a sample reply');var controls=node('div','','rwbar');controls.append(reply,btn('Add reply',function(){var value=reply.value.trim();if(value){m[1].push(value);thread(m);}}));s.body.append(a,controls);back=list;}
    q.oninput=list;list();
  };

  B.youtube=function(b){
    var s=screen(b,'YouTube'),mode=0,q=textField('Search videos');
    var clips=[['A look at Android 10','Museum tech','12:18','#493037'],['A tour of Material Design','Exhibit studio','6:03','#234f6a'],['From Cupcake to Q','Museum tech','9:21','#2d5143']];
    function list(k){mode=k;if(!s.bar.contains(q))s.bar.replaceChildren(node('strong','YouTube'),q);s.body.replaceChildren();cap(s.body,'Museum video catalog · sample previews');
      var hits=(k===1?clips.slice(1):k===2?clips.filter(function(c){return c[1]==='Museum tech';}):k===3?[]:clips).filter(function(c){return c[0].toLowerCase().includes(q.value.trim().toLowerCase());});
      if(!hits.length)cap(s.body,'No videos in this sample view.');hits.forEach(function(c){var r=row(s.body,c[0],c[1]+' · '+c[2],function(){details(c);});var art=node('span','▶');art.style.cssText='display:block;text-align:center;padding:28px;background:'+c[3]+';border-radius:3px;margin-bottom:10px';r.prepend(art);});
      bottomTabs(s,['Home','Trending','Subscriptions','Inbox','Library'],k,list);back=function(){show('home');};}
    function details(c){s.body.replaceChildren();var a=node('article');a.append(node('h2',c[0]),node('p',c[1]+' · '+c[2]),node('small','Offline preview. No video is streamed.'),btn('Back to videos',function(){list(mode);}));s.body.append(a);back=function(){list(mode);};}
    q.oninput=function(){list(mode);};list(0);
  };

  B.music=function(b){
    var s=screen(b,'Play Music'), items=[['Morning Signal','Museum Sessions','#ad4f26'],['Blue Hour','Evening Archive','#34527c'],['After the Rain','Museum Sessions','#427258']], mode=0;
    function list(k){mode=k;s.bar.replaceChildren(btn('☰',menu),node('strong','Play Music'));s.body.replaceChildren();cap(s.body,k===0?'Listen Now · offline sample':'Music Library · sample albums');items.forEach(function(t){var r=row(s.body,t[0],t[1],function(){album(t);});r.style.borderLeft='6px solid '+t[2];});back=function(){show('home');};}
    function menu(){s.body.replaceChildren();['Listen Now','Music Library'].forEach(function(n,k){row(s.body,n,null,function(){list(k);});});back=function(){list(mode);};}
    function album(t){s.body.replaceChildren();var a=node('article');var art=node('div','♫');art.style.cssText='text-align:center;padding:36px;font-size:36px;background:'+t[2];a.append(art,node('h2',t[0]),node('p',t[1]),node('small','Fictional album. No music plays in this sample.'),btn('Back to music',function(){list(mode);}));s.body.append(a);back=function(){list(mode);};}
    list(0);
  };

  B.maps=function(b){
    var s=screen(b,'Maps'), q=textField('Search sample places'),mode=0;
    var places=[['Museum','Museum entrance',36,52],['Library','Reading rooms',65,30],['Park','Lakeside path',72,69]];
    s.bar.replaceChildren(q);q.oninput=function(){draw(mode);};
    function draw(k){mode=k;s.body.replaceChildren();var m=node('div');m.setAttribute('aria-label','Fictional map');m.style.cssText='height:340px;position:relative;background:linear-gradient(110deg,transparent 45%,#cadfe0 46%,#cadfe0 50%,transparent 51%),repeating-linear-gradient(35deg,#d7ddd5 0,#d7ddd5 30px,#faf6ed 31px,#faf6ed 39px,#e7e2d4 40px,#e7e2d4 70px)';
      places.filter(function(p){return p[0].toLowerCase().includes(q.value.trim().toLowerCase());}).forEach(function(p){var marker=btn(p[0],function(){place(p);});marker.style.cssText='position:absolute;left:'+p[2]+'%;top:'+p[3]+'%;transform:translate(-50%,-50%);padding:5px 9px;background:#fff;color:#133354;border-radius:16px;box-shadow:0 1px 5px #777';m.append(marker);});
      s.body.append(m);cap(s.body,['Offline exhibit map · fictional places','No commute is configured in this sample.','No personalized recommendations.'][k]);bottomTabs(s,['Explore','Commute','For you'],k,draw);back=function(){show('home');};}
    function place(p){s.body.replaceChildren();var a=node('article');a.append(node('h2',p[0]),node('p',p[1]+' · Fictional place'),btn('Back to map',function(){draw(mode);}));s.body.append(a);back=function(){draw(mode);};}
    draw(0);
  };

  B.messenger=function(b){
    var s=screen(b,'Messenger'),tabsList=['Chats','People','Discover'];
    var chats=[['Jordan','The gallery is ready for a walkthrough.'],['Taylor','I will check the poster captions.']];
    function list(k){s.bar.replaceChildren(node('strong',tabsList[k]));s.body.replaceChildren();cap(s.body,'Messenger · signed-out sample');if(k===2){cap(s.body,'No live businesses or recommendations.');}else chats.forEach(function(d){row(s.body,d[0],k?null:d[1],function(){thread(d,k);});});bottomTabs(s,tabsList,k,list);back=function(){show('home');};}
    function thread(d,k){s.bar.replaceChildren(btn('‹',function(){list(k);}),node('strong',d[0]));s.body.replaceChildren();var a=node('article'),msg=node('p',d[1]);msg.style.cssText='padding:12px;border-radius:20px;background:#303136';a.append(msg,node('small','Fictional chat. Nothing can be sent.'));s.body.append(a);back=function(){list(k);};}
    list(0);
  };

  /* Google Calendar dark theme (May 2019) and Play Movies' Home/Library/Watchlist. */
  B.calendar=function(b){
    var s=screen(b,'Calendar'), month=8,year=2019,mode=0,selected=3;
    var names=['January','February','March','April','May','June','July','August','September','October','November','December'];
    var events={3:['Android 10 release','Museum milestone'],16:['Review the exhibit','Sample calendar event'],27:['Check the poster archive','Sample calendar event']};
    function shift(d){month+=d;if(month<0){month=11;year--;}if(month>11){month=0;year++;}selected=1;render();}
    function eventBox(day){var v=(month===8&&year===2019)?events[day]:null;cap(s.body,names[month]+' '+day);if(v)row(s.body,v[0],v[1],function(){s.body.replaceChildren();var a=node('article');a.append(node('h2',v[0]),node('p',names[month]+' '+day+', '+year+' · '+v[1]),btn('Back to Calendar',render));s.body.append(a);back=render;});else cap(s.body,'No sample events');}
    function render(){
      s.bar.replaceChildren(btn('‹',function(){shift(-1);}),node('strong',names[month]+' '+year),btn('›',function(){shift(1);}));
      s.body.replaceChildren();tabs(s.body,['Schedule','Month'],mode,function(k){mode=k;render();});
      cap(s.body,'Museum calendar · September 2019 is the exhibit date');
      if(mode===0){if(month!==8||year!==2019)cap(s.body,'No sample events this month');else [3,16,27].forEach(eventBox);}
      else {var grid=node('div');grid.style.cssText='display:grid;grid-template-columns:repeat(7,1fr);padding:4px 10px;text-align:center;font-size:15px';
        ['S','M','T','W','T','F','S'].forEach(function(n){var h=node('small',n);h.style.padding='10px 0';grid.append(h);});
        for(var blank=0;blank<new Date(Date.UTC(year,month,1)).getUTCDay();blank++)grid.append(node('span'));
        for(var day=1;day<=new Date(Date.UTC(year,month+1,0)).getUTCDate();day++)(function(d){var k=btn(String(d),function(){selected=d;render();});if(d===selected)k.style.cssText='background:#a8c7fa;color:#17181c;border-radius:20px';grid.append(k);})(day);
        s.body.append(grid);eventBox(selected);
      }
      back=function(){show('home');};
    }
    render();
  };

  B.movies=function(b){
    var s=screen(b,'Play Movies & TV'),mode=0,saved=new Set();
    var picks=[['The Red Planet','Science fiction','#713c45'],['The Last Lighthouse','Adventure','#245a76'],['A Quiet Valley','Documentary','#475633']];
    function render(k){mode=k;s.body.replaceChildren();cap(s.body,'Museum catalog · fictional titles, no rentals or playback');
      if(k===1)cap(s.body,'No purchased or rented titles.');
      else {var list=k===0?picks:picks.filter(function(m){return saved.has(m[0]);});if(!list.length)cap(s.body,'Save a title from Home to start your watchlist.');
        list.forEach(function(m){var tile=row(s.body,m[0],m[1],function(){details(m);});tile.style.cssText='border-left:10px solid '+m[2]+';min-height:82px';});}
      bottomTabs(s,['Home','Library','Watchlist'],k,render);back=function(){show('home');};}
    function details(m){s.body.replaceChildren();var a=node('article'),hero=node('div');hero.style.cssText='height:140px;border-radius:10px;background:'+m[2];
      var save=btn(saved.has(m[0])?'Remove from watchlist':'Add to watchlist',function(){if(saved.has(m[0]))saved.delete(m[0]);else saved.add(m[0]);details(m);});
      a.append(hero,node('h2',m[0]),node('p',m[1]+' · Sample movie'),save,btn('Back to catalog',function(){render(mode);}));s.body.append(a);back=function(){render(mode);};}
    render(0);
  };

  [['springs','Springs','t05'],['sounds','Sounds','t06'],['christibaer','Christibaer','t19'],['stneonts','St Neonts','t25']].forEach(function(p){
    B[p[0]]=function(b){var s=screen(b,p[1]);var info=node('article');var im=node('img');im.src='assets/ten-drawer/'+p[2]+'.png';im.alt='Original poster icon';im.style.width='66px';
      info.append(im,node('h2','From the poster'),node('p','This name is printed on the poster. The original app could not be verified. This is a museum entry, not a reconstruction of an identified app.'));
      var size=66;info.append(btn('Inspect icon',function(){size=size===66?132:66;im.style.width=size+'px';}));s.body.append(info);};
  });
})();
