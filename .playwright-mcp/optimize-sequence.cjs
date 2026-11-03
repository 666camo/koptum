const sharp=require('sharp');const fs=require('fs');
(async()=>{let bytes=0;for(let i=1;i<=192;i++){const n=String(i).padStart(3,'0');const result=await sharp(`public/sequence/ezgif-frame-${n}.jpg`).resize({width:1280,withoutEnlargement:true}).webp({quality:55}).toFile(`public/sequence-webp/frame-${n}.webp`);bytes+=result.size}console.log(JSON.stringify({frames:192,bytes}));})().catch(e=>{console.error(e);process.exit(1)});

