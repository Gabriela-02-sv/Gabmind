// La casa de los cuatro: todas las imágenes vienen de arte.js (ART)
{
let g;const $=i=>document.getElementById(i),cv=$('g'),R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];
g=cv.getContext('2d');
const hour=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60},night=()=>hour()>=18.5||hour()<6;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
/* ---------- guardado ---------- */
let S={h:0,al:{},dec:{},pets:{Luna:0,Pepo:0,Tofy:0,Caramelo:0},best:0,mute:false,last:0,day:'',c:{},done:[],xp:0,race:0,hide:0,pop:0},PH={};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const save=()=>{S.last=Date.now();put('casa4px',S)};
/* ---------- perritos ---------- */
const AN={walk:[0,1,2,3,4,5],sit:[6,6,6,8,6,6,6,6],wag:[6,7],back:[9],up:[10],howl:[10,11,11],lie:[12],sleep:[13,14],bow:[15,16],eat:[17,18],happy:[19,19,7],run:[20,21]},FPS={walk:8,run:9,sit:1.6,wag:5,sleep:.8,bow:5,eat:4,howl:2,happy:3};
const LANE=[168,308,448,589,768],SY=[166,306,446,587],D={};
[['Luna',3,170,40,6],['Pepo',2,420,34,-2],['Tofy',4,120,44,2],['Caramelo',4,234,13,-4]].forEach(([n,room,x,v,l],i)=>D[n]={n,i,room,x,v,l,y:0,on:null,fl:1,pose:'sit',a:1,t:R()*9,job:null,busy:0,cd:0,txt:''});
const ALL=Object.values(D),{Luna,Pepo,Tofy,Caramelo}=D,floorY=d=>LANE[d.room]+d.l;ALL.forEach(d=>d.y=floorY(d));
/* corrutinas: cada yield devuelve dt */
function* wait(s){while(s>0)s-=yield}
function* hop(d,x,y,on){const x0=d.x,y0=d.y;d.pose='run';if(Math.abs(x-x0)>2)d.fl=x>x0?1:-1;for(let t=0;t<1;t+=(yield)*2.6){const k=Math.min(1,t);d.x=x0+(x-x0)*k;d.y=y0+(y-y0)*k-Math.sin(k*3.14)*16}d.x=x;d.y=y;d.on=on}
function* walkX(d,x,k=1){if(d.on)yield*hop(d,d.x+(x>d.x?14:-14),floorY(d),null);d.y=floorY(d);while(Math.abs(d.x-x)>1.5){d.fl=x>d.x?1:-1;d.pose=k>1.5?'run':'walk';const s=d.v*k*(yield);d.x+=Math.sign(x-d.x)*Math.min(s,Math.abs(x-d.x))}d.pose='sit'}
function* mv(d,x,y,k){const q=Math.hypot(x-d.x,y-d.y);d.pose=k>1.5?'run':'walk';if(Math.abs(x-d.x)>1)d.fl=x>d.x?1:-1;const x0=d.x,y0=d.y;for(let m=0;m<q;){m+=d.v*k*(yield);const t=Math.min(1,m/(q||1));d.x=x0+(x-x0)*t;d.y=y0+(y-y0)*t}d.x=x;d.y=y}
function* go(d,room,x,k=1){if(d.st){yield*mv(d,240,SY[d.room],k*1.2);d.st=0}
 while(d.room!=room){const nx=d.room+Math.sign(room-d.room);
  if(Math.max(d.room,nx)==4){yield*walkX(d,30,k);d.pose='walk';for(d.a=1;d.a>0;d.a-=(yield)*3)d.y-=.4;d.room=nx;d.x=30;d.y=floorY(d);for(d.a=0;d.a<1;d.a+=(yield)*3);d.a=1}
  else{yield*walkX(d,234,k);d.st=1;const m=(SY[d.room]+SY[nx])/2;yield*mv(d,302,m,k*1.2);d.room=nx;yield*mv(d,240,SY[nx],k*1.2);d.st=0}}
 yield*walkX(d,x,k)}
function* par(...js){while(js.length){const dt=yield;js=js.filter(j=>!j.started?(j.started=1,!j.next().done):!j.next(dt).done)}}
const BED=[392,428],SOFA=[134,568],CAMA=[234,774];
function* toBed(d,k){if(d.on=='bed')return;yield*go(d,2,450,k);yield*hop(d,...BED,'bed');d.fl=1}
function* toSofa(d,k){if(d.on=='sofa')return;yield*go(d,3,120,k);yield*hop(d,...SOFA,'sofa');d.fl=1}
function* toCama(d,k){if(d.on=='cama')return;yield*go(d,4,250,k);d.x=CAMA[0];d.y=CAMA[1];d.on='cama';d.fl=-1}
const HOME={Luna:[0,1,2,3,3,4],Pepo:[2,2,1,0],Tofy:[4,4,3],Caramelo:[4,4,4,3]},PL=['la azotea','el almacén','el 2do piso','el 1er piso','el patio'],
NOM=['','',''],nc=i=>NOM[i]?'el cuarto de '+NOM[i]:'el cuarto '+(i+1),CU=[[['Azotea',60],['Tendedero',500]],[['Almacén',60],['Cajas',500]],[['Cuarto 1',-14],['Cuarto 2',148],['Cuarto 3',414],['Baño',570]],[['Sala',100],['Cocina',414],['Papás',570]],[['Portón',150],['Macetas',500]]],
cuarto=(f,x)=>{if(x>225&&x<336&&f<4)return'las gradas';if(f==2)return x<62?nc(0):x<230?nc(1):x<492?nc(2):'el baño';if(f==3)return x<230?'la sala':x<492?'la cocina':'el cuarto de los papás';return PL[f]},lug=d=>cuarto(d.room,d.x);
function* idle(d){const sl=night()?.6:.16,q=R();
 if(d==Caramelo&&(d.room==4||R()<.5)){if(d.on!='cama'){d.txt='vuelve despacito a su camita';yield*toCama(d)}d.pose=q<sl+.25?'sleep':'lie';d.txt=d.pose=='sleep'?'duerme en su camita':'descansa y mira el patio';return yield*wait(rnd(6,14))}
 if(q<sl){if(d==Pepo){d.txt='se va a su cama';yield*toBed(d)}else if(d==Luna&&Tofy.on!='sofa'){d.txt='busca el sofá';yield*toSofa(d)}d.pose='sleep';d.txt='está durmiendo';return yield*wait(rnd(8,16))}
 if(q<.62||d.on){const r=pick(HOME[d.n]),c=pick(CU[r]),x=Math.max(-50,Math.min(606,c[1]+rnd(-34,34)));d.txt='va hacia '+cuarto(r,x);yield*go(d,r,x,d==Caramelo?1.2:1.3);if(R()<.5)d.fl*=-1;return yield*wait(.4)}
 d.pose=pick(['sit','wag','lie','sit']);d.txt=d.pose=='lie'?'está echadita en '.replace('echadita',d==Luna?'echadita':'echado')+lug(d):'se sienta en '+lug(d);yield*wait(rnd(4,8))}
/* ---------- globos, partículas, sonido ---------- */
let says=[],fx=[];
function say(d,t,s=1.8){says=says.filter(o=>{if(o.d==d)o.el.remove();return o.d!=d});const el=document.createElement('div');el.className='say px';el.textContent=t;$('says').append(el);says.push({d,s,el})}
const BM={heart:['.##.##.','#######','#######','.#####.','..###..','...#...'],note:['..###','..#.#','..#..','###..','###..'],z:['####','..#.','.#..','####'],bee:['.##.','#yy#','y##y','#yy#'],star:['..#..','.###.','#####','.###.','.#.#.'],polvo:['..###..','.#####.','#######','#######','.##.##.']},BC={heart:'#e23b5a',note:'#fff4dc',z:'#ffffff',bee:'#2a1a22',star:'#f7c83c',polvo:'#e8dcc4'};
const puff=(d,k,n=1)=>{for(let i=0;i<n;i++)fx.push({k,x:d.x+d.fl*12+rnd(-12,12),y:d.y-(d.pose=='sleep'||d.pose=='lie'?38:64)*(d==Luna?.75:1),vx:rnd(-6,6),vy:rnd(-20,-12),t:rnd(1,1.7)})};
let ac;const tone=(a,b,t,ty='square',v=.05,w=0)=>{if(S.mute||!ac||!out)return;const o=ac.createOscillator(),q=ac.createGain(),n=ac.currentTime+w;o.type=ty;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+t);q.gain.setValueAtTime(v,n);q.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(q).connect(out);o.start(n);o.stop(n+t)};
/* sonidos: todo se sintetiza aquí, sin archivos de audio */
let out=null,ruido=null;const vol=()=>{if(out)out.gain.value=S.mute?0:.9};
const audio=()=>{try{if(!ac){try{navigator.audioSession.type='playback'}catch(e){}ac=new(window.AudioContext||webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=6;out=ac.createGain();out.connect(c).connect(ac.destination);vol();ruido=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const b=ruido.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=R()*2-1}if(ac.state!='running')ac.resume()}catch(e){}};
for(const e of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,audio,{passive:true});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
const CUR=(()=>{const c=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;c[i]=Math.tanh(x*3.2)}return c})();
/* voz genérica: tono con curva, aspereza, ruido y resonancias del hocico */
function voz(d,o){if(!ac||!out||S.mute||ac.state!='running')return;const t=ac.currentTime+(o.w||0)+.01,T=o.dur,end=t+T+.05,mix=ac.createGain(),env=ac.createGain(),nodes=[];
 if(o.f){[[1,.6,'sawtooth'],[1.006,.35,'square'],[.5,o.sub||0,'sawtooth']].forEach(([k,v,ty])=>{if(!v)return;const q=ac.createOscillator(),a=ac.createGain();q.type=o.puro?'triangle':ty;o.f.forEach(([p,f],i)=>i?q.frequency.linearRampToValueAtTime(f*k,t+p*T):q.frequency.setValueAtTime(f*k,t));a.gain.value=v;if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg).connect(q.frequency);nodes.push(l)}q.connect(a).connect(mix);nodes.push(q)})}
 if(o.n){const b=ac.createBufferSource(),a=ac.createGain();b.buffer=ruido;b.loop=true;b.loopStart=0;a.gain.value=o.n;b.connect(a).connect(mix);b.start(t,R()*1.5);b.stop(end)}
 let src=mix;if(o.am){const a=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();a.gain.value=1-o.am[1]/2;l.type='sawtooth';l.frequency.setValueAtTime(o.am[0]*.85,t);l.frequency.linearRampToValueAtTime(o.am[0]*1.2,t+T*.5);l.frequency.linearRampToValueAtTime(o.am[0]*.8,t+T);lg.gain.value=o.am[1]/2;l.connect(lg).connect(a.gain);src.connect(a);src=a;nodes.push(l)}
 if(o.dist){const w=ac.createWaveShaper();w.curve=CUR;src.connect(w);src=w}
 for(const[f,q,v,f2]of o.res){const b=ac.createBiquadFilter(),a=ac.createGain();b.type=q?'bandpass':'lowpass';b.frequency.setValueAtTime(f,t);if(f2)b.frequency.linearRampToValueAtTime(f2,t+T);b.Q.value=q||.7;a.gain.value=v;src.connect(b).connect(a).connect(env)}
 const far=d&&d.n&&!vis(d)?bulla>0?.65:.3:1,V=(o.v||.5)*far,A=o.a||.01;env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(V,t+A);env.gain.setValueAtTime(V,t+Math.max(A,T*(o.hold||.35)));env.gain.exponentialRampToValueAtTime(.0008,t+T);
 let last=env;if(ac.createStereoPanner&&d){const p=ac.createStereoPanner();p.pan.value=Math.max(-.8,Math.min(.8,(d.x-camX-W/2)/W));env.connect(p);last=p}last.connect(out);nodes.forEach(n=>{n.start(t);n.stop(end)})}
