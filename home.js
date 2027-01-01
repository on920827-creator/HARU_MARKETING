/* 하루마케팅 홈 동작. 문구·가격·사례는 data.js에서 고칩니다. */
{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const D=siteData,C=D.contact||{},B=D.business||{},won=n=>n.toLocaleString('ko-KR')+'원',man=n=>(n/10000).toLocaleString('ko-KR')+'만 원',tel='tel:'+D.phone;
all('[data-kakao]').forEach(a=>{a.href=C.kakao||tel;if(C.kakao){a.target='_blank';a.rel='noopener'}});
all('[data-tel]').forEach(a=>{a.href=tel;a.textContent=a.dataset.tel||'전화 '+D.phone});
all('[data-mail]').forEach(a=>C.email?a.href='mailto:'+C.email:a.remove());
$('#sub').textContent=D.sub;
const now=new Date(),event=now>=new Date('2027-01-01T00:00+09:00')&&now<new Date('2027-02-01T00:00+09:00');$('#ev').hidden=!event;

const sent=t=>esc(t).replace(/·/g,"\u2060·\u2060").split(/(?<=[.?!])\s+/).map(x=>`<span class="sn">${x}</span>`).join(' ');

/* 휴대폰 메뉴 */
const mb=$('#mb'),mp=$('#mp'),menu=o=>{mp.classList.toggle('on',o);mp.inert=!o;mb.setAttribute('aria-expanded',o);mb.textContent=o?'닫기':'메뉴'};
mb.addEventListener('click',()=>menu(mp.inert));mp.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!mp.inert){menu(false);mb.focus()}});
document.addEventListener('pointerdown',e=>{if(!mp.inert&&!e.target.closest('nav'))menu(false)});

