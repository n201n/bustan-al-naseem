const { Worker, workerData, isMainThread, parentPort } = require('worker_threads');
const fs = require('fs');
const { execFileSync } = require('child_process');
const {sin,cos,tan,exp,max,min,sqrt,pow,abs,atan2,hypot,asin,PI, floor} = Math;
const R = PI/180;
const lerp=(a,b,x)=>a+(b-a)*x;
const saturate=x=>min(1,max(0,x));
const smooth=x=>x*x*(3-2*x);
const ss=(a,b,x)=>smooth(saturate((x-a)/(b-a)));
let rs=14789;
const rand=()=> (rs = rs*16807%2147483647)/2147483647;
const ntable=new Float32Array(1<<20);
for(let i=0;i<ntable.length;i++) ntable[i]=rand();
const mask=ntable.length-1;
function n(x,y,z){
 const a=floor(x),b=floor(y),c=floor(z), i=a+b*337+c*1301, u=smooth(x-a),v=smooth(y-b),w=smooth(z-c);
 return lerp(lerp(lerp(ntable[mask&i],ntable[mask&(i+1)],u), lerp(ntable[mask&(i+337)],ntable[mask&(i+338)],u),v),
    lerp(lerp(ntable[mask&(i+1301)],ntable[mask&(i+1302)],u), lerp(ntable[mask&(i+1638)],ntable[mask&(i+1639)],u),v),w);
}
// Position, radial distance, radius, and height.
const banks=[
 [-35,5.8,1.38,1.29], [-23,6.7,1.12,.42],[-10,11.3,.7,.32],[1,10.2,.44,.21],
 [27,5.8,1.48,.86],[19,6.0,.96,.29],[38,5.2,.70,.41], [10,5.2,.41,.12],
 [44,2.7,.62,.45], [80,6.4,1.5,.80], [92,7,.9,.4],
 [133,6,1.82,1.2],[112,7.1,.79,.41],[148,6,.78,.37],[157,3.1,.85,.61],
 [184,8.0,1.47,.51], [196,5.8,.56,.37],[227,6.4,1.9,1.10],[248,5.4,.62,.41],
 [285,5.1,1.42,.61],[266,2.7,.7,.51],[300,5.8,.95,.68],
 [-17,2.7,.35,.10],[-38,2.5,.48,.36],[-33,2.13,.31,.23],
];
for(let i=0;i<25;i++) banks.push([rand()*360,12+rand()*5,.75+rand()*3,.41+rand()*.88]);
for(let i=0;i<12;i++) banks.push([56+rand()*250,1.7+rand()*2,.12+rand()*.45,.08+rand()*.16]);
const groups=[];
for(let [angle,rad,r,h] of banks){
 const a=angle*R, x=rad*sin(a), z=-rad*cos(a),y=1.04+rand()*.07;
 const balls=[];
 const add=(x,y,z,r,h)=>balls.push({x,y,z,xx:1/r**2,yy:1/h**2,zz:1/(r*.78)**2});
 add(x,y+h*.23,z,r,h*.67);
 for(let j=0;j<10;j++) {
   const rr=r*(.15+.50*rand()),hh=h*(.33+.42*rand()), offset=rand()*2-1;
   add(x+r*offset*cos(a),y+h*(1-abs(offset))*.45+rand()*h*.25,z+r*offset*sin(a)+(rand()-.5)*r*.7,rr,hh);
 }
 groups.push({x,y,z,r,h,r2:r*r,balls});
}
function density(x,y,z,g,low=false){
  if (y<g.y-.14 || y>g.y+g.h*1.85) return 0;
  let dist=3;
  for (const b of g.balls) {
    const d=(x-b.x)**2*b.xx+(y-b.y)**2*b.yy+(z-b.z)**2*b.zz;
    dist=min(d,dist);
  }
  if(dist>1.76) return 0;
  const scale=1/max(.21,g.h);
  x*=scale;y=(y-g.y)*scale;z*=scale;
  let fld=1-sqrt(dist) - .09;
  fld=min(fld,.22+3*y);
  const n1=n(x*3.72,y*4.1,z*3.8);
  fld+=.68*(n1-.5);
  if(fld<-.28) return 0;
  fld+=.39*(n(x*8+21,z*8.3,y*8.7)-.52);
  if(fld<-.15) return 0;
  fld+=.246*(n(17.4*x,17*y+7,17*z)-.51);
  if(!low) {
    fld+=.138*(n(33*z,35.2*x,36*y+13)-.50);
    fld+=.091*(n(72*y,72*z,72*x)-.5);
    fld+=.054*(n(152*x,143*z,149*y)-.5);
  }
  return max(0,min(.12+y*.15, fld));
}
const sx=.65/1.1966,sy=.93/1.1966,sz=-.38/1.1966;
function pixel(u,v,res,img,idx) {
 const a=(u-.5)*PI*2, e=(1-v)*PI*.5;
 const dx=sin(a)*cos(e),dy=sin(e),dz=-cos(a)*cos(e);
 const angle=dx*sx+dy*sy+dz*sz;
 const el=1-exp(-2.15*dy);
 let r=lerp(164,20,el)+57*exp(-17*dy),g=lerp(226,116,el)+19*exp(-17*dy),b=lerp(251,207,el)+3*exp(-17*dy);
 const sglow=pow(max(0,angle),4);
 r+=14*sglow;g+=6*sglow;b+=5*sglow;
 // high thin cirrus
 const cx=dx/(dy+.035)*1.35,cz=dz/(dy+.035)*2.4;
 const curl=.41*n(cx*1.4,cz*.68,2.54)+.09*n(cx*2.63,cz*2.26,.45)+.04*n(cx*5.7,cz*7.2,1.5);
 const cx2=cx+curl*.39,cz2=cz+curl;
 const ci= max(0, n(cx*.6,cz*.53,3)*.64+n(cx2,cz2*3,8)*.37+n(cx2*3,cz2*11,5)*.24+n(cx2*5,cz2*27,27)*.15+n(cx2*9,cz2*48,8)*.09-.795);
 const ccloud=ss(.02,.22,dy)*ci*.36;
 r=lerp(r,246,ccloud);g=lerp(g,252,ccloud);b=lerp(b,255,ccloud);
 const list=[];
 if (dy>.025 && dy<.85) for(const gr of groups) {
   const far=dx*gr.x+dz*gr.z+(gr.y+gr.h*.35)*dy;
   const d=gr.r*1.82;
   if(far<0|| abs(gr.x*dz-dx*gr.z)>d*1.25 || (far+d)*dy<gr.y-.14 || (far-d)*dy>gr.y+gr.h*1.9) continue;
   list.push({far,d,gr});
 }
 list.sort((a,b)=>a.gr.x**2+a.gr.z**2-b.gr.x**2-b.gr.z**2);
 let ar=0,ag=0,ab=0,tr=1;
 for(const {far,d,gr} of list){
    const step=max(.012, min(gr.r,gr.h)*.034);
    const st=max(far-d,(gr.y-.14)/dy);
    const en=min(far+d,(gr.y+gr.h*1.61)/dy);
    const haze=1-exp(-far*.023);
    for(let t=st+rand()*step;t<en&&tr>.004;t+=step){
      const x=dx*t,y=dy*t,z=dz*t,den=density(x,y,z,gr);
      if(!den) continue;
      let dep=0;
      for(let k=1;k<10;k++){
       const dist=k*k*gr.h*.015;
       dep+=density(x+sx*dist,y+sy*dist,z+sz*dist,gr,true)*k;
      }
      const sunlight=.66*exp(-dep*1.55)+.34*exp(-dep*.24);
      const top=ss(0,.83,(y-gr.y)/gr.h);
      const edge=saturate(1-den*6);
      const luma=186+25*top+90*sunlight+edge*5;
      const cr=lerp(min(255,luma),r,haze), cg=lerp(min(255,luma*.73+71),g,haze),cb=lerp(min(258,luma*.42+147),b,haze);
      const coverage=saturate(den*step*57/max(.36,gr.h));
      ar+=cr*tr*coverage;ag+=cg*tr*coverage;ab+=cb*tr*coverage;tr*=1-coverage;
    }
    if(tr<=.004)break;
 }
 const dither=(rand()-.5)*.81;
 img[idx]=min(255,ar+r*tr+.5+dither);img[idx+1]=min(255,ag+g*tr+.5+dither);img[idx+2]=min(255,ab+b*tr+.5+dither);
}
if(isMainThread){
 const w=Number(process.argv[2])||2048,h=w/4, workers=10;
 const arr=new SharedArrayBuffer(w*h*3);
 let count=0;
 const start=Date.now();
 for(let i=0;i<workers;i++){
   const t=new Worker(__filename,{workerData:{w,h,i,workers,arr}});
   t.on('exit',()=>{
    if(++count===workers){
      console.log('done', Date.now()-start);
      const prefix=['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',w+'x'+h,'-i','pipe:0','-frames:v','1'];
      execFileSync('ffmpeg',[...prefix,'-q:v','94','sky.webp'],{input:Buffer.from(arr)});
      execFileSync('ffmpeg',[...prefix,'sky.png'],{input:Buffer.from(arr)});
    }
   });
 }
}else{
 const {w,h,i,workers,arr}=workerData;
 const img=new Uint8Array(arr);
 for(let y=i;y<h;y+=workers) for(let x=0;x<w;x++) pixel((x+.5)/w,(y+.5)/h,w,img,(y*w+x)*3);
}
