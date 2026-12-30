/* ============ le mur : toutes les cases sur un plan que l'on déplace et que l'on zoome ============ */
const VUES = [['leaf','Feuilles'],['bark','Troncs'],['fruit','Fruits'],['tree','Arbres entiers'],['all','Les 4 photos'],['draw','Dessins']];
/* Chaque classement : [titre, précision, liste d'arbres] */
const TRIS = {
 lieu:['Où les trouver', () => [
  ['Forêt de Rambouillet','du Perray à Gambaiseuil',['sessile','pedoncule','pinsyl','laricio','chenerouge','houx','aulne']],
  ['Étangs voisins','au bord de l’eau',['saule']],
  ['Parc de Rambouillet','le parc du château',['cypres']],
  ['Forêt de Marly','Marly-le-Roi, L’Étang-la-Ville',['hetre','charme','bouleau','merisier','frene','sycomore']],
  ['Fausses-Reposes','Le Chesnay, Ville-d’Avray',['chataignier','tremble']],
  ['Trianon','Versailles',['cedre','sequoia','ginkgo','tulipier']],
  ['Jardins et avenues','Versailles',['tilleul','marronnier','if','platane']],
  ['Rues et squares','Versailles',['erableplane','erablech','robinier','noisetier','sorbier']],
  ['Bois clairs, coteaux','sans lieu précis pour l’instant',['alisier','pubescent']]]],
 feuille:['Forme de feuille', () => [
  ['Dentée','une feuille simple, le bord en scie',['chataignier','charme','bouleau','merisier','aulne','tilleul','noisetier','tremble','saule']],
  ['Lobée','de grandes découpes le long d’une nervure',['sessile','pedoncule','pubescent','chenerouge','alisier','tulipier']],
  ['Aiguilles et écailles','les conifères',['pinsyl','laricio','cedre','if','sequoia','cypres']],
  ['Palmée','comme une main, les nervures partent d’un point',['sycomore','erableplane','erablech','platane']],
  ['Composée','plusieurs folioles sur une même feuille',['frene','sorbier','robinier','marronnier']],
  ['À part','bord lisse, piquants, éventail',['hetre','houx','ginkgo']]]],
 tronc:['Type d’écorce', () => [
  ['Crevassée','des sillons dans la longueur',['sessile','pedoncule','pubescent','chataignier','aulne','tilleul','erablech','erableplane','frene','robinier','saule','tulipier','ginkgo']],
  ['En plaques','elle s’écaille',['platane','pinsyl','laricio','sycomore','marronnier','alisier','if','cedre']],
  ['Plutôt lisse','grise ou brune, peu de relief',['hetre','charme','houx','sorbier','noisetier','chenerouge','tremble']],
  ['Bandes horizontales','des marques en travers du tronc',['bouleau','merisier']],
  ['Fibreuse et rousse','en lanières, dans la longueur',['sequoia','cypres']]]],
 fruit:['Type de fruit', () => [
  ['Fruits ailés','ils volent ou tournoient',['sycomore','erableplane','erablech','frene','charme','bouleau','tulipier']],
  ['Cônes','grands ou minuscules',['pinsyl','laricio','cedre','sequoia','cypres','aulne']],
  ['Charnus','des baies, ou presque',['merisier','sorbier','alisier','houx','if','ginkgo']],
  ['Boules, gousses, chatons','ils pendent aux rameaux',['platane','tilleul','robinier','tremble','saule']],
  ['Glands','dans leur cupule',['sessile','pedoncule','pubescent','chenerouge']],
  ['Bogues et coques','la graine est bien emballée',['chataignier','marronnier','hetre','noisetier']]]],
 famille:['Famille', () => { const m = {}; SP.forEach(s=>(m[s.fam]=m[s.fam]||[]).push(s.id)); const g = Object.entries(m).filter(e=>e[1].length>1).sort((a,b)=>b[1].length-a[1].length);
  return g.map(e=>[e[0],e[1].length+' arbres',e[1]]).concat([['Seuls de leur famille','ici, bien sûr',Object.values(m).filter(l=>l.length===1).flat()]]); }],
 niveau:['Ce que je sais', () => { const b = i => S.box[i]||0; return [
  ['À découvrir','fiche jamais ouverte',IDS.filter(i=>!S.seen[i])],
  ['En cours','encore à consolider',IDS.filter(i=>S.seen[i]&&b(i)<4)],
  ['Bien connus','plusieurs bonnes réponses',IDS.filter(i=>S.seen[i]&&b(i)>=4)]].filter(g=>g[2].length); }],
 az:['De A à Z', () => [['De A à Z','les 32 arbres',IDS.slice().sort((a,b)=>BYID[a].nom.localeCompare(BYID[b].nom,'fr'))]]],
 hasard:['Au hasard', () => [['Au hasard','les 32 arbres mélangés',shuffle(IDS)]]],
};
const TEINTES = ['#1f6a3c','#8a4b1f','#1f5f86','#5a681b','#7a2f4a','#a03a22','#3f4f7a','#6b5418','#2f6664','#574a3d'];
const CASE_W = 200, CASE_H = 268, ECART = 12, MARGE = 16, TITRE = 88, ENTRE = 22;

