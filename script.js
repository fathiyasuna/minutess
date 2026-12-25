const WA='6289513316876';
const $=id=>document.getElementById(id), rp=v=>'Rp'+v.toLocaleString('id-ID');
const names='Macaroni Spiral,Macaroni Pipa,Macaroni Kerang,Basreng Original,Basreng Pedas,Kripca Original,Kripca Pedas,Kerupuk Seblak Pedas,Kerupuk Jengkol Pedas,Kerupuk Rafael Pedas,Kerupuk Jaat Pedas,Cimol Kering Pedas,Sosis Kering Pedas,Siomay Kering Pedas,Kripset Pedas,Pilus Tik Tak Pedas,Tahu Bulat Ori,Gabus Keju,Basreng Koin Pedas,Usus Krispi Ori,Usus Krispi Pedas,Soes Cokelat,Kerupuk Seblak Mix,Keripik Pisang Cokelat'.split(',');
const price=i=>[19,20,21,23].includes(i)?15000:10000, cart={};
function draw(){
 let q=0,t=0;
 $('list').innerHTML=Object.entries(cart).map(([i,c])=>{q+=c;t+=c*price(+i);return `<div class="it"><span>${names[i]}<br>${rp(c*price(+i))}</span><button data-i="${i}" data-d="-1">−</button>${c}<button data-i="${i}" data-d="1">+</button><button data-i="${i}" data-d="${-c}">Hapus</button></div>`}).join('')||'<p>Keranjang kosong. Pilih camilan di menu.</p>';
 $('n').textContent=q;
$('total').textContent='Total: '+rp(t);
}
document.addEventListener('click',e=>{const d=e.target.dataset;if(!d.i)return;cart[d.i]=(cart[d.i]||0)+ +d.d;if(cart[d.i]<1)delete cart[d.i];draw()});
$('open').onclick=()=>$('cart').classList.add('on');
$('close').onclick=()=>$('cart').classList.remove('on');
$('co').onclick=()=>{const k=Object.entries(cart);if(!k.length)return;
let t=0;
const l=k.map(([i,c])=>{t+=c*price(+i);return `- ${names[i]} x${c}`});open(`https://wa.me/${WA}?text=`+encodeURIComponent(`Halo Minute Meals, saya mau pesan:\n${l.join('\n')}\nTotal: ${rp(t)}`))};
draw();

// serpihan snack
const bits=[...Array(18)].map((_,i)=>{const e=document.createElement('div'),s=34+Math.random()*56;e.className='s';
 e.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*95}vw;background-image:url(${['basreng','pipa','spiral'][i%3]}.png);filter:blur(${s<28?2:0}px)`;
 document.body.appendChild(e);return {e,y:Math.random()*innerHeight,v:s/120}});

// kemasan 3D
const R=new THREE.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(35,1,.1,100);C.position.z=9;
S.add(new THREE.AmbientLight(0xffffff,.8));
const L=new THREE.DirectionalLight(0xffffff,.35);L.position.set(3,4,5);S.add(L);
const load=new THREE.TextureLoader(), tex=load.load(DEPAN), bt=load.load(BELAKANG);
function side(map,dir){const g=new THREE.PlaneGeometry(3,4.2,40,56),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const u=p.getX(i)/1.5,v=p.getY(i)/2.1;
  const puff=Math.pow(Math.max(0,1-u*u),.6)*Math.pow(Math.max(0,1-v*v),.5)*(.55-.15*v);
  p.setZ(i,puff+Math.sin(u*9+v*13)*.012)}
 if(dir<0)g.rotateY(Math.PI);g.computeVertexNormals();
 return new THREE.Mesh(g,new THREE.MeshPhongMaterial({map,alphaTest:.5,shininess:60,specular:0x333333}))}
const pack=new THREE.Group();
pack.add(side(tex,1),side(bt,-1));S.add(pack);
let drag=null,spin=0,flip=0,f=0;
$('flip').onclick=()=>{flip+=Math.PI;spin=0};
document.body.classList.add('tiga-d');
const home=$('home');
home.onpointerdown=e=>drag=e.clientX;
addEventListener('pointerup',()=>drag=null);
addEventListener('pointercancel',()=>drag=null);
addEventListener('pointermove',e=>{if(drag!==null){spin+=(e.clientX-drag)*.012;drag=e.clientX}});
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',size);size();
let p=0;
(function loop(t=0){
 requestAnimationFrame(loop);
 p+=(scrollY/innerHeight-p)*.08;f+=(flip-f)*.08;
 const hp=innerWidth<700, k=Math.min(p,2), a=Math.min(k,1), b=Math.max(k-1,0);
 const w=Math.min(2.2,C.aspect*1.6);
 pack.position.x=hp?0:w*(1-a)+(-w)*a+2*w*b;
 pack.position.y=(hp?.8:-.2)+Math.sin(t/900)*.07;
 pack.scale.setScalar((hp?.6:1)*(1-.2*a+.3*b));
 pack.rotation.set(0,f+spin+Math.sin(t/1800)*.35+k*Math.PI*2,Math.sin(k*Math.PI)*.12);
 $('gl').style.opacity=$('menu').getBoundingClientRect().top<innerHeight*.6?0:1;
 bits.forEach(o=>{const h=innerHeight+80,y=((o.y-scrollY*o.v)%h+h)%h-40;o.e.style.top=y+'px';o.e.style.transform=`rotate(${t/90*o.v+o.y}deg)`});
 R.render(S,C);
})();
// lebih ringan
R.setPixelRatio(1);
bits.splice(8).forEach(o => o.e.remove());
// kalau 3D mati, tampilkan foto biasa
$('gl').addEventListener('webglcontextlost', () => {
  document.body.classList.remove('tiga-d');
});