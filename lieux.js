/* ============ où trouver les arbres ============
   Chaque lieu : position, précision (« point » = un endroit précis, « zone » = secteur, rayon r en mètres),
   recherche à ouvrir dans Maps, sources, et pour chaque arbre ce que la source en dit. Ne rien ajouter sans source. */
const SRC = {
 marly:['ONF, forêt de Marly','https://onf.fr/++amgt++A038104N/++zfiles++6745e6bc'],
 reposes:['ONF, forêt de Fausses-Reposes','https://appliforet.onf.fr/++amgt++A000352N/++zfiles++5c353880'],
 ramb:['ONF, forêt de Rambouillet','https://onf.fr/++amgt++A000233Y/++zfiles++5c3536bc'],
 natura:['Natura 2000, forêt de Rambouillet','https://www.drieat.ile-de-france.developpement-durable.gouv.fr/IMG/pdf/2025_fiche_natura_2000_zsc_1100796_foret_rambouillet.pdf'],
 gamb:['Office de tourisme, boucle de Gambaiseuil','https://www.rambouillet-tourisme.fr/wp-content/uploads/2022/05/GAMBAISEUIL-GEOTREK-APIED-11km.3h-Foret-vallonnee-et-arbres-remarquables.pdf'],
 gamb2:['Office de tourisme, fiche Gambaiseuil','https://www.rambouillet-tourisme.fr/wp-content/uploads/2022/03/Foret-et-Clairiere-de-Gambaiseuil-Fiche-conseils.pdf'],
 brulins:['Visorando, arbres remarquables depuis les Brûlins','https://www.visorando.com/randonnee-arbres-remarquables-en-foret-de-rambouil-2/'],
 parc:['Office de tourisme, parc de Rambouillet','https://www.rambouillet-tourisme.fr/wp-content/uploads/2022/03/Itineraire-Les-fabuleux-tresors-du-parc-de-Rambouillet.pdf'],
 parc2:['SHARY, le parc de Rambouillet','https://yveline.org/wp-content/uploads/2026/01/le-parc.pdf'],
 perray:['INPN, étang du Perray','https://inpn.mnhn.fr/docs/ZNIEFF/znieffpdf/110001398.pdf'],
 hollande:['INPN, étangs de Hollande et de Saint-Hubert','https://inpn.mnhn.fr/docs/ZNIEFF/znieffpdf/110001400.pdf'],
 egrem:['INPN, plateau des Égremonts','https://inpn.mnhn.fr/docs/ZNIEFF/znieffpdf/110020306.pdf'],
 admir:['Sortir à Paris, arbres admirables de Versailles','https://www.sortiraparis.com/en/what-to-visit-in-paris/walks/articles/199183-the-admirable-trees-of-the-versailles-estate'],
 chv:['Château de Versailles, les arbres du domaine','https://en.chateauversailles.fr/node/57718'],
 wjard:['Wikipédia, jardins de Versailles','https://en.wikipedia.org/wiki/Gardens_of_Versailles'],
 epv:['Château de Versailles, arbres d’alignement (2024)','https://europeanroyalresidences.eu/arre-cntnt/uploads/2024/09/7_C.-Peignart-_Séminaire-EPICO_2024-04-04_Chantilly.pdf'],
 avparis:['Wikipédia, avenue de Paris','https://en.wikipedia.org/wiki/Paris_Avenue_(Versailles)'],
 mortem:['Versailles Grand Parc, allée des Mortemets','https://www.versaillesgrandparc.fr/fileadmin/user_upload/gestion_doc/Fichiers_Documents_administratifs/2013_06_allee_mortemets.pdf'],
 mnhn:['Muséum, collections de Chèvreloup','https://www.mnhn.fr/en/collections-of-the-arboretum-de-versailles-chevreloup'],
};
const LIEUX = [
 {id:'brulins',n:'Boucle des arbres remarquables',v:'Montfort-l’Amaury et Gambaiseuil',p:'point',ll:[48.761781,1.808016],q:'48.761781,1.808016',src:['brulins','gamb','gamb2'],
  acces:'Départ du parking des Brûlins, au bout de la route Robert, peu après l’étang de la Plaine.',
  a:{hetre:'Le hêtre des Ponts Quentin, 25 m de haut et 4,40 m de tour, au bord du ruisseau du même nom.',
     chenerouge:'Une plantation entoure le chêne de l’Ascension, dans la montée vers le carrefour du Grand Baliveau.',
     charme:'Avec les chênes, il domine la boucle qui part de la maison forestière du Bocquet.'},
  plus:'Sur la boucle aussi, de très gros chênes : le chêne Baudet (environ 500 ans, 5,90 m de tour) et le chêne de l’Ascension (26 m de haut, 5,15 m de tour).'},
 {id:'rambouillet',n:'Forêt de Rambouillet',v:'du Perray à Gambaiseuil',p:'zone',r:6500,ll:[48.71044,1.7529],q:'Forêt domaniale de Rambouillet',src:['ramb','natura'],
  acces:'La forêt entoure Le Perray, Les Bréviaires, Saint-Léger et Poigny.',
  a:{sessile:'L’arbre principal, avec le pédonculé : à eux deux, environ deux tiers des surfaces de production.',
     pedoncule:'Mélangé au sessile, plutôt dans les fonds humides.',
     pinsyl:'Avec le laricio, un peu plus d’un cinquième des surfaces de production.',
     laricio:'Dans les parcelles de résineux, avec le pin sylvestre.',
     charme:'En dessous des chênes, dans le sous-étage.',
     houx:'Dans les hêtraies à houx, un habitat protégé d’une quinzaine d’hectares, éparpillé en petites parcelles.',
     aulne:'Le long des petits ruisseaux et des sources, en petits bois très localisés.',
     frene:'Avec l’aulne, le long des ruisseaux.'}},
 {id:'hollande',n:'Étangs de Hollande et de Saint-Hubert',v:'Les Bréviaires, Le Perray',p:'zone',r:1800,ll:[48.71901,1.82592],q:'Étangs de Hollande, Les Bréviaires',src:['hollande'],
  acces:'Sentiers autour des étangs ; les roselières sont protégées.',
  a:{saule:'Les bois de saules couvrent environ un quart du site.',
     frene:'Quelques petits bois de frênes, environ 5 % du site.',
     pedoncule:'Dans les bois de chênes et de bouleaux, environ 5 % du site.',
     charme:'Dans les chênaies-charmaies, environ 5 % du site.'}},
 {id:'perray',n:'Étang du Perray',v:'Le Perray-en-Yvelines',p:'point',ll:[48.697006,1.85979],q:'Étang du Perray, Le Perray-en-Yvelines',src:['perray'],
  acces:'À deux pas de la gare du Perray.', a:{saule:'Une bande de saules borde l’étang.'}},
 {id:'parcramb',n:'Parc du château de Rambouillet',v:'Rambouillet',p:'point',ll:[48.6467,1.8178],q:'Parc du château de Rambouillet',src:['parc','parc2'],
  acces:'À pied depuis la gare, par la rue Chasles.',
  a:{cypres:'Au bord de la rivière, juste après la grotte des amants. Il n’en reste que quelques-uns : la tempête de 1999 a abattu la grande allée.',
     marronnier:'Le long des allées, près du plan d’eau.',
     tilleul:'En allées le long du canal et en quinconce à l’ouest du château.'}},
 {id:'egremonts',n:'Plateau des Égremonts',v:'La Celle-les-Bordes',p:'zone',r:900,ll:[48.62725,1.93524],q:'48.62725,1.93524',src:['egrem'],
  acces:'Plateau forestier au sud-est de Rambouillet.',
  a:{pedoncule:'L’arbre dominant du plateau, avec le bouleau pubescent.',tremble:'Présent par endroits parmi les chênes.'}},
 {id:'petittrianon',n:'Petit Trianon',v:'Versailles',p:'point',ll:[48.815639,2.109675],q:'Petit Trianon, Versailles',src:['admir'],
  acces:'Dans le domaine de Trianon, au nord du Grand Canal.',
  a:{cedre:'Un vieux cèdre du Liban contre le Petit Trianon, face au temple de l’Amour.',
     sequoia:'Un géant de plus de 7 m de tour, devant le pavillon de Jussieu.',
     ginkgo:'Un des rares ginkgos femelles de France ; la source ne précise pas l’endroit exact dans le domaine.',
     tulipier:'L’arbre préféré de Marie-Antoinette. Les deux de 1771 sont tombés en 1999 ; il en reste parmi les arbres du domaine.'},
  srcPlus:['chv']},
 {id:'hameau',n:'Hameau de la Reine',v:'Versailles',p:'point',ll:[48.8186,2.1128],q:'Hameau de la Reine, Versailles',src:['admir'],
  acces:'Au fond du domaine de Trianon.', a:{platane:'Un platane au tronc énorme, planté en 1798, face au hameau.'}},
 {id:'grandtrianon',n:'Grand Trianon',v:'Versailles',p:'point',ll:[48.8147,2.1047],q:'Grand Trianon, Versailles',src:['chv','admir'],
  acces:'Entre le Grand Canal et le Petit Trianon.', a:{pedoncule:'Le plus vieil arbre du domaine : un chêne de 1668, d’environ 36 m.'}},
 {id:'jardins',n:'Jardins du château',v:'Versailles',p:'point',ll:[48.80806,2.10833],q:'Jardins du château de Versailles',src:['wjard','epv'],
  acces:'Entre le château et le Grand Canal.',
  a:{tilleul:'Les quinconces du Nord et du Midi, et l’esplanade de Neptune.',
     marronnier:'Le bosquet de la salle des Marronniers.',
     charme:'Taillé en hautes haies, les charmilles, par exemple allée des Saisons.',
     if:'Taillé en formes géométriques autour des parterres.',
     sycomore:'Dans le Grand Parc, autour des jardins.'}},
 {id:'avparis',n:'Avenue de Paris',v:'Versailles',p:'point',ll:[48.80056,2.13583],q:'Avenue de Paris, Versailles',src:['avparis'],
  acces:'La grande avenue face au château.', a:{platane:'Deux rangées de platanes de chaque côté de la chaussée centrale.'}},
 {id:'mortemets',n:'Allée des Mortemets',v:'Versailles',p:'sans',q:'Allée des Mortemets, Versailles',src:['mortem'],
  acces:'Près de la pièce d’eau des Suisses.', a:{pedoncule:'582 chênes pédonculés plantés en 2013, sur quatre rangs.'}},
 {id:'chevreloup',n:'Arboretum de Chèvreloup',v:'Le Chesnay-Rocquencourt',p:'point',ll:[48.830615,2.111615],q:'Arboretum de Versailles-Chèvreloup',src:['mnhn'],
  acces:'30, route de Versailles. Ouvert tous les jours, 10 h à 17 h en hiver et 18 h de mars à octobre (fermé le 25 décembre, le 1er janvier et le 1er mai). Vérifie avant de partir.',
  a:{},plus:'L’endroit idéal pour comparer : plus de 400 érables, 500 chênes et près de 100 tilleuls. Les chênes sont surtout au Quercetum, les plus vieux sur la butte aux Chênes.'},
 {id:'reposes',n:'Forêt de Fausses-Reposes',v:'Le Chesnay, Vaucresson, Ville-d’Avray',p:'zone',r:1900,ll:[48.82921,2.16229],q:'Forêt domaniale de Fausses-Reposes',src:['reposes'],
  acces:'À la porte du Chesnay. On peut aussi partir des étangs de Corot, à Ville-d’Avray.',
  a:{chataignier:'L’arbre n° 1 : 47 % de la surface boisée.',sessile:'90 % des chênes de la forêt.',hetre:'7 % de la forêt.',merisier:'Disséminé, avec le frêne et l’érable.',sycomore:'Disséminé.',frene:'Disséminé.',tremble:'Présent dans les lisières et les jeunes peuplements.'}},
 {id:'marly',n:'Forêt de Marly',v:'Marly-le-Roi, L’Étang-la-Ville',p:'zone',r:3200,ll:[48.868347,2.048151],q:'Forêt domaniale de Marly',src:['marly'],
  acces:'Accès par la route des Muses, à Marly-le-Roi.',
  a:{chataignier:'34 % de la forêt.',hetre:'14 % de la forêt.',charme:'8 % de la forêt.',frene:'5 % de la forêt.',pedoncule:'4 % de la forêt.',sycomore:'3 % de la forêt.',bouleau:'2 % de la forêt, dans les clairières.',merisier:'1 % de la forêt ; ses fleurs blanches le trahissent en avril.',tremble:'1 % de la forêt.'}},
];
/* Pour chaque arbre : [milieu où chercher, répartition en France] */
const MILIEU = {
 sessile:['Forêt, sols plutôt secs ou bien drainés, plateaux et pentes.','Dans une grande partie du pays, souvent en forêt pure.'],
 pedoncule:['Sols riches et frais, fonds de vallon, haies, prés, bords d’étangs.','Presque partout, sauf dans le Sud-Est.'],
 pubescent:['Pentes chaudes et sèches, sols calcaires.','Surtout dans la moitié sud. En Île-de-France, cherche les coteaux secs et les jeunes plantations.'],
 chenerouge:['Parcelles plantées en forêt, parcs, avenues.','Originaire d’Amérique du Nord, planté un peu partout.'],
 chataignier:['Forêt sur sol acide ou sableux, jamais calcaire.','Surtout dans l’Ouest, le Massif central et les Cévennes ; commun autour de Paris.'],
 hetre:['Forêt fraîche et ombragée, sol bien drainé.','Dans le nord du pays et en montagne.'],
 charme:['Sous les grands chênes, haies et charmilles.','Surtout au nord et à l’est, rare près de la Méditerranée.'],
 bouleau:['Clairières, landes, coupes récentes, sols pauvres.','Commun au nord et en montagne, rare près de la Méditerranée.'],
 pinsyl:['Sols sableux et pauvres, landes, au milieu des bruyères.','Montagnes et plantations en plaine, au nord comme au sud.'],
 laricio:['Parcelles plantées en rangs, sols sableux.','Naturel en Corse, planté surtout dans le Centre et l’Ouest.'],
 merisier:['Lisières et bois clairs sur sol riche.','Presque partout, en arbres isolés.'],
 sycomore:['Bois frais, parcs, bords de route.','Naturel surtout en montagne, installé presque partout.'],
 frene:['Sols frais et riches, vallons, bords de ruisseau.','Dans une grande partie du pays, surtout en terrain humide.'],
 aulne:['Les pieds dans l’eau : ruisseaux, sources, bords d’étang.','Presque partout au bord de l’eau.'],
 tilleul:['Places, mails, avenues, cours ; plus rare en forêt.','Planté partout en ville ; sauvage surtout dans l’Est et en montagne.'],
 platane:['Avenues, places, bords de route et de canal.','Partout en ville, emblématique du Midi.'],
 marronnier:['Cours d’école, places, parcs, allées de château.','Originaire des Balkans, planté partout.'],
 robinier:['Talus de voie ferrée, friches, bords de route, sols remués.','Venu d’Amérique du Nord, présent presque partout en plaine.'],
 tremble:['Lisières, coupes, sols frais, en petits groupes.','Presque partout, sauf sur le littoral méditerranéen.'],
 sorbier:['Sous-bois clairs, sols acides, rues et jardins.','Surtout en montagne et dans la moitié nord.'],
 alisier:['Chênaies claires, arbres isolés parmi les chênes.','Disséminé en plaine et colline, rarement en groupe.'],
 houx:['Sous-bois de hêtres et de chênes, haies, sols acides.','Commun dans l’Ouest, le Nord et en montagne, rare près de la Méditerranée.'],
 noisetier:['Lisières, haies, sous-bois clairs.','Presque partout, rare près de la Méditerranée.'],
 erablech:['Haies, lisières, sols calcaires, haies taillées en ville.','Commun en plaine, rare près de la Méditerranée.'],
 erableplane:['Rues, parkings, parcs ; bois frais.','Naturel dans l’Est et en montagne, planté partout.'],
 saule:['Bords d’étang, de rigole et de rivière, prés humides.','Le long des cours d’eau dans tout le pays.'],
 if:['Cimetières, parcs, jardins à la française.','Planté partout ; rare à l’état sauvage.'],
 cedre:['Grandes pelouses de parcs et de châteaux.','Originaire du Proche-Orient, planté dans les parcs anciens.'],
 ginkgo:['Rues récentes, parcs, jardins botaniques.','Originaire de Chine, planté en ville.'],
 tulipier:['Grands parcs et arboretums.','Originaire d’Amérique du Nord, planté dans les parcs.'],
 sequoia:['Parcs de châteaux et de villas du XIXe siècle.','Originaire de Californie ; sa cime dépasse souvent les autres arbres.'],
 cypres:['Bords de pièces d’eau dans les parcs.','Originaire du sud-est des États-Unis, planté au bord de l’eau.'],
};
const lieuxDe = id => LIEUX.filter(l=>l.a[id]);
const versMaps = l => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(l.q);
const liens = l => l.src.concat(l.srcPlus||[]).map(s=>`<a href="${SRC[s][1]}" target="_blank" rel="noopener">${SRC[s][0]}</a>`).join(', ');
/* arbres relevés un par un par la Ville de Versailles */
const milliers = n => n.toLocaleString('fr-FR');
const relever = id => (VERSAILLES.a[id]||[]).map(([n,p])=>({n:VERSAILLES.n[n]||'Versailles',ll:Array.from({length:p.length/2},(_,i)=>[48.7+p[2*i]/1e5,2+p[2*i+1]/1e5])}));
const NOTE_V = {noisetier:'La ville les note comme noisetiers tortueux : même arbre, mais aux rameaux en tire-bouchon.',tilleul:'Toutes les espèces de tilleuls sont comptées ensemble.'};
const sourceV = `Source : Ville de Versailles, <a href="https://www.data.gouv.fr/datasets/arbres-dalignements-ville-de-versailles/" target="_blank" rel="noopener">rues, 2017</a> et <a href="https://data.iledefrance.fr/explore/dataset/arbres-dans-les-parcs-de-la-ville-de-versailles/" target="_blank" rel="noopener">squares, 2014</a>. Certains arbres ont pu être coupés ou remplacés depuis.`;
function resumeV(id){ const R = relever(id); if(!R.length) return ''; const t = R.reduce((a,r)=>a+r.ll.length,0), c = R.filter(r=>r.n!=='Versailles').slice(0,4);
  return `${t>1?milliers(t)+' arbres relevés un par un':'Un arbre relevé'} : ${c.map(r=>`${r.n}${t>1?' ('+milliers(r.ll.length)+')':''}`).join(', ')}${R.length>c.length?', et ailleurs en ville':''}.${NOTE_V[id]?' '+NOTE_V[id]:''}`; }