/* tono, tamaño del hocico y fuerza de cada uno */
const TB={Luna:[400,1.55,.8],Pepo:[135,.78,1.15],Tofy:[215,1,1],Caramelo:[175,.9,.6]};
function ladra(d,w=0,k=1,v=1){const[f,m,g]=TB[d.n],p=f*rnd(.92,1.1)*k;voz(d,{w,dur:(d==Luna?.14:d==Pepo?.24:.19)*rnd(.9,1.15),f:[[0,p*.75],[.18,p*1.75],[.5,p*1.35],[1,p*.6]],sub:d==Pepo?.5:.2,n:.5,dist:1,res:[[620*m,2.2,1.3],[1250*m,3,.9],[2500*m,3,.35],[300*m,0,.5]],v:1.25*g*v,a:.006,hold:.3})}
function bark(d,w=0){ladra(d,w);if(R()<.8)ladra(d,w+rnd(.2,.3),rnd(.95,1.12));if(R()<.25)ladra(d,w+.52)}
/* gruñido: grave, áspero, con garganta que vibra */
function grune(d,T=1.2,w=0,v=1){const[f,m,g]=TB[d.n],p=Math.max(62,f*.42);voz(d,{w,dur:T,f:[[0,p*.9],[.4,p*1.15],[.75,p*1.3],[1,p*.85]],sub:.5,n:.75,am:[rnd(24,31),.95],dist:1,res:[[260*m,1.5,1.2,380*m],[720*m,2.2,.8,900*m],[1900*m,2,.22]],v:.5*g*v,a:.12,hold:.7})}
/* tarascada: gruñido que sube y se corta */
function tarasca(d,w=0){const[f,m,g]=TB[d.n];voz(d,{w,dur:rnd(.3,.5),f:[[0,f*.6],[.45,f*1.9],[.8,f*1.5],[1,f*.7]],sub:.4,n:1,am:[rnd(38,55),.7],dist:1,res:[[800*m,1.6,1.1,1300*m],[2100*m,2,.7],[3400*m,2.5,.3]],v:.55*g,a:.03,hold:.6});voz(d,{w:w+.34,dur:.04,n:1,res:[[2600,1.5,1]],v:.4,a:.002})}
function pelea(T=1.5,k=1){const a=[Pepo,Tofy];grune(Pepo,T*1.05,0,k);grune(Tofy,T,.12,k);for(let t=rnd(.1,.3);t<T;t+=rnd(.16,.34)/k){const d=pick(a);R()<.6?ladra(d,t,rnd(1,1.3),1.1):tarasca(d,t)}}
function howl(d,w=0){const[f,m,g]=TB[d.n],p=f*1.6;voz(d,{w,dur:1.5,f:[[0,p*.7],[.2,p*1.35],[.65,p*1.4],[1,p*.85]],vib:[5.5,p*.02],n:.06,res:[[620*m,1.4,1.1],[1200*m,2,.5],[500,0,.4]],v:.6*g,a:.15,hold:.65})}
function gime(d,w=0,v=1){const p=d==Luna?1050:d==Pepo?620:800;voz(d,{w,dur:.42,puro:1,f:[[0,p],[.35,p*1.4],[1,p*.8]],vib:[9,p*.02],res:[[p*1.3,1,1]],v:.4*v,a:.05,hold:.5})}
function jadea(d){for(let i=0;i<4;i++)voz(d,{w:i*.17,dur:.12,n:1,res:[[i%2?1500:2200,1.2,1]],v:.2,a:.03,hold:.4})}
const ronca=d=>{const m=TB[d.n][1];voz(d,{dur:1.1,f:[[0,62*m],[1,78*m]],n:.8,am:[19,.8],res:[[330*m,1.3,1]],v:.3,a:.35,hold:.6});voz(d,{w:1.4,dur:.8,n:1,res:[[900*m,1,1,500*m]],v:.035,a:.3,hold:.4})};
const mastica=d=>{for(let i=0;i<2;i++)voz(d,{w:i*.06,dur:.05,n:1,res:[[rnd(900,2200),2,1]],v:.2,a:.003})},olfatea=d=>{for(let i=0;i<3;i++)voz(d,{w:i*.16,dur:.09,n:1,res:[[2800,1,1,3800]],v:.08,a:.03})};
const chapoteo=d=>{voz(d,{dur:.7,n:1,res:[[1400,.8,1,500],[4200,1,.4,1800]],v:.8,a:.01,hold:.15});for(let i=0;i<7;i++)voz(d,{w:.2+i*.12,dur:.09,puro:1,f:[[0,rnd(400,700)],[1,rnd(900,1500)]],res:[[1200,0,1]],v:.1})};
const maulla=()=>{const d={x:200};for(const w of[0,.9])voz(d,{w,dur:.65,f:[[0,520],[.3,820],[.7,740],[1,430]],n:.08,res:[[900,2,1,1500],[2300,3,.5,1700]],v:.5,a:.08,hold:.5})},bufa=()=>voz({x:220},{dur:.7,n:1,res:[[5200,.8,1],[2600,1,.5]],v:.28,a:.04,hold:.5});
const motor=(T,back)=>voz({x:260},{dur:T,f:back?[[0,78],[.5,62],[1,38]]:[[0,34],[.15,62],[.5,80],[1,112]],sub:.6,n:.3,am:[17,.45],dist:1,res:[[170,1,1.2],[420,1.2,.5]],v:.3,a:.2,hold:.6});
const grada=d=>{voz(d,{dur:.16,puro:1,f:[[0,rnd(820,980)],[1,700]],n:.5,res:[[1900,7,1],[900,5,.7]],v:.45,a:.002,hold:.05})};
/* ruiditos según lo que hace cada uno, y ambiente de día o de noche */
let amb=3;function foley(dt){for(const d of ALL){if((d.fo=(d.fo||R()*2)-dt)>0)continue;if(!vis(d)||d.a<1){d.fo=.6;continue}
  if(d.st&&d.pose!='sit'){grada(d);d.fo=d.pose=='run'?.13:.24}else if(d.pose=='sleep'){ronca(d);d.fo=rnd(3.6,4.4)}else if(d.pose=='eat'){mastica(d);d.fo=.34}else if(d.pose=='up'){olfatea(d);d.fo=rnd(1.4,2.4)}else if(['happy','wag'].includes(d.pose)){jadea(d);d.fo=rnd(2,4)}else d.fo=.4}
 if((amb-=dt)<0&&!(dance>0)){const x={x:camX+rnd(0,W)};if(night()){amb=rnd(.9,2.4);for(let i=0;i<3;i++)voz(x,{w:i*.075,dur:.05,puro:1,f:[[0,4300],[1,4200]],res:[[4300,2,1]],v:.022})}else{amb=rnd(2.5,7);const p=rnd(2300,3400),n=2+(R()*4|0);for(let i=0;i<n;i++)voz(x,{w:i*.13,dur:.09,puro:1,f:[[0,p],[.5,p*rnd(1.1,1.35)],[1,p*.95]],res:[[p,1,1]],v:.035})}}}
