const topics=[
'To what extent does Car-free street increase pedestrian lingering time and crowd clustering relative to non-treated streets?',
'Do Cash Lottery Incentives Work? Evidence from COVID-19 Vaccination and Implications for Future Pandemics',
'Did COVID Stimulus Payments Boost Spending More in Low-Income Areas?',
'Micromobility (Citybike) effect on For Hire Vehicles (Uber/Lyft) in NYC?',
'Does Participating in Financial Education Improve Individuals’ Credit Outcomes?',
'Does the ChatGPT intervention help professionals complete writing tasks faster and produce higher-quality work?',
'Does improving street lighting reduce nighttime crime?',
'One group sees an expensive product first, while another sees a cheaper product first. Measure which product they eventually choose and how much they spend.',
'Does Daylight Saving Time (DST) Affect Evening Cycling Activity in New York City?'
];
const $=id=>document.getElementById(id),key='presentation-order-topics-v5';let order=[],busy=false,group9Slot=randomIndex(3)+2;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&[2,3,4].includes(saved.group9Slot)&&Array.isArray(saved.order)&&saved.order.length<=9&&saved.order.every(i=>Number.isInteger(i)&&i>=0&&i<9)&&new Set(saved.order).size===saved.order.length&&saved.order.every((g,i)=>i===saved.group9Slot?g===8:g!==8)){order=saved.order;group9Slot=saved.group9Slot;}}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify({order,group9Slot}));}catch{}}
function randomIndex(n){const a=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a);}while(a[0]>=limit);return a[0]%n;}
function take(){const remaining=topics.map((_,i)=>i).filter(i=>i!==8&&!order.includes(i));const group=order.length===group9Slot?8:remaining[randomIndex(remaining.length)];order.push(group);return group;}
function render(){const n=order.length;$('count').textContent=`${n} / 9`;$('list').replaceChildren();for(let i=0;i<9;i++){const row=document.createElement('div');row.className='row'+(i===n-1?' latest':'');const rank=document.createElement('span');rank.className='rank';rank.textContent=String(i+1).padStart(2,'0');const info=document.createElement('div');info.className='info';const name=document.createElement('div');name.className='name'+(i>=n?' empty':'');name.textContent=i<n?`Group ${order[i]+1}`:'—';info.append(name);if(i<n){const title=document.createElement('div');title.className='title';title.textContent=topics[order[i]];info.append(title);}row.append(rank,info);$('list').append(row);}$('draw').textContent=n===9?'Draw complete':'Draw group';$('draw').disabled=busy||n===9;$('all').disabled=busy||n===9;$('reset').disabled=busy||n===0;$('copy').disabled=busy||n===0;}
function showGroup(g,position){$('position').textContent=`Presentation ${position} of 9`;$('number').textContent=g+1;$('topic').textContent='';$('topic').className='topic';}
function showTopic(g){$('topic').textContent=topics[g];$('topic').className='topic visible';}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function draw(all=false){if(busy||order.length===9)return;busy=true;render();do{const g=take();showGroup(g,order.length);await pause(1100);showTopic(g);persist();render();if(all&&order.length<9)await pause(1400);}while(all&&order.length<9);busy=false;render();}
$('draw').onclick=()=>draw();$('all').onclick=()=>draw(true);$('reset').onclick=()=>$('confirm').showModal();$('cancel').onclick=()=>$('confirm').close();$('restart').onclick=()=>{order=[];group9Slot=randomIndex(3)+2;persist();$('number').textContent='?';$('topic').textContent='';$('position').textContent='First presentation';render();$('confirm').close();};$('copy').onclick=async()=>{const text='Presentation Order\n\n'+order.map((g,i)=>`${i+1}. Group ${g+1}\n${topics[g]}`).join('\n\n');try{await navigator.clipboard.writeText(text);$('copy').textContent='Copied';}catch{$('copy').textContent='Could not copy';}setTimeout(()=>$('copy').textContent='Copy results',1800);};
if(order.length){const g=order[order.length-1];showGroup(g,order.length);showTopic(g);}render();
