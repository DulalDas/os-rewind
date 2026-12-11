/* Nav strip takes the open app's own background.
   General rule: whenever an app is open, the strip behind the nav controls is
   painted with the app body's own background colour instead of the page sheet,
   so a dark app never gets a light band under it. Restores when no app is open. */
(function(){
  var appv=document.getElementById('appv'), abody=document.getElementById('abody'), nav=document.getElementById('nav');
  if(!appv||!abody||!nav) return;
  var last=null;
  function sync(){
    var on=appv.classList.contains('on');
    if(!on){ if(last!==null){ nav.style.background=''; last=null; } return; }
    var bg=getComputedStyle(abody).backgroundColor;
    if(!bg||bg==='rgba(0, 0, 0, 0)'||bg==='transparent'){
      /* body paints nothing: inherit from the app sheet instead */
      bg=getComputedStyle(appv).backgroundColor;
    }
    if(bg!==last){ nav.style.background=bg; last=bg; }
  }
  new MutationObserver(sync).observe(appv,{attributes:true,attributeFilter:['class','style']});
  new MutationObserver(sync).observe(abody,{attributes:true,attributeFilter:['style','class']});
  setInterval(sync,400);
  sync();
})();