const ding=()=>{tone(660,660,.1,'triangle',.08);tone(990,990,.2,'triangle',.08,.1)};
/* ---------- momentos del álbum ---------- */
let M=null;let bulla=0,aMano=0,taps=0,cat=null,sock=0,caught=0,dance=0,game=null,bub=[],car={x:0,out:0,t:0};
function* shot(id,d,s){M={id,d,t:s};while(M&&M.id==id&&M.t>0)M.t-=yield;M=null}
const ev=function*(f,s,n){for(let i=0;i<n;i++){f();yield*wait(s)}};
const K=[
['sofa','Reina del sofá',1,[Luna],'Luna y su sitio favorito',function*(){yield*toSofa(Luna);Luna.pose='lie';yield*shot('sofa',Luna,8)}],
['mimos','Modo engreída',1,[Luna],'Acaricia a Luna tres veces seguidas',function*(){Luna.pose='happy';gime(Luna);say(Luna,'¡Más mimos!');puff(Luna,'heart',5);yield*shot('mimos',Luna,7)},()=>S.al.mimos],
['visita','Visita a Pepo',1,[Luna,Pepo],'Luna sube a ver a alguien',function*(){yield*par(toBed(Pepo),go(Luna,2,472,2));Pepo.pose='lie';Luna.fl=-1;Luna.pose='wag';puff(Luna,'heart',2);yield*shot('visita',Luna,8)}],
['abejita','Abejita a toda velocidad',2,[Luna],'A veces a Luna le entra la locura',function*(){M={id:'abejita',d:Luna,t:99};bark(Luna);for(const x of[206,60,206,60,180])yield*par(go(Luna,3,x,3.4),ev(()=>puff(Luna,'bee'),.12,9));Luna.pose='happy';yield*shot('abejita',Luna,3)}],
['reno','Siesta con el reno',2,[Luna],'De noche, en el sofá',function*(){yield*toSofa(Luna);Luna.x=146;Luna.pose='sleep';yield*shot('reno',Luna,9)},night],
['manta','Dueño de la manta roja',1,[Pepo],'Pepo no comparte su cama',function*(){yield*toBed(Pepo);Pepo.pose='sleep';yield*shot('manta',Pepo,8)}],
['canta','Pepo, el cantante',2,[Pepo],'Se oye música en el 4to piso',function*(){yield*go(Pepo,0,90,2);Pepo.pose='howl';say(Pepo,'¡Auuuu!',3);M={id:'canta',d:Pepo,t:8};yield*ev(()=>{howl(Pepo);puff(Pepo,'note',2)},1.6,4);yield*shot('canta',Pepo,2)}],
['ventana','Vigilante de la calle',1,[Pepo],'Nada se le escapa por la ventana',function*(){yield*go(Pepo,2,426,1.6);Pepo.fl=1;Pepo.pose='up';yield*shot('ventana',Pepo,8)}],
['bow','¿Jugamos?',1,[Tofy],'La invitación de Tofy',function*(){yield*go(Tofy,4,112,1.8);Tofy.fl=1;Tofy.pose='bow';bark(Tofy);say(Tofy,'¿Jugamos?');yield*shot('bow',Tofy,8)}],
['posa','Galán del patio',1,[Tofy],'Tofy sabe posar',function*(){yield*go(Tofy,4,130,1.5);Tofy.fl=-1;Tofy.pose='sit';yield*shot('posa',Tofy,8)}],
['siesta','Se le acabó la pila',1,[Tofy],'Hasta Tofy se cansa',function*(){yield*go(Tofy,4,104,1.5);Tofy.pose='sleep';yield*shot('siesta',Tofy,8)}],
['pelota','¡La atrapó!',2,[Tofy],'Haz 6 toques seguidos con la pelota',null,()=>0],
['plato','¡Come, Caramelo!',1,[Tofy,Caramelo],'Tofy insiste mucho',function*(){yield*par(toCama(Caramelo,2),go(Tofy,4,118,1.8));Caramelo.pose='lie';Tofy.fl=1;Tofy.pose='wag';bark(Tofy);say(Tofy,'¡Come!');M={id:'plato',d:Tofy,t:8};yield*wait(2);say(Caramelo,'No quiero');yield*wait(2);bark(Tofy);say(Tofy,'¡Un poquito!');yield*shot('plato',Tofy,4.5)}],
['no','No, gracias',1,[Caramelo,Tofy],'La cara de Caramelo ante su plato',function*(){yield*par(toCama(Caramelo,2),go(Tofy,4,114,1.8));Tofy.fl=1;Tofy.pose='sit';Caramelo.on='cama';Caramelo.pose='back';say(Caramelo,'Mmm… no',2.5);yield*shot('no',Caramelo,8)}],
['comio','¡Comió solito!',3,[Caramelo,Tofy],'Dale 5 caricias a Caramelo en un día',function*(){yield*par(toCama(Caramelo,2),go(Tofy,4,100,2));Caramelo.x=222;Caramelo.pose='eat';Tofy.fl=1;Tofy.pose='happy';say(Tofy,'¡Siii!');puff(Tofy,'heart',5);ding();yield*shot('comio',Caramelo,10);Caramelo.x=CAMA[0];Caramelo.pose='sleep';S.c.eat=1},()=>(S.c.Caramelo||0)>=5&&!S.c.eat],
['abuelito','Siesta de abuelito',1,[Caramelo],'Pasa casi todo el día',function*(){yield*toCama(Caramelo);Caramelo.pose='sleep';yield*shot('abuelito',Caramelo,8)}],
['paseo','Paseo sin apuro',2,[Caramelo],'Hoy Caramelo se animó a caminar',function*(){yield*go(Caramelo,4,90,1.6);M={id:'paseo',d:Caramelo,t:20};yield*go(Caramelo,4,170,1);Caramelo.pose='happy';yield*shot('paseo',Caramelo,4)}],
['compania','Buena compañía',1,[Luna,Caramelo],'Luna acompaña al mayor de la casa',function*(){yield*par(toCama(Caramelo,2),go(Luna,4,150,2));Caramelo.pose='lie';Luna.fl=1;Luna.pose='lie';puff(Luna,'heart',2);yield*shot('compania',Luna,8)}],
['paz','Luna pone paz',3,[Pepo,Tofy,Luna],'Si Pepo baja al 1er piso, ¡sepáralos!',function*(){alerta('¡Pepo está bajando al 1er piso!',Pepo);Luna.busy=2;Luna.job=(function*(){yield*go(Luna,3,420,3);Luna.fl=-1;Luna.pose='sit';yield*wait(60)})();Luna.job.next();yield*par(go(Pepo,3,186,2.2),go(Tofy,3,58,2));Pepo.fl=-1;Tofy.fl=1;Pepo.pose=Tofy.pose='bow';grune(Pepo,1.6);grune(Tofy,1.4,.4);yield*wait(.9);taps=0;big('¡Ya, ya! Sepáralos',()=>{taps++;tone(500,300,.06)});const man=aMano;aMano=0;let t=man?14:10,g=0,c=0,hit=0,fz=1;while(taps<12&&t>0){const dt=yield;t-=dt;c+=dt;if((g-=dt)<0){g=1.5;const gr=R()<.5;say(gr?Pepo:Tofy,pick(['¡Grrrr!','¡GRRR!']),1.2);say(gr?Tofy:Pepo,pick(['¡GUAU!','¡GUAU GUAU!']),1.2);pelea(1.5)}
  /* se tantean, se lanzan, chocan y retroceden */
  const q=c%1.6,k=q<.5?0:q<.72?(q-.5)/.22:q<1?1:Math.max(0,1-(q-1)/.45);if(q<.5){if(hit){hit=0;fz=rnd(.8,1.1)}Pepo.pose=c%3.2<1.6?'howl':'bow';Tofy.pose=c%3.2<1.6?'bow':'howl'}else Pepo.pose=Tofy.pose='run';
  if(k==1&&!hit){hit=1;shake=.4;tarasca(Pepo);tarasca(Tofy,.1);for(let i=0;i<26;i++)fx.push({k:i%6?'polvo':'star',x:118+rnd(-26,26),y:Tofy.y-rnd(2,62),vx:rnd(-46,46),vy:rnd(-34,8),t:rnd(.35,.9)})}
  const j=k==1?Math.sin(c*55)*2.5:0;Pepo.x=186-30*k*fz+j;Tofy.x=58+30*k*fz-j;Pepo.fl=-1;Tofy.fl=1;info(`¡Toca rápido! ${taps} de 12`)}Pepo.pose=Tofy.pose='bow'
 big();const w=taps>=12;if(w){gime(Tofy,.2);gime(Pepo,.5);const pr=man?5:15;gain(pr);toast(`¡Los separaste a tiempo! +${pr}`);ding()}else{pelea(1.4,1.5);shake=.6;toast('¡Uy! Luna vino a poner orden')};Luna.busy=1;Luna.job=null;yield*go(Luna,3,124,4);Luna.fl=1;Luna.pose='happy';say(Luna,w?'¡Eso!':'¡Ya, ya!',3);Pepo.x=186;Tofy.x=58;Pepo.pose=Tofy.pose='sit';puff(Luna,'heart',4);yield*shot('paz',Luna,9);yield*par(go(Pepo,2,420,2.2),go(Tofy,4,120,1.5))}],
['duo','Dúo a distancia',3,[Pepo,Tofy],'De noche, uno arriba y otro abajo',function*(){yield*par(go(Pepo,0,120,2),go(Tofy,4,120,1.5));Pepo.pose=Tofy.pose='howl';M={id:'duo',d:Pepo,t:12};yield*ev(()=>{howl(Pepo);puff(Pepo,'note',2);puff(Tofy,'note',2)},1.7,6);yield*shot('duo',Pepo,2)},night],
['todos','Todos dormiditos',3,ALL,'Tarde en la noche, si tienes suerte',function*(){yield*par(toBed(Pepo),toSofa(Luna),go(Tofy,4,104,1.6),toCama(Caramelo,1.5));ALL.forEach(d=>d.pose='sleep');yield*shot('todos',Luna,14)},()=>hour()>=20||hour()<6],
['arbolito','Navidad en la sala',2,[Luna],'Necesitas el arbolito',function*(){yield*go(Luna,3,104,2);Luna.fl=-1;Luna.pose='wag';yield*shot('arbolito',Luna,8)},()=>S.dec.arbol==1],
['chapuzon','¡Al agua!',2,[Tofy],'Necesitas la piscinita',function*(){yield*go(Tofy,4,136,2);yield*hop(Tofy,92,780,'agua');chapoteo(Tofy);bark(Tofy);Tofy.pose='happy';yield*shot('chapuzon',Tofy,9)},()=>S.dec.piscina==1],
['familia','Foto familiar',3,ALL,'Consigue otras 18 fotos primero',function*(){yield*par(go(Pepo,4,270,2),go(Tofy,4,76,1.5),go(Luna,4,140,2),go(Caramelo,4,196,2.4));[Pepo.fl,Tofy.fl,Luna.fl,Caramelo.fl]=[-1,1,1,-1];ALL.forEach(d=>d.pose='happy');puff(Luna,'heart',4);yield*shot('familia',Luna,16);yield*go(Pepo,2,420,2.2)},()=>K.filter(k=>S.al[k.id]).length>=18],
['gato','¡Gato en la azotea!',2,[Pepo],'Pepo cuida el 4to piso',function*(){cat={x:228,t:0};maulla();alerta('¡Hay un gato en el 4to piso!',Pepo,0);yield*go(Pepo,0,104,2.6);Pepo.fl=1;Pepo.pose='howl';M={id:'gato',d:Pepo,t:9};yield*ev(()=>{bark(Pepo);say(Pepo,'¡Guau!',.8)},1.2,6);yield*shot('gato',Pepo,2);cat.go=1;bufa();yield*wait(2);cat=null}],
['sol','Siesta con vista',1,[Pepo],'De día, en la azotea',function*(){yield*go(Pepo,0,60,1.8);Pepo.pose='sleep';yield*shot('sol',Pepo,8)},()=>!night()],
['caja','Caja a su medida',1,[Pepo],'Pepo explora el almacén',function*(){yield*go(Pepo,1,420,1.9);yield*hop(Pepo,384,318,'caja');Pepo.clip=268;Pepo.fl=1;Pepo.pose='sit';gime(Pepo);say(Pepo,'¿Quepo?');yield*shot('caja',Pepo,8);Pepo.clip=0;yield*hop(Pepo,440,floorY(Pepo),null)}],
['hermanos','Visita a los tres cuartos',1,[Luna],'Luna pasa lista en el 2do piso',function*(){yield*go(Luna,2,-30,2.4);Luna.pose='wag';say(Luna,`¿${NOM[0]||'Hola'}?`);yield*wait(1.4);yield*go(Luna,2,150,2);Luna.pose='wag';say(Luna,`¿${NOM[1]||'Y aquí'}?`);yield*wait(1.4);yield*go(Luna,2,430,2.4);Luna.fl=-1;Luna.pose='happy';say(Luna,`¡${NOM[2]||'Te encontré'}!`);yield*shot('hermanos',Luna,8)}],
['ducha','Día de baño',2,[Luna],'Alguien se metió a la tina',function*(){yield*go(Luna,2,590,2.4);yield*hop(Luna,534,438,'tina');Luna.clip=408;chapoteo(Luna);gime(Luna,.5);Luna.fl=1;Luna.pose='sit';say(Luna,'¡Nooo!');M={id:'ducha',d:Luna,t:10};yield*ev(()=>bub.length<14&&bub.push({x:Luna.x+rnd(-30,30),y:404,r:rnd(3,7),v:rnd(8,18),p:rnd(0,6),solo:1}),.35,22);yield*shot('ducha',Luna,3);Luna.clip=0;yield*hop(Luna,590,floorY(Luna),null)}],
['cocina','Algo huele rico',1,[Tofy],'Tofy ronda la cocina',function*(){yield*go(Tofy,3,446,1.9);Tofy.fl=-1;Tofy.pose='up';say(Tofy,'Mmm…');yield*shot('cocina',Tofy,8)}],
['papas','En la cama de los papás',2,[Tofy],'Aprovecha que no hay nadie',function*(){yield*go(Tofy,3,600,1.9);yield*hop(Tofy,556,568,'cama2');Tofy.fl=1;Tofy.pose='sleep';yield*shot('papas',Tofy,9)}],
['ronda','Inspectora de pisos',1,[Luna],'Luna revisa hasta la azotea',function*(){yield*go(Luna,0,120,2.4);Luna.fl=-1;Luna.pose='happy';say(Luna,'Todo en orden');yield*shot('ronda',Luna,8)}],
['media','Ladrona de medias',2,[Luna],'¡Tócala antes de que se escape!',function*(){yield*go(Luna,2,420,2.8);sock=1;caught=0;alerta('¡Luna se robó una media!',Luna);const run=(function*(){yield*go(Luna,4,150,2.1);yield*go(Luna,0,60,2.1)})();run.next();while(!caught){info('¡Atrapa a Luna! Tócala');if(run.next(yield).done)break}
 if(caught){gain(12);ding();toast('¡La atrapaste! +12');if(Luna.st)yield*go(Luna,Luna.room,190,2);Luna.pose='happy';say(Luna,'Jeje');yield*shot('media',Luna,7)}else{toast('Se escapó con la media');Luna.pose='happy';yield*wait(2)}sock=0}],
['vista','Atardecer en la azotea',3,[Luna,Pepo],'Entre las 5 y las 6:30 de la tarde',function*(){yield*par(go(Pepo,0,60,2),go(Luna,0,140,2));Luna.fl=-1;Pepo.fl=1;Pepo.pose=Luna.pose='sit';puff(Luna,'heart',3);yield*shot('vista',Luna,12)},()=>hour()>=17&&hour()<18.5],
['carro','¡Ya volvieron!',2,ALL,'Manda a pasear el carro y espera',function*(){bulla=13;
 const ruido=(function*(){let pr;while(bulla>0){let d=pick(ALL);if(d==pr)d=pick(ALL);pr=d;if(R()<.7){bark(d);say(d,pick(['¡Guau!','¡Guau guau!','¡Llegaron!']),1)}else{howl(d);say(d,'¡Auuuu!',1.5)}yield*wait(rnd(.18,.45))}})(),
 fiesta=function*(d,ir,fl){yield*ir;d.fl=fl;while(bulla>0){d.pose=pick(['howl','howl','happy','bow']);if(R()<.5)puff(d,'heart');yield*wait(rnd(.6,1.2))}d.pose='happy'};
 yield*par(ruido,fiesta(Tofy,go(Tofy,4,150,3),1),fiesta(Luna,go(Luna,4,112,3.4),1),fiesta(Caramelo,toCama(Caramelo,3),-1),fiesta(Pepo,go(Pepo,0,190,2.8),1),(function*(){yield*wait(4);yield*shot('carro',Tofy,9)})())},()=>0],
['copiloto','Copiloto',3,[Tofy],'A Tofy le gusta el carro rojo',function*(){yield*go(Tofy,4,230,2);for(Tofy.a=1;Tofy.a>0;Tofy.a-=(yield)*3);Tofy.x=262;Tofy.y=757;Tofy.on='carro';Tofy.clip=713;Tofy.fl=1;Tofy.pose='happy';Tofy.a=1;bocina();say(Tofy,'¡Vamos!');yield*shot('copiloto',Tofy,9);Tofy.clip=0;Tofy.on=null;Tofy.x=150;Tofy.y=floorY(Tofy)},()=>car.x==0&&!car.out],
['carrera','Campeona de las gradas',2,[Luna,Pepo],'Gana una carrera con Luna',null],
['escondite','¡Te encontré!',2,[Luna],'Encuentra a Luna escondida',null],
['fiesta','Fiesta en casa',2,ALL,'Prende la música',null],
['burbujas','Lluvia de burbujas',2,[Tofy],'Revienta 15 burbujas en una ronda',null]
].map(([id,name,r,cast,hint,run,ok])=>({id,name,r,cast,hint,run,ok})),KM=Object.fromEntries(K.map(k=>[k.id,k]));
let scene=null,sc=null,next=2.5,recent=[];
function play(k){if(!k.run||game)return;sc=k;recent=[k.id,...recent].slice(0,4);k.cast.forEach(d=>{d.busy=1;d.a=1;d.job=null});scene=k.run();scene.next()}
function direct(dt){if(scene){if(scene.next(dt).done){sc.cast.forEach(d=>{d.busy=0;d.job=null;if(d.on=='agua'){d.on=null;d.y=floorY(d)}});scene=sc=null;M=null;next=rnd(2.5,5.5)}return}
 if(game||(next-=dt)>0||ball.live)return;const c=K.filter(k=>k.run&&(!k.ok||k.ok()&&k.id!='mimos')&&!recent.includes(k.id)&&!k.cast.some(d=>d.busy)),want=retos().map(q=>q.foto);
 const w=c.map(k=>(S.al[k.id]?1:5)/(k.r*.8)*(want.includes(k.id)?3:1));let q=R()*w.reduce((a,b)=>a+b,0),i=0;while((q-=w[i])>0&&i<c.length-1)i++;c[i]?play(c[i]):next=3}
