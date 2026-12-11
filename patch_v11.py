import re, shutil, os, glob

P = '/downloads/os-rewind/v11.0/index.html'
s = open(P, encoding='utf-8').read()

# 1. icons
dst = '/downloads/os-rewind/v11.0/assets/icons'
os.makedirs(dst, exist_ok=True)
for f in glob.glob('/downloads/icons_new/*.png'):
    shutil.copy(f, dst)

# 2. APPS array -> poster order, icon names matching the copied files
apps = [
 ("google","Google","google"),("playstore","Play Store","playstore"),("chrome","Chrome","chrome"),
 ("screenshot","Screenshot","screenshot"),("more","More","more"),
 ("phone","Phone","phone"),("messaging","Messages","messaging"),("calendar","Calendar","calendar"),
 ("gmail","Gmail","gmail"),("settings","Settings","settings"),
 ("maps","Maps","maps"),("store","Store","store"),("contacts","Contacts","contacts"),
 ("spotify","Spotify","spotify"),("home","Home","home"),
 ("drive","Drive","drive"),("cloud","Cloud","cloud"),("photos","Photos","photos"),("clock","Clock","clock"),
 ("files","Files","files"),("videos","Videos","videos"),
 ("facebook","Facebook","facebook"),("calculator","Calculator","calculator"),("news","News","news"),
 ("camera","Camera","camera"),("gallery","Gallery","gallery")]
js = ",".join('{"id": "%s", "n": "%s", "icon": "%s"}' % a for a in apps)
s = re.sub(r'const APPS=\[.*?\];', 'const APPS=[' + js + '];', s, count=1, flags=re.S)

# 3. drawer order: poster order, five columns, no alphabetical sort
s = s.replace(
 "APPS.slice().sort((a,b)=>a.n.localeCompare(b.n)).forEach(a=>{const d=document.createElement('div');d.className='ai';",
 "const DRAWER=['google','playstore','chrome','screenshot','more','phone','messaging','calendar','gmail','settings','maps','store','contacts','spotify','home','drive','cloud','photos','clock','files','videos','facebook','calculator','news'];\nDRAWER.map(id=>APPS.find(x=>x.id===id)).forEach(a=>{const d=document.createElement('div');d.className='ai';",
 1)