function blocOu(id){ const L = lieuxDe(id), m = MILIEU[id], V = resumeV(id);
  return `<h3>Où le trouver</h3>${L.length||V?`<ul class="oul">${V?`<li><b>Rues et squares de Versailles</b><br>${V}</li>`:''}${L.map(l=>`<li><b>${l.n}</b>, ${l.v}<br>${l.a[id]} <a href="${versMaps(l)}" target="_blank" rel="noopener">Ouvrir dans Maps</a></li>`).join('')}</ul>`:'<p>Je n’ai pas encore de lieu précis et vérifié pour lui près de chez toi. Cherche-le dans son milieu :</p>'}
   <p><b>Son milieu :</b> ${m[0]}</p><p><b>En France :</b> ${m[1]}</p>${L.length||V?`<button class="btn sec" id="fCarte">Voir sur la carte</button>`:''}`; }

/* ============ la carte ============ */
const Carte = (() => { let map = null, couche = null, points = null, rendu = null, moi = null, arbre = '', actif = '';
  const km = l => { if(!moi || !l.ll) return null; const r = Math.PI/180, a = Math.sin((l.ll[0]-moi[0])*r/2)**2+Math.cos(l.ll[0]*r)*Math.cos(moi[0]*r)*Math.sin((l.ll[1]-moi[1])*r/2)**2; return 12742*Math.asin(Math.sqrt(a)); };
  function ouvrir(){ const v = $('#view');
    setHtml(v, `<div class="carte"><div class="cp"><div class="cpt"><h1 class="h">Où les trouver</h1>
      <div class="r2"><select class="msel" id="cArbre" aria-label="Choisir un arbre"><option value="">Tous les arbres</option>${SP.slice().sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).map(s=>`<option value="${s.id}">${s.nom}</option>`).join('')}</select><button class="mbtn" id="cMoi">Autour de moi</button></div><p class="mut sm" id="cMsg" aria-live="polite"></p></div><div id="cListe"></div></div><div id="lmap" aria-label="Carte des lieux"></div></div>`);
    if(map){ map.remove(); map = null; }
    map = L.map('lmap',{zoomControl:false,scrollWheelZoom:true}).setView([48.76,1.98],10); L.control.zoom({position:'topright',zoomInTitle:'Zoomer',zoomOutTitle:'Dézoomer'}).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    couche = L.featureGroup().addTo(map); points = L.featureGroup().addTo(map); rendu = L.canvas({padding:.3,tolerance:8}); map.on('zoomend',semer); $('#cArbre').value = arbre;
    $('#cArbre').onchange = e => { arbre = e.target.value; actif = ''; dessiner(true); };
    $('#cMoi').onclick = () => { if(!navigator.geolocation){ $('#cMsg').textContent = 'La localisation n’est pas disponible ici.'; return; } $('#cMsg').textContent = 'Je te cherche…';
      navigator.geolocation.getCurrentPosition(p => { moi = [p.coords.latitude,p.coords.longitude]; if(!$('#cMsg')) return; $('#cMsg').textContent = 'Lieux classés du plus proche au plus loin. Ta position reste sur ton appareil.'; dessiner(true); }, () => { if($('#cMsg')) $('#cMsg').textContent = 'Je n’ai pas accès à ta position. Autorise-la dans ton navigateur, puis réessaie.'; }, {timeout:10000}); };
    dessiner(true); }
  const dist = ll => map.distance(moi,ll), metres = d => d<950?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km';
  /* un point par arbre : ceux de l’arbre choisi, ou tous quand on est assez près */
  function semer(){ points.clearLayers(); if(!arbre && map.getZoom()<15) return; const g = map.getZoom()>=17?7:map.getZoom()>=15?5:3.5;
    (arbre?[arbre]:Object.keys(VERSAILLES.a)).forEach(id => relever(id).forEach(r => r.ll.forEach(ll => L.circleMarker(ll,{renderer:rendu,radius:g,weight:1.5,color:'#fff',fillColor:'#1f6a3c',fillOpacity:1}).addTo(points).on('click',()=>bulle(id,r.n,ll))))); }
  function bulle(id,n,ll){ const d = document.createElement('div'); d.className = 'bul'; setHtml(d, `${img(id,'leaf').replace('photos/','vignettes/')}<div><b>${BYID[id].nom}</b><br>${n}<br><button class="lnk">Voir la fiche</button><br><a href="${versMaps({q:ll.map(x=>x.toFixed(5)).join(',')})}" target="_blank" rel="noopener">Ouvrir dans Maps</a></div>`); d.querySelector('button').onclick = () => fiche(id); L.popup({maxWidth:280,minWidth:210}).setLatLng(ll).setContent(d).openOn(map); }
  function proche(){ let m = null; relever(arbre).forEach(r => r.ll.forEach(ll => { const d = dist(ll); if(!m||d<m.d) m = {d,ll,n:r.n}; })); return m; }
  const nomArbres = l => Object.keys(l.a);
  function dessiner(cadrer){ couche.clearLayers(); let l = LIEUX.filter(q=>!arbre||q.a[arbre]); if(moi) l = l.slice().sort((a,b)=>(km(a)??1e9)-(km(b)??1e9));
    l.forEach((q,i) => { if(!q.ll) return; const clic = () => choisir(q.id,true);
      if(q.p==='zone') L.circle(q.ll,{radius:q.r,color:'#1f6a3c',weight:2,dashArray:'6 6',fillColor:'#1f6a3c',fillOpacity:.13}).addTo(couche).on('click',clic);
      L.marker(q.ll,{title:q.n,alt:q.n,icon:L.divIcon({className:'pin '+(q.p==='zone'?'zone':'')+(q.id===actif?' on':''),html:String(i+1),iconSize:[32,32]})}).addTo(couche).on('click',clic); });
    if(moi) L.circleMarker(moi,{radius:8,color:'#fff',weight:3,fillColor:'#2a78ad',fillOpacity:1}).addTo(couche);
    semer(); const m = arbre && MILIEU[arbre], R = arbre ? relever(arbre) : [], P = arbre && moi && R.length ? proche() : null;
    setHtml($('#cListe'), `${m?`<div class="cinfo">${img(arbre,'tree')}<div><b>${BYID[arbre].nom}</b><p>${m[0]}</p><p class="mut sm">${m[1]}</p><button class="lnk" id="cFi">Voir la fiche</button></div></div>`:''}
      ${R.length?`<article class="lieu"><div class="lt"><span class="num zone pt"></span><span><b>Rues et squares de Versailles</b><i>${resumeV(arbre)}</i></span></div>${P?`<p>Le plus proche de toi : <b>${P.n}</b>, à ${metres(P.d)}. <button class="lnk" id="cPr">Me le montrer</button></p>`:''}<div class="rues">${R.filter(r=>r.n!=='Versailles').slice(0,8).map(r=>`<button class="mbtn" data-r="${r.n}">${r.n}</button>`).join('')}</div><p class="mut src2">${sourceV}</p></article>`:''}
      ${!arbre?`<p class="mut sm vide">À Versailles, zoome : ${milliers(Object.keys(VERSAILLES.a).reduce((a,i)=>a+relever(i).reduce((b,r)=>b+r.ll.length,0),0))} arbres de rue et de square apparaissent, un point par arbre. <button class="lnk" id="cVe">Y aller</button></p>`:''}
      ${l.length?l.map((q,i)=>`<article class="lieu ${q.id===actif?'on':''}" data-l="${q.id}"><button class="lt" ${q.ll?'':'disabled'}><span class="num ${q.p==='zone'?'zone':''}">${q.ll?i+1:'·'}</span><span><b>${q.n}</b><i>${q.v}${km(q)!==null?', à '+(km(q)<10?km(q).toFixed(1).replace('.',','):Math.round(km(q)))+' km':''}</i></span></button>
        ${(arbre?[arbre]:nomArbres(q)).filter(a=>q.a[a]).map(a=>`<div class="la"><button data-a="${a}" aria-label="Fiche : ${BYID[a].nom}">${img(a,'leaf').replace('photos/','vignettes/')}</button><p><b>${BYID[a].nom}</b><br>${q.a[a]}</p></div>`).join('')}
        ${q.plus&&!arbre?`<p>${q.plus}</p>`:''}<p class="mut sm">${q.acces}</p><p class="sm"><a href="${versMaps(q)}" target="_blank" rel="noopener">Ouvrir dans Maps</a></p><p class="mut src2">Source : ${liens(q)}</p></article>`).join('')
      :R.length?'':'<p class="vide">Je n’ai pas encore de lieu précis et vérifié pour cet arbre près de chez toi. Cherche-le dans le milieu indiqué ci-dessus.</p>'}
      <p class="mut sm vide">Un rond en pointillé indique un secteur : l’arbre y pousse, sans point exact. Un numéro rouge indique un endroit précis, et un petit point vert un seul arbre.</p>`);
    const f = $('#cFi'); if(f) f.onclick = () => fiche(arbre);
    document.querySelectorAll('.lieu .lt').forEach(b => b.onclick = () => choisir(b.closest('.lieu').dataset.l));
    document.querySelectorAll('.la button').forEach(b => b.onclick = () => fiche(b.dataset.a));
    const v = $('#cVe'); if(v) v.onclick = () => map.setView([48.80331,2.12863],16); const pr = $('#cPr'); if(pr) pr.onclick = () => { map.setView(P.ll,18); bulle(arbre,P.n,P.ll); };
    document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => map.fitBounds(L.latLngBounds(R.find(r=>r.n===b.dataset.r).ll),{padding:[40,40],maxZoom:18}));
    if(cadrer){ const b = couche.getBounds(); if(arbre) b.extend(points.getBounds()); map.invalidateSize(); if(b.isValid()) map.fitBounds(b,{padding:[30,30],maxZoom:15,animate:false}); else map.setView([48.76,1.98],10); } }
  function choisir(id, defile){ actif = id; const l = LIEUX.find(q=>q.id===id); dessiner(false); if(l.ll) l.p==='zone' ? map.fitBounds(L.latLng(l.ll).toBounds(l.r*2.2)) : map.setView(l.ll,15); if(defile){ const e = document.querySelector(`.lieu[data-l="${id}"]`); if(e) e.scrollIntoView({block:'nearest'}); } }
  return {ouvrir, montrer(id){ arbre = id; actif = ''; if(tab==='carte') ouvrir(); else location.hash = 'carte'; }}; })();