/* ---------- pelota ---------- */
const ball={x:150,y:774,vx:0,vy:0,live:0,n:0,hold:0};
function kick(px){if(ball.hold||ball.live&&ball.vy<-30)return;if(!ball.live){ball.live=1;ball.n=0;if(!Tofy.busy){Tofy.busy=2;Tofy.job=catcher()}}ball.n++;const f=1+Math.min(.5,ball.n*.02);ball.vy=-185*Math.sqrt(f);ball.g=230*f;ball.vx=Math.max(-75,Math.min(75,(ball.x-px)*5+rnd(-28,28)));tone(300+ball.n*28,500+ball.n*28,.09,'triangle',.1);ball.msg=1}
function* catcher(){if(Tofy.room!=4||Tofy.on)yield*go(Tofy,4,Math.max(64,Math.min(290,ball.x)),3);
 while(ball.live){const dt=yield,x=ball.x-Tofy.fl*18;if(Math.abs(x-Tofy.x)>5){Tofy.fl=x>Tofy.x?1:-1;Tofy.pose='run';Tofy.x+=Math.sign(x-Tofy.x)*62*dt}else Tofy.pose='happy'}
 const n=ball.last;yield*walkX(Tofy,ball.x-Math.sign(ball.x-Tofy.x||1)*30,2);ball.hold=1;bark(Tofy);
 if(n>=6){Tofy.pose='happy';say(Tofy,'¡La tengo!');puff(Tofy,'heart',4);yield*shot('pelota',Tofy,6)}yield*walkX(Tofy,122,1.6);Tofy.fl=1;ball.hold=0;ball.x=150;ball.y=774;Tofy.pose='bow';yield*wait(2);Tofy.busy=0;Tofy.job=null}
function ballStep(dt){if(ball.hold){ball.x=Tofy.x+Tofy.fl*44;ball.y=Tofy.y-46;return}if(!ball.live)return;ball.vy+=ball.g*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;if(ball.x<56||ball.x>320){ball.vx*=-1;ball.x=Math.max(56,Math.min(320,ball.x))}
 if(ball.y>=774&&ball.vy>0){ball.y=774;ball.live=0;const n=ball.last=ball.n;count('toques',n,1);const rec=n>S.best&&n>2;if(n>2)gain(Math.min(25,n));if(rec)S.best=n;save();toast(rec?`¡Nuevo récord: ${n} toques!`:n>2?`${n} toques seguidos. Récord: ${S.best}`:'Tócala otra vez antes de que caiga');if(rec)ding()}}
/* ---------- premios y retos ---------- */
const hud=()=>{$('hn').textContent=S.h;$('lv').textContent='Nv '+lvl();$('xp').style.width=((S.xp||0)-30*(lvl()-1)**2)/(30*(2*lvl()-1))*100+'%'};
const lvl=()=>Math.floor(Math.sqrt((S.xp||0)/30))+1;
function gain(n){const a=lvl();S.h+=n;S.xp=(S.xp||0)+n;if(lvl()>a){S.h+=15;setTimeout(()=>{toast(`¡La casa subió al nivel ${lvl()}! +15`);ding()},1500)}hud()}
let tt;function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,2600)}
function count(k,n=1,max){newDay();S.c[k]=max?Math.max(S.c[k]||0,n):(S.c[k]||0)+n;for(const q of retos())if(!S.done.includes(q.id)&&q.v()>=q.n){S.done.push(q.id);gain(20);setTimeout(()=>{toast('¡Reto cumplido! +20 corazones');ding()},2700)}save()}
function newDay(){if(S.day!=today()){S.day=today();S.c={};S.done=[]}}
function retos(){const s=[...today()].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),n=ALL[s%4].n,f=K.filter(k=>k.r==1&&k.id!='mimos'&&k.id!='sol'),k=f[(s>>3)%f.length];
 const J=[{t:'Llega a 8 toques con la pelota',n:8,v:()=>S.c.toques||0},{t:'Gana una carrera con Luna',n:1,v:()=>S.c.race||0},{t:'Encuentra a Luna 2 veces',n:2,v:()=>S.c.hide||0},{t:'Revienta 20 burbujas',n:20,v:()=>S.c.pop||0},{t:'Haz una fiesta',n:1,v:()=>S.c.party||0}];
 return[{id:'a2',t:`Haz 8 caricias a ${n}`,n:8,v:()=>S.c[n]||0},{id:'b2',...J[s%5]},{id:'c2',...J[(s%5+1+(s>>5)%4)%5]},{id:'d2',t:`Fotografía “${k.name}”`,n:1,v:()=>S.c['f_'+k.id]||0,foto:k.id}]}
function pet(d){if(d==Luna&&sock){caught=1;return}if(game)return game.tap?.(d);puff(d,'heart',2);tone(520,780,.12,'sine',.05);if(d.pose=='sleep')grune(d,.5,0,.35);else if(R()<.4)gime(d,0,.6);else jadea(d);d.n3=(d.n3||0)+1;clearTimeout(d.tm);d.tm=setTimeout(()=>d.n3=0,2500);S.pets[d.n]++;if(d.cd<=0){d.cd=5;gain(1)}count(d.n);
 if(d==Luna&&d.n3>=3&&!scene&&!d.busy&&d.a==1){d.n3=0;return play(KM.mimos)}
 if(!d.busy&&d.a==1&&d.pose!='sleep'){const on=d.on;d.job=(function*(){d.pose=on?'lie':'happy';d.txt='disfruta tus caricias';yield*wait(2)})();d.job.next()}}
function snap(){if(!M)return toast('Espera: cuando pase algo especial, te aviso');if(!vis(M.d)){follow=M.d;return}const k=KM[M.id],nu=!S.al[k.id],al=['duo','todos'].includes(k.id),wd=['familia','paz','vista','carro'].includes(k.id),w=al?738:wd?240:128,h=al?800:wd?130:96,c=document.createElement('canvas');c.width=w;c.height=h;
 const x=al?-90:Math.max(-90,Math.min(648-w,M.d.x-w/2+(wd?0:M.d.fl*6))),y=al?0:(M.d.clip?M.d.clip-62:M.d.y-(wd?100:78));c.getContext('2d').drawImage(ext,0,0,W,H,0,0,Math.max(w,W),Math.max(h,H));{const g0=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;paint(clock,-Math.round(x),-Math.round(y));g=g0}let src;if(al){const m=document.createElement('canvas');m.width=369;m.height=400;m.getContext('2d').drawImage(c,0,0,369,400);src=m.toDataURL()}else src=c.toDataURL();
 S.al[k.id]=(S.al[k.id]||0)+1;if(nu||!PH[k.id]){PH[k.id]=src;put('casa4fotos',PH)}const p=nu?[0,10,20,40][k.r]:3;gain(p);count('fotos');count('f_'+k.id);M=null;
 $('fl').className='';void $('fl').offsetWidth;$('fl').className='x';tone(1800,900,.05);if(nu)ding();
 $('pola').innerHTML=`<img alt="" src="${src}"><h2>${k.name}</h2><p>${nu?'¡Nueva en el álbum!':'Repetida'} +${p}</p>`;$('pola').hidden=false;clearTimeout(snap.t);snap.t=setTimeout(()=>$('pola').hidden=true,nu?2600:1500)}