/* 우리 가게 카드 미리보기 */
const K=[{t:'새 메뉴·상품',h:'새로 나왔어요',s:'이번 주부터 만나 보세요',i:'hana-megaphone',c:'a'},{t:'이번 달 이벤트',h:'이번 달 이벤트 시작해요',s:'자세한 내용은 채팅으로 물어보세요',i:'hana-megaphone',c:'b'},{t:'휴무 안내',h:'쉬는 날 알려 드려요',s:'방문 전에 확인해 주세요',i:'hana-megaphone',c:'c'}];
$('#kd').innerHTML=K.map((k,i)=>`<label><input type="radio" name="kd" value="${i}"${i===1?' checked':''}><span>${k.t}</span></label>`).join('');
let ki=-1;const card=()=>{const n=$('#nm').value.trim()||'우리 가게',v=+$('#kd input:checked').value,k=K[v];$('#cn1').textContent=n;if(v!==ki){$('#ch').textContent=k.h;$('#cs').textContent=k.s;$('#ci').src=`./img/${k.i}.webp`;$('#cd').dataset.c=k.c;if(ki>=0&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#cd').animate([{clipPath:'inset(0 0 100% 0 round 28px)'},{clipPath:'inset(0 0 0 0 round 28px)'}],{duration:280,easing:'cubic-bezier(.23,1,.32,1)'});ki=v}};
$('#nm').addEventListener('input',card);$('#kd').addEventListener('change',card);card();K.forEach(k=>{new Image().src=`./img/${k.i}.webp`});

/* 채널 탭 */
const pic=['yunseul-check','hana-megaphone','haesol-reels'],alts=['청진기로 작은 가게 모형을 살피는 하루마케팅 윤슬','메가폰을 들고 활짝 웃는 하루마케팅 하나','짐벌에 끼운 휴대폰으로 영상을 찍으며 브이를 하는 하루마케팅 해솔'],tabs=$('#tabs'),panes=$('#panes');
tabs.innerHTML=D.channels.map((c,i)=>`<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}" tabindex="${i?-1:0}">${esc(c.t)}</button>`).join('');
panes.innerHTML=D.channels.map((c,i)=>`<div class="pane" role="tabpanel" id="p${i}" aria-labelledby="t${i}"${i?' hidden':''}><div class="hd"><h3>${esc(c.lead)}</h3><ul class="why">${c.why.map(x=>`<li>${x}</li>`).join('')}</ul><img src="./img/${pic[i]}.webp" alt="${alts[i]}" loading="lazy"></div><div class="tx"><h4>맡기시면 하는 일</h4><ul>${c.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('');
/* 고른 탭의 색은 덮개를 잘라 보여 주는 방식이라 글자색까지 한 번에 바뀝니다 */
const tb=[...tabs.children],ov=$('#ov');ov.innerHTML=D.channels.map(c=>`<span>${esc(c.t)}</span>`).join('');
const clip=still=>{const b=tb.find(x=>x.getAttribute('aria-selected')==='true');ov.style.transitionDuration=still?'0s':'';ov.style.clipPath=`inset(0 ${tabs.offsetWidth-b.offsetLeft-b.offsetWidth}px 0 ${b.offsetLeft}px round 14px)`};
const sel=(i,still)=>{tb.forEach((b,k)=>{b.setAttribute('aria-selected',i===k);b.tabIndex=i===k?0:-1;$('#p'+k).hidden=i!==k});clip(still);const w=$('#tw');w.scrollTo({left:tb[i].offsetLeft-20,behavior:still?'auto':'smooth'})};
tabs.addEventListener('click',e=>{const i=tb.indexOf(e.target);if(i>=0)sel(i,e.detail===0)});
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const i=(tb.indexOf(document.activeElement)+d+tb.length)%tb.length;sel(i,true);tb[i].focus();e.preventDefault()});
clip(true);addEventListener('resize',()=>clip(true));document.fonts&&document.fonts.ready.then(()=>clip(true));

/* 눌러 보는 체크리스트 */
const T=D.transparency,rows=T.checklist.sample.map(r=>({t:r[0],g:parseInt(r[1]),d:parseInt(r[2])}));
$('#tl').textContent=T.checklist.d;$('#pts').innerHTML=T.report.points.map(x=>`<li>${esc(x)}</li>`).join('');$('#tn').textContent=T.note;
$('#sheet').innerHTML=rows.map((r,i)=>`<button data-i="${i}"><b>${esc(r.t)}</b><span></span><em></em><i></i></button>`).join('');
const paint=i=>{const r=rows[i],b=$('#sheet').children[i],p=r.d/r.g;b.children[1].textContent=`${r.d}/${r.g}건`;b.children[2].textContent=Math.round(p*100)+'%';b.style.setProperty('--p',p);b.classList.toggle('dn',p===1);b.setAttribute('aria-label',`${r.t}, 목표 ${r.g}건 중 ${r.d}건 완료. 누르면 한 건 추가`)};
rows.forEach((_,i)=>paint(i));$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=rows[b.dataset.i];r.d=r.d>=r.g?0:r.d+1;paint(+b.dataset.i)});

/* 사례·후기·한 달 */
const row=c=>`<li><div><h3>${esc(c.name)}</h3><p class="t">${esc(c.tag)}</p></div><div><p class="d">${esc(c.d)}</p><p class="f">${c.flow.map(esc).join(', ')}</p></div></li>`,anon=c=>!c.full&&/^제주 .*(업체|매장)$/.test(c.name);
$('#cases').innerHTML=D.cases.filter(c=>!anon(c)).map(row).join('');$('#cases2').innerHTML=D.cases.filter(anon).map(row).join('');$('#cn').textContent=D.casesNote||'';
const V=D.testimonials||[];$('#review').hidden=!V.length;const quotes=V.map(v=>{const [from,...who]=v.name.split(' · '),hl=x=>v.key&&x.includes(v.key)?x.replace(v.key,'\u0001'+v.key+'\u0002'):x;
  const lines=hl(v.quote).split(/(?<=[^.][.?!]\u0002?)\s+/).map(x=>`<span>${esc(x).replace('\u0001','<mark>').replace('\u0002','</mark>')}</span>`).join('');
  return `<blockquote><p>${lines}</p><footer><b>${esc(who.join(' · ')||from)}</b>${who.length?`<small>${esc(from)}</small>`:''}</footer></blockquote>`});$('#say').innerHTML=quotes.slice(0,4).join('');$('#say2').innerHTML=quotes.slice(4).join('');
const sb=$('#sayb');sb.hidden=quotes.length<5;sb.textContent=`후기 ${quotes.length-4}개 더 보기`;sb.addEventListener('click',()=>{const s=$('#say2');s.hidden=!s.hidden;sb.setAttribute('aria-expanded',!s.hidden);sb.textContent=s.hidden?`후기 ${quotes.length-4}개 더 보기`:'후기 접기'});$('#sn').textContent=D.testimonialsNote||'';
$('#steps').innerHTML=D.process.map(s=>`<li><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join('');$('#ct').innerHTML=D.contract.map(c=>`<span>${esc(c.t)}</span>`).join('');

/* 가격 고르기 */
const P=D.pricing;$('#pick').innerHTML=P.items.map((p,i)=>`<label><input type="checkbox" id="c${i}" value="${i}"${i<3?' checked':''}><span><b>${esc(p.t)}</b><small>${esc(p.d)}</small></span><strong>${man(p.p)}</strong></label>`).join('');
$('#pn').textContent=P.note.replace(/^※\s*/,'')+' '+(P.vat||'');
let msg='';
const calc=()=>{const s=all('#pick input:checked').map(e=>+e.value),t=s.reduce((a,i)=>a+P.items[i].p,0),ev=event&&s.join()==='0,1,2',f=ev?450000:t;
  $('#n').innerHTML=s.length?(ev?`<s>${man(t)}</s>`:'')+(ev?'<small>첫 달</small> ':'')+'월 '+man(f):'골라 주세요';
  $('#pm').innerHTML=sent(!s.length?'맡기고 싶은 채널을 하나 이상 눌러 주세요.':ev?'무료 진단 후 1월 31일까지 계약하시면 적용되는 첫 달 금액이에요. 부가세 별도예요.':s.length===P.items.length?P.pkg.t+' 구성이에요. '+P.pkg.d:'부가세 별도, 1개월 단위 계약이에요.');
  msg=s.length?`안녕하세요, 홈페이지 보고 연락드려요.\n맡기고 싶은 것: ${s.map(i=>P.items[i].t).join(', ')}\n홈페이지 금액: ${ev?'1월 이벤트 첫 달 ':''}월 ${won(f)} (부가세 별도)\n가게 이름: `:''};
$('#pick').addEventListener('change',()=>{calc();const n=$('#n');n.classList.add('ch');requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove('ch')))});calc();
let tt;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)};
/* 누르면 상담 문구를 복사하고 카톡을 엽니다. 복사가 막힌 환경이면 그렇다고 알려 줍니다 */
const copy=m=>{if(!m)return;const no=()=>toast('복사가 안 됐어요. 카톡에서 원하는 서비스를 말씀해 주세요');navigator.clipboard?navigator.clipboard.writeText(m).then(()=>toast('상담 내용을 복사했어요. 카톡에 붙여 넣어 주세요'),no):no()};
$('#ask').addEventListener('click',()=>copy(msg));
$('#mkgo').addEventListener('click',()=>copy(`안녕하세요, 홈페이지 보고 연락드려요.\n가게 이름: ${$('#nm').value.trim()}\n알리고 싶은 소식: ${K[+$('#kd input:checked').value].t}`));

