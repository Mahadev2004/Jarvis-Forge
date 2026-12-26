const modes={surface:['Surface explorer','3D maths'],beam:['Cantilever beam','Engineering'],network:['Neural playground','Neural net'],board:['Sketch board','Whiteboard']};
function setup(){
if(mode==='surface')panel('Radial function','Drag to turn the surface. Adjust the amplitude and frequency of a damped radial wave.',slider('amp','Amplitude A',0,2,.05,1)+slider('freq','Frequency k',.5,6,.1,2)+slider('tilt','Elevation · °',10,80,1,27),'01   /   3D GRAPH')
if(mode==='beam')panel('Tip load','Small-deflection model with a fixed left support. The vertical displacement is magnified. For teaching only.',slider('L','Span · m',.5,3,.1,2)+slider('P','Force · N',0,1200,10,400)+slider('E','Elastic modulus · GPa',60,210,1,200),'02   /   BEAM THEORY')
if(mode==='network'){
let s=settings;s.weights??=[.7,-.8,.2,-.5,.7,-.1,.2,.3,.1,.5,-.4,.2,0];s.epochs??=0;
panel('Learn XOR','Train a 2 → 3 → 1 network. Hidden units use tanh and the output uses a sigmoid. The target is 1 when the two inputs differ.',slider('rate','Learning rate',.01,1,.01,.3)+'<button id="train">Train 100 epochs</button>','03   /   BACKPROPAGATION');
$('train').onclick=()=>{for(let i=0;i<100;i++)for(let j=0;j<4;j++)forward(j,true);s.epochs+=100;render()}
}
if(mode==='board'){
settings.lines??=[];panel('Freehand sketch','Draw with a mouse, pen or finger. Save to the notebook to edit later, or export a PNG.',slider('pen','Stroke width',1,14,1,3)+'<input id="ink" aria-label="Ink colour" type="color" value="#ffb56b" style="height:44px"><button id="undo">Undo stroke</button>','04   /   SKETCH');
pause(true);$('pause').hidden=true;$('undo').onclick=()=>{settings.lines.pop();render()};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag={ink:$('ink').value,width:settings.pen,points:[]};settings.lines.push(drag);c.onpointermove(e)};
c.onpointermove=e=>{if(drag){drag.points.push([e.offsetX/w,e.offsetY/h]);render()}}
}}
function forward(j,train=false){
let s=settings,W=s.weights,u=j>>1,v=j%2,target=u^v;
let hidden=[0,1,2].map(i=>Math.tanh(u*W[3*i]+v*W[3*i+1]+W[i*3+2]));
let out=1/(1+Math.exp(-hidden.reduce((n,z,i)=>n+z*W[9+i],W[12])));
if(train){let d=s.rate*(target-out);hidden.forEach((z,i)=>{let dz=d*W[i+9]*(1-z*z);W[i*3]+=dz*u;W[i*3+1]+=dz*v;W[i*3+2]+=dz;W[9+i]+=d*z});W[12]+=d}
return out
}
function model(x,y,r){
grid();let s=settings;
if(mode==='surface'){
glow(x,y,r*1.6,'#b15b2133');let p=angle+.5+t*.08,k=s.tilt*pi/180;
for(let i=0;i<=48;i++)for(let j=0;j<2;j++){
let points=path(100,q=>{let u=i/24-1,v=2*q-1;if(j)[u,v]=[v,u];let d=Math.hypot(u,v)*4,z=s.amp*cos(s.freq*d)/(1+d*.55);return [x+r*.82*(u*cos(p)-v*sin(p)),y+r*(.82*(v*cos(p)+u*sin(p))*sin(k)-.56*z*cos(k))]});drawLine(points,j?'#ffa96499':'#ffd29a9c',.9)}
report('z = A cos(kr) / (1 + 0.55r)\nr = √(x² + y²)')
}else if(mode==='beam'){
let D=s.P*s.L**3/(3*s.E*1e9*1e-6),m=Math.min(150,h*.25/Math.max(D,.00001)),X=w*.84,Y=y+D*m;
drawLine([[w*.13,y-60],[w*.13,y+60]],'#8697aa',10);drawLine([[w*.13,y],[X,y]],'#bdc9da77');drawLine(path(90,q=>[w*(.13+.71*q),y+D*m*q*q*(3-q)/2]),a,8);drawLine([[X,Y-95],[X,Y-10],[X-7,Y-20],[X,Y-10],[X+7,Y-20]],'#eef6ff',2);txt(s.P+' N',X,Y-105);report('I = 10⁻⁶ m⁴\nTip deflection   '+(D*1000).toFixed(3)+' mm\nScale   ×'+m.toFixed(1))
}else if(mode==='network'){
let nodes=[[.18,.35],[.18,.65],[.5,.22],[.5,.5],[.5,.78],[.82,.5]];
for(let j=0;j<3;j++)for(let i of [0,1,5]){let k=s.weights[i===5?9+j:3*j+i];drawLine([nodes[i],nodes[2+j]].map(([u,v])=>[u*w,v*h]),k>0?'#ffa252':'#62ccff',.5+Math.min(6,Math.abs(k)))}
nodes.forEach(([u,v],i)=>{dot(u*w,v*h,22,a,10);dot(u*w,v*h,20,'#132030');txt(['A','B','h₁','h₂','h₃','Y'][i],u*w,v*h+4)});
report('Epochs   '+s.epochs+'\n'+[0,1,2,3].map(j=>(j>>1)+' XOR '+j%2+'   →   '+forward(j).toFixed(3)).join('\n'))
}else{
g.lineCap='round';g.lineJoin='round';for(let l of s.lines){let points=l.points.map(([u,v])=>[u*w,v*h]);if(points.length===1)dot(...points[0],l.width/2,l.ink);else drawLine(points,l.ink,l.width)}
report(s.lines.length+' strokes')
}}