$('foto').onclick=$('cam').onclick=snap;
/* ---------- dibujo ---------- */
const DEC=[['luces','Luces de colores',25,'De noche se prenden'],['alfombra','Alfombra tejida',40,'Con diseño andino'],['flores','Macetas de cantutas',50,'Para alegrar la azotea'],['arbol','Arbolito de Navidad',70,'Trae un momento nuevo'],['estrella','Lámpara de estrella',80,'Ilumina la sala'],['piscina','Piscinita con patito',100,'Trae un momento nuevo'],['casita','Casita de madera',130,'Frente al portón'],['parlante','Parlante fiestero',90,'Para la sala'],['sombrilla','Sombrilla',110,'Para el patio'],['puff','Puff morado',120,'Para el segundo cuarto'],['cuadro','Retrato de los cuatro',180,'Para el cuarto de la manta roja']];
let IM={},s=1,W=288,H=560,ox=0,oy=0,ext=document.createElement('canvas'),extK='',cer=document.createElement('canvas');
const lerp=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),SK=[[0,[20,24,62],[52,52,110]],[5,[28,32,78],[90,70,120]],[6.2,[110,150,200],[250,190,150]],[8,[92,180,220],[190,230,235]],[16,[92,180,220],[190,230,235]],[17.7,[110,110,180],[250,160,110]],[18.7,[40,40,100],[130,80,130]],[20,[20,24,62],[52,52,110]],[24,[20,24,62],[52,52,110]]];
function exterior(){const h=hour(),k=[W,H,Math.round(h*12)].join();if(k==extK)return;extK=k;ext.width=W;ext.height=H;const e=ext.getContext('2d');let i=0;while(SK[i+1][0]<=h)i++;const t=(h-SK[i][0])/(SK[i+1][0]-SK[i][0]),a=lerp(SK[i][1],SK[i+1][1],t),b=lerp(SK[i][2],SK[i+1][2],t),n=night();
 const hz=H*.8,B=18;for(let y=0;y<H;y++){const q=y/hz*B,f=q%1;for(let p=0;p<2;p++){e.fillStyle=`rgb(${lerp(a,b,Math.min(1,(Math.floor(q)+(f>.75&&(y+p)%2?1:0))/B))})`;if(p==0)e.fillRect(0,y,W,1);else for(let x=1;x<W;x+=2)e.fillRect(x,y,1,1)}}
 if(n){e.fillStyle='#fff6d8';for(let j=0;j<90;j++){const r=Math.sin(j*91.7)*43758,x=(r-Math.floor(r))*W,u=Math.sin(j*37.1)*9631,y=(u-Math.floor(u))*hz;e.fillRect(x|0,y|0,1,1)}}
 cer.width=Math.max(W,738);cer.height=820;const z=cer.getContext('2d'),cx=Math.floor((cer.width-738)/2);
 [[100,20,90,[130,150,150]],[128,14,60,[150,125,95]]].forEach(([y,am,wl,c],j)=>{const q=lerp(c,a,j?.2:.5);for(let x=0;x<cer.width;x++){const X=x-cx+j*70,v=Math.sin(X/wl)*am+Math.sin(X/wl*2.7)*am*.35,t=y-(v|0);z.fillStyle=`rgb(${q})`;z.fillRect(x,t,1,900);if(x%9==4){const r=Math.abs(Math.sin(x*7.3+j))*26|0;z.fillStyle=`rgb(${lerp([214,190,150],a,j?.25:.5)})`;z.fillRect(x,t+3+r,6,4);z.fillStyle=`rgb(${lerp([180,80,50],a,j?.25:.5)})`;z.fillRect(x-1,t+1+r,8,2);if(n&&r%3==0){z.fillStyle='#ffd870';z.fillRect(x+2,t+4+r,2,2)}}}});
 z.clearRect(cx,190,738,470);z.fillStyle=n?'#4a3f50':'#a08874';z.fillRect(0,738,cx,100);z.fillRect(cx+738,738,cx+2,100)}
let bot=130,cam=560,camX=0,aimX=null,follow=null,shake=0;
function size(){const dpr=devicePixelRatio||1,vw=innerWidth,vh=innerHeight;s=Math.min(vw/336,vh/330);if(s*dpr>=3)s=Math.floor(s*dpr)/dpr;W=Math.ceil(vw/s);H=Math.ceil(vh/s);cv.width=W;cv.height=H;cv.style.width=W*s+'px';cv.style.height=H*s+'px';bot=$('bar').offsetHeight;extK=''}
const top0=()=>($('piso').getBoundingClientRect().bottom+6)/s,viewH=()=>H-bot/s,lim=c=>Math.max(8-top0(),Math.min(800-viewH(),c)),look=y=>lim(y-top0()-(viewH()-top0())*.62),limX=c=>W>=738?279-W/2:Math.max(-90,Math.min(648-W,c)),cen=x=>limX(x-W/2)+W/2,aqui=()=>{const c=CU[seen()];let b=0;c.forEach((q,i)=>{if(Math.abs(cen(q[1])-camX-W/2)<Math.abs(cen(c[b][1])-camX-W/2))b=i});return b},vis=d=>{const y=d.y-cam,x=d.x-camX;return y>top0()+20&&y<viewH()+14&&x>6&&x<W-6},seen=()=>{const c=cam+top0()+(viewH()-top0())*.62;let b=0;LANE.forEach((y,i)=>{if(Math.abs(y-30-c)<Math.abs(LANE[b]-30-c))b=i});return b};
const bmp=(k,x,y,c)=>BM[k].forEach((r,j)=>[...r].forEach((q,i)=>{if(q!='.'){g.fillStyle=q=='y'?'#f7c83c':c||BC[k];g.fillRect(x+i|0,y+j|0,1,1)}}));
function dogDraw(d){const a=AN[dance>0?['happy','bow','wag','run'][(d.i+(dance*1.6|0))%4]:d.pose],f=a[(d.t*(FPS[d.pose]||1)|0)%a.length];g.globalAlpha=Math.max(0,Math.min(1,d.a));const x=Math.round(d.x),y=Math.round(d.y-(dance>0?Math.abs(Math.sin(dance*7+d.i))*7:0));
 if(!d.on&&!d.st&&!d.clip){g.fillStyle='#1a101840';const w=d==Luna?22:d==Pepo?34:30;g.fillRect(x-w,y-2,w*2,4);g.fillRect(x-w+4,y-3,w*2-8,6)}
 g.save();if(d.clip){g.beginPath();g.rect(x-60,0,120,d.clip);g.clip()}g.translate(x,y);g.scale(d.fl,1);g.drawImage(IM.dogs,f*112,d.i*96,112,96,-48,-90,112,96);if(d==Luna&&sock)g.drawImage(IM.media,26,-44);g.restore();g.globalAlpha=1}
function draw(t){exterior();ox=-Math.round(camX);oy=-Math.round(cam)+(shake>0?Math.round(Math.sin(t*70)*2):0);g.drawImage(ext,0,0);
 const n=night(),disc=(x,y,r,c)=>{g.fillStyle=c;for(let q=-r;q<=r;q++){const l=Math.sqrt(r*r-q*q)|0;g.fillRect(x-l,y+q,l*2+1,1)}};disc(W-40,oy+30,12,n?'#fff6d8':'#ffe08a');if(n)disc(W-44,oy+27,2,'#dcd2b4');
 if(!n){g.fillStyle='#ffffffcc';for(const[a,y,v]of[[0,18,4],[170,36,3],[260,4,5]]){const x=((t*v+a)%(W+60))-40|0,q=y+oy;g.fillRect(x,q,30,5);g.fillRect(x+6,q-4,14,4);g.fillRect(x+14,q-6,8,3)}}
 paint(t,ox,oy)}
