const el=id=>document.getElementById(id);
const sizes=[100,1000,10000];
const cases=[
 {a:0,f:x=>x*x,label:'f(x) = x²',ask:'¿Esperáis más puntos por encima o por debajo de la parábola? Explicad cómo pasar del recuento al área del cuadrado unidad ocupada por la región.'},
 {a:-1,f:x=>Math.exp(-x*x),label:'g(x) = exp(−x²)',ask:'El rectángulo tiene anchura 2. ¿Cómo convertiríais la proporción de aciertos en área? ¿Qué parte del área queda a la derecha del eje vertical?'},
 {a:0,f:x=>Math.exp(-x*x),label:'g(x) = exp(−x²)',ask:'Comparad esta muestra independiente con la mitad de la estimación en [−1, 1]. ¿Esperáis que coincidan exactamente?'}
];
let n=100, scenario=cases[0], sample;
const fmt=x=>x.toLocaleString('es-ES',{minimumFractionDigits:5,maximumFractionDigits:5});
function experiment(c,count,keep=false){
 const points=[];let k=0;
 for(let i=0;i<count;i++){const x=c.a+(1-c.a)*Math.random(),y=Math.random(),hit=y<=c.f(x);if(hit)k++;if(keep)points.push({x,y,hit});}
 return {points,k,area:(1-c.a)*k/count};
}
function riemann(c,count){const dx=(1-c.a)/count;let sum=0;for(let i=1;i<=count;i++)sum+=c.f(c.a+i*dx);return dx*sum;}
function draw(){
 const canvas=el('graph'),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const d=devicePixelRatio||1;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
 const ctx=canvas.getContext('2d');ctx.scale(d,d);
 const {a,f}=scenario,unit=Math.min((w-65)/(1-a),h-45),left=(w-unit*(1-a))/2+6,base=(h+unit)/2-4;
 const X=x=>left+(x-a)*unit,Y=y=>base-y*unit;
 function line(x,y,xx,yy,col){ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=1;ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke();}
 ctx.fillStyle='#faf8ff';ctx.fillRect(X(a),Y(1),unit*(1-a),unit);
 ctx.beginPath();ctx.moveTo(X(a),base);for(let i=0;i<=200;i++){let x=a+(1-a)*i/200;ctx.lineTo(X(x),Y(f(x)));}ctx.lineTo(X(1),base);ctx.closePath();ctx.fillStyle='#d9eae5';ctx.fill();
 ctx.font='12px Arial';ctx.fillStyle='#514962';
 for(let i=0;i<=4;i++){const y=i/4;line(X(a),Y(y),X(1),Y(y),'#d9d4e4');ctx.textAlign='right';ctx.fillText(String(y).replace('.',','),left-6,Y(y)+4);}
 for(let x=a;x<=1;x+=.25){line(X(x),Y(1),X(x),base,x===0?'#9b93aa':'#d9d4e4');if(a===0||x*2===Math.round(x*2)){ctx.textAlign='center';ctx.fillText(String(x).replace('.',','),X(x),base+17);}}
 ctx.fillText('x',X(1)+13,base+5);ctx.fillText('y',left,Y(1)-8);
 for(const p of sample.points){ctx.fillStyle=p.hit?'#147c65':'#ba5b6d';ctx.beginPath();ctx.arc(X(p.x),Y(p.y),n===100?3:n===1000?1.9:1,0,Math.PI*2);ctx.fill();}
 ctx.beginPath();for(let i=0;i<=240;i++){const x=a+(1-a)*i/240;ctx.lineTo(X(x),Y(f(x)));}ctx.lineWidth=3;ctx.strokeStyle='#553380';ctx.stroke();
}
function generate(){
 scenario=cases[el('model').selectedIndex];sample=experiment(scenario,n,true);
 el('formula').textContent=scenario.label;el('hits').textContent=sample.k;el('total').textContent=n;el('question').textContent=scenario.ask;
 el('estimate').textContent='Área del rectángulo × K/N = '+(1-scenario.a)+' × '+sample.k+'/'+n+' = '+fmt(sample.area)+' u².';
 el('graph').setAttribute('aria-label',scenario.label+' en ['+scenario.a+', 1]. '+sample.k+' de '+n+' puntos bajo la curva.');
 [...el('sizes').children].forEach((b,i)=>{b.classList.toggle('on',sizes[i]===n);b.setAttribute('aria-pressed',sizes[i]===n);});draw();
}
el('model').onchange=()=>{el('reveal').open=false;generate();};el('generate').onclick=generate;
[...el('sizes').children].forEach((b,i)=>b.onclick=()=>{n=sizes[i];generate();});
function table(id,rows){el(id).replaceChildren(...rows.map(row=>{const tr=document.createElement('tr');for(const v of row){const cell=tr.insertCell();cell.textContent=v;}return tr;}));}
table('rows',sizes.map(k=>[k,...Array(5).fill('—')]));table('gauss',sizes.slice(1).map(k=>[k,...Array(4).fill('—')]));
el('batch').onclick=()=>table('rows',sizes.map(k=>{const vals=Array.from({length:3},()=>experiment(cases[0],k).area);return [k,...[...vals,vals.reduce((s,v)=>s+Math.abs(v-1/3),0)/3,riemann(cases[0],k)].map(fmt)];}));
el('transfer').onclick=()=>table('gauss',sizes.slice(1).map(k=>{const full=experiment(cases[1],k).area;return [k,...[riemann(cases[1],k),full,full/2,experiment(cases[2],k).area].map(fmt)];}));
const tabs=[...document.querySelectorAll('nav button')];tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach((t,j)=>{t.classList.toggle('active',i===j);if(i===j)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');el(['sim','book','close'][j]).hidden=i!==j;});if(!i)draw();});
generate();new ResizeObserver(draw).observe(el('graph'));
