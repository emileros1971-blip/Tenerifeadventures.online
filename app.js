const stops = [
 {id:'gigantes',name:'Los Gigantes',category:'Coast',place:'WEST COAST',title:'Below the giants',alt:'Sunlight falling across the sheer cliffs of Los Gigantes above the Atlantic',story:'Stand above the water and follow the folds of the cliffs until they disappear into the salt haze. This is a stop to linger over, with time to watch the light move across the rock.'},
 {id:'teide',name:'Teide stargazing',category:'Mountains',place:'TEIDE NATIONAL PARK',title:'When the mountain goes dark',alt:'Stars above the volcanic slopes of Mount Teide',story:'Watch the last colour drain from the lava fields. As your eyes adjust, stars begin to fill the sky above the mountain. Settle into a chair and give the evening time to unfold.'},
 {id:'anaga',name:'Anaga forest',category:'Forest & farm',place:'ANAGA',title:'Into the laurel forest',alt:'A winding path beneath the laurel canopy in Anaga',story:'Follow a path beneath branches softened by moss. The forest closes around you, then opens to little windows of light. On misty days the trees seem to fade one row at a time.'},
 {id:'banana',name:'Banana plantation',category:'Forest & farm',place:'ISLAND FARMLAND',title:'Beneath the banana leaves',alt:'Green banana bunches under wide leaves on a Tenerife plantation',story:'Step between broad leaves and look up at a heavy hand of green bananas. A farm visit brings you close enough to notice the small details you would miss driving past the terraces.'},
 {id:'icod',name:'Icod de los Vinos',category:'Towns',place:'NORTHWEST TENERIFE',title:'A town around a dragon tree',alt:'The branching crown of a dragon tree in Icod de los Vinos',story:'Start with the spreading crown of Icod’s famous dragon tree, then slow down for the streets and squares around it. Leave time for a coffee or another look at that extraordinary silhouette.'},
 {id:'puerto',name:'Puerto de la Cruz',category:'Towns',place:'NORTH COAST',title:'At the edge of the Atlantic',alt:'Colourful coastal architecture beside the Atlantic in Puerto de la Cruz',story:'Take a seaside walk where the town meets the Atlantic. Follow a lane back from the water, find a terrace you like and let the next stop wait a little.'},
 {id:'candelaria',name:'Candelaria',category:'Towns',place:'EAST COAST',title:'A square beside the sea',alt:'Candelaria’s basilica and oceanfront plaza',story:'Approach the basilica across the waterfront square, with the Atlantic just a few steps away. Pause by the statues of the Guanche kings before following the shore.'}
];
const packages = [
 {id:'morning',name:'Las Galletas Harbour & Banana Farm',theme:'Morning',time:'Morning',duration:'08:00–13:00',stops:['banana'],cover:'banana',route:'Las Galletas harbour · Finca Las Margaritas',intro:'Start with a stroll by the fishing harbour, then step beneath the broad banana leaves at Finca Las Margaritas. Both visits stay in the Las Galletas area.',note:'Proposed pickup at 08:00 in Los Cristianos, harbour walk first, farm visit after 09:30 and return by 13:00. Available on selected Tuesdays, Wednesdays, Thursdays and Saturdays, subject to farm availability. We’ll confirm farm admission costs before booking.'},
 {id:'west',name:'Playa San Juan & Los Gigantes',theme:'Afternoon',time:'Afternoon',duration:'14:00–19:00',stops:['gigantes'],cover:'gigantes',route:'Playa San Juan waterfront · Los Gigantes cliffs',intro:'Follow the west coast from the waterfront at Playa San Juan to the cliffs at Los Gigantes. There’s time for a seaside stroll and a viewpoint stop before the return drive.',note:'Proposed pickup at 14:00 in Los Cristianos. See the cliffs during daylight, then return to Los Cristianos by 19:00. Ask for the next available afternoon departure.'},
 {id:'stars',name:'Teide After Dark',theme:'Evening',time:'Evening',duration:'Approx. 4–5 hours',stops:['teide'],cover:'teide',route:'Teide volcanic landscape · Night-sky viewpoint',intro:'Leave the coast behind as the light fades. Settle into a chair above the volcanic landscape and watch the stars emerge.',note:'Pickup follows sunset. We’ll confirm conditions, the viewing spot and the return window for your date.'}
];
const $=s=>document.querySelector(s);
const image=id=>'img/'+id+'.webp';
const panel=$('#panel');
const lookup=id=>stops.find(stop=>stop.id===id);
const waIcon='<svg aria-hidden="true"><use href="#wa"/></svg>';
const promoActive=(date=new Date())=>date>=new Date('2026-12-01T00:00:00Z')&&date<new Date('2027-01-02T00:00:00Z');
const offer='Buy one seat, bring a friend free';
function priceLabel(){
 return promoActive()?'€59 for two · Book by 1 January':'€59 per person';
}
function chatLink(message){
 return 'https://wa.me/34711002038?text='+encodeURIComponent(message);
}
function inquiry(p){
 const offerText=promoActive()?' I’d like to ask about the bring-a-friend offer.':'';
 return chatLink('Hi Tenerife Adventures! Which dates have seats on '+p.name+' ('+p.time.toLowerCase()+' · '+p.duration+')? Where is the pickup point?'+offerText);
}
function renderOffer(){
 document.querySelectorAll('.offerbar').forEach(bar=>{
 bar.hidden=!promoActive();
 bar.innerHTML='<strong>'+offer+'</strong><span class="separator"> · </span>€59 for two on shared excursions · Through 1 January 2027';
 });
}
let filter=null;
const filters=packages.map(p=>p.theme);
$('.filters').innerHTML=filters.map(name=>'<button aria-pressed="'+(name===filter)+'">'+name+'</button>').join('');
function renderCards(){
 const visible=packages.filter(p=>!filter||p.theme===filter);
 $('#cards').innerHTML=visible.map(p=>`<button class="package" data-package="${p.id}"><span class="package-photo"><img loading="lazy" src="${image(p.cover)}" alt="${lookup(p.cover).alt}"><span class="time">${p.time} · ${p.duration}</span></span><span class="package-body"><strong>${p.name}</strong><span class="route">${p.route}</span><span class="package-foot"><b>${priceLabel()}</b><span>View excursion</span></span></span></button>`).join('');
}
$('.filters').onclick=e=>{
 if(e.target.tagName!=='BUTTON')return;
 filter=filter===e.target.textContent?null:e.target.textContent;
 for(const b of $('.filters').children)b.setAttribute('aria-pressed',b.textContent===filter);
 renderCards();
};
let active=null;
function openPackage(p){
 active=p;
 const gallery=p.stops.map(id=>{const s=lookup(id);return `<article class="stop"><img src="${image(id)}" alt="${s.alt}"><div><h3>${s.name}</h3><p>${s.story}</p></div></article>`}).join('');
 $('#content').innerHTML=`<div class="offerbar detail-offer" hidden></div><img class="detailimg" src="${image(p.cover)}" alt="${lookup(p.cover).alt}"><div class="pad"><span class="kicker">${p.time.toUpperCase()} · ${p.duration.toUpperCase()} · UP TO SIX</span><h2 id="dialogtitle">${p.name}</h2><p>${p.intro}</p><div class="fare"><strong>${priceLabel()}</strong><p>${promoActive()?offer+'. Each paid seat covers one companion on the same shared departure. Solo seat €59.':'Pickup and return in the South Tenerife pickup area included.'}</p></div><a class="greenbtn inquiry" target="_blank" rel="noopener noreferrer" href="${inquiry(p)}">${waIcon} Check available times on WhatsApp</a><h3 class="routetitle">Along the route</h3>${gallery}<p class="note">${p.note} Times are approximate and include the return journey. We’ll confirm your pickup point, departure and seats by WhatsApp.</p><div class="detailactions"><a class="greenbtn" target="_blank" rel="noopener noreferrer" href="${inquiry(p)}">Ask about this departure</a><button class="linebtn back">See other excursions</button></div></div>`;
 $('.back').onclick=()=>panel.close();
 renderOffer();
 $('.package-chat').href=inquiry(p);
 $('.package-chat').target='_blank';
 $('.package-chat').rel='noopener noreferrer';
 if(!panel.open)panel.showModal();
 $('#content').scrollTop=0;
}
$('#cards').onclick=e=>{const card=e.target.closest('[data-package]');if(card)openPackage(packages.find(p=>p.id===card.dataset.package))};
$('.close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()};
panel.addEventListener('close',()=>{active=null});
const privateTrips=[
 ['Private guided trip','For Anaga, Candelaria, Icod or Puerto de la Cruz, ask us to plan a dedicated route. We’ll quote the whole vehicle with pickup and return.','Request a private quote','a private guided excursion'],
 ['A special request','Have a particular pickup, access need or celebration in mind? Tell us what would make the day work for you.','Share your idea','a tailor-made private trip']
];
$('.options').innerHTML=privateTrips.map(([title,copy,cta,interest])=>`<article class="option"><h3>${title}</h3><p>${copy}</p><a target="_blank" rel="noopener noreferrer" href="${chatLink('Hi Tenerife Adventures! Could you quote '+interest+' in Tenerife?')}">${cta}</a></article>`).join('');
function updatePrices(){
 renderOffer();
 renderCards();
 if(active)openPackage(active);
}
function openAdLink(){
 const linked=packages.find(p=>location.hash==='#excursion-'+p.id);
 if(linked)openPackage(linked);
 else if(['#excursion-forest','#excursion-north'].includes(location.hash))location.replace('#tailor');
}
window.addEventListener('hashchange',openAdLink);
panel.addEventListener('close',()=>{
 if(location.hash.startsWith('#excursion-'))history.replaceState(null,'','#experiences');
});
document.querySelectorAll('.chat').forEach(el=>{el.href=chatLink('Hi Tenerife Adventures! Which shared trips have upcoming departures from the south?');el.target='_blank';el.rel='noopener noreferrer'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updatePrices()});
updatePrices();
openAdLink();
const scenes=[['hero','Los Gigantes · West coast'],['teide','Teide · Volcanic highlands'],['banana','Las Galletas · Banana groves']];
$('#dots').innerHTML=scenes.map((s,i)=>'<button class="dot" aria-label="Show '+s[1]+'" aria-pressed="'+(i===0)+'"></button>').join('');
Array.from($('#dots').children).forEach((b,i)=>b.onclick=()=>{$('.heroimg').style.backgroundImage='url('+image(scenes[i][0])+')';$('#scenecap').textContent=scenes[i][1];Array.from($('#dots').children).forEach((d,j)=>d.setAttribute('aria-pressed',i===j))});