function paint(t,ox,oy){g.save();g.translate(ox,oy);g.drawImage(cer,-90-Math.floor((cer.width-738)/2),0);
 if(cat){g.save();const q=cat.go?cat.t*60:0;g.drawImage(IM.gato,Math.round(cat.x-30+q),Math.round(98+Math.sin(t*3)-(cat.go?Math.abs(Math.sin(cat.t*9))*8:0)));g.restore()}
 g.drawImage(IM.bg,-90,0);for(const[k]of DEC)if(S.dec[k]==1)g.drawImage(IM[k],...ART.pos[k]);g.drawImage(IM.signs,-90,0);g.drawImage(LET,-90,330);
 const C=()=>{if(car.x<480){g.save();g.beginPath();g.rect(-90,600,738,220);g.clip();g.drawImage(IM.carro,184+Math.round(car.x),690+(car.x>0&&t*12%2<1?1:0));g.restore()}};
 const IN=ALL.filter(d=>d.on=='carro');if(car.x==0)IN.forEach(d=>{C();dogDraw(d)});if(!IN.length)C();g.drawImage(IM.cama,...ART.pos.cama);
 g.fillStyle='#1a1018';g.fillRect(164,776,24,2);g.fillStyle='#1f6f78';g.fillRect(165,778,22,6);g.fillStyle='#3fa3a8';g.fillRect(165,778,22,2);g.fillStyle='#8a5a2c';g.fillRect(168,775,16,3);g.fillStyle='#1a1018';g.fillRect(167,784,18,1);
 for(const d of[...ALL].filter(d=>d.on!='carro').sort((a,b)=>(a.on?0:1)-(b.on?0:1)||a.y-b.y))dogDraw(d);
 g.drawImage(IM.rail,0,0);
 if(night()){g.globalCompositeOperation='multiply';g.fillStyle='#8d8fd0';g.fillRect(-90,49,738,751);g.globalCompositeOperation='source-over'}
 const glow=(x,y,r,c,a,b)=>{const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');g.globalCompositeOperation='lighter';g.fillStyle=q;g.save();g.beginPath();g.rect(-85,a,307,b-a);g.rect(336,a,306,b-a);g.clip();g.fillRect(x-r,y-r,r*2,r*2);g.restore();g.globalCompositeOperation='source-over'};
 if(night()){for(const[x,y]of[[-14,350],[140,350],[412,350],[570,350]])glow(x,y,74,'#5a4420',326,458);for(const x of[-30,412,570])glow(x,494,74,'#5a4420',466,601);if(S.dec.estrella==1)glow(204,497,90,'#8a6a2a',466,601);if(S.dec.luces==1)for(let i=0;i<5;i++){const c=['#5a1a1a','#5a4a10','#1a4a28'][(i+(t*1.5|0))%3];glow(24+i*46,338,30,c,326,458);glow(24+i*46,475,30,c,466,601)}}
 if(dance>0)for(let i=0;i<10;i++)glow(camX+70+(i%2)*170+Math.sin(t*3+i)*40,100+Math.floor(i/2)*140+Math.cos(t*2+i)*20,60,['#7a1a4a','#1a4a7a','#6a5a10','#1a6a3a'][(i+(t*3|0))%4],46+Math.floor(i/2)*140,186+Math.floor(i/2)*140);
 for(const p of bub){const q=p.r;g.strokeStyle='#ffffffdd';g.fillStyle='#bfe9ff55';g.beginPath();g.arc(p.x|0,p.y|0,q,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect((p.x-q*.5)|0,(p.y-q*.5)|0,3,2)}
 {const x=Math.round(ball.x),y=Math.round(ball.y);if(ball.live){g.fillStyle='#1a101840';g.fillRect(x-5,775,10,2)}for(let j=-6;j<=6;j++){const l=Math.sqrt(40-j*j)|0;g.fillStyle='#1a1018';g.fillRect(x-l-1,y-6+j,l*2+3,1)}for(let j=-5;j<=5;j++){const l=Math.sqrt(27-j*j)|0;g.fillStyle=j<-2?'#ff7a78':j>2?'#a81f2b':'#e23b4a';g.fillRect(x-l,y-6+j,l*2+1,1)}g.fillStyle='#fff4dc';g.fillRect(x-5,y-7,11,2);g.fillRect(x-3,y-10,2,2)}
 for(const p of fx)bmp(p.k,p.x,p.y);g.restore()}
/* ---------- botones, minijuegos y sorpresas ---------- */
let aim=null,drag=null,inf=0,alT=0,mus=0,beat=0,seenF=-1;
const info=t=>{$('txt').textContent=t;inf=.6};
function piso(i,x){follow=null;aim=look(LANE[i]);aimX=limX((x??[100,100,414,120,192][i])-W/2)}
$('piso').innerHTML=['4to','3ro','2do','1ro','Patio'].map((t,i)=>`<button data-f="${i}">${t}<span></span></button>`).join('');
$('piso').onclick=e=>{const b=e.target.closest('button');if(b&&!game?.lock)piso(+b.dataset.f)};
const COLR={Luna:'#f2b632',Pepo:'#76918d',Tofy:'#c4622a',Caramelo:'#4aa5e8'};
function alerta(t,d,f){$('alert').firstElementChild.textContent=t;$('alert').hidden=false;alT=7;shake=.35;tone(880,660,.12);tone(880,660,.12,'square',.05,.18);$('alert').lastElementChild.onclick=()=>{$('alert').hidden=true;f!=null?piso(f,d.n=='Pepo'?168:null):follow=d}}
function big(t,f){$('big').hidden=!t;if(t){$('big').textContent=t;$('big').onpointerdown=e=>{e.preventDefault?.();f()}}}
const bocina=()=>{tone(420,415,.16,'square',.07);tone(420,415,.22,'square',.07,.24);if(!Tofy.busy)say(Tofy,'¡Guau!')};
/* deja libres a los perritos para un juego */
function libre(){bulla=0;if(scene){sc.cast.forEach(d=>d.busy=0);scene=sc=null}M=null;big();$('alert').hidden=true;cat=null;sock=0;says.forEach(o=>o.s=0);for(const d of ALL){d.job=null;d.busy=0;d.a=1;d.clip=0;if(['tina','caja','cama2'].includes(d.on)){d.on=null;d.y=floorY(d)}if(['agua','carro'].includes(d.on)){d.on=null;if(d.x>190)d.x=150;d.y=floorY(d)}}if(ball.live||ball.hold){ball.live=ball.hold=0;ball.x=150;ball.y=774}}
function fin(){game=null;big();$('race').hidden=true;bub=[];next=3;ALL.forEach(d=>{d.busy=0;d.job=null;d.clip=0});botones();save()}
/* momento ganado en un juego */
function premio(id,d,s=7){const k=KM[id];sc={...k,cast:[d]};d.busy=1;d.job=null;scene=shot(id,d,s);scene.next();follow=d}
const A={
'Pepo baja al 1er piso'(){libre();aMano=1;play(KM.paz);follow=Pepo},
Silbar(){tone(900,1800,.25,'sine',.1);tone(1800,1300,.3,'sine',.1,.26);const f=seen();let n=0;for(const d of ALL){if(d.busy)continue;const ok=d==Luna||(d==Pepo?f<3:f>2);if(ok){n++;d.txt='viene corriendo';d.job=(function*(){yield*go(d,f,Math.max(-50,Math.min(606,camX+W/2-72+d.i*48)),d==Caramelo?2.8:3.2);d.pose='happy';puff(d,'heart',2);yield*wait(4)})();d.job.next()}else say(d,'¡Guau!')}toast(n?`Van hacia ${cuarto(f,camX+W/2)}`:'Todos están ocupados')},
Ladrar(){const v=ALL.filter(vis);if(!v.length)return toast('Aquí no hay nadie. Busca a tus perritos');v.forEach((d,i)=>{bark(d,i*.28);say(d,'¡Guau!',1.2)});const f=ALL.filter(d=>!vis(d)&&d.pose!='sleep');f.forEach((d,i)=>ladra(d,1.2+i*.35))},
Pelota(){piso(4);setTimeout(()=>ball.live||kick(ball.x+rnd(-4,4)),650)},
Escondite(){libre();const Z=[[0,-58,120],[0,562,128],[1,-60,262],[1,372,264],[1,130,266],[2,-40,404],[2,126,404],[2,400,404],[2,536,409],[3,132,533],[3,370,541],[3,566,545],[4,222,716],[4,178,690],[4,432,724]].filter(q=>q[0]!=seen()),[r,x,c]=pick(Z),lv=S.hide||0;let t=Math.max(16,34-lv*.8),T=t,pista=0;
 Luna.busy=1;Luna.st=0;Luna.on='oculta';Luna.room=r;Luna.x=x;Luna.clip=c;Luna.y=c+30;Luna.fl=R()<.5?1:-1;Luna.pose='sit';
 game={hide:1,step(dt){t-=dt;info(`Busca a Luna: ${Math.ceil(t)} s`);if(!pista&&t<T*.55){pista=1;pista=1;ladra(Luna,0,1,1);ladra(Luna,.3,1,1);toast(`Se oye un ladridito por ${PL[r]}`)}if(t<=0){toast(`¡Ganó Luna! Estaba en ${cuarto(r,x)}`);piso(r,x);sale();fin()}},tap(d){if(d!=Luna)return bark(d);say(d,pick(['Yo no soy','No sé nada','Mmm…']));const p=10+Math.ceil(t/2);S.hide=lv+1;gain(p);count('hide');ding();toast(`¡La encontraste! +${p}`);puff(Luna,'star',6);sale();fin();premio('escondite',Luna)}};
 const sale=()=>{Luna.clip=0;Luna.on=null;Luna.x=Math.min(606,Math.max(-50,x));Luna.y=floorY(Luna);Luna.pose='happy';say(Luna,'¡Jeje!')}},
Carrera(){libre();const lv=S.race||0;for(const[d,x]of[[Luna,206],[Pepo,196]]){d.st=0;d.on=null;d.room=3;d.x=x;d.y=floorY(d);d.fl=1;d.busy=1;d.pose='bow'}
 const path=[[240,587]];for(let k=2;k>=0;k--)path.push([302,(SY[k]+SY[k+1])/2],[240,SY[k]]);path.push([70,168]);const L=d=>{let a=[d.x,d.y],n=0;for(const p of path){n+=Math.hypot(p[0]-a[0],p[1]-a[1]);a=p}return n};
 const tot=L(Luna),run={Luna:{i:0,m:0,v:0},Pepo:{i:0,m:0,v:58+Math.min(66,lv*6)}};let t=-3,go1=0,last3=9;follow=Luna;$('race').hidden=false;
 big('¡Prepárate!',()=>{if(t>0){run.Luna.v=Math.min(185,run.Luna.v+25);tone(260,340,.04)}});
 game={lock:1,step(dt){t+=dt;if(t<0){const n=Math.ceil(-t);if(n!=last3){last3=n;tone(500,500,.1)}info(`Carrera al 4to piso en ${n}…`);return}if(!go1){go1=1;$('big').textContent='¡Corre, Luna! Toca rápido';tone(900,900,.3)}info('¡Toca, toca, toca!');
  for(const d of[Luna,Pepo]){const q=run[d.n];if(d==Luna)q.v*=Math.exp(-1.5*dt);let m=(d==Pepo?q.v*(1+.18*Math.sin(t*1.7)):q.v)*dt;while(m>0&&path[q.i]){const[p,y]=path[q.i],l=Math.hypot(p-d.x,y-d.y);if(Math.abs(p-d.x)>1)d.fl=p>d.x?1:-1;if(l<=m){d.x=p;d.y=y;m-=l;q.m+=l;q.i++}else{d.x+=(p-d.x)/l*m;d.y+=(y-d.y)/l*m;q.m+=m;m=0}}d.st=1;d.pose=q.v>14?'run':'sit';const s0=SY.findIndex(y=>d.y<=y+4);d.room=s0<0?3:s0;$('race').querySelectorAll('b')[d==Pepo?1:0].style.width=Math.min(100,q.m/tot*100)+'%'}
  const w=run.Luna.i>=path.length,p=run.Pepo.i>=path.length;if(w||p){for(const d of[Luna,Pepo]){d.st=0;d.y=d.room<4?floorY(d):d.y;if(d.x>190)d.x=180}fin();if(w){const g1=12+lv*2;S.race=lv+1;gain(g1);count('race');toast(`¡Ganó Luna! +${g1}. La próxima, Pepo corre más`);ding();puff(Luna,'star',8);premio('carrera',Luna)}else{toast('¡Ganó Pepo por poquito! Pide la revancha');Pepo.pose='happy';say(Pepo,'¡Guau!');gain(3)}}}}},
Burbujas(){libre();let t=20,n=0,e=0,co=0,ct=0;for(const d of[Tofy,Luna])if(!d.st){d.busy=0}
 game={step(dt){t-=dt;ct-=dt;if(ct<0)co=0;if((e-=dt)<0&&t>1.5){e=rnd(.22,.5);bub.push({x:camX+rnd(16,Math.min(W,738)-16),y:cam+viewH()-rnd(0,30),r:rnd(8,14),v:rnd(34,74),p:rnd(0,6)})}bub.forEach(b=>{b.y-=b.v*dt;b.x+=Math.sin(b.y/18+b.p)*.5});bub=bub.filter(b=>!b.x0&&b.y>cam+top0());info(`Burbujas: ${n}. Quedan ${Math.ceil(t)} s${co>2?`. ¡Combo x${co}!`:''}`);if(t<=0){const g1=Math.ceil(n*.7),rec=n>(S.pop||0);if(rec)S.pop=n;gain(g1);count('pop',n);toast(`${n} burbujas. +${g1}${rec?'. ¡Nuevo récord!':''}`);ding();fin();if(n>=15&&!Tofy.st){Tofy.clip=0;Tofy.pose='happy';puff(Tofy,'star',6);premio('burbujas',Tofy)}}},hit(){n++;co++;ct=1.2;tone(500+co*60,900+co*60,.07,'sine',.09)}}},
Música(){if(dance>0){dance=0;return}libre();dance=14;beat=0;mus=0;count('party');gain(3);toast('¡Fiesta en los cuatro pisos!');ALL.forEach(d=>{if(d.st)return;d.busy=1});game={step(){info('¡A bailar todos!');if(dance<12&&!M&&!game.f){game.f=1;const q=ALL.find(d=>vis(d)&&!d.st)||Luna;M={id:'fiesta',d:q,t:10}}if(M&&(M.t=dance)<=0)M=null;if(dance<=0){M=null;fin()}},tap(d){puff(d,'note',3);puff(d,'heart',1)}}},
Carro(){if(car.out||car.x)return toast('El carro ya salió. Vuelve en un ratito');if(ALL.some(d=>d.on=='carro'))return say(Tofy,'¡Yo voy!');piso(4);bocina();car.out=1;car.t=24;motor(2.6);toast('¡Salimos a pasear! Vuelven en un ratito')}};
function popAt(x,y){const b=bub.find(b=>Math.hypot(b.x-x,b.y-y)<b.r+9);if(!b)return false;b.x0=1;bub=bub.filter(q=>q!=b);for(let i=0;i<3;i++)fx.push({k:'star',x:b.x+rnd(-6,6),y:b.y,vx:rnd(-20,20),vy:rnd(-30,0),t:.5});game?.hit?.();return true}
const sonBtn=()=>{const b=$('son');b.textContent=S.mute?'Sonido: no':'Sonido: sí'};$('acts').innerHTML=Object.keys(A).map(k=>`<button data-a="${k}">${k}</button>`).join('')+'<button id="son"></button>';
function botones(){$('acts').querySelectorAll('button').forEach(b=>b.disabled=b.id!='son'&&!!game&&!(b.dataset.a=='Música'&&dance>0))}
$('acts').onclick=e=>{if(e.target.id=='son'){S.mute=!S.mute;vol();sonBtn();save();return}const k=e.target.closest('button')?.dataset.a;if(!k||game&&k!='Música')return;if(scene&&sc.id=='paz'&&k!='Silbar')return toast('¡Primero separa a Pepo y Tofy!');try{A[k]()}finally{botones()}};
/* tonada original */
const MEL=[659,784,880,784,659,587,659,0,523,587,659,784,659,587,523,0,440,523,587,659,587,523,440,0,523,659,587,523,440,392,440,0];
function stepExtra(dt){bulla-=dt;foley(dt);atiende();shake-=dt;if(alT>0&&(alT-=dt)<=0)$('alert').hidden=true;if(cat){cat.t=cat.go?cat.t+dt:0;if(cat.t>2)cat=null}
 if(dance>0){dance-=dt;if((mus-=dt)<=0){mus+=.17;const n=MEL[beat%32];if(n)tone(n,n,.15,'square',.035);if(beat%4==0)tone(130,60,.12,'triangle',.14);if(beat%4==2)tone(MEL[beat%32]/4||110,110,.1,'triangle',.08);beat++;if(beat%6==0)ALL.forEach(d=>puff(d,'note'))}}
 if(car.out){if(car.x<480)car.x=Math.min(480,car.x+dt*(20+car.x));else if((car.t-=dt)<=0&&!game&&!pend&&!(scene&&['paz','media'].includes(sc.id))&&!ball.live&&Tofy.busy!=2){car.out=0;car.back=1;bocina();motor(3,1);libre();play(KM.carro);alerta('¡Ya llegó el carro!',Tofy,4)}}
 else if(car.x>0){car.x=Math.max(0,car.x-dt*(16+car.x));if(car.x==0&&car.back){car.back=0;gain(5)}}
 game?.step(dt);
 if(follow){aim=look(follow.y);aimX=limX(follow.x+follow.fl*10-W/2)}if(aimX!=null){const q=aimX-camX;camX+=q*Math.min(1,dt*(follow?5:7));if(!follow&&Math.abs(q)<.6){camX=aimX;aimX=null}}camX=limX(camX);if(aim!=null){const q=aim-cam;cam+=q*Math.min(1,dt*(follow?5:7));if(!follow&&Math.abs(q)<.6){cam=aim;aim=null}}cam=lim(cam);
 const a0=aqui(),f=seen(),k=f+'.'+a0+ALL.map(d=>d.on=='oculta'?9:d.room).join('');if(k!=seenF){seenF=k;const c=CU[f],L=c.filter(q=>cen(q[1])<cen(c[a0][1])-9).pop(),Rr=c.find(q=>cen(q[1])>cen(c[a0][1])+9);for(const[el,q,t]of[[$('izq'),L,q=>'‹ '+q[0]],[$('der'),Rr,q=>q[0]+' ›']]){el.hidden=!q;if(q){el.textContent=t(q);el.onclick=()=>{if(game?.lock)return;follow=null;aim=look(LANE[f]);aimX=limX(q[1]-W/2)}}}[...$('piso').children].forEach((b,i)=>{b.className=i==f?'on':'';b.lastElementChild.innerHTML=ALL.filter(d=>d.room==i&&d.on!='oculta').map(d=>`<u style="background:${COLR[d.n]}"></u>`).join('')})}}
/* ---------- bucle ---------- */
let last=0,clock=0,tx=0,who=0,zz=0;
const place=(el,d,up)=>{const x=(d.x+d.fl*10+ox)*s,y=((d.clip||d.y)-(d.clip?24:up)+oy)*s,w=el.offsetWidth,top=$('piso').getBoundingClientRect().bottom+6;el.style.transform=`translate(${Math.max(6,Math.min(innerWidth-w-6,x-w/2))|0}px,${(el.id=='cam'?Math.min(innerHeight-bot-50,Math.max(top,y-el.offsetHeight)):y-el.offsetHeight<top-30?-200:y-el.offsetHeight)|0}px)`};
const tall=d=>(['sleep','lie'].includes(d.pose)?48:88)*(d==Luna?.78:d==Pepo?1.04:.95);
function frame(ms){requestAnimationFrame(frame);const dt=Math.min(.06,(ms-last)/1000||0);last=ms;clock+=dt;
 stepExtra(dt);direct(dt);for(const d of ALL){d.t+=dt;d.cd-=dt;if(d.busy==1)continue;if(!d.job){d.job=idle(d);if(d.job.next().done)d.job=null}else if(d.job.next(dt).done)d.job=null}
 ballStep(dt);for(const p of fx){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}for(const b of bub)if(b.solo){b.y-=b.v*dt;if(b.y<345)b.x0=1}bub=bub.filter(b=>!b.x0);fx=fx.filter(p=>p.t>0);
 if((zz-=dt)<0){zz=1.3;ALL.forEach(d=>d.pose=='sleep'&&d.a==1&&puff(d,'z'))}
 draw(clock);says=says.filter(o=>{if((o.s-=dt)<=0){o.el.remove();return false}place(o.el,o.d,tall(o.d));return true});
 const on=!!M;if($('cam').hidden==on){$('cam').hidden=!on;$('foto').className=on?'on':''}if(on){$('cam').textContent=vis(M.d)?S.al[M.id]?'Foto':'¡Foto nueva!':(M.d.y-cam<top0()+20?'↑ ':M.d.y-cam>viewH()+14?'↓ ':M.d.x<camX+W/2?'← ':'→ ')+'Ver a '+M.d.n;place($('cam'),M.d,tall(M.d)+(says.some(o=>o.d==M.d)?22:4))}
 if(game||inf>0)inf-=dt;else if((tx-=dt)<0){tx=3.2;who++;const d=ALL[who%4];const t=ball.live?`Toques: ${ball.n}`:sc&&M?sc.name:`${d.n} ${d.busy?'está en '+lug(d):d.txt}`;$('txt').textContent=t}if(ball.live&&ball.msg){$('txt').textContent=`Toques: ${ball.n}. ¡Que no caiga!`;ball.msg=0;tx=2}}
cv.addEventListener('pointerdown',e=>{const x=e.clientX/s-ox,y=e.clientY/s-oy;drag={y:e.clientY,x:e.clientX,c:cam,cx:camX,m:0};if(bub.length&&popAt(x,y))return;if(cat&&!cat.go&&Math.hypot(x-cat.x+12,y-110)<28){cat.go=1;bufa();gain(5);return toast('¡El gato saltó al techo del vecino! +5')}if(y>692&&y<750&&x>190&&x<326&&car.x==0&&!ALL.some(d=>d.room==4&&Math.abs(x-d.x-d.fl*6)<34&&y>d.y-tall(d)))return bocina();if(!game&&Math.hypot(x-ball.x,y-ball.y+6)<(ball.live?30:20))return kick(x);
 let b=null;for(const d of ALL){const h=tall(d);if(d.a>.5&&Math.abs(x-d.x-d.fl*6)<34&&y<d.y+6&&y>d.y-h&&(!b||d.y>b.y))b=d}if(b)pet(b);else game?.miss?.()});
cv.addEventListener('pointermove',e=>{if(!drag||!e.buttons&&e.pointerType=='mouse')return;const q=(e.clientY-drag.y)/s;const p=(e.clientX-drag.x)/s;if(Math.abs(q)>6||Math.abs(p)>6||drag.m){drag.m=1;if(game?.lock)return;follow=null;aim=aimX=null;cam=lim(drag.c-q);camX=limX(drag.cx-p)}});addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
cv.addEventListener('wheel',e=>{if(game?.lock)return;follow=aim=aimX=null;cam=lim(cam+e.deltaY/s*.6);camX=limX(camX+e.deltaX/s*.6)},{passive:true});
addEventListener('resize',size);addEventListener('keydown',e=>{if(e.key=='Escape')close();if(!$('sheet').hidden||/BUTTON|INPUT/.test(e.target.tagName))return;if(e.key=='f')snap();else if(e.key==' '){e.preventDefault();$('big').hidden?kick(ball.x):$('big').onpointerdown(e)}else if(e.key=='ArrowLeft')$('izq').hidden||$('izq').click();else if(e.key=='ArrowRight')$('der').hidden||$('der').click();else if(e.key=='ArrowUp')piso(Math.max(0,seen()-1));else if(e.key=='ArrowDown')piso(Math.min(4,seen()+1));else if('1234'.includes(e.key))pet(ALL[e.key-1])});
/* ---------- paneles ---------- */
let from=null;const sheet=h=>{$('sheet').innerHTML=h;$('sheet').hidden=$('shade').hidden=false;$('sheet').querySelector('button')?.focus({preventScroll:true})},head=t=>`<header><h2>${t}</h2><button data-x>Cerrar</button></header>`;
function close(){$('sheet').hidden=$('shade').hidden=true;from?.focus();from=null}$('shade').onclick=close;
const BIO={Luna:'La más pequeña y engreída. Va del 1er al 4to piso y no se pelea con nadie.',Pepo:'El grandote de los pisos 2, 3 y 4. Con Tofy, mejor de lejitos.',Tofy:'Muy juguetón. Siempre le exige a Caramelo que coma.',Caramelo:'El viejito de la casa. No quiere comer, pero sí mimos.'};
const P={album(){const n=K.filter(k=>S.al[k.id]).length;sheet(head(`Álbum ${n}/${K.length}`)+`<p>Cuando veas el aviso “¡Foto!”, tócalo antes de que el momento pase.</p><div class="al">${K.map(k=>S.al[k.id]?`<div>${PH[k.id]?`<img src="${PH[k.id]}" alt="">`:'<span>✓</span>'}<b>${k.name}</b>${k.cast.length>3?'Los cuatro':k.cast.map(d=>d.n).join(', ').replace(/, (\w+)$/,' y $1')}</div>`:`<div class="no"><span>?</span><b>${['','Común','Especial','Muy raro'][k.r]}</b>${k.hint}</div>`).join('')}</div>`)},
retos(){newDay();sheet(head('Retos de hoy')+`<p>Cada uno da 20 corazones. Mañana habrá otros.</p>${retos().map(q=>{const v=Math.min(q.n,q.v());return`<div class="re">${q.t}: ${S.done.includes(q.id)?'cumplido':v+' de '+q.n}<i style="--w:${v/q.n*100}%"></i></div>`}).join('')}<div class="re">Tus récords: ${S.best} toques con la pelota, ${S.pop||0} burbujas, ${S.race||0} carreras ganadas y ${S.hide||0} escondites</div>`)},
casa(){sheet(head('Adornos')+`<p>Tienes ${S.h} corazones.</p>${DEC.map(([k,n,p,t])=>`<div class="li"><img src="${ART[k]}" alt=""><div><h3>${n}</h3><p>${t}</p></div><button data-d="${k}" class="${S.dec[k]==null&&S.h>=p?'go':''}">${S.dec[k]==null?p+' <i class="h" style="background:currentColor;vertical-align:-3px;width:14px;height:13px"></i>':S.dec[k]?'Guardar':'Poner'}</button></div>`).join('')}`)},
perros(){sheet(head('Mis perritos')+ALL.map(d=>{const l=Math.min(5,Math.floor(Math.sqrt(S.pets[d.n]/4)));return`<div class="li"><canvas class="g" width="96" height="96" data-i="${d.i}"></canvas><div><h3>${d.n}</h3><p>${BIO[d.n]}</p><small aria-label="Cariño ${l} de 5">${[0,1,2,3,4].map(i=>`<i class="h ${i<l?'':'o'}"></i>`).join('')}</small></div><button data-v="${d.n}">Saludar</button></div>`}).join('')+`<div class="two"><button data-v>Avisos</button><button data-c>Nombres de los cuartos</button><button data-m>${S.mute?'Activar sonido':'Quitar sonido'}</button></div>`);
 $('sheet').querySelectorAll('canvas').forEach(c=>c.getContext('2d').drawImage(IM.port,c.dataset.i*96,0,96,96,0,0,96,96))}};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{from=b;P[b.dataset.p]()});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset;if('x'in t){close();if('w'in t)nombres()}else if('n'in t){S.nom=[0,1,2].map(i=>$('nom'+i).value.trim());letreros();save();close()}else if('c'in t)nombres();else if('v'in t&&!t.v)avisos();else if('voff'in t)sinAvisos();else if('m'in t){S.mute=!S.mute;vol();sonBtn();save();P.perros()}else if(t.v){close();follow=D[t.v];pet(D[t.v]);bark(D[t.v]);toast(`${t.v} ${D[t.v].busy?'está ocupado en '.replace('ocupado',t.v=='Luna'?'ocupada':'ocupado'):'está en '}${lug(D[t.v])}`)}
 else if(t.d){const[k,n,p]=DEC.find(q=>q[0]==t.d);if(S.dec[k]==null){if(S.h<p)return toast(`Te faltan ${p-S.h} corazones`);S.h-=p;S.dec[k]=1;hud();ding();close();const py=ART.pos[k][1];piso(py<186?0:py<326?1:py<466?2:py<609?3:4,ART.pos[k][0]+30);toast(`¡${n} en casa!`)}else{S.dec[k]=S.dec[k]?0:1;P.casa()}save()}});
