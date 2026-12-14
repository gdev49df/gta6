{
const BG='_xXjrcPBvqU', RICK='dQw4w9WgXcQ';
const yt=(id,extra)=>`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&controls=0&rel=0&playsinline=1&modestbranding=1${extra}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
const $=id=>document.getElementById(id);
let p=0;
const tick=()=>{
  p=Math.min(100,p+Math.random()*(p>85?0.8:p>60?2:4));
  if(p>97&&p<100&&Math.random()<.7){setTimeout(tick,900);return}
  $('pct').textContent=Math.floor(p)+'%';
  $('bar').style.width=p+'%';
  if(p<100)setTimeout(tick,250);else $('ui').classList.add('ready');
};
$('start').addEventListener('click',()=>{
  $('start').remove();
  $('bg').innerHTML=yt(BG,`&loop=1&playlist=${BG}`);
  setTimeout(tick,800);
});
$('play').addEventListener('click',()=>{
  $('bg').innerHTML='';
  $('rr').insertAdjacentHTML('afterbegin',yt(RICK,''));
  $('rr').classList.add('on');
  document.documentElement.requestFullscreen?.().catch(()=>{});
});
}
