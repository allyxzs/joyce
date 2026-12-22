// Desenhos originais do trio na grade de 32 × 48. Requer @napi-rs/canvas somente ao regenerar.
const {createCanvas}=require('@napi-rs/canvas'),fs=require('node:fs');
process.chdir(__dirname+'/../../assets/trio/c1');
const data=JSON.parse(fs.readFileSync('sprites_manifest.json'));
function actor(id,dir,phase,n,pose,expression){
 const portrait=!!expression,joy=id==='joyce',lav=id==='lavinia',mat=id==='matheus';
 const side=dir==='left'||dir==='right',back=dir==='up';
 const c=createCanvas(32,48),g=c.getContext('2d');
 if(dir==='left'){g.translate(32,0);g.scale(-1,1)}
 const ink='#221927',hair='#41252a',curl='#633736',shine='#915146',dark='#2f1d26',white='#fff9ed';
 const skin=mat?'#df8552':joy?'#f6ad7d':'#ffcb97',light=mat?'#f69e62':joy?'#ffc491':'#ffdaab',tan=mat?'#ac5237':'#d77959';
 const top=joy?white:mat?'#343242':'#ffc242',shade=joy?'#d4c8ca':mat?'#22202f':'#a54d22',jean=joy?'#383443':'#41669c',den=joy?'#221f31':'#2c3e6b',shoe=joy?'#1379a6':mat?'#514657':'#d32c39';
 const b=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)};
 function oval(x,y,w,h,color){for(let i=-h;i<=h;i++){let r=Math.round(Math.sqrt(1-i*i/(h+.3)**2)*w);b(x-r,y+i,2*r+1,1,color)}}
 function box(x,y,w,h,color){b(x+1,y,w-2,h,ink);b(x,y+1,w,h-2,ink);b(x+1,y+1,w-2,h-2,color)}
 const t=phase/n*Math.PI*2,moving=pose!=='idle',run=pose==='run',swing=moving?Math.sin(t):0;
 const bob=moving?(run?2:1)*Math.round(Math.abs(Math.sin(t))):phase===2?1:0;
 const y=13-bob,ox=side?2:0;
 function lock(x,z,r,hi=false,purple=false){
  oval(x,z,r,r,ink);oval(x,z,r-1,r-1,purple?'#643483':hair);
  b(x-r+1,z-1,2,2,purple?'#a24ac0':curl);b(x-1,z-r+1,3,1,purple?'#ca62e2':hi?shine:curl);b(x+1,z+1,1,1,dark);
 }
 function hairSide(s){
  for(let i=0;i<(lav?4:6);i++)lock(15+(s<0?-11:12)+s*((i+phase%2)%2)+(side?-3:0),y+1+3*i,3,i===0,lav&&i>=2)
 }
 if(!mat){oval(15-(side?3:0),y+8,12,joy?13:10,dark);hairSide(-1);if(!side)hairSide(1)}
 function leg(s){
  let z=Math.round(s*swing*(run?5:3)),x=side?12+z:s<0?8:16,up=moving?Math.round((1-Math.cos(t)*s)*(run?2:1)):0;
  box(x,31-bob,8,13+bob-up,den);b(x+2,33-bob,5,7,jean);b(x+1,39-up,5,2,joy?jean:'#7095be');
  box(x-(side?0:1),41-up,10,6,shoe);b(x+1,44-up,7,2,white);b(x+3,42-up,3,1,white);
  if(joy&&!back){if(s>0){b(x+2,35,4,1,white);b(x+4,36,1,3,white);b(x+2,38,2,1,white)}
   else{b(x+2,34,3,3,'#fa8629');b(x+3,35,2,1,jean)}}
 }
 leg(-1);leg(1);
 function arm(s){let x=side?13-Math.round(s*swing*(run?6:4)):s<0?5:21,z=y+10+Math.round(s*swing);
  box(x,z,6,run?8:11,shade);b(x+1,z+1,3,run?5:8,top);
  if(lav)b(x+1,z+4,4,2,shade);box(x+(run&&side?1:0),z+(run?6:9),6,5,skin);b(x+1,z+(run?7:10),3,1,light);
 }
 if(side)arm(-1);
 let sx=side?10:8,sw=side?12:16;
 box(sx,y+8,sw,14,shade);b(sx+2,y+9,sw-4,11,top);
 if(lav){for(let i=0;i<3;i++)b(sx+1,y+11+i*4,sw-2,2,'#a34a21')}
 else if(mat&&!back){b(14+ox,y+10,4,11,'#544f59');b(15+ox,y+10,1,11,'#afa8af');b(13+ox,y+10,1,6,ink);b(18+ox,y+10,1,6,ink)}
 else if(joy){b(sx+2,y+18,sw-4,1,shade);for(const i of [13,18])b(i,y+10,1,5,'#50444f')}
 if(!side)arm(-1);arm(1);
 if(joy&&!side&&!back){b(22,y+13,4,4,'#324266');b(23,y+14,2,2,'#fd5947')}
 // Rosto, orelhas e expressões
 const cx=15+ox;
 oval(cx,y,11,10,ink);oval(cx,y,10,9,skin);oval(cx+1,y+1,9,7,light);
 for(const s of [-1,1])if(!side||s<0){oval(cx+10*s,y+2,2,3,ink);oval(cx+10*s,y+2,1,2,skin);if(joy)b(cx+10*s,y+4,2,2,white)}
 if(!back){
  const ex=expression||(!moving&&phase===3?'blink':'');
  for(const s of side?[1]:[-1,1]){
   let x=cx+s*5-1,zy=y+1;
   b(x-1,zy-3,4,1,dark);
   if(ex==='angry'||ex==='determined')b(x+(s>0?-1:2),zy-2,2,1,dark);
   if(ex==='sad')b(x+(s>0?-1:2),zy-4,2,1,dark);
   if(ex==='blink'||ex==='happy'||(ex==='wink'&&s===1)||ex==='tired'){
    b(x-1,zy+2,4,1,ink);if(ex==='happy')b(x,zy+1,2,1,ink)
   }else{b(x-1,zy,4,4,white);b(x,zy,3,4,ink);b(x-1,zy,4,1,ink);b(x+1,zy+3,2,1,'#84412a');b(x,zy,1,1,white)}
   if(!mat)b(x+(s<0?-2:1),zy+4,ex==='shy'?5:3,1,'#f78179');
   if(ex==='sad')b(x,zy+4,1,2,'#78cde2')
  }
  let mx=cx+(side?6:0);
  if(mat){b(mx-3,y+6,7,1,hair);b(mx-1,y+8,3,1,dark)}
  if(ex==='determined'){b(mx-4,y+6,8,1,ink);b(mx+3,y+5,2,1,ink)}
  if(ex==='shocked'||ex==='surprised'){b(mx-1,y+5,ex==='shocked'?4:2,3,dark);if(ex==='shocked')b(mx-1,y+5,4,1,white)}
  else{b(mx-1,y+6,3,1,ex==='shy'?tan:hair);if(['wink','happy'].includes(ex))b(mx-2,y+5,5,1,white);if(ex==='angry')b(mx-2,y+7,1,1,dark)}
 }
 if(back){oval(15,y,11,10,dark);for(let i=0;i<5;i++)lock(7+i*4,y+4+i%2,4);if(joy)for(let i=0;i<5;i++)lock(7+i*4,y+12-i%2,4)}
 if(!lav){
  for(let i=0;i<7;i++){let x=5+i*3.5-(side?1:0),h=y-5-[0,2,4,3,4,2,0][i];lock(x,h,4,i%2===0)}
  for(let i=0;i<5;i++)lock(7+i*4-(side?1:0),y-5-(i%2),3,i%2===0);
  if(joy&&!back){b(cx-1,y-4,2,4,hair);b(cx-2,y-1,2,1,dark);b(cx+3,y-5,2,3,curl)}
  if(side){lock(9,y-1,4);if(joy)hairSide(-1)}
 }else{
  box(side?4:1,y-6,17,5,'#bb1928');oval(15,y-6,11,7,ink);oval(15,y-6,10,6,'#ec2533');
  b(5,y-7,21,5,'#d21c28');b(8,y-10,3,3,'#ff5351');b(14,y-12,4,1,'#ff7362');
  if(!back){box(11+ox,y-6,10,5,dark);b(12+ox,y-4,8,2,'#f7443d');for(let i=0;i<3;i++)b(13+ox+2*i,y-4,1,1,dark)}
  if(side)hairSide(-1)
 }
 if(joy&&!side)for(let s of [-1,1]){for(let i=0;i<4;i++)lock(15+s*(10-i%2),y+3+i*4,3,i%2===0)}
 return c
}
for(const id of Object.keys(data.characters)){
 const sheet=createCanvas(1024,144),ports=createCanvas(240,96),p=ports.getContext('2d');p.imageSmoothingEnabled=false;
 for(const [pose,a] of Object.entries(data.characters[id].animations))for(const dir of data.directions)for(let i=0;i<a.frames;i++)
  sheet.getContext('2d').drawImage(actor(id,dir,i,a.frames,pose),a.dirs[dir].x_offset+i*32,a.y);
 data.expressions.forEach((emotion,i)=>p.drawImage(actor(id,'down',0,4,'idle',emotion),0,0,32,32,i%5*48,Math.floor(i/5)*48,48,48));
 for(const [dest,art] of [[data.characters[id].movement_sheet,sheet],[data.characters[id].portrait_sheet,ports]])fs.writeFileSync(dest,art.toBuffer('image/png'));
}
// Ações de grade compacta. Cada pose tem um ciclo próprio e um gesto legível.
fs.mkdirSync('actions',{recursive:true});
for(const id of Object.keys(data.characters))for(const [act,n] of Object.entries({sit:4,phone:4,wave:6})){
 const c=createCanvas(16*n,16),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let i=0;i<n;i++){
  g.save();g.translate(16*i,0);
  const ink='#211729',skin=id==='matheus'?'#df8552':'#ffb783',fabric=id==='joyce'?'#f4f3ea':id==='lavinia'?'#ffca37':'#43404e';
  const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const body=actor(id,'down',i%4,4,'idle');
  if(act==='sit'){
   rect(3,10,10,5,ink);rect(4,11,8,3,'#994537');
   g.drawImage(body,0,0,32,35,2,1,12,11);
   for(const x of [4,9]){rect(x,11,3,4,ink);rect(x,11,3,2,'#345384');rect(x,14,3,1,'#fffbdf')}
   rect(3,10,2,2,skin);rect(11,10,2,2,skin);
  }else{
   g.drawImage(body,2,0,12,16);
   if(act==='phone'){
    const y=i===2?7:8;rect(7,y,5,6,ink);rect(8,y+1,3,3,i===1?'#a2fff6':'#579af7');
    rect(6,y+3,2,2,skin);rect(11,y+3,2,2,skin);
   }else{
    const x=12+[0,1,2,1,0,1][i];rect(10,8,4,3,ink);rect(11,8,2,2,fabric);
    rect(x-1,5,3,4,ink);rect(x,5,2,3,skin);
   }
  }
  g.restore()
 }
 fs.writeFileSync('actions/'+id+'_'+act+'.png',c.toBuffer('image/png'));
}