/* ---------- nombres de los cuartos (solo en este celular) ---------- */
const LET=document.createElement('canvas');LET.width=738;LET.height=16;
function letreros(){(S.nom||[]).forEach((t,i)=>NOM[i]=t||'');[0,1,2].forEach(i=>CU[2][i][0]=NOM[i]||'Cuarto '+(i+1));seenF=-1;const c=LET.getContext('2d',{willReadFrequently:true});c.clearRect(0,0,738,16);c.font='bold 10px Verdana,"DejaVu Sans",sans-serif';c.textBaseline='middle';
 [-14,148,430].forEach((x,i)=>{const t=CU[2][i][0],w=Math.min(120,Math.ceil(c.measureText(t).width)),a=x+90-(w>>1)-5;c.fillStyle='#1a1018';c.fillRect(a,0,w+10,15);c.fillStyle='#a05c31';c.fillRect(a+1,1,w+8,13);c.fillStyle='#d99a5b';c.fillRect(a+1,1,w+8,3);
  const q=document.createElement('canvas');q.width=w;q.height=15;const z=q.getContext('2d');z.font=c.font;z.textBaseline='middle';z.fillStyle='#fff';z.fillText(t,0,8,w);const d=z.getImageData(0,0,w,15);for(let j=0;j<d.data.length;j+=4){const on=d.data[j+3]>110;d.data[j]=255;d.data[j+1]=244;d.data[j+2]=220;d.data[j+3]=on?255:0}z.putImageData(d,0,0);c.drawImage(q,a+5,0)})}
