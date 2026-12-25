/* 하루마케팅 BGM: Happy Clappy Ukulele, Shane Ivers (https://www.silvermansound.com), CC BY 4.0
   무료 사용 조건이라 홈페이지 맨 아래의 음악 출처 표시는 지우면 안 됩니다.
   들어오면 자동으로 재생합니다. 브라우저가 막으면 방문자가 화면을 처음 누를 때 시작합니다.
   방문자가 음악을 끄면 기억해 두었다가 다음에는 자동으로 틀지 않습니다. 다른 화면으로 가면 멈췄다가 돌아오면 이어집니다. */
{
const btn=document.getElementById('bgm'),AC=window.AudioContext||window.webkitAudioContext,VOL=.32;   // VOL: 소리 크기(0~1)
let a,ctx,gain,on=false,wait=0;
const paint=busy=>{btn.classList.toggle('on',on&&!busy);document.body.classList.toggle('bgm-on',on);btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'배경음악 끄기':'배경음악 켜기');btn.querySelector('.lb').textContent=busy?'불러오는 중':on?'음악 끄기':'음악 켜기'};
/* 휴대폰은 audio 태그의 음량을 무시하기도 해서, 가능하면 Web Audio로 소리 크기를 맞춥니다 */
const file=()=>a=a||Object.assign(new Audio('./happy-clappy-ukulele.mp3'),{loop:true,preload:'auto',volume:VOL});
const graph=()=>{if(gain||!AC)return;try{ctx=new AC();gain=ctx.createGain();gain.gain.value=0;ctx.createMediaElementSource(a).connect(gain);gain.connect(ctx.destination);a.volume=1}catch{ctx=gain=null}};
const fade=(v,t)=>{if(gain){const n=ctx.currentTime;gain.gain.cancelScheduledValues(n);gain.gain.setTargetAtTime(v,n,t)}};
const start=async()=>{on=true;clearTimeout(wait);if(!a||a.paused){file();graph()}paint(a.readyState<3);try{if(ctx)ctx.resume();await a.play();if(on)fade(VOL,.3)}catch(e){if(e.name!=='AbortError')on=false}paint()};
const stop=()=>{on=false;fade(0,.1);wait=setTimeout(()=>{if(!on)a.pause()},gain?450:0);paint()};
const KEY='haru-bgm-off',off={get:()=>{try{return localStorage.getItem(KEY)}catch{}},set:v=>{try{v?localStorage.setItem(KEY,1):localStorage.removeItem(KEY)}catch{}}};
/* 첫 터치·클릭·키 입력에서 시작. 브라우저가 아직 허락하지 않으면 다음 입력에서 다시 시도합니다 */
const EV=['pointerup','click','keydown'];let busy=false;
const quit=()=>EV.forEach(e=>removeEventListener(e,first,true));
async function first(e){if(btn.contains(e.target)||busy||on)return;busy=true;await start();busy=false;if(on)quit()}
btn.addEventListener('click',()=>{quit();if(on){off.set(1);stop()}else{off.set(0);start()}});
if(!off.get()&&!document.hidden){file();a.play().then(()=>{if(gain||on)return;on=true;paint()},()=>{a.preload='metadata';EV.forEach(e=>addEventListener(e,first,true))})}
document.addEventListener('visibilitychange',()=>{if(on&&a)document.hidden?a.pause():a.play().catch(()=>{on=false;paint()})});
paint();
}