/* 기준·질문·끝 */
$('#acc').innerHTML=D.exposure.map(e=>`<details><summary>네이버 ${esc(e.t)}는 무엇을 볼까요?</summary><div class="bd"><h4>${esc(e.formula)}</h4><ul>${e.items.map(x=>`<li>${x}</li>`).join('')}</ul></div></details>`).join('').replace('검색는','검색은')
+`<details><summary>실제 순위는 어떻게 바뀌었나요?</summary><div class="bd">${D.ranks.map(r=>`<h4>${esc(r.title)}</h4><div class="tb"><table><thead><tr><th>키워드</th><th>1주 차</th><th>4주 차</th><th>변화</th></tr></thead><tbody>${r.rows.map(x=>`<tr>${x.map(y=>`<td>${esc(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">${esc(r.note)}</p>`).join('')}</div></details>`;
$('#en').textContent=D.exposureNote;
$('#fq').innerHTML=D.faq.map(f=>`<details><summary>${esc(f.q)}</summary><div class="bd">${esc(f.a)}</div></details>`).join('');
$('#biz').textContent=[B.name&&'상호 '+B.name,B.ceo&&'대표 '+B.ceo,B.regNo&&'사업자등록번호 '+B.regNo,B.address&&'주소 '+B.address,D.phone].filter(Boolean).join(' · ');$('#dc').textContent=D.disclaimer;

/* 안내 문장은 문장마다 한 덩어리로 묶어, 자리가 모자라면 문장째 다음 줄로 내립니다 */
all('.lead,.note,.sheet>p,#dc,.acc .bd').forEach(e=>{if(!e.children.length)e.innerHTML=sent(e.textContent)});
$('#biz').innerHTML=$('#biz').textContent.split(' · ').map(x=>`<span class="nw">${esc(x)}</span>`).join(' · ');

const nl=all('nav .m a').filter(a=>a.hash),st=()=>{$('.bar').classList.toggle('on',$('.hero').getBoundingClientRect().bottom<0&&$('#contact').getBoundingClientRect().top>innerHeight*.7);$('#nav').classList.toggle('on',scrollY>40);document.body.classList.toggle('past',$('.hero').getBoundingClientRect().bottom<innerHeight*.45);let c='';for(const a of nl){const e=$(a.hash);if(e&&e.getBoundingClientRect().top<innerHeight*.4)c=a.hash}nl.forEach(a=>a.classList.toggle('cur',a.hash===c))};
addEventListener('scroll',st,{passive:true});st();
}