function nombres(){sheet(`<h2>Nombres de los cuartos</h2><p style="margin-top:8px">¿De quién es cada cuarto del 2do piso? Se guardan solo en este celular; nadie más los ve.</p>${['Al fondo a la izquierda','Al lado del primero','Junto al baño, el de la manta roja'].map((t,i)=>`<label class="nom">${t}<input id="nom${i}" maxlength="12" autocomplete="off" placeholder="Nombre"></label>`).join('')}<div class="two"><button class="go" data-n>Guardar</button></div>`);[0,1,2].forEach(i=>$('nom'+i).value=NOM[i])}
/* ---------- avisos al celular (Web Push) ---------- */
const SB={url:'https://poaerysnwvfndcpuhgtz.supabase.co',key:'sb_publishable_Y6HkDYJgiIUU9cv7gKD5NA_KiOMLOhL'},VAPID='BGa9oTSP6ICG1qaRcSvz0szzP63DrKPGV9jw386W372lpeMPeswHk_9TzdcPxAZ0enFE854ERbEuqKorfFCdndc';
const b64=t=>Uint8Array.from(atob((t+'='.repeat((4-t.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),api=async(p,tok,body,extra)=>{const q=await fetch(SB.url+p,{method:'POST',headers:{apikey:SB.key,Authorization:'Bearer '+(tok||SB.key),'Content-Type':'application/json',...extra},body:JSON.stringify(body)});if(!q.ok){const e=new Error('api');e.st=q.status;throw e}return q.json().catch(()=>null)};
const puedePush=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,suscrita=async()=>puedePush()&&Notification.permission=='granted'?(await navigator.serviceWorker.ready).pushManager.getSubscription():null;
async function avisos(){let on=null;try{on=await suscrita()}catch(e){}
 if(!puedePush())return sheet(head('Avisos')+`<p>Para recibir avisos, primero instala la app: ábrela en Safari, toca Compartir y luego Agregar a inicio. Después entra desde el ícono y vuelve aquí.</p>`);
 if(on&&S.av)return sheet(head('Avisos')+`<p>Están activados en este celular. Te avisan si se van a pelear, si Luna roba algo o si pasa otra cosa importante: 3 al día como máximo, entre las 9 de la mañana y las 9 de la noche.</p><div class="two"><button data-voff>Desactivar avisos</button></div>`);
 if(Notification.permission=='denied')return sheet(head('Avisos')+`<p>Las notificaciones están bloqueadas. Actívalas en Ajustes, Notificaciones, Mis perritos, y vuelve aquí.</p>`);
 sheet(head('Avisos')+`<p>Te avisamos si se van a pelear o pasa algo importante: 3 al día como máximo, entre las 9 de la mañana y las 9 de la noche.</p><p>Entra con tu cuenta de GabMind, solo esta vez. La contraseña no se guarda.</p><form id="avf"><label class="nom">Correo<input id="avc" type="email" autocomplete="username" required></label><label class="nom">Contraseña<input id="avp" type="password" autocomplete="current-password" required></label><p id="ave" role="alert" style="color:var(--red)"></p><div class="two"><button class="go" type="submit">Activar avisos</button></div></form>`);
 $('avf').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button'),er=t=>{if($('ave'))$('ave').textContent=t;b.disabled=false;b.textContent='Activar avisos'},email=$('avc').value.trim(),password=$('avp').value;b.disabled=true;b.textContent='Activando…';
  try{const pm=await Notification.requestPermission();if(pm!='granted')return er('Falta el permiso de notificaciones. Toca de nuevo y elige Permitir.');
   const reg=await navigator.serviceWorker.ready,tk=(await api('/auth/v1/token?grant_type=password',null,{email,password})).access_token;
   const sub=(await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)})).toJSON();
   await api('/rest/v1/perritos_subs?on_conflict=endpoint',tk,{endpoint:sub.endpoint,sub},{Prefer:'resolution=merge-duplicates,return=minimal'});S.av=1;save();
   let ok=false;try{ok=await api('/rest/v1/rpc/perritos_prueba',tk,{})}catch(x){}close();toast(ok?'¡Avisos activados! Te llega uno de prueba':'¡Avisos activados!')}
  catch(x){er(x.st==400?'El correo o la contraseña no coinciden. Son los mismos de GabMind.':x.st?'No se pudo guardar. Inténtalo en un rato.':'No se pudo activar. Revisa tu internet e inténtalo otra vez.')}}}
async function sinAvisos(){try{await(await suscrita())?.unsubscribe()}catch(e){}S.av=0;save();close();toast('Avisos desactivados')}
/* lo que avisó la notificación pasa al entrar a la app */
let pend=null;async function llegar(){let id=/^#ev-(\w+)$/.exec(location.hash)?.[1];if(location.hash)history.replaceState(null,'',location.pathname);
 try{const c=await caches.open('perritos_ev'),q=await c.match('ev');if(q){const v=await q.json();await c.delete('ev');if(!id&&Date.now()-v.t<108e5)id=v.id}(await(await navigator.serviceWorker?.ready)?.getNotifications?.())?.forEach(n=>n.close())}catch(e){}
 if(id&&KM[id]?.run)pend=id}
function atiende(){if(!pend||game||ball.live||!$('sheet').hidden||Luna.st||Pepo.st||Tofy.st)return;const k=KM[pend];if(scene){if(sc.id==pend){pend=null;return}libre()}pend=null;play(k);follow=k.cast[0]}
addEventListener('hashchange',llegar);navigator.serviceWorker?.addEventListener('message',llegar);document.addEventListener('visibilitychange',()=>document.hidden||llegar());
/* ---------- inicio ---------- */
const start=d=>{const o=get('casa4px')||d?.S;if(o)S={...S,...o};PH=get('casa4fotos')||{};newDay();hud();sonBtn();size();letreros();cam=lim(800);camX=limX(24);
 Promise.all(Object.entries(ART).filter(([k])=>k!='pos').map(([k,u])=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u;IM[k]=i}))).then(()=>{requestAnimationFrame(frame);
  const hs=(Date.now()-S.last)/36e5;if(!S.v4)sheet(`<h2>¡La casa completa!</h2><p style="margin-top:8px">Ya están la cocina, el cuarto de los papás, los tres cuartos, el baño, el almacén y la azotea techada.</p><p>Desliza en cualquier dirección, o usa los botones de piso y las flechas de los lados para pasar de cuarto. Los puntitos muestran en qué piso está cada perrito.</p><div class="two"><button class="go" data-x data-w>Entrar a la casa</button></div>`);
  else if(hs>1){const n=Math.min(30,Math.round(hs*3));gain(n);const L=['Luna recorrió los cuatro pisos y exigió mimos.','Pepo cuidó la ventana del 2do piso.','Tofy le llevó el plato a Caramelo. Caramelo dijo que no.','Caramelo se echó una siesta larguísima.','Tofy y Pepo se gruñeron un ratito, cada uno en su piso.','Luna se adueñó del sofá.'].sort(()=>R()-.5).slice(0,3);sheet(`<h2>Mientras no estabas</h2><p style="margin-top:8px">${L.join('<br>')}</p><p>Te guardaron ${n} corazones.</p><div class="two"><button class="go" data-x>Ver qué hacen ahora</button></div>`)}S.v4=1;save();if(R()<.12){car.x=480;car.out=1;car.t=45}})};
start();llegar();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
}