# 4. screens for the apps the page did not have
extra = r"""
/* ---- poster-16 screens ---- */
const CARD='background:#fff;border-radius:14px;padding:12px 14px;margin:8px 10px;box-shadow:0 1px 3px rgba(0,0,0,.10)';
function scr(cls,body){return '<div class="'+cls+'" style="height:100%;overflow:auto;background:#f4f2ee">'+body+'</div>';}
function hdr(t,sub){return '<div style="padding:16px 16px 6px"><div style="font-size:21px;font-weight:600;color:#202124">'+t+'</div>'+
 (sub?'<div style="font-size:12.5px;color:#5f6368;margin-top:2px">'+sub+'</div>':'')+'</div>';}
VIEWS.google=()=>scr('gapp',hdr('Google','Android 11')+
 '<div style="margin:8px 14px 4px;background:#fff;border-radius:22px;padding:11px 16px;color:#5f6368;font-size:13.5px;box-shadow:0 1px 3px rgba(0,0,0,.12)">Search Google</div>'+
 ['Android 11 features','Nearby coffee','Weather today','Pixel tips'].map(q=>'<div style="padding:11px 18px;font-size:13.5px;color:#202124;border-bottom:1px solid #e8e6e1">'+q+'</div>').join(''));
VIEWS.playstore=()=>scr('papp',hdr('Play Store','Apps for you')+
 ['Chrome  · 4.3 ★','Spotify  · 4.4 ★','Google Maps  · 4.2 ★','Google Photos  · 4.5 ★','Drive  · 4.3 ★'].map(t=>
 '<div style="'+CARD+';display:flex;justify-content:space-between;align-items:center"><span style="font-size:13.5px">'+t.split('  · ')[0]+'</span><span style="font-size:12px;color:#5f6368">'+t.split('  · ')[1]+'</span></div>').join(''));
VIEWS.chrome=()=>scr('capp','<div style="padding:10px 12px;background:#fff;display:flex;gap:8px;align-items:center;box-shadow:0 1px 3px rgba(0,0,0,.10)">'+
 '<div style="flex:1;background:#f1f3f4;border-radius:16px;padding:8px 14px;font-size:12.5px;color:#3c4043">google.com</div></div>'+
 '<div style="padding:18px 16px"><div style="font-size:20px;font-weight:600;color:#202124">Android 11</div>'+
 '<div style="font-size:13px;color:#5f6368;margin-top:8px;line-height:1.6">Conversations, bubbles, one-time permissions and a media control that lives in the quick settings. This page is a static museum copy of the era\'s browser.</div>'+
 '<div style="margin-top:14px;font-size:13px;color:#1a73e8">Read more</div></div>');
VIEWS.screenshot=()=>scr('sapp','<div style="height:100%;background:#202124;position:relative;display:flex;align-items:center;justify-content:center">'+
 '<div style="width:62%;height:52%;border:2px dashed #fff;border-radius:6px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12.5px">Crop</div>'+
 '<div style="position:absolute;bottom:16px;left:0;right:0;display:flex;justify-content:center;gap:22px;color:#fff;font-size:12px"><span>Share</span><span>Edit</span><span>Save</span></div></div>');
VIEWS.more=()=>scr('mapp',hdr('More','Shortcuts')+
 [['Wi-Fi','Connected'],['Bluetooth','On'],['Do Not Disturb','Off'],['Night Light','Scheduled'],['Screen Record','Ready']].map(r=>
 '<div style="'+CARD+';display:flex;justify-content:space-between"><span style="font-size:13.5px">'+r[0]+'</span><span style="font-size:12.5px;color:#5f6368">'+r[1]+'</span></div>').join(''));
VIEWS.gmail=()=>scr('gmapp',hdr('Gmail','Inbox')+
 [['Android Team','Welcome to Android 11','9:12 AM'],['Museum Desk','Your ticket is confirmed','8:40 AM'],['Nexus Support','Security checkup complete','Yesterday'],['Play Store','Your apps were updated','Yesterday']].map(m=>
 '<div style="'+CARD+'"><div style="display:flex;justify-content:space-between"><span style="font-size:13.5px;font-weight:600;color:#202124">'+m[0]+'</span><span style="font-size:11.5px;color:#5f6368">'+m[2]+'</span></div>'+
 '<div style="font-size:12.5px;color:#5f6368;margin-top:3px">'+m[1]+'</div></div>').join(''));
VIEWS.maps=()=>scr('mapapp','<div style="height:100%;position:relative;background:linear-gradient(#dfe9d8,#e8eee1)">'+
 '<div style="position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.75) 0 2px,transparent 2px 46px),repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 2px,transparent 2px 52px)"></div>'+
 '<div style="position:absolute;top:12px;left:12px;right:12px;background:#fff;border-radius:20px;padding:10px 14px;font-size:13px;color:#3c4043;box-shadow:0 2px 6px rgba(0,0,0,.18)">Search here</div>'+
 '<div style="position:absolute;left:50%;top:46%;transform:translate(-50%,-100%);font-size:30px;color:#ea4335">●</div>'+
 '<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:14px 16px"><div style="font-size:14px;font-weight:600;color:#202124">Museum of Android</div>'+
 '<div style="font-size:12px;color:#5f6368;margin-top:3px">1.2 km · open until 6 PM</div></div></div>');
VIEWS.store=()=>scr('stapp',hdr('Store','Featured today')+
 '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:6px 12px 16px">'+
 [['Pixel Tee','₹899'],['USB-C Cable','₹349'],['Case 4a','₹599'],['Sticker Pack','₹129']].map(p=>
 '<div style="background:#fff;border-radius:14px;padding:12px;box-shadow:0 1px 3px rgba(0,0,0,.10)"><div style="height:64px;background:#f1f3f4;border-radius:10px"></div>'+
 '<div style="font-size:12.5px;margin-top:8px;color:#202124">'+p[0]+'</div><div style="font-size:12px;color:#5f6368">'+p[1]+'</div></div>').join('')+'</div>');
VIEWS.spotify=()=>scr('spapp','<div style="height:100%;background:#121212;color:#fff;padding:22px 18px">'+
 '<div style="width:100%;aspect-ratio:1/1;max-height:44%;background:linear-gradient(135deg,#1db954,#0d5c2b);border-radius:12px"></div>'+
 '<div style="margin-top:16px;font-size:17px;font-weight:600">Museum Nights</div><div style="font-size:12.5px;color:#b3b3b3;margin-top:3px">Android Ensemble</div>'+
 '<div style="margin-top:16px;height:3px;background:#3e3e3e;border-radius:2px"><div style="width:38%;height:3px;background:#1db954;border-radius:2px"></div></div>'+
 '<div style="margin-top:20px;display:flex;justify-content:center;gap:26px;font-size:20px">◀ ▶</div></div>');
VIEWS.home=()=>scr('happ',hdr('Home','Launcher')+
 [['Phone','Dial a number'],['Messages','4 conversations'],['Chrome','Continue browsing'],['Camera','Open the viewfinder']].map(r=>
 '<div style="'+CARD+'"><div style="font-size:13.5px;color:#202124">'+r[0]+'</div><div style="font-size:12px;color:#5f6368;margin-top:2px">'+r[1]+'</div></div>').join(''));
VIEWS.drive=()=>scr('drapp',hdr('Drive','My Drive')+
 [['Documents','12 files'],['Pictures','204 files'],['Museum notes.docx','Edited yesterday'],['Poster set.zip','1.8 GB']].map(r=>
 '<div style="'+CARD+';display:flex;justify-content:space-between"><span style="font-size:13.5px">'+r[0]+'</span><span style="font-size:12px;color:#5f6368">'+r[1]+'</span></div>').join(''));
VIEWS.cloud=()=>scr('clapp',hdr('Cloud','Storage')+
 '<div style="'+CARD+'"><div style="font-size:13px;color:#202124">9.4 GB of 15 GB used</div>'+
 '<div style="margin-top:9px;height:8px;background:#e8eaed;border-radius:5px;overflow:hidden"><div style="width:63%;height:8px;background:#1a73e8"></div></div></div>'+
 [['Backups','2.1 GB'],['Photos','5.8 GB'],['Documents','1.5 GB']].map(r=>
 '<div style="'+CARD+';display:flex;justify-content:space-between"><span style="font-size:13.5px">'+r[0]+'</span><span style="font-size:12px;color:#5f6368">'+r[1]+'</span></div>').join(''));
VIEWS.videos=()=>scr('vdapp',hdr('Videos','Library')+
 [['Museum walkthrough','4:12'],['Android 11 hands-on','12:38'],['Bubbles demo','1:05']].map(v=>
 '<div style="'+CARD+';display:flex;gap:12px;align-items:center"><div style="width:64px;height:42px;background:#202124;border-radius:8px"></div>'+
 '<div><div style="font-size:13px;color:#202124">'+v[0]+'</div><div style="font-size:11.5px;color:#5f6368;margin-top:2px">'+v[1]+'</div></div></div>').join(''));
VIEWS.facebook=()=>scr('fbapp',hdr('Facebook','News feed')+
 [['Android Museum','Posted a new set of posters from 2020.','2h'],['Pixel Users','Bubbles changed how I message.','5h']].map(p=>
 '<div style="'+CARD+'"><div style="font-size:13px;font-weight:600;color:#202124">'+p[0]+'</div>'+
 '<div style="font-size:12.5px;color:#3c4043;margin-top:5px">'+p[1]+'</div><div style="font-size:11.5px;color:#5f6368;margin-top:8px">'+p[2]+'</div></div>').join(''));
VIEWS.news=()=>scr('nwapp',hdr('News','For you')+
 [['Android 11 is rolling out','The Verge · 1h'],['Bubbles arrive in Messages','Android Police · 3h'],['Pixel 4a review','Engadget · 6h']].map(n=>
 '<div style="'+CARD+'"><div style="font-size:13.5px;color:#202124">'+n[0]+'</div><div style="font-size:11.5px;color:#5f6368;margin-top:4px">'+n[1]+'</div></div>').join(''));
VIEWS.photos=galleryView;
"""
s = s.replace("VIEWS.browser=browserView; VIEWS.email=()=>msgsList();",
              "VIEWS.browser=browserView; VIEWS.email=()=>msgsList();" + extra, 1)

# 5. no more fallback text
s = s.replace("'<div class=\"slist\"><div class=\"shead\">'+APP.n+'</div><div class=\"srow\">This app screen is part of the simulation.</div></div>'",
              "'<div class=\"slist\"><div class=\"shead\">'+APP.n+'</div></div>'")

open(P,'w',encoding='utf-8').write(s)
print('patched', len(s))
