/* OS Rewind app reconstructions. Era settings belong to the caller. No network or calls. */
(function () {
  'use strict';
  function el(tag, text, cls) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function button(label, fn, cls) {
    var n = el('button', label, cls); n.type = 'button'; n.onclick = fn; return n;
  }
  function frame(host, cfg) {
    if (!document.getElementById('rewind-material-style')) {
      var style = el('style'); style.id = 'rewind-material-style';
      style.textContent = '.rwmat{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--rbg);color:var(--rfg);font:18px RobotoTen,Roboto,Arial,sans-serif;overflow:hidden}.rwmat *{box-sizing:border-box}.rwmat button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:10px}.rwmat button:active{background:rgba(127,127,127,.2)}.rwmat .rwbody{flex:1;min-height:0;overflow:auto}.rwmat .rwbar{display:flex;align-items:center;gap:12px;padding:8px 15px;min-height:58px;background:var(--rbar)}.rwmat .rwbar strong{flex:1;font-size:22px;font-weight:500}.rwmat input{min-width:0;border:0;background:var(--rinput);color:inherit;border-radius:var(--rrad);padding:10px 14px;font:inherit;flex:1}.rwmat .rwtabs{display:flex;background:var(--rbar)}.rwmat .rwtabs button{flex:1;font-size:14px;border-bottom:2px solid transparent}.rwmat .rwtabs .on{color:var(--racc);border-color:var(--racc)}.rwmat .rwrow{display:block;width:100%;padding:16px 22px;border-bottom:1px solid var(--rline);text-align:left}.rwmat small{display:block;color:var(--rdim);margin-top:5px;font-size:13px}.rwmat .rwpad{display:grid;grid-template-columns:repeat(3,1fr);max-width:330px;margin:auto}.rwmat .rwpad button{min-height:64px;font-size:24px}.rwmat .rwcall{display:block;background:var(--racc);color:var(--rbg);border-radius:26px;min-width:70px;margin:13px auto}.rwmat .rwnum{text-align:center;font-size:28px;min-height:58px;padding:10px}.rwmat .rwfab{position:absolute;right:24px;bottom:56px;background:var(--racc);color:var(--rbg);border-radius:100%;width:60px;height:60px}.rwmat article{padding:22px;line-height:1.5}.rwmat article h2{font-size:24px;font-weight:500}.rwmat .rwcaption{padding:12px 18px;font-size:13px;color:var(--rdim)}';
      document.head.append(style);
    }
    var root = el('section', '', 'rwmat');
    Object.keys(cfg.theme).forEach(function (k) { root.style.setProperty('--r' + k, cfg.theme[k]); });
    host.append(root);
    var status = el('div'); status.style.height = (cfg.statusHeight || 46) + 'px'; status.style.flexShrink = '0'; root.append(status);
    var bar = el('div', '', 'rwbar'), body = el('div', '', 'rwbody');
    root.append(bar, body);
    if (cfg.status) cfg.status(root);
    return {root:root,bar:bar,body:body};
  }
  function phone(host, cfg) {
    var s = frame(host,cfg), view, digits = '';
    var callGroups = cfg.calls || [['Alex','Recent call'],['Sam','Yesterday'],['Taylor','Earlier this week']];
    function keypad() {
      view = 'pad'; digits = ''; s.body.replaceChildren();
      var num = el('div','','rwnum'); num.setAttribute('aria-live','polite');
      var pad = el('div','','rwpad');
      ['1','2','3','4','5','6','7','8','9','*','0','#'].forEach(function (k) {
        var b = button(k,function () { if (digits.length < 15) digits += k; num.textContent = digits; });
        var letters = ['','','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'][Number(k)];
        if (letters) b.append(el('small',letters)); pad.append(b);
      });
      var close = button('Close keypad',function () { list(1); });
      var clear = button('Delete',function () { digits = digits.slice(0,-1); num.textContent = digits; });
      s.body.append(close,clear,num,pad,button('Call',function () { cfg.notify(digits ? 'Demo only: no call is placed' : 'Enter a number first'); },'rwcall'));
    }
    function list(index) {
      view = 'list'; s.body.replaceChildren();
      var tabs = el('div','','rwtabs');
      (cfg.phoneTabs || ['Favorites','Recents','Contacts']).forEach(function(n,i){tabs.append(button(n,function(){list(i);},i===index?'on':''));});
      s.body.append(tabs);
      var entries = index===0 ? callGroups.slice(0,1) : callGroups;
      entries.forEach(function(c){var r=button(c[0],function(){cfg.notify('Demo contact: '+c[0]);},'rwrow');if(index===1)r.append(el('small',c[1]));s.body.append(r);});
      s.body.append(button('Dialpad',keypad,'rwfab'));
    }
    s.bar.append(el('strong','Phone'),button('Search',function(){list(2);}),button('⋮',function(){cfg.notify('Sample Phone settings');}));list(1);
    return function(){ if(view==='pad'){ list(1);return true; }return false; };
  }
  function chrome(host, cfg) {
    var s=frame(host,cfg), url=el('input'), showing='page';
    url.value=cfg.address; url.setAttribute('aria-label','Address bar');
    function restore(){showing='page';s.body.replaceChildren();var a=el('article');a.append(el('div','OS Rewind · reconstructed browser page','rwcaption'),el('h2',cfg.headline));cfg.article.forEach(function(p){a.append(el('p',p));});s.body.append(a);}
    function search(){showing='search';s.body.replaceChildren(el('div','This is an offline browser demo.','rwcaption'),button('Back to the sample page',restore));}
    url.onkeydown=function(e){if(e.key==='Enter'){search();url.blur();}};
    s.bar.append(url,button('1',function(){showing='tabs';s.body.replaceChildren(button(cfg.headline,restore,'rwrow'));}),button('⋮',function(){showing='menu';s.body.replaceChildren(button('New tab',search,'rwrow'),button('Back to the sample page',restore,'rwrow'));}));
    restore(); return function(){if(showing==='page')return false;restore();return true;};
  }
  function news(host,cfg){
    var s=frame(host,cfg), tab=0, article=false;
    var topics=[['Android 10 arrives','Gesture navigation and dark theme'],['Technology','A look at the Pixel era'],['Science','Stories from around the world']];
    function list(i){tab=i;article=false;s.body.replaceChildren(); var tabs=el('div','','rwtabs');['For you','Headlines','Following','Newsstand'].forEach(function(t,k){tabs.append(button(t,function(){list(k);},k===i?'on':''));});s.body.append(tabs);s.body.append(el('div','Museum edition · sample headlines','rwcaption'));
      topics.slice(i===0?0:i-1).forEach(function(t){var r=button(t[0],function(){article=true;var a=el('article');a.append(el('h2',t[0]),el('p',t[1]),button('Back to Google News',function(){list(tab);}));s.body.replaceChildren(a);},'rwrow');r.append(el('small',t[1]));s.body.append(r);});}
    s.bar.append(el('strong','Google News'),button('Search',function(){list(1);}));list(0);
    return function(){if(!article)return false;list(tab);return true;};
  }
  window.RewindMaterial = {phone:phone,chrome:chrome,news:news,frame:frame};
})();