const Mur = (() => {
  const P = Object.assign({vue:'leaf', tri:'lieu'}, S.mur||{});
  if(!VUES.some(v=>v[0]===P.vue)) P.vue = 'leaf';
  if(!TRIS[P.tri]) P.tri = 'lieu';
  const el = $('#mur'), plan = $('#plan'), monde = $('#monde'), dock = $('#dock'), mini = $('#mini');
  const cases = {}; let groupes = [], ordre = IDS.slice(), W = 1, H = 1, z = 1, x = 0, y = 0, zMin = .2, pret = false;
  let cache = false, comp = null, chasse = null, anim = 0;
  const vus = new Set();

  /* --- contenu des cases --- */
  IDS.forEach(id => { const b = document.createElement('button'); b.className = 'case'; b.dataset.id = id; monde.appendChild(b); cases[id] = b; });
  const besoin = () => CASE_W*z*(window.devicePixelRatio||1) > 300;
  const photo = (id,k,grand) => `<img src="${grand?PH[id][k].src:PH[id][k].src.replace('photos/','vignettes/')}" alt="" draggable="false">`;
  function remplir(id){ const v = P.vue, sp = BYID[id], b = S.box[id]||0;
    const im = v==='all' ? `<span class="im q">${KINDS.map(k=>photo(id,k)).join('')}</span>` : v==='draw' ? `<span class="im d">${leafSvg(sp)}</span>` : `<span class="im">${photo(id,v,besoin())}</span>`;
    setHtml(cases[id], im+`<span class="lb"><b>${sp.nom}</b><i>${sp.cle}</i></span>${b?`<span class="mt" style="width:${b*20}%"></span>`:''}`); etiq(id); }
  function etiq(id){ const nu = cache && !vus.has(id), v = VUES.find(q=>q[0]===P.vue)[1].toLowerCase(); cases[id].setAttribute('aria-label', nu ? `Arbre mystère, case ${ordre.indexOf(id)+1} (${v})` : BYID[id].nom); }
  let net = false;
  function nettete(){ if(['all','draw'].includes(P.vue) || net===besoin()) return; net = besoin(); if(net) IDS.forEach(id => { const i = cases[id].querySelector('img'), src = PH[id][P.vue].src, g = new Image(); g.onload = () => { if(PH[id][P.vue]?.src===src && i.isConnected) i.src = src; }; g.src = src; }); }

  /* --- disposition --- */
  function ranger(lignes, large){ /* pose les parcelles en rangées ; large = nombre de cases de front */
    const R = []; let r = [], n = 0;
    groupes.forEach((g,i) => { let c = Math.min(large, Math.ceil(g[2].length/lignes)); const h = Math.ceil(g[2].length/c); if(n+c>large && r.length){ R.push(r); r = []; n = 0; } r.push({i,c,h}); n += c; });
    if(r.length) R.push(r);
    let Y = 0, w = 0; const out = [];
    R.forEach(l => { let X = 0; const hh = Math.max(...l.map(q=>q.h)); l.forEach(q => { const pw = q.c*CASE_W+(q.c-1)*ECART+2*MARGE, ph = TITRE+hh*(CASE_H+ECART)-ECART+MARGE; out.push({...q,x:X,y:Y,w:pw,H:ph}); X += pw+ENTRE; }); l.larg = X-ENTRE; w = Math.max(w,l.larg); Y = out[out.length-1].y+out[out.length-1].H+ENTRE; });
    /* chaque rangée remplit toute la largeur */
    let k = 0; R.forEach(l => { const plus = (w-l.larg)/l.length; l.forEach((q,j) => { out[k].x += plus*j; out[k].w += plus; k++; }); });
    return {out, w, h:Y-ENTRE}; }
  function disposer(garder){ const vw = plan.clientWidth, vh = plan.clientHeight; if(!vw || !vh) return;
    let best = null; const etroit = vw < 700;
    for(let large = etroit?4:5; large <= (etroit?4:16); large++) for(let l = 1; l <= 4; l++){ const d = ranger(l,large), f = etroit ? 1/d.h : Math.min(vw/d.w, vh/d.h); if(!best || f>best.f+1e-9) best = {...d,f}; }
    W = best.w; H = best.h;
    monde.querySelectorAll('.parc').forEach(p=>p.remove()); ordre = []; const pos = {};
    let h = ''; best.out.forEach(q => { const g = groupes[q.i], pas = CASE_W+ECART, c = Math.floor((q.w-2*MARGE+ECART+1)/pas);
      h += `<div class="parc" style="left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.H}px;background:${TEINTES[q.i%TEINTES.length]}"><div><b>${g[0]}</b><span>${g[1]}</span></div></div>`;
      g[2].forEach((id,j) => { ordre.push(id); pos[id] = [q.x+MARGE+(j%c)*pas, q.y+TITRE+Math.floor(j/c)*(CASE_H+ECART)]; }); });
    const t = document.createElement('template'); t.innerHTML = h; nb(t.content); monde.prepend(t.content);
    if(pret && garder!=='sec'){ monde.classList.add('anime'); clearTimeout(anim); anim = setTimeout(()=>monde.classList.remove('anime'),650); }
    ordre.forEach(id => { const c = cases[id]; c.pos = pos[id]; c.style.transform = `translate(${pos[id][0]}px,${pos[id][1]}px)`; monde.appendChild(c); });
    zMin = Math.min((vw-20)/W, (vh-20)/H); 
    const mk = 96/Math.max(W,H); mini.style.width = W*mk+'px'; mini.style.height = H*mk+'px';
    mini.innerHTML = best.out.map(q=>`<i style="left:${q.x*mk}px;top:${q.y*mk}px;width:${q.w*mk}px;height:${q.H*mk}px;background:${TEINTES[q.i%TEINTES.length]}"></i>`).join('')+'<u></u>';
    if(!garder || !pret) depart(); else borner(); pret = true; peindre(); ordre.forEach(etiq); }
  function depart(){ const vw = plan.clientWidth, vh = plan.clientHeight; z = CASE_W*zMin>=100 ? zMin : Math.max(zMin,(vw-12)/W); /* tout le mur si les cases restent lisibles, sinon toute la largeur */ x = (vw-W*z)/2; y = H*z<vh ? (vh-H*z)/2 : 10; borner(); }

  /* --- déplacement et zoom --- */
  function borner(){ const vw = plan.clientWidth, vh = plan.clientHeight, m = 60, bas = dock.hidden ? m : m+dock.offsetHeight;
    z = Math.max(zMin, Math.min(2.2, z));
    x = W*z<=vw ? (vw-W*z)/2 : Math.min(m, Math.max(vw-W*z-m, x));
    y = H*z<=vh ? (dock.hidden ? (vh-H*z)/2 : Math.max(10-Math.max(0,H*z+bas-vh), Math.min((vh-H*z)/2, y))) : Math.min(m, Math.max(vh-H*z-bas, y)); }
  function peindre(){ monde.style.transform = `translate(${x}px,${y}px) scale(${z})`; monde.style.setProperty('--k', (1/z).toFixed(4));
    const l = CASE_W*z; monde.style.setProperty('--fn', Math.max(11, Math.min(21, 11+(l-84)*.045)).toFixed(1)+'px'); monde.style.setProperty('--fz', Math.max(13.5, Math.min(30, 13.5+(l-84)*.08)).toFixed(1)+'px');
    monde.classList.toggle('petit', l<125); monde.classList.toggle('gros', l>290); monde.classList.toggle('nain', l<68);
    const vw = plan.clientWidth, vh = plan.clientHeight, mk = 96/Math.max(W,H), u = mini.querySelector('u');
    mini.classList.toggle('off', vw<700 ? W*z<=vw*1.15 : W*z<=vw*1.05 && H*z<=vh*1.05);
    if(u){ const a = Math.max(0,-x/z), b = Math.max(0,-y/z), c = Math.min(W,(vw-x)/z), d = Math.min(H,(vh-y)/z); u.style.cssText = `left:${a*mk}px;top:${b*mk}px;width:${(c-a)*mk}px;height:${(d-b)*mk}px`; }
    nettete(); }
  let vol = 0;
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  function aller(nx,ny,nz,ms){ cancelAnimationFrame(vol); const a = [x,y,z]; [x,y,z] = [nx,ny,nz]; borner(); const b = [x,y,z]; ms = calme.matches ? 0 : (ms??320); if(!ms){ peindre(); return; }
    const t0 = performance.now(); [x,y,z] = a; const pas = t => { const u = Math.min(1,(t-t0)/ms), e = 1-Math.pow(1-u,3); x = a[0]+(b[0]-a[0])*e; y = a[1]+(b[1]-a[1])*e; z = a[2]+(b[2]-a[2])*e; peindre(); if(u<1) vol = requestAnimationFrame(pas); }; vol = requestAnimationFrame(pas); }
  function zoomer(f, cx, cy, ms){ const vw = plan.clientWidth, vh = plan.clientHeight; cx = cx??vw/2; cy = cy??vh/2; const nz = Math.max(zMin, Math.min(2.2, z*f)); aller(cx-(cx-x)*nz/z, cy-(cy-y)*nz/z, nz, ms); }
  function montrer(id, nz){ const c = cases[id].pos; nz = Math.max(z, nz||0); aller(plan.clientWidth/2-(c[0]+CASE_W/2)*nz, (plan.clientHeight-(dock.hidden?0:dock.offsetHeight))/2-(c[1]+CASE_H/2)*nz, nz); }

  const doigts = new Map(); let bouge = false, vx = 0, vy = 0, tPrec = 0, dist0 = 0;
  const loc = e => { const r = plan.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  const ecart = () => { const [a,b] = [...doigts.values()]; return Math.hypot(a[0]-b[0],a[1]-b[1]); };
  const surPlan = e => !e.target.closest('.dock,.zoom,.mini');
  plan.addEventListener('pointerdown', e => { if(e.button || !surPlan(e)) return; cancelAnimationFrame(vol); if(!doigts.size){ bouge = false; vx = vy = 0; } const p = loc(e); doigts.set(e.pointerId, [...p,...p]); if(doigts.size===2) dist0 = ecart(); });
  plan.addEventListener('pointermove', e => { const d = doigts.get(e.pointerId); if(!d) return; if(e.pointerType==='mouse' && !e.buttons){ lacher(e); return; } const p = loc(e);
    if(!bouge && Math.hypot(p[0]-d[2],p[1]-d[3])<(e.pointerType==='mouse'?5:9) && doigts.size<2) return;
    if(!bouge){ bouge = true; plan.classList.add('drag'); }
    if(!plan.hasPointerCapture(e.pointerId)) try{ plan.setPointerCapture(e.pointerId); }catch(_){}
    const n = doigts.size, dx = (p[0]-d[0])/n, dy = (p[1]-d[1])/n; d[0] = p[0]; d[1] = p[1]; x += dx; y += dy;
    if(n===2){ const [a,b] = [...doigts.values()], q = ecart(), f = q/(dist0||q); dist0 = q; const nz = Math.max(zMin,Math.min(2.2,z*f)), cx = (a[0]+b[0])/2, cy = (a[1]+b[1])/2; x = cx-(cx-x)*nz/z; y = cy-(cy-y)*nz/z; z = nz; vx = vy = 0; }
    else { const t = performance.now(), dt = Math.max(1,t-tPrec); tPrec = t; vx = .7*vx+.3*dx/dt; vy = .7*vy+.3*dy/dt; }
    borner(); peindre(); });
  function lacher(e){ if(!doigts.delete(e.pointerId)) return; if(doigts.size===1) return; plan.classList.remove('drag');
    if(bouge && e.type==='pointerup' && !calme.matches && performance.now()-tPrec<60 && Math.hypot(vx,vy)>.15){ let t = performance.now(); const gl = n => { const dt = Math.min(40,n-t); t = n; x += vx*dt; y += vy*dt; const f = Math.pow(.995,dt); vx *= f; vy *= f; borner(); peindre(); if(Math.hypot(vx,vy)>.03) vol = requestAnimationFrame(gl); }; vol = requestAnimationFrame(gl); } }
  ['pointerup','pointercancel'].forEach(t=>addEventListener(t,lacher));
  plan.addEventListener('wheel', e => { if(!surPlan(e)) return; e.preventDefault(); cancelAnimationFrame(vol); const u = e.deltaMode===1?18:1;
    if(!e.ctrlKey && (e.shiftKey || Math.abs(e.deltaX)>Math.abs(e.deltaY))){ x -= (e.deltaX||e.deltaY)*u; borner(); peindre(); return; }
    const [cx,cy] = loc(e); zoomer(Math.exp(-Math.max(-120,Math.min(120,e.deltaY*u))*(e.ctrlKey?.01:.0022)),cx,cy,0); }, {passive:false});
  plan.addEventListener('scroll', () => { plan.scrollLeft = plan.scrollTop = 0; });
  monde.addEventListener('focusin', e => { const c = e.target.closest('.case'); plan.scrollLeft = plan.scrollTop = 0; if(!c || !c.matches(':focus-visible')) return; const a = x+c.pos[0]*z, b = y+c.pos[1]*z; if(a<0 || b<0 || a+CASE_W*z>plan.clientWidth || b+CASE_H*z>plan.clientHeight) montrer(c.dataset.id); });
  const parMini = e => { const r = mini.getBoundingClientRect(), mk = 96/Math.max(W,H); aller(plan.clientWidth/2-(e.clientX-r.left)/mk*z, plan.clientHeight/2-(e.clientY-r.top)/mk*z, z, e.type==='pointerdown'?200:0); };
  mini.addEventListener('pointerdown', e => { mini.setPointerCapture(e.pointerId); parMini(e); }); mini.addEventListener('pointermove', e => { if(e.buttons) parMini(e); });
  $('#zPlus').onclick = () => zoomer(1.6); $('#zMoins').onclick = () => zoomer(1/1.6);
  $('#zTout').onclick = () => aller((plan.clientWidth-W*zMin)/2,(plan.clientHeight-H*zMin)/2,zMin);
  plan.addEventListener('keydown', e => { if(e.target.closest('.dock')) return; const d = {ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]; if(d){ e.preventDefault(); aller(x+d[0]*160,y+d[1]*160,z,160); } else if(e.key==='+'||e.key==='=') zoomer(1.4); else if(e.key==='-') zoomer(1/1.4); });

  /* --- toucher une case --- */
  monde.addEventListener('click', e => { const c = e.target.closest('.case'); if(!c || (bouge && e.detail)) return; const id = c.dataset.id;
    if(chasse) return tenter(id); if(comp) return choisir(id);
    if(cache && !vus.has(id)) return reveler(id);
    sfx('tap'); fiche(id, P.vue==='draw', ['bark','fruit','tree'].includes(P.vue)?P.vue:'leaf', ordre); });
  function poser(h){ const etait = dock.hidden; dock.hidden = !h; el.classList.toggle('docke',!!h); if(h) setHtml(dock,h); else dock.innerHTML = ''; if(etait!==dock.hidden || h){ borner(); peindre(); } }
  const propre = () => IDS.forEach(id=>cases[id].classList.remove('sel','bon','rate','ici'));

  /* --- noms cachés --- */
  function setCache(v){ cache = v; vus.clear(); IDS.forEach(id=>cases[id].classList.remove('vu')); monde.classList.toggle('cache',v); $('#mCache').setAttribute('aria-pressed',v); $('#mCache').textContent = v?'Montrer les noms':'Cacher les noms'; ordre.forEach(etiq); }
  function reveler(id){ sfx('tap'); propre(); cases[id].classList.add('ici','vu'); vus.add(id); etiq(id); const sp = BYID[id];
    poser(`<div><div class="t">${sp.nom}</div><p>${sp.cle}</p></div><div class="r"><button class="btn" id="dOui">Je l’avais</button><button class="btn sec" id="dNon">Pas trouvé</button><button class="lnk x" id="dFi">Voir la fiche</button></div>`);
    const note = ok => { touchDay(); record(id,ok); if(ok) S.xp += 5; save(); sfx(ok?'ok':'ko'); jauge(id); propre(); poser(''); };
    $('#dOui').onclick = () => note(true); $('#dNon').onclick = () => { note(false); vus.delete(id); cases[id].classList.remove('vu'); etiq(id); }; $('#dFi').onclick = () => fiche(id,false,['bark','fruit','tree'].includes(P.vue)?P.vue:'leaf',[id]); $('#dOui').focus({preventScroll:true}); degager(id); }
  function degager(id){ const c = cases[id].pos; if(y+(c[1]+CASE_H)*z > plan.clientHeight-dock.offsetHeight-14) montrer(id); }
  function jauge(id){ const b = S.box[id]||0; let m = cases[id].querySelector('.mt'); if(!m){ m = document.createElement('span'); m.className = 'mt'; cases[id].appendChild(m); } m.style.width = b*20+'%'; }

  /* --- comparer --- */
  function setComp(v){ comp = v ? [] : null; propre(); $('#mComp').setAttribute('aria-pressed',!!v); v ? dockComp() : poser(''); }
  function choisir(id){ const i = comp.indexOf(id); if(i>=0) comp.splice(i,1); else { if(comp.length===3) comp.shift(); comp.push(id); } sfx('tap'); propre(); comp.forEach(q=>cases[q].classList.add('sel')); dockComp(); }
  function dockComp(){ const k = ['bark','fruit','tree'].includes(P.vue)?P.vue:'leaf';
    poser(`${comp.length?`<div class="pk">${comp.map(id=>`<span>${photo(id,k)}${cache&&!vus.has(id)?'?':BYID[id].nom}</span>`).join('')}</div>`:'<div class="t">Choisis deux ou trois arbres</div><p>Touche leurs cases pour les mettre côte à côte.</p>'}<div class="r"><button class="btn" id="cGo" ${comp.length<2?'disabled':''}>Comparer</button><button class="lnk x" id="cNon">Annuler</button></div>`);
    $('#cGo').onclick = () => comparer(comp.slice()); $('#cNon').onclick = () => setComp(false); }

  /* --- la chasse --- */
  function lancer(){ setComp(false); touchDay(); if(tab!=='mur'){ history.pushState(null,'','#mur'); route(); } const av = {cache, tri:P.tri}; chasse = {ids:shuffle(gamePool()).slice(0,10), i:0, ok:0, xp:0, rates:[], essais:0, av};
    if(['all','draw'].includes(P.vue)) setVue('leaf'); chercheVide(); el.classList.add('chasse'); setCache(true); groupes = [['Où est-il ?','les 32 arbres mélangés',shuffle(IDS)]]; disposer(); question(); }
  function question(){ const c = chasse, sp = BYID[c.ids[c.i]]; c.essais = 0; c.fini = false; propre(); IDS.forEach(id=>cases[id].classList.remove('vu')); vus.clear();
    poser(`<div><p class="mut sm">Chasse · ${c.i+1} sur ${c.ids.length}</p><div class="t">Trouve : ${sp.nom}</div><p id="hMsg" aria-live="polite">Touche la bonne case.</p></div><div class="r"><button class="btn sec" id="hInd">Un indice</button><button class="lnk x" id="hStop">Arrêter</button></div>`);
    $('#hInd').onclick = () => { c.essais++; $('#hMsg').textContent = ty(sp.cle); $('#hInd').disabled = true; borner(); peindre(); }; $('#hStop').onclick = finir; }
  function tenter(id){ const c = chasse, but = c.ids[c.i]; if(c.fini) return; const k = cases[id];
    if(id!==but){ if(k.classList.contains('rate')) return; c.essais++; k.classList.add('rate','vu'); vus.add(id); etiq(id); sfx('ko'); if(c.essais<3){ $('#hMsg').textContent = ty(`Ça, c’est : ${BYID[id].nom}. ${BYID[id].cle}`); return; } }
    c.fini = true; const ok = c.essais===0; cases[but].classList.add('bon','vu'); vus.add(but); record(but,ok); if(ok){ c.ok++; c.xp += 12; S.xp += 12; } else if(!c.rates.includes(but)) c.rates.push(but); save(); jauge(but); if(id===but) sfx('ok');
    const der = c.i===c.ids.length-1; poser(`<div><p class="mut sm">Chasse · ${c.i+1} sur ${c.ids.length}</p><div class="t">${id===but?(ok?'Trouvé du premier coup':'Trouvé'):'Il était là'} : ${BYID[but].nom}</div><p>${BYID[but].cle}</p></div><div class="r"><button class="btn" id="hNx">${der?'Voir le résultat':'Suivant'}</button><button class="lnk x" id="hStop">Arrêter</button></div>`);
    if(id!==but) montrer(but); $('#hStop').onclick = finir; $('#hNx').onclick = () => { if(der) return bilan(); c.i++; question(); }; $('#hNx').focus({preventScroll:true}); }
  function finir(){ const av = chasse.av; chasse = null; el.classList.remove('chasse'); propre(); poser(''); setCache(av.cache); trier(P.tri); }
  function bilan(){ const c = chasse; finir(); const b = S.best.chasse||0; if(c.ok>b) S.best.chasse = c.ok; save(); if(c.ok>=6){ sfx('win'); leaves(); }
    endScreen({kick:'Chasse', big:c.ok+' / '+c.ids.length, sub:c.ok>b&&b?'Nouveau record, du premier coup':'trouvés du premier coup', xp:c.xp, missed:c.rates.slice(0,6), again:()=>{ quitPlay(); lancer(); }, pod:{cat:'chasse', s:c.ok, unite:k=>k+' sur '+c.ids.length, court:1}}); }

  /* --- réglages --- */
  function setVue(v){ P.vue = v; net = false; document.querySelectorAll('#mVue button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v)); net = besoin(); IDS.forEach(remplir); garderReglages(); if(comp) dockComp(); }
  function trier(t, rester){ P.tri = t; $('#mTri').value = t; groupes = TRIS[t][1](); disposer(rester); garderReglages(); }
  function garderReglages(){ S.mur = {vue:P.vue, tri:P.tri}; try{ localStorage.setItem(LS, JSON.stringify(S)); }catch(e){} }
  const nu = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
  function chercher(){ const q = nu($('#mFind').value.trim()); const ok = IDS.filter(id => { const s = BYID[id]; return !q || nu([s.nom,s.alt,s.latin,s.fam].join(' ')).includes(q); }); IDS.forEach(id=>cases[id].classList.toggle('pale',!ok.includes(id))); return ok; }
  function chercheVide(){ $('#mFind').value = ''; chercher(); }
  setHtml($('#mVue'), VUES.map(v=>`<button data-v="${v[0]}">${v[1]}</button>`).join(''));
  $('#mVue').onclick = e => { const b = e.target.closest('button'); if(b){ sfx('tap'); setVue(b.dataset.v); } };
  $('#mTri').innerHTML = Object.entries(TRIS).map(t=>`<option value="${t[0]}">${t[1][0]}</option>`).join('');
  $('#mTri').onchange = e => trier(e.target.value);
  $('#mCache').onclick = () => { sfx('tap'); propre(); if(!comp) poser(''); setCache(!cache); };
  $('#mComp').onclick = () => { sfx('tap'); setComp(!comp); };
  $('#mChasse').onclick = () => { sfx('tap'); lancer(); };
  $('#mFind').oninput = () => { if(cache) setCache(false); const ok = chercher(); if(ok.length && ok.length<=3) montrer(ok[0], .9); };
  $('#mFind').onkeydown = e => { if(e.key==='Enter'){ const ok = chercher(); if(ok.length){ e.target.blur(); fiche(ok[0]); } } else if(e.key==='Escape') chercheVide(); };
  new ResizeObserver(() => { if(!el.hidden) disposer('sec'); }).observe(plan);
  setVue(P.vue); $('#mTri').value = P.tri; groupes = TRIS[P.tri][1]();
  return { ouvrir(){ IDS.forEach(id=>{ if(S.box[id]) jauge(id); }); if(!chasse && P.tri==='niveau') trier('niveau',1); }, lancer, quitter(){ if(chasse) finir(); } };
})();
