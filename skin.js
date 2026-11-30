/* 하루마케팅 — 움직임(스크롤 따라오기, 자석 버튼). 없어도 사이트는 정상 동작합니다. */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var r=document.documentElement;
  addEventListener("scroll",function(){var y=scrollY;if(y<1200)r.style.setProperty("--hy",(y*0.18)+"px")},{passive:true});
  document.querySelectorAll(".btn.dark,.btn.line,.fab").forEach(function(b){
    b.addEventListener("mousemove",function(e){var t=b.getBoundingClientRect();b.style.translate=((e.clientX-t.left-t.width/2)*0.18)+"px "+((e.clientY-t.top-t.height/2)*0.25)+"px"});
    b.addEventListener("mouseleave",function(){b.style.translate=""});
  });
})();
