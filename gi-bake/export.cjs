// Export a triangulated diffuse transport proxy from the same seeded scene
// builders as world.js. Keep their order in sync if the scene is edited.
const {chromium} = require('playwright');
const esbuild = require('esbuild');
const path = require('node:path');
const fs = require('node:fs');

function exportScene(scene,M,T) {
  const tags = new Map(Object.entries(M).map(([name,m])=>[m,name]));
  const stats = {};
  scene.updateMatrixWorld(true);
  let count=0;
  const textures=new Map();
  const bytes=new Uint8Array(1048576*88);
  const words=new Int16Array(bytes.buffer);
  const linear=new Float32Array(256);
  for(let i=0;i<256;i++)linear[i]=i<11?i/(255*12.92):((i/255+.055)/1.055)**2.4;
  let seed=18423145;
  const rand=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296};
  function grab(map){
    if(!map?.image)return;
    if(textures.has(map))return textures.get(map);
    const img=map.image; if(img.data)return img;
    const c=document.createElement('canvas');
    c.width=img.width;c.height=img.height;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
    const data=ctx.getImageData(0,0,c.width,c.height);
    textures.set(map,data);return data;
  }
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),d=new T.Vector3(),e=new T.Vector3();
  const col=new T.Color(),q=new T.Color(),tint=new T.Color();
  scene.traverseVisible(obj=>{
    if(!obj.isMesh||obj.isInstancedMesh)return;
    const m=obj.material;
    const floor=obj.layers.mask===2&&!m.transparent;
    const tag=obj.isReflector?'water':floor?'floor':tags.get(m)||obj.name||m.name||m.type;
    const g=obj.geometry,{position:p,uv,color}=g.attributes,ix=g.index?.array;
    if(!p)return;
    const n=ix?.length??p.count;
    const rec=stats[tag]??={tris:0,kept:0,area:0};
    rec.tris+=n/3;
    // Omit clear glazing, local shadow decals, additive particles, jets and glare.
    if(!obj.isReflector&&(m.transparent||m.isMeshBasicMaterial||m.isShaderMaterial))return;
    const plant=!!m.alphaTest;
    const img=plant?grab(m.map):null;
    const brown=/bough|bark|trunk/i.test(tag);
    const threshold=plant?.001:brown?.0005:.0011;
    for(let i=0;i<n;i+=3){
      const v0=ix?ix[i]:i,v1=ix?ix[i+1]:i+1,v2=ix?ix[i+2]:i+2;
      a.fromBufferAttribute(p,v0).applyMatrix4(obj.matrixWorld);
      b.fromBufferAttribute(p,v1).applyMatrix4(obj.matrixWorld);
      c.fromBufferAttribute(p,v2).applyMatrix4(obj.matrixWorld);
      if(Math.max(a.y,b.y,c.y)<-.34)continue;
      const area=.5*d.subVectors(b,a).cross(e.subVectors(c,a)).length();
      if(!(area>threshold))continue;
      if(color){
        col.fromBufferAttribute(color,v0);
        col.add(q.fromBufferAttribute(color,v1)).add(q.fromBufferAttribute(color,v2)).multiplyScalar(1/3);
      }else col.setScalar(1);
      if(m.color)col.multiply(m.color);
      // Stochastic alpha test at a uniform barycentric point preserves projected
      // leaf coverage across the many branch cards without baking opaque billboards.
      if(img&&uv){
        const r=Math.sqrt(rand()),j=rand(),u=1-r,v=r*(1-j),w=r*j;
        const S=uv.getX(v0)*u+uv.getX(v1)*v+uv.getX(v2)*w;
        const T=uv.getY(v0)*u+uv.getY(v1)*v+uv.getY(v2)*w;
        const idx=4*(clamp(Math.floor(img.width*S),0,img.width-1)+
                     img.width*clamp(Math.floor(img.height*(1-T)),0,img.height-1));
        if(img.data[idx+3]<255*m.alphaTest)continue;
        tint.setRGB(linear[img.data[idx]],linear[img.data[idx+1]],linear[img.data[idx+2]]);
        col.multiply(tint).multiplyScalar(1.28);
      } else if(obj.isReflector)col.setRGB(.032,.355,.349);
      else if(brown)col.multiplyScalar(.25);
      else if(plant)col.setRGB(.094,.22,.054);
      else if(tag==='brass'||tag==='gilt')col.multiplyScalar(.31);
      else if(tag==='floor'||tag==='marble')col.multiplyScalar(.735);
      else if(tag==='trim'||tag==='frieze'||tag==='sunburst'||tag==='azure')col.setRGB(.255,.365,.414);
      else if(m.map?.image && tag.startsWith('Garden '))col.setRGB(.104,.197,.297);
      else col.multiplyScalar(.793);
      let k=11*count;
      if(k+11>words.length)throw Error('Transport proxy capacity exceeded.');
      for(let vert of [a,b,c]){
        if(Math.max(Math.abs(vert.x),Math.abs(vert.y),Math.abs(vert.z))>127.99)
          throw Error('Proxy coordinates exceed the signed fixed-point range in '+tag);
        words[k++]=Math.round(vert.x*256);
        words[k++]=Math.round(vert.y*256);
        words[k++]=Math.round(vert.z*256);
      }
      k*=2;
      bytes[k++]=Math.round(255*clamp(col.r,.012,.88));
      bytes[k++]=Math.round(255*clamp(col.g,.012,.88));
      bytes[k++]=Math.round(255*clamp(col.b,.012,.88));
      bytes[k++]=plant?1:obj.isReflector?2:brown?3:0;
      count++;rec.kept++;rec.area+=area;
    }
  });
  window.proxy=bytes.subarray(0,count*22);
  return {count,stats};
}

