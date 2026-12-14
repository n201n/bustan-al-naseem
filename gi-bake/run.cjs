// Use the scene's own SUN vector and build the new asset in a staging directory.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const exportProxy=require('./export.cjs');

async function main(){
  const defaultWin=path.join(process.env.ProgramFiles||'C:/Program Files',
    'Blender Foundation','Blender 5.2','blender.exe');
  const blender=process.env.GI_BLENDER||(process.platform==='win32'?defaultWin:'blender');
  const device=(process.env.GI_DEVICE||'OPTIX').toUpperCase();
  const samples=Number(process.env.GI_SAMPLES||512);
  if(!['OPTIX','CUDA','CPU'].includes(device))throw Error('Use OPTIX, CUDA or CPU for GI_DEVICE.');
  if(!Number.isSafeInteger(samples)||samples<1)throw Error('GI_SAMPLES must be a positive integer.');
  const root=path.dirname(__dirname);
  const cache=path.join(root,'gi-cache');
  fs.mkdirSync(cache,{recursive:true});
  const sun=await exportProxy(cache);
  const job=spawnSync(blender,[
    '--background','--factory-startup','--python-exit-code','2','--python',
    path.join(__dirname,'bake.py'),'--','--directory',cache,'--device',device,
    '--samples',String(samples),'--sun',...sun.map(String)
  ],{windowsHide:true,stdio:'inherit'});
  if(job.error)throw job.error;
  if(job.status!==0)throw Error('Blender bake failed, exit '+job.status);
  const staged=path.join(cache,'gi-data.js');
  const destination=process.env.GI_OUTPUT?path.resolve(process.env.GI_OUTPUT):path.join(root,'gi-data.js');
  fs.renameSync(staged,destination);
  console.log('Installed',destination);
}
main().catch(error=>{console.error(error);process.exitCode=1});
