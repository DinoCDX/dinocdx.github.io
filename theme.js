(function(){
  var b=document.getElementById('mode');
  if(!b)return;
  b.addEventListener('click',function(){
    var d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';
    d.dataset.theme=t;
    try{localStorage.setItem('mode',t)}catch(e){}
  });
})();