module.exports=async function exportProxy(directory){
 const js=esbuild.buildSync({
   write:false, bundle:true,loader:{'.jpg':'dataurl','.webp':'dataurl','.bin':'base64'},
   stdin:{resolveDir:path.dirname(__dirname), contents:`
    import * as T from 'three';
    import {SUN} from './sun.js';
    import {textures,M,flush} from './core.js';
    import {ornaments} from './ceramic.js';
    import {floral,nursery} from './flora.js';
    import {vault} from './vault.js';
    import {withSeed} from './core.js';
    import {glaze,loggias} from './loggias.js';
    import {mezzanine} from './mezzanine.js';
    import {galleries} from './gallery.js';
    import {makePool} from './pool.js';
    import {planting} from './grove.js';
    import {banners} from './banners.js';
    window.makeProxy=async()=>{
      const scene=new T.Scene();
      await Promise.all([textures(),nursery(),glaze(),document.fonts.load('40px Ruqaa'),document.fonts.load('40px Amiri')]);
      ornaments();vault(scene);galleries(scene);
      makePool(scene,false);flush(scene);
      banners();planting(scene);
      withSeed(88290,()=>mezzanine(scene));
      withSeed(17191,loggias);
      floral(scene);flush(scene);
      return {...(${exportScene.toString()})(scene,M,T),sun:SUN.toArray()};
    }
   `}}).outputFiles[0].text;
 const browser=await chromium.launch({headless:true,channel:process.env.GI_CHROME||'chrome'});
 try {
   const page=await browser.newPage();
   page.on('pageerror',err=>console.error(err));
   const font=(name,family)=>{
     const p=require.resolve('@fontsource/'+name+'/files/'+name+'-arabic-400-normal.woff2');
     return '@font-face{font-family:'+family+';src:url(data:font/woff2;base64,'+fs.readFileSync(p).toString('base64')+')}';
   };
   await page.setContent('<style>'+font('aref-ruqaa','Ruqaa')+font('amiri','Amiri')+'</style>');
   await page.addScriptTag({content:js});
   const {count,stats,sun}=await page.evaluate(()=>window.makeProxy());
   console.table(stats);
   const file=fs.openSync(path.join(directory,'gi-proxy.bin'),'w');
   for(let offset=0;offset<count*22;offset+=1048576){
     const chunk=await page.evaluate(off=>{
       const end=Math.min(window.proxy.length,off+1048576);
       let str='';
       for(let i=off;i<end;i+=16384)str+=String.fromCharCode(...window.proxy.subarray(i,Math.min(end,i+16384)));
       return btoa(str);
     },offset);
     fs.writeSync(file,Buffer.from(chunk,'base64'));
   }
   fs.closeSync(file);
   console.log('Wrote',count,'triangles',count*22,'bytes.');
   return sun;
 }finally{await browser.close()}
};
