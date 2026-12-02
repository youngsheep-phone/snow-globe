// Parent-page integration; standalone scene behavior stays the same.
window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!event.defaultPrevented&&window.parent!==window){
    window.parent.postMessage({type:'snow-globe:close'},location.origin);
  }
});
