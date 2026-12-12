{
/* ============ helpers ============ */
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const simp=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return [n/g,d/g]};
const coprime=(lo,hi,d)=>{let n;do{n=R(lo,hi)}while(gcd(n,d)!==1);return n};
let L='fr';
const T=(fr,en)=>L==='fr'?fr:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>{x=Math.round(x*1e6)/1e6;const s=Math.abs(x).toLocaleString(L==='fr'?'fr-CA':'en-CA',{maximumFractionDigits:4});return (x<0?'−':'')+s};
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const FF=(n,d)=>{if(d===1)return fmt(n);return (n<0?'−':'')+F(Math.abs(n),d)};
const P=(n,d)=>n<0?`(${FF(n,d)})`:FF(n,d);
const PI=n=>n<0?`(${fmt(n)})`:fmt(n);
const M=(w,n,d)=>`${w}${F(n,d)}`;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayBefore=k=>{const [y,m,d]=k.split('-').map(Number);const t=new Date(y,m-1,d-1);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const pct=x=>Math.round(x)+(L==='fr'?' %':'%');

/* ============ drawings ============ */
const bar=(n,d,col='var(--frac)',w=300)=>{const h=46,s=w/d;let r='';for(let i=0;i<d;i++)r+=`<rect x="${i*s+1}" y="1" width="${s-2}" height="${h-2}" rx="5" fill="${i<n?col:'none'}" stroke="currentColor" stroke-width="2"/>`;return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${n}/${d}">${r}</svg>`};
const bars=(n,d,col)=>{let out='',left=n;const k=Math.max(1,Math.ceil(n/d));for(let i=0;i<k;i++){out+=`<div>${bar(Math.min(d,left),d,col)}</div>`;left-=d}return out};
const pie=(n,d,col='var(--frac)')=>{const r=60,c=64;let p='';for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2;const x0=c+r*Math.cos(a0),y0=c+r*Math.sin(a0),x1=c+r*Math.cos(a1),y1=c+r*Math.sin(a1);p+=`<path d="M${c},${c} L${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${1/d>.5?1:0} 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z" fill="${i<n?col:'none'}" stroke="currentColor" stroke-width="2"/>`}return `<svg viewBox="0 0 128 128" width="150" height="150" role="img" aria-label="${n}/${d}">${p}</svg>`};
const angleSvg=deg=>{const a=deg*Math.PI/180,cx=40,cy=110,r=90;const x=cx+r*Math.cos(a),y=cy-r*Math.sin(a);const ar=26;const ax=cx+ar*Math.cos(a),ay=cy-ar*Math.sin(a);return `<svg viewBox="-60 0 240 130" width="240" height="130"><line x1="${cx}" y1="${cy}" x2="${cx+r}" y2="${cy}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M${cx+ar},${cy} A${ar},${ar} 0 ${deg>180?1:0} 0 ${ax.toFixed(1)},${ay.toFixed(1)}" fill="none" stroke="var(--k)" stroke-width="4"/></svg>`};
const rectSvg=(w,h,u='cm')=>`<svg viewBox="0 0 260 150" width="260" height="150"><rect x="40" y="20" width="180" height="90" rx="4" fill="var(--k2)" stroke="currentColor" stroke-width="3"/><text x="130" y="135" text-anchor="middle" fill="currentColor" font-weight="800">${w} ${u}</text><text x="30" y="70" text-anchor="end" fill="currentColor" font-weight="800">${h} ${u}</text></svg>`;
const icon={learn:'<svg viewBox="0 0 48 48"><rect x="6" y="8" width="17" height="32" rx="3" fill="var(--k)"/><rect x="25" y="8" width="17" height="32" rx="3" fill="var(--k)" opacity=".6"/></svg>',
practice:'<svg viewBox="0 0 48 48"><rect x="8" y="34" width="32" height="6" rx="3" fill="var(--k)" opacity=".5"/><path d="M12 30 L32 8 L38 14 L18 36 Z" fill="var(--k)"/></svg>',
test:'<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="4" fill="var(--k)"/><path d="M16 24l5 5 10-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
warm:'<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="16" fill="var(--k)"/><path d="M24 26V16M24 26l7 5" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="19" y="4" width="10" height="5" rx="2" fill="var(--k)"/></svg>',
lab:'<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="10" rx="3" fill="none" stroke="var(--frac)" stroke-width="3"/><rect x="6" y="10" width="24" height="10" rx="3" fill="var(--frac)"/><rect x="6" y="28" width="36" height="10" rx="3" fill="none" stroke="var(--frac)" stroke-width="3"/><rect x="6" y="28" width="12" height="10" rx="3" fill="var(--frac)"/></svg>',
badges:'<svg viewBox="0 0 48 48"><circle cx="24" cy="20" r="13" fill="var(--star)"/><path d="M15 30l-5 14 8-4 4 6 3-14M33 30l5 14-8-4-4 6-3-14" fill="var(--k)"/></svg>'};
const medal=(on,txt)=>`<svg class="medal" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="${on?'var(--star)':'var(--line)'}"/><circle cx="26" cy="26" r="17" fill="none" stroke="#fff" stroke-width="3"/><text x="26" y="32" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#fff">${txt}</text></svg>`;

/* ============ fraction operations with steps ============ */
function fracOp(a,b,c,d,op){
  const st=[];let N,D;
  if(op==='+'||op==='−'){
    const m=lcm(b,d),A=a*m/b,C=c*m/d;N=op==='+'?A+C:A-C;D=m;
    if(b!==d)st.push(T(`Trouve un dénominateur commun : ${m}. `,`Find a common denominator: ${m}. `)+(b!==m?FF(a,b)+' = '+FF(A,m)+'&nbsp; ':'')+(d!==m?FF(c,d)+' = '+FF(C,m):''));
    st.push(P(A,m)+` ${op} `+P(C,m)+' = '+FF(N,m)+T(' — on calcule les numérateurs, on garde le dénominateur.',' — work with the numerators, keep the denominator.'));
  }else if(op==='×'){
    N=a*c;D=b*d;st.push(T('Numérateur × numérateur et dénominateur × dénominateur : ','Top × top and bottom × bottom: ')+P(a,b)+' × '+P(c,d)+' = '+F(`${PI(a)} × ${PI(c)}`,`${b} × ${d}`)+' = '+FF(N,D));
  }else{
    const ic=c<0?-d:d,id=Math.abs(c);
    st.push(T('Diviser par une fraction, c’est multiplier par son inverse : ','Dividing by a fraction means multiplying by its reciprocal: ')+P(a,b)+' ÷ '+P(c,d)+' = '+P(a,b)+' × '+P(ic,id));
    N=a*ic;D=b*id;st.push(P(a,b)+' × '+P(ic,id)+' = '+FF(N,D));
  }
  const [n,dd]=simp(N,D);
  if(dd!==D||n!==N)st.push(T('On réduit (on divise en haut et en bas par ','Simplify (divide top and bottom by ')+gcd(N,D)+') : '+FF(N,D)+' = '+FF(n,dd));
  return {n,d:dd,st};
}
const fracAns=(n,d,extra={})=>({k:'frac',n,d,...extra});

/* ============ question generators ============ */
/* each gen(lv,kidName) -> {q, vis?, a, hint, ex:[steps]} */
const G={};
// ---------- 5e : fractions ----------
G.g5_fid=lv=>{const d=lv===1?R(2,6):R(3,lv===2?10:12),n=R(1,d-1),not=lv===3&&Math.random()<.5,shape=Math.random()<.5?'pie':'bar';
  const ans=not?d-n:n;
  return {q:not?T('Quelle fraction de la figure n’est <b>pas</b> coloriée ?','What fraction of the shape is <b>not</b> shaded?'):T('Quelle fraction de la figure est coloriée ?','What fraction of the shape is shaded?'),
  vis:shape==='pie'?pie(n,d):bar(n,d),a:fracAns(ans,d),
  hint:T('Compte toutes les parts égales : c’est le dénominateur (en bas).','Count all the equal parts: that is the denominator (bottom).'),
  ex:[T(`La figure est partagée en ${d} parts égales → dénominateur ${d}.`,`The shape has ${d} equal parts → denominator ${d}.`),
  not?T(`${n} parts sont coloriées, donc ${d} − ${n} = ${ans} ne le sont pas → numérateur ${ans}.`,`${n} parts are shaded, so ${d} − ${n} = ${ans} are not → numerator ${ans}.`):T(`${n} parts sont coloriées → numérateur ${n}.`,`${n} parts are shaded → numerator ${n}.`),
  T('Réponse : ','Answer: ')+F(ans,d)]}};
G.g5_feq=lv=>{const d=R(2,lv===1?5:9),n=R(1,d-1),k=R(2,lv===1?4:lv===2?6:9);const mode=lv===3?R(0,2):lv===2?R(0,1):0;
  if(mode===0)return {q:T('Complète pour obtenir une fraction équivalente :','Complete to make an equivalent fraction:')+' '+F(n,d)+' = '+F('?',d*k),vis:bar(n,d)+'<br>'+bar(n*k,d*k),a:{k:'num',v:n*k},
    hint:T(`Par combien a-t-on multiplié ${d} pour obtenir ${d*k} ?`,`What was ${d} multiplied by to get ${d*k}?`),
    ex:[T(`${d} × ${k} = ${d*k}`,`${d} × ${k} = ${d*k}`),T(`On fait la même chose en haut : ${n} × ${k} = ${n*k}`,`Do the same to the top: ${n} × ${k} = ${n*k}`),F(n,d)+' = '+F(n*k,d*k)]};
  if(mode===1)return {q:T('Complète :','Complete:')+' '+F(n,d)+' = '+F(n*k,'?'),a:{k:'num',v:d*k},
    hint:T(`Par combien a-t-on multiplié ${n} pour obtenir ${n*k} ?`,`What was ${n} multiplied by to get ${n*k}?`),
    ex:[`${n} × ${k} = ${n*k}`,T(`Même chose en bas : ${d} × ${k} = ${d*k}`,`Same for the bottom: ${d} × ${k} = ${d*k}`),F(n,d)+' = '+F(n*k,d*k)]};
  return {q:T('Complète :','Complete:')+' '+F(n*k,d*k)+' = '+F(n,'?'),a:{k:'num',v:d},
    hint:T(`Par combien a-t-on divisé ${n*k} pour obtenir ${n} ?`,`What was ${n*k} divided by to get ${n}?`),
    ex:[`${n*k} ÷ ${k} = ${n}`,T(`Même chose en bas : ${d*k} ÷ ${k} = ${d}`,`Same for the bottom: ${d*k} ÷ ${k} = ${d}`),F(n*k,d*k)+' = '+F(n,d)]};};
G.g5_fsimp=lv=>{const d=R(2,lv===1?6:10),n=coprime(1,d-1,d),k=R(2,lv===1?3:lv===2?5:9);
  return {q:T('Réduis cette fraction à sa plus simple expression :','Simplify this fraction as much as possible:')+' '+F(n*k,d*k),a:fracAns(n,d,{simplest:true}),
  hint:T(`Cherche un nombre qui divise ${n*k} ET ${d*k}. Essaie 2, 3, 5…`,`Find a number that divides ${n*k} AND ${d*k}. Try 2, 3, 5…`),
  ex:[T(`Le plus grand diviseur commun de ${n*k} et ${d*k} est ${k}.`,`The greatest common factor of ${n*k} and ${d*k} is ${k}.`),`${n*k} ÷ ${k} = ${n}&nbsp;&nbsp; ${d*k} ÷ ${k} = ${d}`,T('Réponse : ','Answer: ')+F(n,d)]}};
G.g5_fcmp=lv=>{let a,b,c,d,ex;
  if(lv===1){b=d=R(3,12);a=R(1,b-1);c=R(1,b-1);ex=[T('Les dénominateurs sont pareils : les parts ont la même taille.','Same denominators: the parts are the same size.'),T('On compare seulement les numérateurs.','Just compare the numerators.')]}
  else if(lv===2){a=c=R(1,5);b=R(a+1,12);do{d=R(a+1,12)}while(d===b);ex=[T('Les numérateurs sont pareils.','The numerators are the same.'),T('Plus le dénominateur est grand, plus les parts sont petites !','The bigger the denominator, the smaller the parts!')]}
  else{b=R(2,6);d=b*R(2,3);a=R(1,b-1);c=Math.random()<.2?a*d/b:R(1,d-1);if(Math.random()<.5){[a,b,c,d]=[c,d,a,b]}const m=lcm(b,d);ex=[T(`On met sur le même dénominateur (${m}) : `,`Use the same denominator (${m}): `)+F(a,b)+' = '+F(a*m/b,m)+', '+F(c,d)+' = '+F(c*m/d,m)]}
  const v=a/b-c/d,i=Math.abs(v)<1e-9?2:v<0?0:1;ex.push(F(a,b)+' '+['&lt;','&gt;','='][i]+' '+F(c,d));
  return {q:T('Quel symbole va dans la case ?','Which symbol goes in the box?')+' '+F(a,b)+' ☐ '+F(c,d),vis:lv<3?bar(a,b)+'<br>'+bar(c,d,'var(--k)'):'',a:{k:'mc',opts:['&lt;','&gt;','='],i},
  hint:lv===3?T('Transforme une fraction pour avoir le même dénominateur.','Change one fraction so both have the same denominator.'):ex[0],ex}};
G.g5_fadd=lv=>{let a,b,c,d,op=Math.random()<.5?'+':'−';
  if(lv===1){b=d=R(3,12);if(op==='+'){a=R(1,b-2);c=R(1,b-a)}else{a=R(2,b);c=R(1,a-1)}}
  else{b=R(2,lv===2?5:6);d=b*R(2,lv===2?3:4);if(Math.random()<.5)[b,d]=[d,b];a=R(1,b-1);c=R(1,d-1);if(op==='−'&&a/b<c/d){[a,b,c,d]=[c,d,a,b]}if(op==='−'&&a/b===c/d)op='+'}
  const r=fracOp(a,b,c,d,op);
  return {q:T('Calcule :','Calculate:')+' '+F(a,b)+` ${op} `+F(c,d),vis:lv===1?bar(a,b)+'<br>'+bar(c,d,'var(--k)'):'',a:fracAns(r.n,r.d),
  hint:b===d?T('Même dénominateur : calcule seulement les numérateurs. On n’additionne jamais les dénominateurs !','Same denominator: work only with the numerators. Never add the denominators!'):T(`Transforme les fractions pour qu’elles aient le même dénominateur (${lcm(b,d)}).`,`Rewrite the fractions with the same denominator (${lcm(b,d)}).`),ex:[...r.st,T('Réponse : ','Answer: ')+FF(r.n,r.d)]}};
G.g5_fof=lv=>{const d=lv===1?R(2,6):R(2,lv===2?8:12),n=lv===1?1:coprime(1,d-1,d),m=R(2,lv===3?15:10),W=d*m;
  return {q:T('Combien font ','What is ')+F(n,d)+T(` de ${W} ?`,` of ${W}?`),vis:bar(n,d),a:{k:'num',v:n*m},
  hint:T(`D’abord, trouve ${F(1,d)} de ${W} : divise par ${d}.`,`First find ${F(1,d)} of ${W}: divide by ${d}.`),
  ex:[T(`${F(1,d)} de ${W} : ${W} ÷ ${d} = ${m}`,`${F(1,d)} of ${W}: ${W} ÷ ${d} = ${m}`),n>1?T(`${F(n,d)}, c’est ${n} fois plus : ${m} × ${n} = ${n*m}`,`${F(n,d)} is ${n} times that: ${m} × ${n} = ${n*m}`):T(`Réponse : ${m}`,`Answer: ${m}`)]}};
G.g5_fdec=lv=>{const pool=lv===1?[[1,2],[1,10],[3,10],[7,10],[9,10],[1,2]]:lv===2?[[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[7,100],[23,100],[3,20]]:[[1,8],[3,8],[7,20],[9,25],[11,50],[5,8],[13,20]];
  const [n,d]=pick(pool),dec=n/d,t=R(0,lv===1?1:2);
  if(t===0)return {q:T('Écris en nombre décimal :','Write as a decimal:')+' '+F(n,d),a:{k:'num',v:dec},hint:T(`Une fraction est une division : ${n} ÷ ${d}.`,`A fraction is a division: ${n} ÷ ${d}.`),ex:[`${F(n,d)} = ${n} ÷ ${d} = ${fmt(dec)}`]};
  if(t===1)return {q:T('Écris en pourcentage :','Write as a percentage:')+' '+F(n,d)+' = ? %',a:{k:'num',v:dec*100},hint:T('Un pourcentage, c’est « sur 100 ». Trouve la fraction équivalente sur 100.','Percent means “out of 100”. Find the equivalent fraction over 100.'),ex:[`${F(n,d)} = ${fmt(dec)}`,`${fmt(dec)} = ${F(fmt(dec*100),100)} = ${pct(dec*100)}`]};
  return {q:T(`Écris ${pct(dec*100)} sous forme de fraction :`,`Write ${pct(dec*100)} as a fraction:`),a:fracAns(n,d),hint:T('Un pourcentage, c’est une fraction sur 100. Ensuite, réduis si tu veux.','A percentage is a fraction over 100. Then simplify if you like.'),ex:[`${pct(dec*100)} = ${F(fmt(dec*100),100)}`,T('En réduisant : ','Simplified: ')+F(n,d)]}};
G.g5_fmix=lv=>{const d=R(2,lv===1?5:9),w=R(1,lv===1?3:6),n=R(1,d-1),imp=w*d+n,toMix=lv===1||Math.random()<.5;
  if(toMix)return {q:T('Écris en nombre fractionnaire :','Write as a mixed number:')+' '+F(imp,d),vis:lv===1?bars(imp,d):'',a:{k:'mixed',w,n,d},
    hint:T(`Combien de fois ${d} entre dans ${imp} ? Le reste va en haut de la fraction.`,`How many times does ${d} go into ${imp}? The remainder goes on top.`),
    ex:[`${imp} ÷ ${d} = ${w} ${T('reste','remainder')} ${n}`,T(`${w} tout(s) et ${F(n,d)} → `,`${w} whole(s) and ${F(n,d)} → `)+M(w,n,d)]};
  return {q:T('Écris en fraction impropre :','Write as an improper fraction:')+' '+M(w,n,d),a:fracAns(imp,d),
    hint:T(`Chaque tout vaut ${F(d,d)}. Combien de ${d}<sup>e</sup>s dans ${w} touts ?`,`Each whole is ${F(d,d)}. How many ${d}ths are in ${w} wholes?`),
    ex:[`${w} × ${d} = ${w*d}`,`${w*d} + ${n} = ${imp}`,M(w,n,d)+' = '+F(imp,d)]};};
G.g5_fword=(lv,name)=>{const t=R(0,lv===1?2:4);
  if(t===0){const d=pick([6,8,10,12]),a=R(1,Math.floor(d/2)-1),b=R(1,Math.floor(d/2)-1);const r=simp(a+b,d);
    return {q:T(`${name} commande une pizza coupée en ${d} pointes égales. ${name} en mange ${a} et son amie en mange ${b}. Quelle fraction de la pizza ont-ils mangée ?`,`${name} orders a pizza cut into ${d} equal slices. ${name} eats ${a} and a friend eats ${b}. What fraction of the pizza did they eat?`),vis:pie(a+b,d),a:fracAns(a+b,d),
    hint:T('Combien de pointes en tout ont été mangées ? Sur combien ?','How many slices were eaten in total? Out of how many?'),ex:[`${a} + ${b} = ${a+b} ${T('pointes','slices')}`,F(a+b,d)+(r[1]!==d?' = '+F(r[0],r[1]):'')]}}
  if(t===1){const d=pick([2,3,4,5,6]),n=coprime(1,d-1,d),N=d*R(4,7);
    return {q:T(`Dans une classe de ${N} élèves, ${F(n,d)} des élèves marchent pour aller à l’école. Combien d’élèves marchent ?`,`In a class of ${N} students, ${F(n,d)} of the students walk to school. How many students walk?`),a:{k:'num',v:N/d*n},
    hint:T(`Cherche ${F(n,d)} de ${N}.`,`Find ${F(n,d)} of ${N}.`),ex:[`${N} ÷ ${d} = ${N/d}`,`${N/d} × ${n} = ${N/d*n}`]}}
  if(t===2){const d=pick([4,5,6,8,10]),a=R(1,d-2);
    return {q:T(`Un ruban est partagé en ${d} parts égales. On en utilise ${a} pour un bricolage. Quelle fraction du ruban reste-t-il ?`,`A ribbon is split into ${d} equal parts. ${a} parts are used for a craft. What fraction of the ribbon is left?`),vis:bar(d-a,d),a:fracAns(d-a,d),
    hint:T(`Le ruban entier vaut ${F(d,d)}.`,`The whole ribbon is ${F(d,d)}.`),ex:[F(d,d)+' − '+F(a,d)+' = '+F(d-a,d)]}}
  if(t===3){const d=pick([3,4,5]),n=R(1,d-1),X=d*R(3,12);
    return {q:T(`${name} a ${X} $. ${name} dépense ${F(n,d)} de son argent pour un jeu. Combien d’argent lui reste-t-il ?`,`${name} has $${X}. ${name} spends ${F(n,d)} of the money on a game. How much money is left?`),a:{k:'num',v:X-X/d*n},
    hint:T(`Calcule d’abord ${F(n,d)} de ${X}, puis enlève-le.`,`First find ${F(n,d)} of ${X}, then subtract it.`),ex:[`${X} ÷ ${d} × ${n} = ${X/d*n} $`,`${X} − ${X/d*n} = ${X-X/d*n} $`]}}
  const b=pick([4,5,6]),d=b*2,a=R(1,b-1);let c=R(1,d-1);while(c===a*2)c=R(1,d-1);const big=a/b>c/d?0:1;const names=['Ana','Léo'];
  return {q:T(`Ana a lu ${F(a,b)} de son livre. Léo a lu ${F(c,d)} du même livre. Qui en a lu le plus ?`,`Ana read ${F(a,b)} of her book. Léo read ${F(c,d)} of the same book. Who read more?`),a:{k:'mc',opts:names,i:big},
  hint:T(`Écris ${F(a,b)} avec le dénominateur ${d}.`,`Write ${F(a,b)} with denominator ${d}.`),ex:[F(a,b)+' = '+F(a*2,d),T(`On compare ${F(a*2,d)} et ${F(c,d)} → ${names[big]}`,`Compare ${F(a*2,d)} and ${F(c,d)} → ${names[big]}`)]};};
// ---------- 5e : other ----------
G.g5_place=lv=>{if(lv===1){const n=R(10000,99999),s=String(n),i=R(0,4);const v=+s[i]*10**(4-i);return {q:T('Quelle est la valeur du chiffre souligné ?','What is the value of the underlined digit?')+` <span style="font-size:1.3em;letter-spacing:3px">${s.split('').map((c,j)=>j===i?`<u style="color:var(--k)">${c}</u>`:c).join('')}</span>`,a:{k:'num',v},hint:T('Unités, dizaines, centaines, unités de mille, dizaines de mille…','Ones, tens, hundreds, thousands, ten thousands…'),ex:[T(`Le ${s[i]} est à la position des ${['dizaines de mille','unités de mille','centaines','dizaines','unités'][i]}.`,`The ${s[i]} is in the ${['ten thousands','thousands','hundreds','tens','ones'][i]} place.`),`${s[i]} × ${fmt(10**(4-i))} = ${fmt(v)}`]}}
  if(lv===2){const n=R(100000,999999),p=pick([100,1000,10000]),r=Math.round(n/p)*p;return {q:T(`Arrondis ${fmt(n)} à la ${p===100?'centaine':p===1000?'unité de mille':'dizaine de mille'} près.`,`Round ${fmt(n)} to the nearest ${p===100?'hundred':p===1000?'thousand':'ten thousand'}.`),a:{k:'num',v:r},hint:T('Regarde le chiffre juste à droite : 5 ou plus → on arrondit vers le haut.','Look at the digit just to the right: 5 or more → round up.'),ex:[T(`${fmt(n)} est entre ${fmt(Math.floor(n/p)*p)} et ${fmt(Math.ceil(n/p)*p)}.`,`${fmt(n)} is between ${fmt(Math.floor(n/p)*p)} and ${fmt(Math.ceil(n/p)*p)}.`),T(`Le plus proche : ${fmt(r)}`,`Closest: ${fmt(r)}`)]}}
  const n=R(1000,99999)/1000,p=pick([1,2]),r=Math.round(n*10**p)/10**p;return {q:T(`Arrondis ${fmt(n)} au ${p===1?'dixième':'centième'} près.`,`Round ${fmt(n)} to the nearest ${p===1?'tenth':'hundredth'}.`),a:{k:'num',v:r},hint:T('Regarde le chiffre juste après la position demandée.','Look at the digit just after the requested place.'),ex:[T(`Réponse : ${fmt(r)}`,`Answer: ${fmt(r)}`)]}};
G.g5_dec=lv=>{const dp=lv===1?1:2;const a=R(10,lv===3?9999:999)/10**dp,b=R(10,lv===3?999:999)/10**(lv===3?pick([1,2]):dp);const op=Math.random()<.5?'+':'−';const [x,y]=op==='−'&&a<b?[b,a]:[a,b];const v=Math.round((op==='+'?x+y:x-y)*1000)/1000;
  if(lv===3&&Math.random()<.4){const m=pick([10,100]),z=R(11,999)/100;return {q:`${fmt(z)} × ${m} = ?`,a:{k:'num',v:Math.round(z*m*1000)/1000},hint:T(`× ${m} : la virgule se déplace de ${m===10?1:2} rang(s) vers la droite.`,`× ${m}: the decimal point moves ${m===10?1:2} place(s) to the right.`),ex:[`${fmt(z)} × ${m} = ${fmt(Math.round(z*m*1000)/1000)}`]}}
  return {q:`${fmt(x)} ${op} ${fmt(y)} = ?`,a:{k:'num',v},hint:T('Aligne les virgules, puis calcule comme d’habitude.','Line up the decimal points, then calculate as usual.'),ex:[T('On aligne les virgules :','Line up the decimal points:')+` ${fmt(x)} ${op} ${fmt(y)}`,`= ${fmt(v)}`]}};
G.g5_mul=lv=>{const a=lv===1?R(12,99):lv===2?R(100,999):R(100,999),b=lv===1?R(2,9):lv===2?R(2,9):R(11,99);
  return {q:`${fmt(a)} × ${b} = ?`,a:{k:'num',v:a*b},hint:T('Décompose : multiplie les centaines, les dizaines et les unités séparément.','Break it up: multiply the hundreds, tens and ones separately.'),
  ex:b<10?[String(a).split('').reverse().map((c,i)=>+c*10**i).reverse().filter(x=>x).map(x=>`${x} × ${b} = ${fmt(x*b)}`).join('<br>'),T('On additionne : ','Add them: ')+fmt(a*b)]:[`${fmt(a)} × ${Math.floor(b/10)*10} = ${fmt(a*Math.floor(b/10)*10)}`,`${fmt(a)} × ${b%10} = ${fmt(a*(b%10))}`,T('Total : ','Total: ')+fmt(a*b)]}};
G.g5_div=lv=>{const b=lv===3?R(11,40):R(2,9),q=lv===1?R(2,12):lv===2?R(12,99):R(12,250);const a=b*q;
  return {q:`${fmt(a)} ÷ ${b} = ?`,a:{k:'num',v:q},hint:T(`Pense : ${b} × ? = ${fmt(a)}`,`Think: ${b} × ? = ${fmt(a)}`),ex:[T(`On cherche combien de fois ${b} entre dans ${fmt(a)}.`,`How many times does ${b} go into ${fmt(a)}?`),`${b} × ${q} = ${fmt(a)} → ${q}`]}};
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
G.g5_fact=lv=>{const t=R(0,lv===1?1:3);
  if(t===0){let p;do{p=R(2,lv===1?30:60)}while(!isPrime(p));const opts=[p];while(opts.length<4){const c=R(4,lv===1?30:60);if(!isPrime(c)&&!opts.includes(c))opts.push(c)}const s=shuffle(opts);
    return {q:T('Lequel de ces nombres est un nombre premier ?','Which of these numbers is a prime number?'),a:{k:'mc',opts:s.map(String),i:s.indexOf(p)},hint:T('Un nombre premier a exactement 2 diviseurs : 1 et lui-même.','A prime number has exactly 2 factors: 1 and itself.'),ex:[T(`${p} ne se divise que par 1 et ${p}.`,`${p} can only be divided by 1 and ${p}.`),...s.filter(x=>x!==p).map(x=>{let f=2;while(x%f)f++;return `${x} = ${f} × ${x/f}`})]}}
  if(t===1){const k=R(2,9),n=k*R(2,12)+(Math.random()<.5?0:R(1,k-1));const y=n%k===0;
    return {q:T(`${n} est-il un multiple de ${k} ?`,`Is ${n} a multiple of ${k}?`),a:{k:'mc',opts:[T('Oui','Yes'),T('Non','No')],i:y?0:1},hint:T(`Est-ce que ${n} ÷ ${k} tombe juste (sans reste) ?`,`Does ${n} ÷ ${k} come out even (no remainder)?`),ex:[`${n} ÷ ${k} = ${Math.floor(n/k)} ${n%k?T('reste ','remainder ')+n%k:''}`,y?T('Oui, pas de reste.','Yes, no remainder.'):T('Non, il y a un reste.','No, there is a remainder.')]}}
  const a=R(2,12),b=R(2,12);
  if(t===2)return {q:T(`Quel est le plus petit multiple commun (PPCM) de ${a} et ${b} ?`,`What is the least common multiple (LCM) of ${a} and ${b}?`),a:{k:'num',v:lcm(a,b)},hint:T(`Écris les multiples de ${Math.max(a,b)} et vérifie lesquels sont aussi des multiples de ${Math.min(a,b)}.`,`List multiples of ${Math.max(a,b)} and check which are also multiples of ${Math.min(a,b)}.`),ex:[`${a} : ${[1,2,3,4,5,6].map(i=>a*i).join(', ')}…`,`${b} : ${[1,2,3,4,5,6].map(i=>b*i).join(', ')}…`,T('PPCM = ','LCM = ')+lcm(a,b)]};
  const g=R(2,9),x=g*R(1,6),y=g*R(1,6)+g;return {q:T(`Quel est le plus grand facteur commun (PGCD) de ${x} et ${y} ?`,`What is the greatest common factor (GCF) of ${x} and ${y}?`),a:{k:'num',v:gcd(x,y)},hint:T('Liste les diviseurs de chaque nombre.','List the factors of each number.'),ex:[T('PGCD = ','GCF = ')+gcd(x,y)]}};
G.g5_geo=lv=>{const t=R(0,lv===1?0:lv===2?2:3);
  if(t===0){const deg=pick([R(20,80),90,R(100,170),180]);const i=deg<90?0:deg===90?1:deg<180?2:3;return {q:T(`Un angle de ${deg}° est…`,`An angle of ${deg}° is…`),vis:angleSvg(deg),a:{k:'mc',opts:T(['aigu','droit','obtus','plat'],['acute','right','obtuse','straight']),i},hint:T('Aigu < 90° ; droit = 90° ; obtus entre 90° et 180° ; plat = 180°.','Acute < 90°; right = 90°; obtuse between 90° and 180°; straight = 180°.'),ex:[T(['Moins de 90° → aigu','Exactement 90° → droit','Entre 90° et 180° → obtus','180° → plat'][i],['Less than 90° → acute','Exactly 90° → right','Between 90° and 180° → obtuse','180° → straight'][i])]}}
  if(t===1){const k=R(0,2);const a=R(3,9);const s=k===0?[a,a,a]:k===1?shuffle([a,a,a+R(1,3)]):[a,a+1,a+3];return {q:T(`Un triangle a des côtés de ${s.join(' cm, ')} cm. C’est un triangle…`,`A triangle has sides of ${s.join(' cm, ')} cm. It is a…`),a:{k:'mc',opts:T(['équilatéral','isocèle','scalène'],['equilateral','isosceles','scalene']),i:k},hint:T('Équilatéral : 3 côtés égaux. Isocèle : 2 côtés égaux. Scalène : aucun côté égal.','Equilateral: 3 equal sides. Isosceles: 2 equal sides. Scalene: no equal sides.'),ex:[T(['3 côtés égaux → équilatéral','2 côtés égaux → isocèle','Aucun côté égal → scalène'][k],['3 equal sides → equilateral','2 equal sides → isosceles','No equal sides → scalene'][k])]}}
  if(t===2){const P=[[3,'triangle','triangle'],[4,'quadrilatère','quadrilateral'],[5,'pentagone','pentagon'],[6,'hexagone','hexagon'],[8,'octogone','octagon'],[10,'décagone','decagon']];const [n,f,e]=pick(P);return {q:T(`Combien de côtés a un ${f} ?`,`How many sides does a ${e} have?`),a:{k:'num',v:n},hint:T('tri = 3, quadri = 4, penta = 5, hexa = 6, octo = 8, déca = 10','tri = 3, quad = 4, penta = 5, hexa = 6, octa = 8, deca = 10'),ex:[T(`Un ${f} a ${n} côtés.`,`A ${e} has ${n} sides.`)]}}
  const a=R(25,80),b=R(20,150-a),c=180-a-b;const i=c<90&&a<90&&b<90?0:(a===90||b===90||c===90)?1:2;return {q:T(`Un triangle a des angles de ${a}°, ${b}° et ${c}°. C’est un triangle…`,`A triangle has angles of ${a}°, ${b}° and ${c}°. It is…`),a:{k:'mc',opts:T(['acutangle','rectangle','obtusangle'],['acute','right','obtuse']),i},hint:T('Cherche le plus grand angle.','Look at the biggest angle.'),ex:[T(`Le plus grand angle est ${Math.max(a,b,c)}°.`,`The biggest angle is ${Math.max(a,b,c)}°.`)]}};
G.g5_meas=lv=>{const t=R(0,lv===1?1:3);const w=R(3,lv===1?12:25),h=R(2,lv===1?9:15);
  if(t===0)return {q:T('Quel est le périmètre de ce rectangle (en cm) ?','What is the perimeter of this rectangle (in cm)?'),vis:rectSvg(w,h),a:{k:'num',v:2*(w+h)},hint:T('Le périmètre, c’est le tour : additionne les 4 côtés.','Perimeter is the distance around: add the 4 sides.'),ex:[`${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm`]};
  if(t===1)return {q:T('Quelle est l’aire de ce rectangle (en cm²) ?','What is the area of this rectangle (in cm²)?'),vis:rectSvg(w,h),a:{k:'num',v:w*h},hint:T('Aire = longueur × largeur','Area = length × width'),ex:[`${w} × ${h} = ${w*h} cm²`]};
  if(t===2){const d=R(2,8);return {q:T(`Une boîte mesure ${w} cm × ${h} cm × ${d} cm. Quel est son volume (en cm³) ?`,`A box measures ${w} cm × ${h} cm × ${d} cm. What is its volume (in cm³)?`),a:{k:'num',v:w*h*d},hint:T('Volume = longueur × largeur × hauteur','Volume = length × width × height'),ex:[`${w} × ${h} = ${w*h}`,`${w*h} × ${d} = ${w*h*d} cm³`]}}
  const C=pick([['m','cm',100],['km','m',1000],['cm','mm',10],['L','mL',1000],['kg','g',1000]]);const x=lv===3?R(12,95)/10:R(2,15);return {q:`${fmt(x)} ${C[0]} = ? ${C[1]}`,a:{k:'num',v:Math.round(x*C[2]*100)/100},hint:`1 ${C[0]} = ${fmt(C[2])} ${C[1]}`,ex:[`${fmt(x)} × ${fmt(C[2])} = ${fmt(x*C[2])} ${C[1]}`]}};
G.g5_stat=lv=>{if(lv===1||Math.random()<.5){const n=lv===1?4:5;let a;do{a=Array.from({length:n},()=>R(2,lv===3?95:20))}while(a.reduce((s,x)=>s+x,0)%n);const s=a.reduce((p,x)=>p+x,0);
  return {q:T(`Quelle est la moyenne de ces nombres : ${a.join(' ; ')} ?`,`What is the mean of these numbers: ${a.join(', ')}?`),a:{k:'num',v:s/n},hint:T('Additionne tout, puis divise par le nombre de données.','Add them all up, then divide by how many there are.'),ex:[`${a.join(' + ')} = ${s}`,`${s} ÷ ${n} = ${s/n}`]}}
  const r=R(0,4),b=R(0,4);const col=T(['rouges','bleues','vertes'],['red','blue','green']);const ask=pick([0,1,2]);const cnt=[r,b,0];const tot=r+b;const i=cnt[ask]===0?2:cnt[ask]===tot?0:1;if(tot===0)return G.g5_stat(1);
  return {q:T(`Un sac contient ${r} billes rouges et ${b} billes bleues. Tirer une bille ${col[ask].replace(/s$/,'')} est…`,`A bag has ${r} red marbles and ${b} blue marbles. Drawing a ${col[ask]} marble is…`),a:{k:'mc',opts:T(['certain','possible','impossible'],['certain','possible','impossible']),i},hint:T('Y a-t-il des billes de cette couleur ? Y en a-t-il d’autres ?','Are there marbles of that colour? Are there others?'),ex:[T(['Toutes les billes sont de cette couleur → certain','Il y en a, mais pas seulement → possible','Il n’y en a aucune → impossible'][i],['All marbles are that colour → certain','Some are, but not all → possible','There are none → impossible'][i])]}};

// ---------- Sec 1 : fractions ----------
G.s1_fadd=lv=>{const mk=()=>{const d=R(2,lv===1?6:12);return [R(1,d-1)*(lv===3&&Math.random()<.3?-1:1),d]};let [a,b]=mk(),[c,d]=mk();while(d===b)[c,d]=mk();const op=Math.random()<.5?'+':'−';
  let r=fracOp(a,b,c,d,op),q=P(a,b)+` ${op} `+P(c,d),st=r.st;
  if(lv===3&&Math.random()<.5){const [e,f]=mk();const r2=fracOp(r.n,r.d,e,f,'+');q+=' + '+P(e,f);st=[...st,T('Puis on ajoute ','Then add ')+P(e,f)+' :',...r2.st];r=r2}
  return {q:T('Calcule et réduis :','Calculate and simplify:')+' '+q,a:fracAns(r.n,r.d,{neg:true}),hint:T(`Trouve le PPCM des dénominateurs pour avoir un dénominateur commun.`,`Find the LCM of the denominators to get a common denominator.`),ex:[...st,T('Réponse : ','Answer: ')+FF(r.n,r.d)]}};
G.s1_fmul=lv=>{let a=R(1,lv===1?5:9),b=R(2,lv===1?6:10),c=R(1,lv===1?5:9),d=R(2,lv===1?6:10);let pre='';
  if(lv===3&&Math.random()<.5){const w=R(2,12);c=w;d=1;pre=T(`(un nombre entier ${w} = ${F(w,1)})`,`(a whole number ${w} = ${F(w,1)})`)}
  const r=fracOp(a,b,c,d,'×');
  return {q:T('Calcule et réduis :','Calculate and simplify:')+' '+F(a,b)+' × '+(d===1?c:F(c,d)),a:fracAns(r.n,r.d),hint:T('Multiplie les numérateurs ensemble et les dénominateurs ensemble. Pas besoin de dénominateur commun !','Multiply the tops together and the bottoms together. No common denominator needed!'),ex:[pre,...r.st,T('Réponse : ','Answer: ')+FF(r.n,r.d)].filter(Boolean)}};
G.s1_fdiv=lv=>{const a=R(1,lv===1?5:9),b=R(2,lv===1?6:10),c=R(1,lv===1?5:9),d=R(2,lv===1?6:10);const r=fracOp(a,b,c,d,'÷');
  return {q:T('Calcule et réduis :','Calculate and simplify:')+' '+F(a,b)+' ÷ '+F(c,d),a:fracAns(r.n,r.d),hint:T(`Garde la 1<sup>re</sup> fraction, change ÷ en ×, et renverse la 2<sup>e</sup> : ${F(d,c)}.`,`Keep the 1st fraction, change ÷ to ×, flip the 2nd: ${F(d,c)}.`),ex:[...r.st,T('Réponse : ','Answer: ')+FF(r.n,r.d)]}};
G.s1_fmix=lv=>{const mk=()=>{const d=R(2,lv===1?5:8);return [R(1,4),R(1,d-1),d]};const [w1,n1,d1]=mk(),[w2,n2,d2]=mk();const i1=w1*d1+n1,i2=w2*d2+n2;
  if(lv===1){return G.g5_fmix(2)}
  const op=lv===2?pick(['+','−']):pick(['+','−','×']);let A=[i1,d1],B=[i2,d2],q1=M(w1,n1,d1),q2=M(w2,n2,d2);if(op==='−'&&i1/d1<i2/d2){[A,B]=[B,A];[q1,q2]=[q2,q1]}
  const r=fracOp(A[0],A[1],B[0],B[1],op);
  return {q:T('Calcule (réponds par une fraction, impropre si besoin) :','Calculate (answer as a fraction, improper if needed):')+' '+q1+` ${op} `+q2,a:fracAns(r.n,r.d),hint:T('Transforme d’abord chaque nombre fractionnaire en fraction impropre.','First change each mixed number into an improper fraction.'),
  ex:[q1+' = '+F(A[0],A[1])+'&nbsp;&nbsp; '+q2+' = '+F(B[0],B[1]),...r.st,T('Réponse : ','Answer: ')+FF(r.n,r.d)+(r.n>r.d&&r.d>1?' = '+M(Math.floor(r.n/r.d),r.n%r.d,r.d):'')]}};
G.s1_fneg=lv=>{const s=()=>Math.random()<.5?-1:1;let a=R(1,7)*s(),b=R(2,8),c=R(1,7)*s(),d=R(2,8);if(a>0&&c>0)a=-a;const op=lv===1?pick(['+','−']):lv===2?pick(['×','÷']):pick(['+','−','×','÷']);
  const r=fracOp(a,b,c,d,op);const rule=op==='×'||op==='÷'?T('Règle des signes : signes pareils → +, signes différents → −.','Sign rule: same signs → +, different signs → −.'):T('Soustraire un nombre, c’est additionner son opposé. Attention aux signes !','Subtracting a number is adding its opposite. Watch the signs!');
  return {q:T('Calcule et réduis :','Calculate and simplify:')+' '+P(a,b)+` ${op} `+P(c,d),a:fracAns(r.n,r.d,{neg:true}),hint:rule,ex:[rule,...r.st,T('Réponse : ','Answer: ')+FF(r.n,r.d)]}};
G.s1_fpct=lv=>{const t=R(0,lv===1?1:2);
  if(t===0){const p=pick(lv===1?[10,25,50,20,75]:[15,30,35,40,60,12,5]),N=pick([20,40,60,80,120,200,240,300]);return {q:T(`Combien font ${pct(p)} de ${N} ?`,`What is ${pct(p)} of ${N}?`),a:{k:'num',v:p*N/100},hint:T(`${pct(p)} = ${F(p,100)}. Trouve d’abord 1 % ou 10 %.`,`${pct(p)} = ${F(p,100)}. Find 1% or 10% first.`),ex:[`${pct(10)} ${T('de','of')} ${N} = ${fmt(N/10)}`,`${pct(p)} = ${fmt(p/10)} × ${fmt(N/10)} = ${fmt(p*N/100)}`]}}
  if(t===1){const [n,d]=pick([[1,4],[3,4],[2,5],[3,5],[7,10],[1,20],[9,20],[3,25],[1,8]]);return {q:T('Écris en pourcentage :','Write as a percentage:')+' '+F(n,d)+' = ? %',a:{k:'num',v:n/d*100},hint:T('Trouve la fraction équivalente sur 100, ou divise puis × 100.','Find the equivalent fraction over 100, or divide then × 100.'),ex:[`${n} ÷ ${d} = ${fmt(n/d)}`,`${fmt(n/d)} × 100 = ${pct(n/d*100)}`]}}
  const [n,d]=pick([[3,8],[2,3],[5,6],[4,5],[7,9]]);const vals=shuffle([{h:F(n,d),v:n/d},{h:fmt(Math.round((n/d+pick([-.07,.06]))*100)/100),v:0},{h:pct(Math.round((n/d+pick([-.12,-.04,.09]))*100))}]);vals.forEach(o=>{if(!o.v)o.v=parseFloat(String(o.h).replace(',','.').replace(/[^\d.]/g,''))/(String(o.h).includes('%')?100:1)});const mx=vals.reduce((m,o,i)=>o.v>vals[m].v?i:m,0);
  return {q:T('Quel nombre est le plus grand ?','Which number is the greatest?'),a:{k:'mc',opts:vals.map(o=>o.h),i:mx},hint:T('Écris tout en nombres décimaux pour comparer.','Write everything as decimals to compare.'),ex:vals.map(o=>`${o.h} = ${fmt(Math.round(o.v*1000)/1000)}`)}};
G.s1_fprio=lv=>{const a=R(1,5),b=R(2,6),c=R(1,5),d=R(2,6),e=R(1,5),f=R(2,6);const t=lv===1?0:R(0,1);
  if(t===0){const m=fracOp(c,d,e,f,'×'),r=fracOp(a,b,m.n,m.d,'+');return {q:T('Calcule :','Calculate:')+' '+F(a,b)+' + '+F(c,d)+' × '+F(e,f),a:fracAns(r.n,r.d),hint:T('Priorité : la multiplication avant l’addition !','Order of operations: multiplication before addition!'),ex:[T('1) La multiplication d’abord :','1) Multiplication first:'),...m.st,T('2) Puis l’addition :','2) Then the addition:'),...r.st]}}
  const s=fracOp(a,b,c,d,'+'),r=fracOp(s.n,s.d,e,f,'÷');return {q:T('Calcule :','Calculate:')+' ('+F(a,b)+' + '+F(c,d)+') ÷ '+F(e,f),a:fracAns(r.n,r.d),hint:T('Les parenthèses d’abord.','Brackets first.'),ex:[T('1) Les parenthèses :','1) Brackets:'),...s.st,T('2) La division :','2) The division:'),...r.st]}};
G.s1_fword=(lv,name)=>{const t=R(0,3);
  if(t===0){const [n,d]=pick([[3,4],[2,3],[1,2],[5,4]]),k=pick([2,3,4]);const r=fracOp(n,d,k,1,'×');return {q:T(`Une recette demande ${F(n,d)} tasse de farine. ${name} veut faire ${k} fois la recette. Combien de tasses faut-il ?`,`A recipe needs ${F(n,d)} cup of flour. ${name} wants to make the recipe ${k} times. How many cups are needed?`),a:fracAns(r.n,r.d),hint:T(`Calcule ${F(n,d)} × ${k}.`,`Calculate ${F(n,d)} × ${k}.`),ex:[...r.st,r.n>r.d&&r.d>1?'= '+M(Math.floor(r.n/r.d),r.n%r.d,r.d)+T(' tasses',' cups'):'']}}
  if(t===1){const X=pick([60,90,120,180,240]);return {q:T(`${name} a ${X} $. ${name} dépense ${F(1,3)} de son argent, puis ${F(1,2)} de ce qui reste. Combien d’argent reste-t-il ?`,`${name} has $${X}. ${name} spends ${F(1,3)} of it, then ${F(1,2)} of what is left. How much money is left?`),a:{k:'num',v:X/3},hint:T('Fais-le en deux étapes. Attention : « ce qui reste » change !','Do it in two steps. Careful: “what is left” changes!'),ex:[`${F(1,3)} ${T('de','of')} ${X} = ${X/3} → ${T('reste','left')} ${X*2/3}`,`${F(1,2)} ${T('de','of')} ${X*2/3} = ${X/3} → ${T('reste','left')} ${X/3} $`]}}
  if(t===2){const p=pick([10,15,20,25,30,40]),P0=pick([40,60,80,120,150]);return {q:T(`Un chandail coûte ${P0} $. Il est en solde à ${pct(p)} de rabais. Quel est le nouveau prix ?`,`A sweater costs $${P0}. It is on sale at ${pct(p)} off. What is the new price?`),a:{k:'num',v:P0*(100-p)/100},hint:T(`Calcule le rabais (${pct(p)} de ${P0}), puis soustrais-le.`,`Find the discount (${pct(p)} of ${P0}), then subtract it.`),ex:[`${pct(p)} ${T('de','of')} ${P0} = ${fmt(P0*p/100)} $`,`${P0} − ${fmt(P0*p/100)} = ${fmt(P0*(100-p)/100)} $`]}}
  const d=pick([3,4,5,6]),L0=d*R(2,6);const n=R(1,d-1);return {q:T(`Une planche de ${L0} m est coupée en morceaux de ${F(1,d)} m. Combien de morceaux obtient-on ?`,`A ${L0} m board is cut into pieces ${F(1,d)} m long. How many pieces are there?`),a:{k:'num',v:L0*d},hint:T(`Combien de ${F(1,d)} dans ${L0} ? C’est une division.`,`How many ${F(1,d)} are in ${L0}? It is a division.`),ex:[`${L0} ÷ ${F(1,d)} = ${L0} × ${d} = ${L0*d}`]}};
// ---------- Sec 1 : other ----------
G.s1_int=lv=>{const s=()=>R(1,lv===1?20:12)*(Math.random()<.5?-1:1);const a=s(),b=s();let op=lv===1?pick(['+','−']):lv===2?pick(['×','÷']):pick(['+','−','×']);let A=a,B=b;if(op==='÷'){A=a*b}
  const v=op==='+'?A+B:op==='−'?A-B:op==='×'?A*B:A/B;
  if(lv===3){const c=s();const v2=v+c;return {q:`${PI(A)} ${op} ${PI(B)} + ${PI(c)} = ?`,a:{k:'num',v:v2,neg:true},hint:T('Fais les × avant les + et −.','Do × before + and −.'),ex:[`${PI(A)} ${op} ${PI(B)} = ${fmt(v)}`,`${fmt(v)} + ${PI(c)} = ${fmt(v2)}`]}}
  const rule=op==='×'||op==='÷'?T('Signes pareils → résultat positif ; signes différents → négatif.','Same signs → positive; different signs → negative.'):op==='−'?T('Soustraire, c’est additionner l’opposé.','Subtracting is adding the opposite.'):T('Sur une droite numérique : + positif → à droite, + négatif → à gauche.','On a number line: adding a positive moves right, a negative moves left.');
  return {q:`${PI(A)} ${op} ${PI(B)} = ?`,a:{k:'num',v,neg:true},hint:rule,ex:[rule,op==='−'?`${PI(A)} − ${PI(B)} = ${PI(A)} + ${PI(-B)} = ${fmt(v)}`:`= ${fmt(v)}`]}};
G.s1_prio=lv=>{const a=R(2,9),b=R(2,9),c=R(2,9),d=R(1,9);const forms=[
  [`${a} + ${b} × ${c}`,a+b*c,[`${b} × ${c} = ${b*c}`,`${a} + ${b*c} = ${a+b*c}`]],
  [`(${a} + ${b}) × ${c}`,(a+b)*c,[`${a} + ${b} = ${a+b}`,`${a+b} × ${c} = ${(a+b)*c}`]],
  [`${a*c} ÷ ${c} − ${d}`,a-d,[`${a*c} ÷ ${c} = ${a}`,`${a} − ${d} = ${a-d}`]],
  [`${a}<sup>2</sup> − ${b} × ${c}`,a*a-b*c,[`${a}<sup>2</sup> = ${a*a}`,`${b} × ${c} = ${b*c}`,`${a*a} − ${b*c} = ${a*a-b*c}`]],
  [`${d} + (${a} − ${b})<sup>2</sup> × 2`,d+(a-b)**2*2,[`${a} − ${b} = ${a-b}`,`(${a-b})<sup>2</sup> = ${(a-b)**2}`,`${(a-b)**2} × 2 = ${(a-b)**2*2}`,`${d} + ${(a-b)**2*2} = ${d+(a-b)**2*2}`]]];
  const f=forms[R(0,lv===1?1:lv===2?2:4)];
  return {q:`${f[0]} = ?`,a:{k:'num',v:f[1],neg:true},hint:T('Ordre : parenthèses → exposants → × et ÷ (de gauche à droite) → + et − (de gauche à droite).','Order: brackets → exponents → × and ÷ (left to right) → + and − (left to right).'),ex:f[2]}};
G.s1_pow=lv=>{const t=R(0,lv===1?1:3);
  if(t===0){const b=R(2,lv===1?12:15);return {q:`${b}<sup>2</sup> = ?`,a:{k:'num',v:b*b},hint:T('Un nombre au carré, c’est ce nombre multiplié par lui-même.','A number squared is the number times itself.'),ex:[`${b} × ${b} = ${b*b}`]}}
  if(t===1){const b=R(2,lv===1?10:15);return {q:`√${b*b} = ?`,a:{k:'num',v:b},hint:T(`Quel nombre multiplié par lui-même donne ${b*b} ?`,`Which number times itself gives ${b*b}?`),ex:[`${b} × ${b} = ${b*b} → √${b*b} = ${b}`]}}
  if(t===2){const b=R(2,5),e=R(3,lv===3?5:4);return {q:`${b}<sup>${e}</sup> = ?`,a:{k:'num',v:b**e},hint:T(`Multiplie ${b} par lui-même ${e} fois.`,`Multiply ${b} by itself ${e} times.`),ex:[Array(e).fill(b).join(' × ')+' = '+fmt(b**e)]}}
  const e=R(2,6);return {q:`10<sup>${e}</sup> = ?`,a:{k:'num',v:10**e},hint:T('Le nombre de zéros = l’exposant.','The number of zeros = the exponent.'),ex:[`1 ${T('suivi de','followed by')} ${e} ${T('zéros','zeros')} = ${fmt(10**e)}`]}};
G.s1_alg=lv=>{const t=R(0,lv===1?0:lv===2?1:2);const a=R(2,9),b=R(1,12),x=lv===3?R(-6,6)||2:R(1,10);
  if(t===0)return {q:T(`Évalue l’expression ${a}x + ${b} si x = ${x}.`,`Evaluate ${a}x + ${b} when x = ${x}.`),a:{k:'num',v:a*x+b,neg:true},hint:T(`Remplace x par ${x}. Rappel : ${a}x veut dire ${a} × x.`,`Replace x with ${x}. Remember: ${a}x means ${a} × x.`),ex:[`${a} × ${PI(x)} + ${b}`,`= ${fmt(a*x)} + ${b} = ${fmt(a*x+b)}`]};
  if(t===1){const c=R(2,9),d=R(1,Math.min(a+c-1,9));return {q:T(`Réduis l’expression : ${a}x + ${c}x − ${d}x. Quel est le coefficient de x ?`,`Simplify: ${a}x + ${c}x − ${d}x. What is the coefficient of x?`),a:{k:'num',v:a+c-d,neg:true},hint:T('Ce sont des termes semblables : additionne et soustrais les coefficients.','These are like terms: add and subtract the coefficients.'),ex:[`${a} + ${c} − ${d} = ${a+c-d}`,`→ ${a+c-d}x`]}}
  return {q:T(`Évalue ${a}(x − ${b}) si x = ${x}.`,`Evaluate ${a}(x − ${b}) when x = ${x}.`),a:{k:'num',v:a*(x-b),neg:true},hint:T('Les parenthèses d’abord.','Brackets first.'),ex:[`${PI(x)} − ${b} = ${fmt(x-b)}`,`${a} × ${PI(x-b)} = ${fmt(a*(x-b))}`]}};
G.s1_seq=lv=>{const r=R(2,lv===1?6:9)*(lv===3&&Math.random()<.4?-1:1),s=R(1,20);const terms=[0,1,2,3].map(i=>s+i*r);const t=lv===1?0:R(0,2);
  if(t===0)return {q:T('Quel est le terme suivant ?','What is the next term?')+` ${terms.join(' ; ')} ; ?`,a:{k:'num',v:s+4*r,neg:true},hint:T('Quelle est la différence entre deux termes qui se suivent ?','What is the difference between two neighbouring terms?'),ex:[T(`On ajoute ${fmt(r)} à chaque fois.`,`Add ${fmt(r)} each time.`),`${fmt(terms[3])} + ${PI(r)} = ${fmt(s+4*r)}`]};
  if(t===1){const n=R(10,30),a=r,b=s-r;return {q:T(`La règle d’une suite est t = ${a}n ${b<0?'−':'+'} ${Math.abs(b)}. Quel est le terme de rang ${n} ?`,`The rule of a sequence is t = ${a}n ${b<0?'−':'+'} ${Math.abs(b)}. What is term number ${n}?`),a:{k:'num',v:a*n+b,neg:true},hint:T(`Remplace n par ${n}.`,`Replace n with ${n}.`),ex:[`${a} × ${n} ${b<0?'−':'+'} ${Math.abs(b)} = ${fmt(a*n+b)}`]}}
  const n=R(10,20);return {q:T(`Voici une suite : ${terms.join(' ; ')} … Quel est le terme de rang ${n} ?`,`Here is a sequence: ${terms.join(', ')} … What is term number ${n}?`),a:{k:'num',v:s+(n-1)*r,neg:true},hint:T(`Trouve la règle : t = ${fmt(r)}n + ?`,`Find the rule: t = ${fmt(r)}n + ?`),ex:[T(`Écart : ${fmt(r)} → règle t = ${fmt(r)}n ${s-r<0?'−':'+'} ${Math.abs(s-r)}`,`Difference: ${fmt(r)} → rule t = ${fmt(r)}n ${s-r<0?'−':'+'} ${Math.abs(s-r)}`),`${fmt(r)} × ${n} ${s-r<0?'−':'+'} ${Math.abs(s-r)} = ${fmt(s+(n-1)*r)}`]}};
G.s1_ang=lv=>{const t=R(0,lv===1?1:lv===2?3:4);
  if(t===0){const a=R(10,80);return {q:T(`Deux angles sont complémentaires. L’un mesure ${a}°. Combien mesure l’autre ?`,`Two angles are complementary. One measures ${a}°. What is the other?`),a:{k:'num',v:90-a},hint:T('Complémentaires : la somme fait 90°.','Complementary: they add up to 90°.'),ex:[`90° − ${a}° = ${90-a}°`]}}
  if(t===1){const a=R(20,160);return {q:T(`Deux angles sont supplémentaires. L’un mesure ${a}°. Combien mesure l’autre ?`,`Two angles are supplementary. One measures ${a}°. What is the other?`),a:{k:'num',v:180-a},hint:T('Supplémentaires : la somme fait 180°.','Supplementary: they add up to 180°.'),ex:[`180° − ${a}° = ${180-a}°`]}}
  if(t===2){const a=R(30,80),b=R(30,90);return {q:T(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`,`In a triangle, two angles measure ${a}° and ${b}°. What is the third?`),a:{k:'num',v:180-a-b},hint:T('La somme des angles d’un triangle est 180°.','The angles of a triangle add up to 180°.'),ex:[`180° − ${a}° − ${b}° = ${180-a-b}°`]}}
  if(t===3){const a=R(25,155);return {q:T(`Deux droites se coupent. Un angle mesure ${a}°. Combien mesure l’angle opposé par le sommet ?`,`Two lines cross. One angle measures ${a}°. What is the vertically opposite angle?`),a:{k:'num',v:a},hint:T('Les angles opposés par le sommet sont égaux.','Vertically opposite angles are equal.'),ex:[T(`Opposés par le sommet → égaux : ${a}°`,`Vertically opposite → equal: ${a}°`)]}}
  const a=R(60,120),b=R(60,120),c=R(60,110);return {q:T(`Un quadrilatère a trois angles de ${a}°, ${b}° et ${c}°. Combien mesure le quatrième ?`,`A quadrilateral has three angles of ${a}°, ${b}° and ${c}°. What is the fourth?`),a:{k:'num',v:360-a-b-c},hint:T('La somme des angles d’un quadrilatère est 360°.','The angles of a quadrilateral add up to 360°.'),ex:[`360° − ${a}° − ${b}° − ${c}° = ${360-a-b-c}°`]}};
G.s1_area=lv=>{const t=R(0,lv===1?1:lv===2?3:4);const b=R(4,20),h=R(2,14)*2;
  if(t===0)return {q:T(`Un triangle a une base de ${b} cm et une hauteur de ${h} cm. Quelle est son aire (cm²) ?`,`A triangle has a base of ${b} cm and a height of ${h} cm. What is its area (cm²)?`),a:{k:'num',v:b*h/2},hint:T('Aire du triangle = (base × hauteur) ÷ 2','Triangle area = (base × height) ÷ 2'),ex:[`${b} × ${h} = ${b*h}`,`${b*h} ÷ 2 = ${b*h/2} cm²`]};
  if(t===1)return {q:T(`Un parallélogramme a une base de ${b} cm et une hauteur de ${h} cm. Quelle est son aire (cm²) ?`,`A parallelogram has a base of ${b} cm and a height of ${h} cm. What is its area (cm²)?`),a:{k:'num',v:b*h},hint:T('Aire = base × hauteur','Area = base × height'),ex:[`${b} × ${h} = ${b*h} cm²`]};
  if(t===2){const B=b+R(2,10);return {q:T(`Un trapèze a une grande base de ${B} cm, une petite base de ${b} cm et une hauteur de ${h} cm. Quelle est son aire (cm²) ?`,`A trapezoid has bases of ${B} cm and ${b} cm and a height of ${h} cm. What is its area (cm²)?`),a:{k:'num',v:(B+b)*h/2},hint:T('Aire = (grande base + petite base) × hauteur ÷ 2','Area = (big base + small base) × height ÷ 2'),ex:[`${B} + ${b} = ${B+b}`,`${B+b} × ${h} ÷ 2 = ${(B+b)*h/2} cm²`]}}
  if(t===3){const D=R(3,15)*2,d=R(2,12);return {q:T(`Un losange a une grande diagonale de ${D} cm et une petite diagonale de ${d} cm. Quelle est son aire (cm²) ?`,`A rhombus has diagonals of ${D} cm and ${d} cm. What is its area (cm²)?`),a:{k:'num',v:D*d/2},hint:T('Aire = (grande diagonale × petite diagonale) ÷ 2','Area = (diagonal × diagonal) ÷ 2'),ex:[`${D} × ${d} ÷ 2 = ${D*d/2} cm²`]}}
  const n=pick([5,6,8]),c=R(3,12),ap=R(2,10)*2;return {q:T(`Un polygone régulier à ${n} côtés a des côtés de ${c} cm et un apothème de ${ap} cm. Quelle est son aire (cm²) ?`,`A regular polygon with ${n} sides has ${c} cm sides and an apothem of ${ap} cm. What is its area (cm²)?`),a:{k:'num',v:n*c*ap/2},hint:T('Aire = (périmètre × apothème) ÷ 2','Area = (perimeter × apothem) ÷ 2'),ex:[T(`Périmètre : ${n} × ${c} = ${n*c} cm`,`Perimeter: ${n} × ${c} = ${n*c} cm`),`${n*c} × ${ap} ÷ 2 = ${n*c*ap/2} cm²`]}};
G.s1_ratio=lv=>{const t=R(0,lv===1?0:2);
  if(t===0){const a=R(1,9),b=R(1,9),k=R(2,8);return {q:T(`Complète le rapport équivalent : ${a} : ${b} = ${a*k} : ?`,`Complete the equivalent ratio: ${a} : ${b} = ${a*k} : ?`),a:{k:'num',v:b*k},hint:T(`${a} × ? = ${a*k}`,`${a} × ? = ${a*k}`),ex:[`${a} × ${k} = ${a*k}`,`${b} × ${k} = ${b*k}`]}}
  if(t===1){const n=R(3,8),u=R(2,9)*25/100;const tot=Math.round(n*u*100)/100;return {q:T(`${n} cahiers coûtent ${fmt(tot)} $. Combien coûte 1 cahier ?`,`${n} notebooks cost $${fmt(tot)}. How much does 1 notebook cost?`),a:{k:'num',v:u},hint:T('Taux unitaire : divise le prix par le nombre d’articles.','Unit rate: divide the price by the number of items.'),ex:[`${fmt(tot)} ÷ ${n} = ${fmt(u)} $`]}}
  const v=R(4,12)*10,h=R(2,5);return {q:T(`Une voiture roule à ${v} km/h. Quelle distance parcourt-elle en ${h} heures (km) ?`,`A car travels at ${v} km/h. How far does it go in ${h} hours (km)?`),a:{k:'num',v:v*h},hint:T('Distance = vitesse × temps','Distance = speed × time'),ex:[`${v} × ${h} = ${v*h} km`]}};
G.s1_prob=lv=>{const t=R(0,lv===1?1:2);
  if(t===0){const ev=pick([[T('un nombre pair','an even number'),[2,4,6]],[T('un nombre plus grand que 4','a number greater than 4'),[5,6]],[T('un 6','a 6'),[6]],[T('un nombre premier','a prime number'),[2,3,5]],[T('un multiple de 3','a multiple of 3'),[3,6]]]);const n=ev[1].length;
    return {q:T(`On lance un dé à 6 faces. Quelle est la probabilité d’obtenir ${ev[0]} ?`,`You roll a 6-sided die. What is the probability of getting ${ev[0]}?`),a:fracAns(n,6),hint:T('Probabilité = cas favorables ÷ cas possibles','Probability = favourable outcomes ÷ possible outcomes'),ex:[T(`Cas favorables : ${ev[1].join(', ')} → ${n}`,`Favourable outcomes: ${ev[1].join(', ')} → ${n}`),T('Cas possibles : 6','Possible outcomes: 6'),T('Probabilité : ','Probability: ')+F(n,6)+(gcd(n,6)>1?' = '+FF(...simp(n,6)):'')]}}
  if(t===1){const r=R(1,8),b=R(1,8),g=R(1,6);const tot=r+b+g;return {q:T(`Un sac contient ${r} billes rouges, ${b} bleues et ${g} vertes. Quelle est la probabilité de tirer une bille bleue ?`,`A bag has ${r} red, ${b} blue and ${g} green marbles. What is the probability of drawing a blue one?`),a:fracAns(b,tot),hint:T('Combien de billes en tout ?','How many marbles in total?'),ex:[`${r} + ${b} + ${g} = ${tot}`,T('Probabilité : ','Probability: ')+F(b,tot)]}}
  const k=pick([[T('deux piles','two tails'),1],[T('une face et une pile (dans n’importe quel ordre)','one heads and one tails (any order)'),2],[T('au moins une face','at least one heads'),3]]);return {q:T(`On lance deux pièces de monnaie. Quelle est la probabilité d’obtenir ${k[0]} ?`,`You flip two coins. What is the probability of getting ${k[0]}?`),a:fracAns(k[1],4),hint:T('Fais un arbre : FF, FP, PF, PP.','Draw a tree: HH, HT, TH, TT.'),ex:[T('Résultats possibles : FF, FP, PF, PP (4)','Possible outcomes: HH, HT, TH, TT (4)'),T(`Cas favorables : ${k[1]}`,`Favourable: ${k[1]}`),F(k[1],4)]}};

/* ============ extra drawings ============ */
const numLine=(pts,lo=-10,hi=10)=>{const w=340,pad=14,sx=v=>pad+(v-lo)/(hi-lo)*(w-2*pad);let t='';for(let v=lo;v<=hi;v++)t+=`<line x1="${sx(v)}" y1="${v%5?24:20}" x2="${sx(v)}" y2="${v%5?36:40}" stroke="currentColor" stroke-width="${v===0?3:1.5}"/>`+(v%5===0?`<text x="${sx(v)}" y="56" text-anchor="middle" font-size="12" fill="currentColor">${v<0?'−'+(-v):v}</text>`:'');
  return `<svg viewBox="0 0 ${w} 62" width="${w}" height="62"><line x1="${pad}" y1="30" x2="${w-pad}" y2="30" stroke="currentColor" stroke-width="2"/>${t}${pts.map((p,i)=>`<circle cx="${sx(p)}" cy="30" r="7" fill="${i?'var(--k)':'var(--frac)'}"/>`).join('')}</svg>`};
const gridSvg=(x,y,lo,hi)=>{const n=hi-lo,c=26,W=n*c+40,o=20,px=v=>o+(v-lo)*c,py=v=>o+(hi-v)*c;let g='';
  for(let v=lo;v<=hi;v++){g+=`<line x1="${px(v)}" y1="${py(lo)}" x2="${px(v)}" y2="${py(hi)}" stroke="currentColor" stroke-opacity="${v===0?1:.18}" stroke-width="${v===0?2.5:1}"/><line x1="${px(lo)}" y1="${py(v)}" x2="${px(hi)}" y2="${py(v)}" stroke="currentColor" stroke-opacity="${v===0?1:.18}" stroke-width="${v===0?2.5:1}"/>`;
   if(v&&v%1===0)g+=`<text x="${px(v)}" y="${py(0)+14}" font-size="10" text-anchor="middle" fill="currentColor">${v<0?'−'+(-v):v}</text><text x="${px(0)-5}" y="${py(v)+4}" font-size="10" text-anchor="end" fill="currentColor">${v<0?'−'+(-v):v}</text>`}
  return `<svg viewBox="0 0 ${W} ${W}" width="${Math.min(W,300)}" height="${Math.min(W,300)}">${g}<circle cx="${px(x)}" cy="${py(y)}" r="7" fill="var(--k)"/><text x="${px(x)+9}" y="${py(y)-9}" font-weight="800" fill="currentColor">A</text></svg>`};
const XY=(x,y)=>`(${fmt(x)}${L==='fr'?' ; ':', '}${fmt(y)})`;

/* ============ extra math generators ============ */
G.g5_int=lv=>{const t=R(0,lv===1?1:2);
  if(t===0){let a=R(-9,9),b=R(-9,9);while(a===b)b=R(-9,9);const i=a<b?0:1;return {q:T('Quel symbole va dans la case ?','Which symbol goes in the box?')+` ${fmt(a)} ☐ ${fmt(b)}`,vis:numLine([a,b]),a:{k:'mc',opts:['&lt;','&gt;'],i},
    hint:T('Sur la droite numérique, le plus petit nombre est toujours à gauche.','On the number line, the smaller number is always on the left.'),ex:[T(`${fmt(a)} est à ${a<b?'gauche':'droite'} de ${fmt(b)}.`,`${fmt(a)} is to the ${a<b?'left':'right'} of ${fmt(b)}.`),`${fmt(a)} ${a<b?'&lt;':'&gt;'} ${fmt(b)}`]}}
  if(t===1){const s=R(-10,6),c=R(2,12)*(Math.random()<.5?1:-1),e=s+c;return {q:T(`Le matin, il fait ${fmt(s)} °C. La température ${c>0?'monte':'descend'} de ${Math.abs(c)} degrés. Quelle température fait-il maintenant ?`,`In the morning it is ${fmt(s)} °C. The temperature ${c>0?'rises':'drops'} by ${Math.abs(c)} degrees. What is the temperature now?`),vis:numLine([s,e],-20,20),a:{k:'num',v:e,neg:true},
    hint:T('Imagine un thermomètre : monter, c’est aller vers le haut (+) ; descendre, vers le bas (−).','Picture a thermometer: rising means going up (+), dropping means going down (−).'),ex:[`${fmt(s)} ${c>0?'+':'−'} ${Math.abs(c)} = ${fmt(e)} °C`]}}
  const a=R(-15,-1),b=R(1,15);return {q:T(`Quel est l’écart entre ${fmt(a)} et ${b} ?`,`What is the distance between ${fmt(a)} and ${b}?`),vis:numLine([a,b],-15,15),a:{k:'num',v:b-a},
    hint:T(`Compte de ${fmt(a)} jusqu’à 0, puis de 0 jusqu’à ${b}.`,`Count from ${fmt(a)} up to 0, then from 0 up to ${b}.`),ex:[T(`De ${fmt(a)} à 0 : ${-a}. De 0 à ${b} : ${b}.`,`From ${fmt(a)} to 0: ${-a}. From 0 to ${b}: ${b}.`),`${-a} + ${b} = ${b-a}`]}};
G.g5_cart=lv=>{const lo=lv===1?0:-5;let x=R(lv===1?1:-5,5),y=R(lv===1?1:-5,5);if(!x)x=3;if(!y)y=-2;
  if(lv===3&&Math.random()<.5){const i=x>0&&y>0?0:x<0&&y>0?1:x<0&&y<0?2:3;return {q:T(`Dans quel quadrant se trouve le point ${XY(x,y)} ?`,`Which quadrant is the point ${XY(x,y)} in?`),vis:gridSvg(x,y,-5,5),a:{k:'mc',opts:T(['1<sup>er</sup>','2<sup>e</sup>','3<sup>e</sup>','4<sup>e</sup>'],['1st','2nd','3rd','4th']),i},
    hint:T('1er quadrant : x et y positifs. On tourne ensuite dans le sens contraire des aiguilles d’une montre.','1st quadrant: x and y positive. Then go counter-clockwise.'),ex:[T(`x = ${fmt(x)} est ${x>0?'positif':'négatif'}, y = ${fmt(y)} est ${y>0?'positif':'négatif'}.`,`x = ${fmt(x)} is ${x>0?'positive':'negative'}, y = ${fmt(y)} is ${y>0?'positive':'negative'}.`),T(['→ 1er quadrant','→ 2e quadrant','→ 3e quadrant','→ 4e quadrant'][i],['→ 1st quadrant','→ 2nd quadrant','→ 3rd quadrant','→ 4th quadrant'][i])]}}
  const cand=[[x,y],[y,x],[-x,y],[x,-y],[-x,-y],[x+1,y],[x,y+1],[y+1,x]].filter(([a,b])=>a>=lo&&b>=lo);const uniq=[];for(const c of cand)if(!uniq.some(u=>u[0]===c[0]&&u[1]===c[1]))uniq.push(c);const opts=shuffle(uniq.slice(0,4));
  return {q:T('Quelles sont les coordonnées du point A ?','What are the coordinates of point A?'),vis:gridSvg(x,y,lo,5),a:{k:'mc',opts:opts.map(([a,b])=>XY(a,b)),i:opts.findIndex(([a,b])=>a===x&&b===y)},
   hint:T('On lit d’abord x (horizontal, →), puis y (vertical, ↑).','Read x first (horizontal, →), then y (vertical, ↑).'),ex:[T(`Horizontalement, A est à x = ${fmt(x)}.`,`Horizontally, A is at x = ${fmt(x)}.`),T(`Verticalement, A est à y = ${fmt(y)}.`,`Vertically, A is at y = ${fmt(y)}.`),'A'+XY(x,y)]}};
G.s1_eq=lv=>{const x=lv===3?R(-9,12)||4:R(1,12);
  if(lv===1){if(Math.random()<.5){const b=R(2,20),c=x+b;return {q:T('Résous l’équation :','Solve the equation:')+` x + ${b} = ${c}`,a:{k:'num',v:x},hint:T(`Enlève ${b} des deux côtés.`,`Subtract ${b} from both sides.`),ex:[`x + ${b} − ${b} = ${c} − ${b}`,`x = ${x}`,T(`Vérification : ${x} + ${b} = ${c} ✓`,`Check: ${x} + ${b} = ${c} ✓`)]}}
    const a=R(2,9);return {q:T('Résous l’équation :','Solve the equation:')+` ${a}x = ${a*x}`,a:{k:'num',v:x},hint:T(`Divise les deux côtés par ${a}.`,`Divide both sides by ${a}.`),ex:[`${a}x ÷ ${a} = ${a*x} ÷ ${a}`,`x = ${x}`]}}
  const a=R(2,9),b=R(1,15),neg=lv===3&&Math.random()<.5,c=neg?a*x-b:a*x+b;
  if(lv===3&&Math.random()<.35){const k=R(1,6),cc=a*(x+k);return {q:T('Résous l’équation :','Solve the equation:')+` ${a}(x + ${k}) = ${fmt(cc)}`,a:{k:'num',v:x,neg:true},hint:T(`Divise d’abord par ${a}.`,`Divide by ${a} first.`),ex:[`x + ${k} = ${fmt(cc)} ÷ ${a} = ${fmt(cc/a)}`,`x = ${fmt(cc/a)} − ${k} = ${fmt(x)}`]}}
  return {q:T('Résous l’équation :','Solve the equation:')+` ${a}x ${neg?'−':'+'} ${b} = ${fmt(c)}`,a:{k:'num',v:x,neg:true},hint:T(`Méthode de la balance : enlève d’abord le ${neg?'−':'+'} ${b}, puis divise par ${a}.`,`Balance method: first undo the ${neg?'−':'+'} ${b}, then divide by ${a}.`),
   ex:[`${a}x = ${fmt(c)} ${neg?'+':'−'} ${b} = ${fmt(a*x)}`,`x = ${fmt(a*x)} ÷ ${a} = ${fmt(x)}`,T(`Vérification : ${a} × ${PI(x)} ${neg?'−':'+'} ${b} = ${fmt(c)} ✓`,`Check: ${a} × ${PI(x)} ${neg?'−':'+'} ${b} = ${fmt(c)} ✓`)]}};
G.s1_stat=lv=>{const n=lv===1?5:pick([5,7]);let d;do{d=Array.from({length:n},()=>R(2,lv===3?60:30))}while(lv===1&&d.reduce((s,x)=>s+x,0)%n);const s=[...d].sort((a,b)=>a-b),sum=d.reduce((p,x)=>p+x,0);const t=lv===1?R(0,1):R(0,2);const list=d.join(L==='fr'?' ; ':', ');
  if(t===0)return {q:T(`Quelle est l’étendue de ces données : ${list} ?`,`What is the range of this data: ${list}?`),a:{k:'num',v:s[n-1]-s[0]},hint:T('Étendue = plus grande valeur − plus petite valeur.','Range = greatest value − smallest value.'),ex:[T(`Plus grande : ${s[n-1]}, plus petite : ${s[0]}`,`Greatest: ${s[n-1]}, smallest: ${s[0]}`),`${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}`]};
  if(t===1&&sum%n===0)return {q:T(`Quelle est la moyenne de ces données : ${list} ?`,`What is the mean of this data: ${list}?`),a:{k:'num',v:sum/n},hint:T('Additionne tout, puis divise par le nombre de données.','Add them all, then divide by how many there are.'),ex:[`${d.join(' + ')} = ${sum}`,`${sum} ÷ ${n} = ${sum/n}`]};
  return {q:T(`Quelle est la médiane de ces données : ${list} ?`,`What is the median of this data: ${list}?`),a:{k:'num',v:s[(n-1)/2]},hint:T('Place les données en ordre croissant, puis prends celle du milieu.','Put the data in order, then take the middle value.'),ex:[T('En ordre : ','In order: ')+s.join(L==='fr'?' ; ':', '),T(`Valeur du milieu (${(n+1)/2}<sup>e</sup>) : ${s[(n-1)/2]}`,`Middle value (number ${(n+1)/2}): ${s[(n-1)/2]}`)]}};

/* ============ math curriculum (with terms) ============ */
// [id, fr, en, strand, term]
const TOP={
 g5:[
  ['g5_place','Valeur de position et arrondi','Place value and rounding','a',1],['g5_fid','Lire une fraction','Reading fractions','f',1],['g5_feq','Fractions équivalentes','Equivalent fractions','f',1],['g5_mul','Multiplication','Multiplication','a',1],['g5_geo','Angles et figures','Angles and shapes','g',1],['g5_int','Nombres entiers (positifs et négatifs)','Integers (positive and negative)','a',1],
  ['g5_fsimp','Réduire une fraction','Simplifying fractions','f',2],['g5_fcmp','Comparer des fractions','Comparing fractions','f',2],['g5_dec','Nombres décimaux','Decimals','a',2],['g5_div','Division','Division','a',2],['g5_fact','Facteurs, multiples et nombres premiers','Factors, multiples and primes','a',2],['g5_fof','Fraction d’un nombre','Fraction of a number','f',2],['g5_meas','Périmètre, aire et volume','Perimeter, area and volume','m',2],
  ['g5_fadd','Additionner et soustraire des fractions','Adding and subtracting fractions','f',3],['g5_fdec','Fractions, décimaux et pourcentages','Fractions, decimals and percents','f',3],['g5_fmix','Nombres fractionnaires','Mixed numbers','f',3],['g5_fword','Situations-problèmes avec fractions','Fraction word problems','f',3],['g5_cart','Plan cartésien','Cartesian plane','g',3],['g5_stat','Moyenne et probabilité','Mean and probability','s',3]],
 s1:[
  ['s1_int','Nombres entiers relatifs','Integers','a',1],['s1_prio','Priorité des opérations','Order of operations','a',1],['s1_pow','Exposants et racines carrées','Exponents and square roots','a',1],['s1_fadd','Addition et soustraction de fractions','Adding and subtracting fractions','f',1],['s1_fmul','Multiplication de fractions','Multiplying fractions','f',1],['s1_fdiv','Division de fractions','Dividing fractions','f',1],
  ['s1_fmix','Opérations avec nombres fractionnaires','Operations with mixed numbers','f',2],['s1_fneg','Fractions négatives','Negative fractions','f',2],['s1_fprio','Priorité des opérations avec fractions','Order of operations with fractions','f',2],['s1_alg','Expressions algébriques','Algebraic expressions','l',2],['s1_seq','Suites et régularités','Sequences and patterns','l',2],['s1_ang','Relations entre les angles','Angle relationships','g',2],
  ['s1_fpct','Fractions, décimaux et pourcentages','Fractions, decimals and percents','f',3],['s1_fword','Situations-problèmes avec fractions','Fraction word problems','f',3],['s1_ratio','Rapports et taux','Ratios and rates','a',3],['s1_eq','Équations','Equations','l',3],['s1_area','Aires de figures planes','Area of plane figures','g',3],['s1_prob','Probabilités','Probability','s',3],['s1_stat','Statistique','Statistics','s',3]]};
const STRAND={f:['Fractions','Fractions'],a:['Arithmétique','Arithmetic'],l:['Algèbre','Algebra'],g:['Géométrie','Geometry'],m:['Mesure','Measurement'],s:['Statistique et probabilité','Statistics and probability']};
/* ============ art: buddies, scenes, subject pictures, fx ============ */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
let _uid=0;
const PETS=['bird','fox','owl','beaver'];
const PETN={bird:['Rossignol','Nightingale'],fox:['Renard','Fox'],owl:['Hibou','Owl'],beaver:['Castor','Beaver']};
const PCOLS=['#f0600f','#1f6feb','#d6246e','#0e8f6e','#6d4aff','#b7791f'];
function pet(type,c,mood='happy',cls=''){
 const id='p'+(++_uid),d=mix(c,'#000000',.3),l=mix(c,'#ffffff',.62),dk='#2a1f3d',ch=mood==='cheer';
 let back='',front='',face='';
 const eyes=ch?`<path d="M37 61q9-11 18 0M65 61q9-11 18 0" fill="none" stroke="${dk}" stroke-width="4.5" stroke-linecap="round"/>`
  :`<circle cx="46" cy="60" r="11" fill="#fff"/><circle cx="74" cy="60" r="11" fill="#fff"/><circle cx="${mood==='think'?43:48}" cy="${mood==='think'?56:61}" r="6.5" fill="${dk}"/><circle cx="${mood==='think'?71:76}" cy="${mood==='think'?56:61}" r="6.5" fill="${dk}"/><circle cx="${mood==='think'?45:50}" cy="${mood==='think'?54:59}" r="2.3" fill="#fff"/><circle cx="${mood==='think'?73:78}" cy="${mood==='think'?54:59}" r="2.3" fill="#fff"/>`;
 const cheeks=`<ellipse cx="34" cy="75" rx="7" ry="4.5" fill="#ff7aa2" opacity=".55"/><ellipse cx="86" cy="75" rx="7" ry="4.5" fill="#ff7aa2" opacity=".55"/>`;
 const mouth=ch?`<path d="M50 76q10 14 20 0z" fill="#7a1f3a"/><path d="M55 82q5 4 10 0" fill="#ff8fa8"/>`:mood==='think'?`<path d="M54 80h12" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>`:`<path d="M52 77q8 8 16 0" fill="none" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>`;
 const arms=ch?`<path d="M20 70q-12-14-8-30" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M100 70q12-14 8-30" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/>`
  :`<path d="M18 78q-6 12 2 22" stroke="${d}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M102 78q6 12-2 22" stroke="${d}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
 if(type==='bird'){back=`<path d="M52 24q-6-16 4-20q2 10 6 16q4-12 14-12q-4 10-10 18z" fill="${d}"/>`;
  face=ch?`<path d="M53 70l7 9 7-9z" fill="#ffb020"/><path d="M54 80l6 5 6-5z" fill="#e08a00"/>`:`<path d="M52 71l8 10 8-10z" fill="#ffb020"/>`;}
 if(type==='fox'){back=`<path d="M104 104q26-6 18-40q-14 8-22 34z" fill="${c}"/><path d="M118 70q4 8 4 0q-2-8-6-8z" fill="#fff"/><path d="M26 44L22 8l30 20z" fill="${c}"/><path d="M94 44l4-36-30 20z" fill="${c}"/><path d="M29 36l-2-18 14 10z" fill="${l}"/><path d="M91 36l2-18-14 10z" fill="${l}"/>`;
  face=`<ellipse cx="60" cy="78" rx="18" ry="12" fill="#fff" opacity=".9"/><ellipse cx="60" cy="71" rx="5" ry="3.6" fill="${dk}"/>`;}
 if(type==='owl'){back=`<path d="M30 40l-8-24 22 14z" fill="${d}"/><path d="M90 40l8-24-22 14z" fill="${d}"/>`;
  face=`<path d="M55 70l5 9 5-9z" fill="#ffb020"/>`;}
 if(type==='beaver'){back=`<ellipse cx="102" cy="108" rx="22" ry="10" fill="${d}" transform="rotate(-20 102 108)"/><path d="M88 104l26-8M92 112l26-8" stroke="${mix(c,'#000000',.5)}" stroke-width="2"/><circle cx="30" cy="34" r="10" fill="${d}"/><circle cx="90" cy="34" r="10" fill="${d}"/>`;
  face=`<ellipse cx="60" cy="72" rx="8" ry="5" fill="${dk}"/>${ch?'':`<rect x="54" y="82" width="12" height="9" rx="2" fill="#fff" stroke="${dk}" stroke-width="1.5"/><path d="M60 82v9" stroke="${dk}" stroke-width="1.5"/>`}`;}
 const owlEyes=type==='owl'?`<circle cx="46" cy="60" r="16" fill="${l}"/><circle cx="74" cy="60" r="16" fill="${l}"/>`:'';
 const belly=type==='owl'?`<ellipse cx="60" cy="96" rx="24" ry="20" fill="${l}"/><path d="M48 92q4 4 8 0M64 92q4 4 8 0M56 102q4 4 8 0" fill="none" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/>`:`<ellipse cx="60" cy="96" rx="24" ry="20" fill="${l}"/>`;
 return `<svg class="pet ${cls}" viewBox="-6 0 136 132" aria-hidden="true"><defs><clipPath id="${id}"><path d="M60 22c28 0 46 22 46 54s-20 44-46 44-46-12-46-44 18-54 46-54z"/></clipPath></defs>
 <ellipse cx="60" cy="124" rx="36" ry="6" fill="#000" opacity=".16"/>${back}
 <ellipse cx="45" cy="119" rx="11" ry="6" fill="${d}"/><ellipse cx="75" cy="119" rx="11" ry="6" fill="${d}"/>
 <path d="M60 22c28 0 46 22 46 54s-20 44-46 44-46-12-46-44 18-54 46-54z" fill="${c}"/>
 <g clip-path="url(#${id})"><ellipse cx="104" cy="84" rx="26" ry="50" fill="${d}" opacity=".45"/><ellipse cx="34" cy="38" rx="16" ry="9" fill="#fff" opacity=".28" transform="rotate(-30 34 38)"/>${belly}</g>
 ${arms}${owlEyes}${eyes}${cheeks}${type==='bird'||type==='owl'?'':mouth}${face}</svg>`}

/* landscape: hills, river, pines and maples; sky follows the theme */
function scene(){const tr=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="22" fill="#6b4226"/><path d="M0-58L-20-6h40z" fill="${c}"/><path d="M0-58L0-6h20z" fill="#000" opacity=".15"/><path d="M0-40L-24 6h48z" fill="${c}"/><path d="M0-40L0 6h24z" fill="#000" opacity=".15"/></g>`;
 const mp=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-10" width="8" height="34" fill="#6b4226"/><circle cx="0" cy="-30" r="26" fill="${c}"/><circle cx="-18" cy="-14" r="18" fill="${c}"/><circle cx="18" cy="-14" r="18" fill="${c}"/><circle cx="10" cy="-24" r="20" fill="#000" opacity=".12"/><circle cx="-10" cy="-38" r="8" fill="#fff" opacity=".22"/></g>`;
 return `<svg class="scene" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient><linearGradient id="rivG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fb4f0"/><stop offset="1" stop-color="#1f7fd0"/></linearGradient></defs>
 <rect width="1200" height="340" fill="url(#skyG)"/>
 <g class="sun"><circle cx="1010" cy="80" r="70" fill="var(--sun)" opacity=".25"/><circle cx="1010" cy="80" r="44" fill="var(--sun)"/></g>
 <g fill="#fff" opacity=".85" class="cloud"><ellipse cx="200" cy="70" rx="60" ry="20"/><ellipse cx="240" cy="56" rx="38" ry="24"/><ellipse cx="170" cy="60" rx="30" ry="18"/></g>
 <g fill="#fff" opacity=".7" class="cloud c2"><ellipse cx="700" cy="50" rx="50" ry="16"/><ellipse cx="730" cy="40" rx="30" ry="18"/></g>
 <path d="M0 210q150-90 320-40t330-30 300 10 250-20v220H0z" fill="var(--hill1)"/>
 <path d="M0 250q200-70 420-20t380-10 400 0v120H0z" fill="var(--hill2)"/>
 <path d="M520 340q60-60 180-70t320-10 180 10v70z" fill="url(#rivG)" opacity=".9"/>
 <path d="M0 290q250-40 520-10t680-20v80H0z" fill="var(--hill3)"/>
 ${tr(90,230,1.1,'#1f7a4a')}${tr(140,244,.85,'#26915a')}${tr(1110,226,1.2,'#1f7a4a')}${tr(1160,250,.9,'#26915a')}
 ${mp(330,262,1,'#e8501c')}${mp(395,276,.75,'#f59e0b')}${mp(860,256,.95,'#d92d20')}${mp(930,276,.7,'#f08a1c')}
 </svg>`}

/* subject pictures, white shapes on the subject colour */
const SART={
 math:`<circle cx="44" cy="52" r="30" fill="#fff" opacity=".95"/><path d="M44 52V22a30 30 0 0 1 30 30z" fill="#ffd23f"/><path d="M44 52h30a30 30 0 0 1-30 30z" fill="#ffd23f" opacity=".7"/><text x="112" y="44" font-family="Baloo 2" font-weight="800" font-size="34" fill="#fff">÷</text><text x="128" y="86" font-family="Baloo 2" font-weight="800" font-size="30" fill="#fff" opacity=".85">+</text><path d="M96 92l14-26 14 26z" fill="#fff" opacity=".6"/>`,
 fr:`<path d="M20 30q30-10 60 4v56q-30-12-60-4z" fill="#fff"/><path d="M140 30q-30-10-60 4v56q30-12 60-4z" fill="#fff" opacity=".85"/><text x="32" y="70" font-family="Baloo 2" font-weight="800" font-size="26" fill="#2563eb">Aa</text><path d="M118 14q20 10 8 40l-14 20 2-24q6-24 4-36z" fill="#ffd23f"/><path d="M98 50h26M98 62h20" stroke="#2563eb" stroke-width="3" opacity=".5"/>`,
 en:`<rect x="14" y="18" width="78" height="44" rx="16" fill="#fff"/><path d="M34 60l-6 18 20-16z" fill="#fff"/><text x="53" y="49" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="#dc2626">Hi!</text><rect x="80" y="50" width="72" height="38" rx="14" fill="#ffd23f"/><path d="M134 86l6 14-18-12z" fill="#ffd23f"/><text x="116" y="76" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="20" fill="#7a1a1a">Hello</text>`,
 sci:`<path d="M44 14h20M48 14v28l-22 40a6 6 0 0 0 5 9h46a6 6 0 0 0 5-9l-22-40V14" fill="#fff"/><path d="M34 70h40l8 14a4 4 0 0 1-3 6H29a4 4 0 0 1-3-6z" fill="#7cf0a8"/><circle cx="50" cy="62" r="4" fill="#fff"/><circle cx="62" cy="54" r="3" fill="#fff"/><circle cx="124" cy="48" r="22" fill="#ffd23f"/><ellipse cx="124" cy="48" rx="38" ry="10" fill="none" stroke="#fff" stroke-width="4" transform="rotate(-18 124 48)"/>`,
 soc:`<circle cx="60" cy="52" r="34" fill="#7cc8ff"/><path d="M38 34q10-6 16 4t14 0 8 18-12 10-6 14-14-4-4-16-10-8z" fill="#7cf0a8"/><circle cx="60" cy="52" r="34" fill="none" stroke="#fff" stroke-width="4"/><path d="M124 22a14 14 0 0 1 14 14c0 12-14 28-14 28s-14-16-14-28a14 14 0 0 1 14-14z" fill="#fff"/><circle cx="124" cy="36" r="5" fill="#b45309"/><path d="M104 84h44" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>`,
 ccq:`<circle cx="40" cy="38" r="12" fill="#fff"/><circle cx="80" cy="32" r="13" fill="#ffd23f"/><circle cx="120" cy="38" r="12" fill="#fff"/><path d="M22 90q2-30 18-30t18 30z" fill="#fff"/><path d="M60 90q2-34 20-34t20 34z" fill="#ffd23f"/><path d="M102 90q2-30 18-30t18 30z" fill="#fff"/><path d="M56 70h8M96 70h8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`};
const sart=id=>`<svg class="sart" viewBox="0 0 160 100" aria-hidden="true">${SART[id]||''}</svg>`;

/* levels: maple ranks */
const RANKS=[['Graine','Seed'],['Pousse','Sprout'],['Arbuste','Sapling'],['Érable','Maple'],['Grand érable','Great maple'],['Forêt légendaire','Legendary forest']];
function lvInfo(pts){let n=1;while(25*(n+1)*n<=pts)n++;const a=25*n*(n-1),b=25*(n+1)*n;return {n,pc:(pts-a)/(b-a)*100,need:b-pts,rank:T(...RANKS[Math.min(5,Math.floor((n-1)/3))])}}
const leaf=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2l4 8 6-3-1 9 7-2-4 7 5 3-9 4 1 5-8-3v10h-2V30l-8 3 1-5-9-4 5-3-4-7 7 2-1-9 6 3z" fill="currentColor"/></svg>`;
const ring=(p,col,size=64,inner='')=>{const r=26,c=2*Math.PI*r;return `<span class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--track)" stroke-width="8"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c*Math.min(1,p/100)} ${c}" transform="rotate(-90 32 32)"/></svg><b>${inner}</b></span>`};

/* fx: confetti and sounds */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n=90){if(calm())return;const box=document.createElement('div');box.className='confetti';const cols=['#ff5a5f','#ffd23f','#3ec1ff','#4ade80','#ff8a00','#a78bfa','#ff7aa2'];
 box.innerHTML=Array.from({length:n},()=>`<i style="left:${Math.random()*100}%;background:${cols[Math.floor(Math.random()*cols.length)]};--d:${(Math.random()*80-40).toFixed(0)}px;animation-duration:${(1.6+Math.random()*1.6).toFixed(2)}s;animation-delay:${(Math.random()*.4).toFixed(2)}s;width:${6+Math.floor(Math.random()*7)}px;border-radius:${Math.random()<.4?'50%':'2px'}"></i>`).join('');
 document.body.appendChild(box);setTimeout(()=>box.remove(),3800)}
let actx=null;
function tone(fr,step=.11,type='sine',vol=.09){if(!S||S.sound===false)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t0=actx.currentTime;fr.forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;const t=t0+i*step;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+step*1.8);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+step*2)})}catch(e){}}
const sfx={ok:()=>tone([660,990]),bad:()=>tone([300,220],.14,'triangle',.07),win:()=>tone([523,659,784,1047,1319],.1),lvl:()=>tone([392,523,659,784,1047,1319],.09,'square',.05),tap:()=>tone([880],.05,'sine',.04)};
/* ============ lessons ============ */
const LES={
g5_fid:[`<p>Une fraction décrit des <b>parts égales</b> d’un tout.</p><div class="box">Le <b>dénominateur</b> (en bas) dit en combien de parts égales le tout est coupé.<br>Le <b>numérateur</b> (en haut) dit combien de ces parts on prend.</div>${bar(3,4)}<p>Ici, le tout est coupé en 4 parts égales et 3 sont coloriées : ${F(3,4)} (trois quarts).</p><p>Attention : les parts doivent être de la <b>même taille</b>, sinon ce n’est pas une fraction !</p>`,
`<p>A fraction describes <b>equal parts</b> of a whole.</p><div class="box">The <b>denominator</b> (bottom) tells how many equal parts the whole is cut into.<br>The <b>numerator</b> (top) tells how many of those parts we take.</div>${bar(3,4)}<p>Here the whole is cut into 4 equal parts and 3 are shaded: ${F(3,4)} (three quarters).</p><p>Careful: the parts must be the <b>same size</b>, otherwise it is not a fraction!</p>`],
g5_feq:[`<p>Deux fractions sont <b>équivalentes</b> si elles représentent la même quantité.</p>${bar(1,2)}<br>${bar(2,4)}<br>${bar(4,8)}<p>${F(1,2)} = ${F(2,4)} = ${F(4,8)}</p><div class="box">Règle d’or : on multiplie (ou on divise) le numérateur <b>ET</b> le dénominateur par le <b>même nombre</b>.</div><p>${F(2,3)} → × 4 en haut et en bas → ${F(8,12)}</p>`,
`<p>Two fractions are <b>equivalent</b> when they show the same amount.</p>${bar(1,2)}<br>${bar(2,4)}<br>${bar(4,8)}<p>${F(1,2)} = ${F(2,4)} = ${F(4,8)}</p><div class="box">Golden rule: multiply (or divide) the numerator <b>AND</b> the denominator by the <b>same number</b>.</div><p>${F(2,3)} → × 4 top and bottom → ${F(8,12)}</p>`],
g5_fsimp:[`<p><b>Réduire</b> une fraction, c’est l’écrire avec les plus petits nombres possibles, sans changer sa valeur.</p><div class="box">Divise le numérateur et le dénominateur par un <b>diviseur commun</b>. Recommence jusqu’à ce qu’il n’y en ait plus (sauf 1).</div><p>${F(12,18)} → ÷ 2 → ${F(6,9)} → ÷ 3 → ${F(2,3)}</p><p>Plus rapide : divise directement par le plus grand diviseur commun (6) : ${F(12,18)} = ${F(2,3)}.</p><p>Truc : essaie 2 (nombres pairs), 3, 5 (finit par 0 ou 5)…</p>`,
`<p>To <b>simplify</b> a fraction is to write it with the smallest possible numbers without changing its value.</p><div class="box">Divide the numerator and the denominator by a <b>common factor</b>. Repeat until the only common factor is 1.</div><p>${F(12,18)} → ÷ 2 → ${F(6,9)} → ÷ 3 → ${F(2,3)}</p><p>Faster: divide by the greatest common factor (6) right away: ${F(12,18)} = ${F(2,3)}.</p><p>Tip: try 2 (even numbers), 3, 5 (ends in 0 or 5)…</p>`],
g5_fcmp:[`<p>Trois situations :</p><div class="box"><b>1. Même dénominateur</b> → compare les numérateurs. ${F(5,8)} &gt; ${F(3,8)}<br><b>2. Même numérateur</b> → plus le dénominateur est grand, plus les parts sont petites. ${F(1,3)} &gt; ${F(1,5)}<br><b>3. Différents</b> → mets-les sur un dénominateur commun. ${F(2,3)} et ${F(5,6)} : ${F(2,3)} = ${F(4,6)} &lt; ${F(5,6)}</div>${bar(1,3)}<br>${bar(1,5,'var(--k)')}<p>On voit que ${F(1,3)} est plus grand que ${F(1,5)}.</p>`,
`<p>Three situations:</p><div class="box"><b>1. Same denominator</b> → compare the numerators. ${F(5,8)} &gt; ${F(3,8)}<br><b>2. Same numerator</b> → the bigger the denominator, the smaller the parts. ${F(1,3)} &gt; ${F(1,5)}<br><b>3. Different</b> → rewrite with a common denominator. ${F(2,3)} and ${F(5,6)}: ${F(2,3)} = ${F(4,6)} &lt; ${F(5,6)}</div>${bar(1,3)}<br>${bar(1,5,'var(--k)')}<p>You can see that ${F(1,3)} is bigger than ${F(1,5)}.</p>`],
g5_fadd:[`<p>On peut additionner seulement des parts <b>de même taille</b>.</p><div class="box"><b>Même dénominateur :</b> additionne (ou soustrais) les numérateurs, garde le dénominateur.<br>${F(2,7)} + ${F(3,7)} = ${F(5,7)}</div><div class="box"><b>Dénominateurs différents :</b> trouve d’abord un dénominateur commun.<br>${F(1,2)} + ${F(1,4)} = ${F(2,4)} + ${F(1,4)} = ${F(3,4)}</div><p><b>Piège :</b> on n’additionne JAMAIS les dénominateurs. ${F(1,2)} + ${F(1,2)} = ${F(2,2)} = 1, pas ${F(2,4)} !</p>`,
`<p>You can only add parts that are <b>the same size</b>.</p><div class="box"><b>Same denominator:</b> add (or subtract) the numerators, keep the denominator.<br>${F(2,7)} + ${F(3,7)} = ${F(5,7)}</div><div class="box"><b>Different denominators:</b> first find a common denominator.<br>${F(1,2)} + ${F(1,4)} = ${F(2,4)} + ${F(1,4)} = ${F(3,4)}</div><p><b>Trap:</b> NEVER add the denominators. ${F(1,2)} + ${F(1,2)} = ${F(2,2)} = 1, not ${F(2,4)}!</p>`],
g5_fof:[`<p>Pour trouver une fraction d’un nombre, deux étapes :</p><div class="box">1. <b>Divise</b> par le dénominateur → tu trouves une part.<br>2. <b>Multiplie</b> par le numérateur → tu prends le bon nombre de parts.</div><p>${F(3,4)} de 20 : 20 ÷ 4 = 5 (c’est ${F(1,4)}), puis 5 × 3 = <b>15</b>.</p>${bar(3,4)}`,
`<p>To find a fraction of a number, two steps:</p><div class="box">1. <b>Divide</b> by the denominator → you get one part.<br>2. <b>Multiply</b> by the numerator → you take the right number of parts.</div><p>${F(3,4)} of 20: 20 ÷ 4 = 5 (that is ${F(1,4)}), then 5 × 3 = <b>15</b>.</p>${bar(3,4)}`],
g5_fdec:[`<p>Une fraction, c’est aussi une <b>division</b> : ${F(3,4)} = 3 ÷ 4 = 0,75.</p><p>Un <b>pourcentage</b>, c’est une fraction sur 100 : 0,75 = ${F(75,100)} = 75 %.</p><div class="box">À retenir :<br>${F(1,2)} = 0,5 = 50 %&nbsp;&nbsp; ${F(1,4)} = 0,25 = 25 %&nbsp;&nbsp; ${F(3,4)} = 0,75 = 75 %<br>${F(1,5)} = 0,2 = 20 %&nbsp;&nbsp; ${F(1,10)} = 0,1 = 10 %</div>`,
`<p>A fraction is also a <b>division</b>: ${F(3,4)} = 3 ÷ 4 = 0.75.</p><p>A <b>percentage</b> is a fraction out of 100: 0.75 = ${F(75,100)} = 75%.</p><div class="box">Remember:<br>${F(1,2)} = 0.5 = 50%&nbsp;&nbsp; ${F(1,4)} = 0.25 = 25%&nbsp;&nbsp; ${F(3,4)} = 0.75 = 75%<br>${F(1,5)} = 0.2 = 20%&nbsp;&nbsp; ${F(1,10)} = 0.1 = 10%</div>`],
g5_fmix:[`<p>Une <b>fraction impropre</b> a un numérateur plus grand que le dénominateur : ${F(7,4)}. Elle vaut plus qu’un tout.</p>${bars(7,4)}<div class="box">Fraction impropre → nombre fractionnaire : 7 ÷ 4 = 1 reste 3 → ${M(1,3,4)}<br>Nombre fractionnaire → fraction impropre : ${M(2,1,3)} = (2 × 3 + 1) ÷ 3 → ${F(7,3)}</div>`,
`<p>An <b>improper fraction</b> has a numerator bigger than its denominator: ${F(7,4)}. It is worth more than one whole.</p>${bars(7,4)}<div class="box">Improper → mixed: 7 ÷ 4 = 1 remainder 3 → ${M(1,3,4)}<br>Mixed → improper: ${M(2,1,3)} = (2 × 3 + 1) over 3 → ${F(7,3)}</div>`],
g5_fword:[`<p>Une situation-problème se règle en 4 étapes :</p><div class="box">1. <b>Lis</b> deux fois et souligne la question.<br>2. <b>Repère</b> les données : quel est le tout ? quelle est la fraction ?<br>3. <b>Dessine</b> une barre ou un cercle partagé.<br>4. <b>Calcule</b> et vérifie que ta réponse a du sens.</div><p>Exemple : « ${F(2,3)} des 24 élèves aiment le soccer. » Le tout = 24. 24 ÷ 3 = 8, 8 × 2 = 16 élèves.</p>`,
`<p>Solve a word problem in 4 steps:</p><div class="box">1. <b>Read</b> it twice and underline the question.<br>2. <b>Find</b> the data: what is the whole? what is the fraction?<br>3. <b>Draw</b> a bar or a circle split into parts.<br>4. <b>Calculate</b> and check that your answer makes sense.</div><p>Example: “${F(2,3)} of the 24 students like soccer.” The whole = 24. 24 ÷ 3 = 8, 8 × 2 = 16 students.</p>`],
s1_fadd:[`<p>Pour additionner ou soustraire, il faut un <b>dénominateur commun</b>. Le meilleur choix : le <b>PPCM</b> des dénominateurs.</p><div class="box">${F(5,6)} − ${F(3,8)} : PPCM(6, 8) = 24<br>${F(5,6)} = ${F(20,24)} et ${F(3,8)} = ${F(9,24)}<br>${F(20,24)} − ${F(9,24)} = ${F(11,24)}</div><p>Termine toujours en <b>réduisant</b> ta réponse.</p>`,
`<p>To add or subtract, you need a <b>common denominator</b>. Best choice: the <b>LCM</b> of the denominators.</p><div class="box">${F(5,6)} − ${F(3,8)}: LCM(6, 8) = 24<br>${F(5,6)} = ${F(20,24)} and ${F(3,8)} = ${F(9,24)}<br>${F(20,24)} − ${F(9,24)} = ${F(11,24)}</div><p>Always finish by <b>simplifying</b> your answer.</p>`],
s1_fmul:[`<p>Multiplier des fractions, c’est le plus facile : <b>haut × haut</b> et <b>bas × bas</b>. Pas besoin de dénominateur commun !</p><div class="box">${F(2,3)} × ${F(4,5)} = ${F('2 × 4','3 × 5')} = ${F(8,15)}</div><p>Truc de pro : simplifie <b>avant</b> de multiplier (simplification croisée). ${F(3,4)} × ${F(8,9)} : le 3 et le 9 se divisent par 3, le 4 et le 8 par 4 → ${F(1,1)} × ${F(2,3)} = ${F(2,3)}.</p><p>« ${F(2,3)} de… » veut dire « ${F(2,3)} × … ».</p>`,
`<p>Multiplying fractions is the easiest: <b>top × top</b> and <b>bottom × bottom</b>. No common denominator needed!</p><div class="box">${F(2,3)} × ${F(4,5)} = ${F('2 × 4','3 × 5')} = ${F(8,15)}</div><p>Pro tip: simplify <b>before</b> multiplying (cross-cancelling). ${F(3,4)} × ${F(8,9)}: 3 and 9 divide by 3, 4 and 8 divide by 4 → ${F(1,1)} × ${F(2,3)} = ${F(2,3)}.</p><p>“${F(2,3)} of…” means “${F(2,3)} × …”.</p>`],
s1_fdiv:[`<p>Pour diviser par une fraction, on <b>multiplie par son inverse</b> (on la renverse).</p><div class="box">${F(3,4)} ÷ ${F(2,5)} = ${F(3,4)} × ${F(5,2)} = ${F(15,8)}</div><p>Pourquoi ? Diviser par ${F(1,2)}, c’est chercher combien de demis il y a : dans 3, il y a 6 demis. 3 ÷ ${F(1,2)} = 3 × 2 = 6.</p>`,
`<p>To divide by a fraction, <b>multiply by its reciprocal</b> (flip it).</p><div class="box">${F(3,4)} ÷ ${F(2,5)} = ${F(3,4)} × ${F(5,2)} = ${F(15,8)}</div><p>Why? Dividing by ${F(1,2)} asks how many halves fit: in 3 there are 6 halves. 3 ÷ ${F(1,2)} = 3 × 2 = 6.</p>`],
s1_fmix:[`<p>Avec des nombres fractionnaires, la méthode la plus sûre :</p><div class="box">1. Transforme chaque nombre en <b>fraction impropre</b>.<br>2. Calcule comme d’habitude.<br>3. Réduis, et remets en nombre fractionnaire si tu veux.</div><p>${M(1,1,2)} + ${M(2,2,3)} = ${F(3,2)} + ${F(8,3)} = ${F(9,6)} + ${F(16,6)} = ${F(25,6)} = ${M(4,1,6)}</p>`,
`<p>With mixed numbers, the safest method:</p><div class="box">1. Change each number into an <b>improper fraction</b>.<br>2. Calculate as usual.<br>3. Simplify, and change back to a mixed number if you like.</div><p>${M(1,1,2)} + ${M(2,2,3)} = ${F(3,2)} + ${F(8,3)} = ${F(9,6)} + ${F(16,6)} = ${F(25,6)} = ${M(4,1,6)}</p>`],
s1_fneg:[`<p>Les fractions suivent les mêmes règles de signes que les entiers.</p><div class="box"><b>× et ÷ :</b> signes pareils → +, signes différents → −.<br>(−${F(2,3)}) × (−${F(3,4)}) = +${F(6,12)} = ${F(1,2)}<br><b>+ et − :</b> dénominateur commun, puis calcule avec les entiers relatifs.<br>−${F(1,2)} + ${F(1,3)} = −${F(3,6)} + ${F(2,6)} = −${F(1,6)}</div><p>Un signe − peut être devant, en haut ou en bas : −${F(1,2)} = ${F('−1',2)} = ${F(1,'−2')}.</p>`,
`<p>Fractions follow the same sign rules as integers.</p><div class="box"><b>× and ÷:</b> same signs → +, different signs → −.<br>(−${F(2,3)}) × (−${F(3,4)}) = +${F(6,12)} = ${F(1,2)}<br><b>+ and −:</b> common denominator, then work with integers.<br>−${F(1,2)} + ${F(1,3)} = −${F(3,6)} + ${F(2,6)} = −${F(1,6)}</div><p>A minus sign can be in front, on top or on the bottom: −${F(1,2)} = ${F('−1',2)} = ${F(1,'−2')}.</p>`],
s1_fpct:[`<p>Fraction, décimal et pourcentage sont trois façons d’écrire le même nombre.</p><div class="box">Fraction → décimal : divise (${F(3,8)} = 3 ÷ 8 = 0,375)<br>Décimal → % : × 100 (0,375 = 37,5 %)<br>% d’un nombre : 15 % de 80 = 0,15 × 80 = 12 (ou 10 % = 8, 5 % = 4 → 12)</div><p>Pour comparer, écris tout en décimaux.</p>`,
`<p>Fraction, decimal and percent are three ways of writing the same number.</p><div class="box">Fraction → decimal: divide (${F(3,8)} = 3 ÷ 8 = 0.375)<br>Decimal → %: × 100 (0.375 = 37.5%)<br>% of a number: 15% of 80 = 0.15 × 80 = 12 (or 10% = 8, 5% = 4 → 12)</div><p>To compare, write everything as decimals.</p>`],
s1_fprio:[`<p>L’ordre des opérations est le même avec des fractions :</p><div class="box">1. Parenthèses &nbsp;2. Exposants &nbsp;3. × et ÷ (de gauche à droite) &nbsp;4. + et − (de gauche à droite)</div><p>${F(1,2)} + ${F(1,3)} × ${F(3,4)} = ${F(1,2)} + ${F(1,4)} = ${F(3,4)}<br>(et non (${F(1,2)} + ${F(1,3)}) × ${F(3,4)} !)</p>`,
`<p>The order of operations is the same with fractions:</p><div class="box">1. Brackets &nbsp;2. Exponents &nbsp;3. × and ÷ (left to right) &nbsp;4. + and − (left to right)</div><p>${F(1,2)} + ${F(1,3)} × ${F(3,4)} = ${F(1,2)} + ${F(1,4)} = ${F(3,4)}<br>(not (${F(1,2)} + ${F(1,3)}) × ${F(3,4)}!)</p>`],
s1_fword:null};
LES.s1_fword=LES.g5_fword;
const LES_SHORT={
g5_place:['Chaque chiffre a une valeur selon sa position : unités, dizaines, centaines, unités de mille… Pour arrondir, regarde le chiffre juste à droite : 0 à 4 → on garde, 5 à 9 → on monte.','Each digit has a value based on its place: ones, tens, hundreds, thousands… To round, look at the digit just to the right: 0 to 4 → keep, 5 to 9 → round up.'],
g5_dec:['Pour additionner ou soustraire des décimaux, aligne les virgules les unes sous les autres. Multiplier par 10 ou 100 déplace la virgule de 1 ou 2 rangs vers la droite.','To add or subtract decimals, line up the decimal points. Multiplying by 10 or 100 moves the decimal point 1 or 2 places to the right.'],
g5_mul:['Décompose le grand nombre : 234 × 6 = 200 × 6 + 30 × 6 + 4 × 6 = 1 200 + 180 + 24 = 1 404. Pour × 2 chiffres, fais × les dizaines, puis × les unités, et additionne.','Break up the big number: 234 × 6 = 200 × 6 + 30 × 6 + 4 × 6 = 1,200 + 180 + 24 = 1,404. For a 2-digit multiplier, multiply by the tens, then the ones, and add.'],
g5_div:['La division est le contraire de la multiplication : 84 ÷ 7 = ? revient à chercher 7 × ? = 84. Utilise tes tables et estime d’abord.','Division undoes multiplication: 84 ÷ 7 = ? means 7 × ? = 84. Use your times tables and estimate first.'],
g5_fact:['Un nombre premier a exactement 2 diviseurs (1 et lui-même) : 2, 3, 5, 7, 11, 13… Le PPCM est le plus petit multiple commun ; le PGCD est le plus grand diviseur commun.','A prime number has exactly 2 factors (1 and itself): 2, 3, 5, 7, 11, 13… The LCM is the least common multiple; the GCF is the greatest common factor.'],
g5_geo:['Angles : aigu (&lt; 90°), droit (90°), obtus (entre 90° et 180°), plat (180°). Triangles : équilatéral (3 côtés égaux), isocèle (2), scalène (0).','Angles: acute (&lt; 90°), right (90°), obtuse (between 90° and 180°), straight (180°). Triangles: equilateral (3 equal sides), isosceles (2), scalene (0).'],
g5_meas:['Périmètre = le tour de la figure. Aire d’un rectangle = longueur × largeur (cm²). Volume d’un prisme = longueur × largeur × hauteur (cm³). 1 m = 100 cm, 1 km = 1 000 m.','Perimeter = distance around. Rectangle area = length × width (cm²). Prism volume = length × width × height (cm³). 1 m = 100 cm, 1 km = 1,000 m.'],
g5_stat:['Moyenne = somme des données ÷ nombre de données. Un événement peut être certain, possible ou impossible.','Mean = sum of the data ÷ number of data. An event can be certain, possible or impossible.'],
s1_int:['Entiers relatifs : + et − → pense à une droite numérique. Soustraire = additionner l’opposé : 3 − (−5) = 3 + 5 = 8. × et ÷ : signes pareils → +, différents → −.','Integers: for + and −, think of a number line. Subtracting = adding the opposite: 3 − (−5) = 3 + 5 = 8. For × and ÷: same signs → +, different → −.'],
s1_prio:['Ordre des opérations : parenthèses, exposants, × et ÷ de gauche à droite, + et − de gauche à droite.','Order of operations: brackets, exponents, × and ÷ left to right, + and − left to right.'],
s1_pow:['5<sup>3</sup> = 5 × 5 × 5 = 125. Le carré de 7 est 7<sup>2</sup> = 49, donc √49 = 7. 10<sup>n</sup> = 1 suivi de n zéros.','5<sup>3</sup> = 5 × 5 × 5 = 125. The square of 7 is 7<sup>2</sup> = 49, so √49 = 7. 10<sup>n</sup> = 1 followed by n zeros.'],
s1_ratio:['Un rapport compare deux quantités (3 : 4). Rapports équivalents : multiplie les deux termes par le même nombre. Taux unitaire : la quantité pour 1 (prix pour 1 article, km par heure).','A ratio compares two quantities (3 : 4). Equivalent ratios: multiply both terms by the same number. Unit rate: the amount for 1 (price per item, km per hour).'],
s1_alg:['Une variable (x) remplace un nombre. 3x veut dire 3 × x. Pour évaluer, remplace x par sa valeur. Termes semblables : 4x + 2x = 6x.','A variable (x) stands for a number. 3x means 3 × x. To evaluate, replace x with its value. Like terms: 4x + 2x = 6x.'],
s1_seq:['Dans une suite arithmétique, on ajoute toujours le même nombre (l’écart). Règle : t = écart × n + (1<sup>er</sup> terme − écart).','In an arithmetic sequence you always add the same number (the difference). Rule: t = difference × n + (1st term − difference).'],
s1_ang:['Complémentaires : somme 90°. Supplémentaires : somme 180°. Opposés par le sommet : égaux. Triangle : 180°. Quadrilatère : 360°.','Complementary: sum 90°. Supplementary: sum 180°. Vertically opposite: equal. Triangle: 180°. Quadrilateral: 360°.'],
s1_area:['Triangle : b × h ÷ 2. Parallélogramme : b × h. Trapèze : (B + b) × h ÷ 2. Losange : D × d ÷ 2. Polygone régulier : périmètre × apothème ÷ 2.','Triangle: b × h ÷ 2. Parallelogram: b × h. Trapezoid: (B + b) × h ÷ 2. Rhombus: D × d ÷ 2. Regular polygon: perimeter × apothem ÷ 2.'],
s1_prob:['Probabilité = nombre de cas favorables ÷ nombre de cas possibles. C’est toujours entre 0 (impossible) et 1 (certain). Un arbre aide à compter les résultats.','Probability = favourable outcomes ÷ possible outcomes. It is always between 0 (impossible) and 1 (certain). A tree diagram helps count outcomes.']};

/* ============ subjects & units ============ */
const ic=(p)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`;
const SUBJ=[
 {id:'math',fr:'Mathématiques',en:'Math',col:'#ff7a1a',icon:ic('<circle cx="24" cy="24" r="21" fill="#ff7a1a"/><path d="M14 24h20M24 13v0M24 35v0" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="15" r="3" fill="#fff"/><circle cx="24" cy="33" r="3" fill="#fff"/>')},
 {id:'fr',fr:'Français',en:'French',col:'#2563eb',icon:ic('<circle cx="24" cy="24" r="21" fill="#2563eb"/><text x="24" y="32" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#fff">Fr</text>')},
 {id:'en',fr:'Anglais',en:'English',col:'#dc2626',icon:ic('<circle cx="24" cy="24" r="21" fill="#dc2626"/><text x="24" y="32" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#fff">En</text>')},
 {id:'sci',fr:'Science et technologie',en:'Science and technology',col:'#16a34a',icon:ic('<circle cx="24" cy="24" r="21" fill="#16a34a"/><path d="M20 12h8M21 12v9l-7 13a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3l-7-13v-9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M17 30h14" stroke="#fff" stroke-width="3"/>')},
 {id:'soc',fr:'Univers social',en:'Social studies',col:'#b45309',icon:ic('<circle cx="24" cy="24" r="21" fill="#b45309"/><circle cx="24" cy="24" r="12" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 24h24M24 12c-6 7-6 17 0 24M24 12c6 7 6 17 0 24" fill="none" stroke="#fff" stroke-width="2.5"/>')},
 {id:'ccq',fr:'Culture et citoyenneté québécoise',en:'Québec culture and citizenship',col:'#0891b2',icon:ic('<circle cx="24" cy="24" r="21" fill="#0891b2"/><circle cx="18" cy="19" r="4.5" fill="#fff"/><circle cx="30" cy="19" r="4.5" fill="#fff"/><path d="M10 34c1-6 4-9 8-9s7 3 8 9M22 34c1-6 4-9 8-9s7 3 8 9" fill="#fff"/>')}];
const subj=id=>SUBJ.find(s=>s.id===id);
const sname=s=>T(s.fr,s.en);
const BANK=window.MQ_BANK||[];
const uL=u=>!u.lang||u.lang==='both'?L:u.lang;
const tx=(u,v)=>v==null?'':(typeof v==='string'||Array.isArray(v))?v:(v[uL(u)]??v.fr??v.en);
function units(grade,sid){
  if(sid==='math')return (TOP[grade]||[]).map(t=>({id:t[0],subj:'math',grade,term:t[4],math:true,strand:t[3],name:()=>T(t[1],t[2])}));
  return BANK.filter(u=>u.subj===sid&&u.grade===grade).sort((a,b)=>a.term-b.term).map(u=>({id:u.id,subj:sid,grade,term:u.term,bank:u,name:()=>tx(u,u.name)}))}
const UNIT={};for(const g of ['g5','s1'])for(const s of SUBJ)for(const u of units(g,s.id))UNIT[u.id]=u;
const tname=id=>UNIT[id]?UNIT[id].name():id;
const subjectsWith=g=>SUBJ.filter(s=>units(g,s.id).length);
const PASS=70;

/* ---- questions ---- */
const recent={};
function bankQ(u,idx){const n=u.qs.length;if(idx==null){const r=recent[u.id]||(recent[u.id]=[]);let t=0;do{idx=R(0,n-1)}while(r.includes(idx)&&++t<60);r.push(idx);if(r.length>Math.min(12,n-4))r.shift()}
  const b=u.qs[idx],ul=uL(u),t=v=>tx(u,v);let a;
  if(b.k==='mc'){const o=t(b.o);if(o.some(x=>/toutes|tous les|aucune|aucun de|les deux|all of|none of|both|\b[a-d] et [a-d]\b|\b[a-d] and [a-d]\b/i.test(x)))a={k:'mc',opts:o,i:b.a};else{const ord=shuffle(o.map((_,j)=>j));a={k:'mc',opts:ord.map(j=>o[j]),i:ord.indexOf(b.a)}}}
  else if(b.k==='tf')a={k:'mc',opts:ul==='fr'?['Vrai','Faux']:['True','False'],i:b.a?0:1};
  else if(b.k==='text')a={k:'text',acc:t(b.a)};
  else a={k:'num',v:b.a,neg:b.a<0};
  return {q:t(b.q),a,hint:b.h?t(b.h):(ul==='fr'?'Relis la leçon : la réponse s’y trouve.':'Reread the lesson: the answer is there.'),ex:[t(b.x)]}}
function genQ(u,lv){return u.math?G[u.id](lv,kid().name):bankQ(u.bank)}
function testQs(u,count,lv){if(u.math)return Array.from({length:count},()=>G[u.id](lv,kid().name));const idx=shuffle(u.bank.qs.map((_,i)=>i));const out=[];for(let i=0;i<count;i++)out.push(bankQ(u.bank,idx[i%idx.length]));return out}

/* ---- lessons ---- */
const ML=window.MQ_MATHLES||{};
function lessonHtml(u){if(!u.math)return tx(u.bank,u.bank.lesson);const id=u.id;if(ML[id])return ML[id][L]||ML[id].fr;if(LES[id])return LES[id][L==='fr'?0:1];return LES_SHORT[id]?`<p>${LES_SHORT[id][L==='fr'?0:1]}</p>`:''}

/* ============ state ============ */
const KEY='mathquest_v1';
const newKid=(name,grade,color)=>({name,grade,color,pts:0,mastery:{},units:{},terms:{},days:{},streak:0,best:0,goalDay:'',goal:20,tests:[],badges:[],warm:{},stats:{ans:0,cor:0,maxRun:0}});
const fresh=()=>({v:2,ts:0,lang:'fr',pin:'',free:false,kids:{bolbol:{...newKid('Bolbol','g5','#f0600f'),pet:'bird'},wisswiss:{...newKid('Wisswiss','s1','#1f6feb'),pet:'owl'},mini:{...newKid('Omamy','k','#d6246e'),pet:'fox',goal:10}}});
const migrate=s=>{if(!s||!s.kids||!s.kids.bolbol)return fresh();if(!s.kids.bolbol.pet)s.kids.bolbol.pet='bird';if(s.kids.wisswiss&&!s.kids.wisswiss.pet)s.kids.wisswiss.pet='owl';if(!s.kids.mini)s.kids.mini={...newKid('Omamy','k','#d6246e'),pet:'fox',goal:10};if(s.kids.mini.name==='Mini')s.kids.mini.name='Omamy';for(const k of Object.values(s.kids)){k.units=k.units||{};k.terms=k.terms||{};k.tests=(k.tests||[]).map(t=>t.type==='quiz'?{...t,type:'unit',unit:t.topic,subj:'math'}:t)}s.v=2;if(s.free==null)s.free=false;return s};
let S;try{S=migrate(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=fresh()}
L=S.lang||'fr';
let docRef=null,saveTimer=null;
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveTimer);saveTimer=setTimeout(push,1500)}
async function push(){if(!docRef)return;try{await docRef.set({json:JSON.stringify(S),ts:S.ts})}catch(e){}}

/* ============ progress ============ */
const kid=()=>S.kids[cur.kid];
const mst=(k,id)=>k.mastery[id]||{m:0,att:0,cor:0};
const ust=(k,id)=>k.units[id]||{les:0,prac:0,best:-1,passed:false};
const setU=(k,id,p)=>{k.units[id]={...ust(k,id),...p}};
const lvl=m=>m<35?1:m<70?2:3;
const PRAC_GOAL=8;
function bumpDay(k,n){const d=today();k.days[d]=(k.days[d]||0)+n;if(k.days[d]>=k.goal&&k.goalDay!==d){k.streak=k.goalDay===dayBefore(d)?k.streak+1:1;k.goalDay=d;k.best=Math.max(k.best,k.streak);toast(T('Objectif du jour atteint ! ','Daily goal reached! ')+T(`Série : ${k.streak} jour(s)`,`Streak: ${k.streak} day(s)`))}}
function record(id,ok,first){const k=kid();const r={...mst(k,id)};r.att++;if(ok)r.cor++;r.m=ok?r.m+(100-r.m)*(first?.18:.08):r.m*.85;r.m=Math.round(r.m*10)/10;k.mastery[id]=r;
  if(ok)setU(k,id,{prac:ust(k,id).prac+1});k.stats.ans++;if(ok)k.stats.cor++;bumpDay(k,1);checkBadges();save()}
function liveStreak(k){const d=today();return (k.goalDay===d||k.goalDay===dayBefore(d))?k.streak:0}
const unlocked=(k,list,i)=>S.free||i===0||ust(k,list[i-1].id).passed;
const termKey=(sid,g,t)=>`${sid}:${g}:${t}`;
const termOpen=(k,sid,t)=>S.free||units(k.grade,sid).filter(u=>u.term===t).every(u=>ust(k,u.id).passed);
function subjProgress(k,sid){const us=units(k.grade,sid);const p=us.filter(u=>ust(k,u.id).passed).length;return {p,n:us.length,pc:us.length?p/us.length*100:0}}
const BADGES=(k)=>k&&k.grade==='k'?KBADGES():[
 ['first',T('Premier pas','First step'),T('Réussir une première question','Get a first answer right'),k=>k.stats.cor>=1,'1'],
 ['run10',T('En feu','On fire'),T('10 bonnes réponses de suite','10 right answers in a row'),k=>k.stats.maxRun>=10,'10'],
 ['unit1',T('Première unité','First unit'),T('Réussir un test d’unité','Pass a unit test'),k=>Object.values(k.units).some(u=>u.passed),'✓'],
 ['term1',T('Fin d’étape','Term complete'),T('Réussir un examen d’étape','Pass a term exam'),k=>Object.values(k.terms).some(t=>t.passed),'É'],
 ['explore',T('Explorateur','Explorer'),T('Pratiquer dans toutes les matières','Practise in every subject'),k=>subjectsWith(k.grade).every(s=>units(k.grade,s.id).some(u=>mst(k,u.id).att>0)),'6'],
 ['p500',T('500 points','500 points'),T('Gagner 500 points','Earn 500 points'),k=>k.pts>=500,'500'],
 ['p2000',T('2000 points','2000 points'),T('Gagner 2000 points','Earn 2000 points'),k=>k.pts>=2000,'2K'],
 ['frac1',T('Apprenti des fractions','Fraction apprentice'),T('3 sujets de fractions à 50 % ou plus','3 fraction topics at 50% or more'),k=>TOP[k.grade].filter(t=>t[3]==='f'&&mst(k,t[0]).m>=50).length>=3,'½'],
 ['frac2',T('Maître des fractions','Fraction master'),T('Tous les sujets de fractions à 80 % ou plus','All fraction topics at 80% or more'),k=>TOP[k.grade].filter(t=>t[3]==='f').every(t=>mst(k,t[0]).m>=80),'¾'],
 ['streak3',T('3 jours de suite','3-day streak'),T('Atteindre l’objectif 3 jours de suite','Reach the daily goal 3 days in a row'),k=>k.best>=3,'3'],
 ['streak7',T('Une semaine complète','Full week'),T('Atteindre l’objectif 7 jours de suite','Reach the daily goal 7 days in a row'),k=>k.best>=7,'7'],
 ['test100',T('Sans faute','Perfect test'),T('Avoir 100 % à un test','Score 100% on a test'),k=>k.tests.some(t=>t.score===t.total),'100'],
 ['warm',T('Calcul éclair','Lightning math'),T('10/10 à l’échauffement','10/10 on the warm-up'),k=>Object.values(k.warm).some(s=>s>=10),'⚡']];
function checkBadges(){const k=kid();const lv=lvInfo(k.pts).n;if(k.lv&&lv>k.lv){setTimeout(()=>{sfx.lvl();confetti(140)},300);toast(T(`Niveau ${lv} ! `,`Level ${lv}! `)+lvInfo(k.pts).rank)}k.lv=lv;for(const b of BADGES(k)){if(!k.badges.includes(b[0])&&b[3](k)){k.badges.push(b[0]);toast(T('Nouveau badge : ','New badge: ')+b[1])}}}

/* ============ UI core ============ */
const $=s=>document.querySelector(s);
const app=$('#app');
let cur={view:'home',kid:null};
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,2600)}
function go(view,extra={}){stopTimer();cur={...cur,view,...extra};render();window.scrollTo(0,0)}
function head(){const k=cur.kid?kid():null,c=k?k.color:'#f0600f',bs=document.body.style;bs.setProperty('--k',c);bs.setProperty('--kd',mix(c,'#000000',.28));bs.setProperty('--k2',`light-dark(${mix(c,'#ffffff',.82)},${mix(c,'#000000',.62)})`);
  $('#who').innerHTML=k?`<button id="hHome" class="me-chip">${kpet(k,'happy')}<span>${esc(k.name)}</span></button><button id="hSwitch">${T('Changer','Switch')}</button>`:'';
  $('#snd').innerHTML=S.sound===false?'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M17 9l5 6M22 9l-5 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
  $('#snd').setAttribute('aria-label',S.sound===false?T('Activer le son','Turn sound on'):T('Couper le son','Turn sound off'));
  document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));document.documentElement.lang=L}
function render(){head();const v=VIEWS[cur.view]||VIEWS.home;app.innerHTML=v();(BIND[cur.view]||(()=>{}))()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='hHome')go('dash');else if(b.id==='snd'){S.sound=S.sound===false;save();head();sfx.tap()}else if(b.id==='hSwitch')go('home',{kid:null});
  else if(b.dataset.l){L=b.dataset.l;S.lang=L;save();if(cur.view==='q'&&cur.sess&&!cur.sess.done){cur.sess.q=null}render()}});
$('#brand').onclick=()=>go(cur.kid?'dash':'home');
const VIEWS={},BIND={};
const back=(label)=>`<button class="ghost" id="back">${label||T('Retour','Back')}</button>`;
const gradeName=g=>g==='k'?T('Maternelle','Kindergarten'):g==='g5'?T('5<sup>e</sup> année','Grade 5'):T('Secondaire 1','Secondary 1');

/* ---- home ---- */
const petOf=k=>k.pet||'bird';
const kpet=(k,mood,cls)=>pet(petOf(k),k.color,mood,cls);
VIEWS.home=()=>`<section class="sky bleed home pop">${scene()}<div class="skyin"><h1>${T('Qui part à l’aventure aujourd’hui ?','Who’s off on an adventure today?')}</h1>
<div class="kids">${Object.entries(S.kids).map(([id,k])=>{const lv=lvInfo(k.pts);return `<button class="kidc" data-kid="${id}" style="--c:${k.color}">${kpet(k,'happy','bob')}<span class="kn">${esc(k.name)}</span><span class="pill">${gradeName(k.grade)}</span><span class="kl"><span class="lvb">${lv.n}</span>${lv.rank} · ${k.pts} pts</span></button>`}).join('')}</div></div></section>
<div class="row" style="justify-content:center;margin-top:22px"><button class="ghost" data-par="1">${lock} ${T('Espace parent','Parent area')}</button></div>`;
BIND.home=()=>{app.querySelectorAll('[data-kid]').forEach(b=>b.onclick=()=>{sfx.tap();go('dash',{kid:b.dataset.kid})});app.querySelector('[data-par]').onclick=()=>go('pin',{kid:null})};
const lock=`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-3px"><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`;

/* ---- dashboard ---- */
function nextStep(k,sid){const us=units(k.grade,sid);for(let i=0;i<us.length;i++){if(!ust(k,us[i].id).passed&&unlocked(k,us,i))return us[i]}return null}
function recommendFrac(k){const fr=TOP[k.grade].filter(t=>t[3]==='f');return fr.reduce((a,t)=>mst(k,t[0]).m<mst(k,a[0]).m?t:a,fr[0])}
function contUnit(k){const l=k.lastU&&UNIT[k.lastU];if(l&&!ust(k,l.id).passed)return l;for(const s of subjectsWith(k.grade)){const n=nextStep(k,s.id);if(n)return n}return null}
function greet(k){const d=today(),done=k.days[d]||0;if(!k.stats.ans)return T(`Salut ${k.name} ! Je suis ton compagnon d’aventure. On commence ?`,`Hi ${k.name}! I’m your adventure buddy. Shall we start?`);
 if(done>=k.goal)return T('Objectif du jour atteint ! Tu es incroyable.','Daily goal done! You’re amazing.');
 if(liveStreak(k)>1)return T(`${liveStreak(k)} jours de suite ! Ne lâche pas la série.`,`${liveStreak(k)} days in a row! Keep the streak alive.`);
 return pick(T([`Content de te revoir, ${k.name} !`,'Prêt·e pour une nouvelle mission ?','Encore '+(k.goal-done)+' questions pour l’objectif du jour.'],[`Good to see you, ${k.name}!`,'Ready for a new mission?',(k.goal-done)+' more questions for today’s goal.']))}
VIEWS.dash=()=>{if(kid().grade==='k')return VIEWS.kdash();const k=kid(),d=today(),done=k.days[d]||0,g=k.goal,rec=recommendFrac(k),lv=lvInfo(k.pts),cu=contUnit(k);const fr=TOP[k.grade].filter(t=>t[3]==='f');const frAvg=fr.reduce((s,t)=>s+mst(k,t[0]).m,0)/fr.length;
 return `<section class="sky bleed">${scene()}<div class="skyin dashin">
 <div class="buddy"><div class="bubble pop">${esc(greet(k))}</div>${kpet(k,done>=g?'cheer':'happy','bob big')}<button class="chipb" id="buddy">${T('Changer mon compagnon','Change my buddy')}</button></div>
 <div class="hud pop"><div class="row" style="gap:14px;flex-wrap:nowrap"><span class="lvbig"><small>${T('niv.','lvl')}</small>${lv.n}</span><div style="flex:1"><b class="rank">${leaf}${lv.rank}</b><div class="xp"><i style="width:${lv.pc}%"></i></div><span class="small mute">${T(`Encore ${lv.need} pts pour le niveau ${lv.n+1}`,`${lv.need} pts to level ${lv.n+1}`)}</span></div></div>
 <div class="stats"><div>${ring(done/g*100,'var(--k)',62,Math.min(done,g)+'')}<span>${T(`sur ${g} aujourd’hui`,`of ${g} today`)}</span></div><div><span class="ico flame">${liveStreak(k)}</span><span>${T('jours de suite','day streak')}</span></div><div><span class="ico gem">${k.pts}</span><span>points</span></div><div><span class="ico med">${k.badges.length}</span><span>badges</span></div></div></div></div></section>
 ${cu?`<button class="cont pop" id="cont" style="--sc:${subj(cu.subj).col}">${sart(cu.subj)}<span><small>${T('Continuer l’aventure','Continue the adventure')} · ${sname(subj(cu.subj))}</small><b>${esc(cu.name())}</b></span><span class="go">${T('Go !','Go!')}</span></button>`:''}
 <h2 class="sec">${T('Mes mondes','My worlds')}</h2>
 <div class="worlds">${subjectsWith(k.grade).map(s=>{const p=subjProgress(k,s.id);return `<button class="world" data-s="${s.id}" style="--sc:${s.col}">${sart(s.id)}<b>${sname(s)}</b><span class="wp"><span class="xp"><i style="width:${p.pc}%"></i></span><span>${p.p}/${p.n}</span></span></button>`}).join('')}</div>
 <h2 class="sec">${T('Défis','Challenges')}</h2>
 <div class="worlds">
 <button class="world" data-go="warm" style="--sc:#e8a400"><svg class="sart" viewBox="0 0 160 100"><path d="M92 6L46 58h30l-12 38 52-56H84z" fill="#fff"/></svg><b>${T('Échauffement éclair','Lightning warm-up')}</b><span class="small">${k.warm[d]!=null?T(`Fait : ${k.warm[d]}/10`,`Done: ${k.warm[d]}/10`):T('10 calculs en 3 minutes','10 sums in 3 minutes')}</span></button>
 <button class="world" id="recGo" style="--sc:var(--frac)">${sart('math')}<b>${T('Focus fractions','Fraction focus')} · ${pct(frAvg)}</b><span class="small">${T('Suggestion : ','Try: ')}${T(rec[1],rec[2])}</span></button>
 <button class="world" data-go="badges" style="--sc:#c2417a"><svg class="sart" viewBox="0 0 160 100"><path d="M64 4h32l-6 30H70z" fill="#ffd23f"/><circle cx="80" cy="60" r="30" fill="#fff"/><circle cx="80" cy="60" r="20" fill="#ffd23f"/><path d="M80 46l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff"/></svg><b>${T('Badges et progrès','Badges and progress')}</b><span class="small">${k.badges.length}/${BADGES(k).length} ${T('gagnés','earned')}</span></button></div>`};
BIND.dash=()=>{if(kid().grade==='k')return BIND.kdash();const k=kid();app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go('subj',{subj:b.dataset.s}));app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>b.dataset.go==='warm'?startWarm():go(b.dataset.go));$('#recGo').onclick=()=>go('unit',{unit:recommendFrac(kid())[0]});
 $('#buddy').onclick=()=>go('buddy');const c=$('#cont');if(c)c.onclick=()=>{const u=contUnit(k);go('unit',{unit:u.id,subj:u.subj})}};

/* ---- buddy picker ---- */
VIEWS.buddy=()=>{const k=kid();return `<div class="top"><h2 style="margin:0">${T('Choisis ton compagnon','Pick your buddy')}</h2>${back()}</div>
 <div class="card pop"><div class="pets">${PETS.map(p=>`<button class="petb ${petOf(k)===p?'on':''}" data-p="${p}">${pet(p,k.color,petOf(k)===p?'cheer':'happy')}<span>${T(...PETN[p])}</span></button>`).join('')}</div>
 <h3 style="margin-top:18px">${T('Ta couleur','Your colour')}</h3><div class="row">${PCOLS.map(c=>`<button class="sw ${k.color===c?'on':''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></div>`};
BIND.buddy=()=>{const k=kid();$('#back').onclick=()=>go('dash');app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{k.pet=b.dataset.p;sfx.ok();save();render()});app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{k.color=b.dataset.c;sfx.tap();save();render()})};

/* ---- subject: terms as trails ---- */
const stars=m=>'★'.repeat(lvl(m))+'☆'.repeat(3-lvl(m));
function chips(k,u){const s=ust(k,u.id);return `<span class="chip ${s.les?'on':''}">${T('Leçon','Lesson')}</span><span class="chip ${s.prac>=PRAC_GOAL?'on':''}">${T('Pratique','Practice')} ${Math.min(s.prac,PRAC_GOAL)}/${PRAC_GOAL}</span><span class="chip ${s.passed?'on':s.best>=0?'no':''}">${T('Test','Test')} ${s.best>=0?pct(s.best):'—'}</span>`}
const ICK='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ILK='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
const ITR='<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M14 8h20v10a10 10 0 0 1-20 0z" fill="#fff"/><path d="M14 11H7a7 7 0 0 0 9 9M34 11h7a7 7 0 0 1-9 9" fill="none" stroke="#fff" stroke-width="3"/><rect x="21" y="27" width="6" height="7" fill="#fff"/><rect x="15" y="34" width="18" height="6" rx="2" fill="#fff"/></svg>';
const ZIG=[4,26,46,26];
VIEWS.subj=()=>{const k=kid(),s=subj(cur.subj),us=units(k.grade,s.id),sp=subjProgress(k,s.id);const terms=[1,2,3].filter(t=>us.some(u=>u.term===t));let here=false;
 return `<section class="band bleed" style="--sc:${s.col}"><div class="bandin"><div>${back()}<h1>${sname(s)}</h1><p>${gradeName(k.grade)} · ${T('Leçon → Pratique → Test, puis l’examen de l’étape','Lesson → Practice → Test, then the term exam')}</p></div>${ring(sp.pc,'#fff',96,sp.p+'/'+sp.n)}${sart(s.id)}</div></section>
 ${s.id==='math'?`<div class="worlds" style="margin-top:18px"><button class="world" id="lab" style="--sc:var(--frac)">${sart('math')}<b>${T('Labo des fractions','Fraction lab')}</b><span class="small">${T('Compare et transforme deux fractions','Compare and change two fractions')}</span></button><button class="world" id="tfrac" style="--sc:#0b7c8f">${ITR}<b>${T('Grand test des fractions','Big fraction test')}</b><span class="small">${T('15 questions, 20 minutes','15 questions, 20 minutes')}</span></button><button class="world" id="tmix" style="--sc:#6d4aff"><svg class="sart" viewBox="0 0 160 100"><circle cx="50" cy="50" r="22" fill="#fff"/><rect x="84" y="28" width="44" height="44" rx="8" fill="#ffd23f"/></svg><b>${T('Révision mixte','Mixed review')}</b><span class="small">${T('12 questions sur toute l’année','12 questions across the year')}</span></button></div>`:''}
 ${terms.map(t=>{const tu=us.filter(u=>u.term===t),tk=k.terms[termKey(s.id,k.grade,t)],open=termOpen(k,s.id,t),np=tu.filter(u=>ust(k,u.id).passed).length;
 return `<section class="term" style="--sc:${s.col}"><div class="row" style="justify-content:space-between"><h2 class="sec" style="margin:0">${T('Étape','Term')} ${t}</h2><span class="pill">${np}/${tu.length} ${T('unités','units')}</span></div>
 <div class="trail"><svg class="road" aria-hidden="true"></svg>${tu.map((u,i)=>{const lockd=!unlocked(k,tu,i),st=ust(k,u.id),m=mst(k,u.id).m,isHere=!lockd&&!st.passed&&!here;if(isHere)here=true;
 return `<button class="stop ${lockd?'lock':''} ${st.passed?'done':''} ${isHere?'here':''}" data-u="${u.id}" ${lockd?'disabled':''} style="--p:${ZIG[i%4]}"><span class="node">${st.passed?ICK:lockd?ILK:i+1}${isHere?`<span class="me">${kpet(k,'happy','bob')}</span>`:''}</span><span class="nm"><b>${esc(u.name())}</b><span>${lockd?`<span class="small mute">${T('Réussis l’unité précédente pour débloquer','Pass the previous unit to unlock')}</span>`:`<span class="stars">${stars(m)}</span> ${chips(k,u)}`}</span></span></button>`}).join('')}
 <button class="stop exam ${open?'':'lock'} ${tk&&tk.passed?'done':''}" data-term="${t}" ${open?'':'disabled'} style="--p:${ZIG[tu.length%4]}"><span class="node">${open?ITR:ILK}</span><span class="nm"><b>${T('Examen de l’étape','Term exam')} ${t}</b><span class="small">${open?T(`20 questions, 30 min · ${tk?'meilleur : '+pct(tk.best):'pas encore fait'}`,`20 questions, 30 min · ${tk?'best: '+pct(tk.best):'not taken yet'}`):T('Réussis toutes les unités de l’étape pour débloquer','Pass every unit in this term to unlock')}</span></span></button></div></section>`}).join('')}`};
function drawTrails(){document.querySelectorAll('.trail').forEach(tr=>{const svg=tr.querySelector('.road'),r=tr.getBoundingClientRect();const pts=[...tr.querySelectorAll('.node')].map(n=>{const b=n.getBoundingClientRect();return [b.left-r.left+b.width/2,b.top-r.top+b.height/2,n.closest('.stop').classList.contains('done')]});
 svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);let all='',dn='',ok=true;for(let i=0;i<pts.length;i++){const [x,y]=pts[i];if(!i){all=`M${x} ${y}`;dn=all;continue}const [px,py]=pts[i-1],my=(py+y)/2,seg=` C${px} ${my} ${x} ${my} ${x} ${y}`;all+=seg;if(ok&&pts[i-1][2])dn+=seg;else ok=false}
 svg.innerHTML=`<path d="${all}" class="r0"/><path d="${dn}" class="r1"/>`})}
const trailRO=new ResizeObserver(()=>{if(cur.view==='subj')drawTrails()});trailRO.observe(app);
BIND.subj=()=>{$('#back').onclick=()=>go('dash');app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>go('unit',{unit:b.dataset.u}));app.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>startTerm(+b.dataset.term));drawTrails();
 if(cur.subj==='math'){const k=kid(),fr=TOP[k.grade].filter(t=>t[3]==='f').map(t=>UNIT[t[0]]),all=units(k.grade,'math'),ot=all.filter(u=>u.strand!=='f');
  $('#lab').onclick=()=>go('lab',{a:[3,4],b:[2,3]});
  $('#tfrac').onclick=()=>startTest({type:'frac',subj:'math',secs:20*60,items:shuffle([...fr,...fr]).slice(0,15).map(u=>({u,q:genQ(u,Math.max(2,lvl(mst(k,u.id).m)))}))});
  $('#tmix').onclick=()=>startTest({type:'mix',subj:'math',secs:0,items:shuffle([...shuffle(fr).slice(0,5),...shuffle(ot).slice(0,7)]).map(u=>({u,q:genQ(u,lvl(mst(k,u.id).m))}))})}};

/* ---- unit page ---- */
const IBK='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14q12-6 24 2v38q-12-8-24-2z" fill="#fff"/><path d="M56 14q-12-6-24 2v38q12-8 24-2z" fill="#fff" opacity=".8"/></svg>';
const ITG='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#fff"/><circle cx="32" cy="32" r="16" fill="var(--sc)"/><circle cx="32" cy="32" r="8" fill="#fff"/><path d="M32 32L54 10" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/></svg>';
VIEWS.unit=()=>{const k=kid(),u=UNIT[cur.unit],s=subj(u.subj),st=ust(k,u.id),m=mst(k,u.id).m;k.lastU=u.id;
 const tip=st.passed?T('Unité réussie ! Tu peux passer à la suivante.','Unit passed! On to the next one.'):!st.les?T('Commence par la leçon, je t’attends !','Start with the lesson, I’ll wait for you!'):st.prac<PRAC_GOAL?T(`Encore ${PRAC_GOAL-st.prac} bonne(s) réponse(s) en pratique.`,`${PRAC_GOAL-st.prac} more right answer(s) in practice.`):T('Tu es prêt·e pour le test !','You’re ready for the test!');
 const nx=st.passed?0:!st.les?1:st.prac<PRAC_GOAL?2:3;
 const step=(n,ic,title,desc,btn,id,done)=>`<div class="stone ${done?'done':''} ${nx===n?'nx':''}">${ic}<span class="sn">${done?ICK:n}</span><h3>${title}</h3><p class="small">${desc}</p><button id="${id}" class="${nx===n?'':'soft'}">${btn}</button></div>`;
 return `<section class="band bleed" style="--sc:${s.col}"><div class="bandin"><div>${back()}<p style="margin:6px 0 0">${sname(s)} · ${T('Étape','Term')} ${u.term}</p><h1>${esc(u.name())}</h1><span class="stars">${stars(m)}</span> <span>${T('maîtrise','mastery')} ${pct(m)}</span></div>
 <div class="buddy sm"><div class="bubble">${tip}</div>${kpet(k,st.passed?'cheer':'happy','bob')}</div></div></section>
 <div class="stones" style="--sc:${s.col}">
 ${step(1,IBK,T('Apprendre','Learn'),T('Lis l’explication et les exemples.','Read the explanation and examples.'),st.les?T('Relire la leçon','Read again'):T('Lire la leçon','Read the lesson'),'s1',st.les)}
 ${step(2,ITG,T('Pratiquer','Practise'),T(`Réussis ${PRAC_GOAL} questions, avec indices et solutions. Tu en as ${Math.min(st.prac,PRAC_GOAL)}.`,`Get ${PRAC_GOAL} right, with hints and solutions. You have ${Math.min(st.prac,PRAC_GOAL)}.`)+`<span class="dots">${Array.from({length:PRAC_GOAL},(_,i)=>`<i class="${i<st.prac?'on':''}"></i>`).join('')}</span>`,T('Pratiquer','Practise'),'s2',st.prac>=PRAC_GOAL)}
 ${step(3,ITR.replace('width="40" height="40"',''),T('Test de l’unité','Unit test'),T(`10 questions sans indice. ${PASS} % pour réussir et débloquer la suite.`,`10 questions, no hints. ${PASS}% to pass and unlock what’s next.`)+(st.best>=0?' '+T('Meilleur : ','Best: ')+pct(st.best):''),st.passed?T('Refaire le test','Retake the test'):T('Passer le test','Take the test'),'s3',st.passed)}
 </div>`};
BIND.unit=()=>{const u=UNIT[cur.unit];$('#back').onclick=()=>go('subj',{subj:u.subj});$('#s1').onclick=()=>go('lesson',{step:0,ex:null});$('#s2').onclick=()=>startPractice(u.id);$('#s3').onclick=()=>startUnitTest(u.id)};

/* ---- lesson ---- */
VIEWS.lesson=()=>{const k=kid(),u=UNIT[cur.unit];if(!ust(k,u.id).les){setU(k,u.id,{les:1});save()}
 let ex='';if(u.math){if(!cur.ex)cur.ex=G[u.id](1,k.name);const e=cur.ex;ex=`<div class="card"><h3>${T('Exemple résolu (nouveau à chaque fois)','Worked example (new every time)')}</h3><div class="q">${e.q}</div>${e.vis?`<div class="vis">${e.vis}</div>`:''}<ol class="steps">${e.ex.slice(0,cur.step).map(s=>`<li class="pop">${s}</li>`).join('')}</ol>
  <div class="row" style="margin-top:14px">${cur.step<e.ex.length?`<button id="nstep">${T('Étape suivante','Next step')} (${cur.step+1}/${e.ex.length})</button>`:`<span class="pill">${T('Réponse','Answer')} : ${ansHtml(e.a)}</span>`}<button class="soft" id="other">${T('Autre exemple','Another example')}</button></div></div>`}
 return `<div class="top"><h2 style="margin:0">${esc(u.name())}</h2>${back()}</div>
 <div class="${u.math?'lgrid':''}"><article class="card lesson">${lessonHtml(u)}</article>${ex}</div>
 <div class="row" style="margin-top:18px"><button id="try" style="font-size:20px;padding:14px 26px">${T('Je pratique !','Let’s practise!')}</button><button class="soft" id="test">${T('Passer le test de l’unité','Take the unit test')}</button></div>`};
BIND.lesson=()=>{const u=UNIT[cur.unit];$('#back').onclick=()=>go('unit');const n=$('#nstep');if(n)n.onclick=()=>{cur.step++;render()};const o=$('#other');if(o)o.onclick=()=>{cur.ex=null;cur.step=0;render()};$('#try').onclick=()=>startPractice(u.id);$('#test').onclick=()=>startUnitTest(u.id)};

/* ---- fraction lab ---- */
VIEWS.lab=()=>{const [a,b]=cur.a,[c,d]=cur.b;const v1=a/b,v2=c/d,sym=Math.abs(v1-v2)<1e-9?'=':v1<v2?'&lt;':'&gt;';const m=lcm(b,d);
 const ctl=(w,[n,dd],col)=>`<div class="card"><div class="ctl"><span class="big" style="color:${col}">${F(n,dd)}</span><span style="flex:1"></span>
 <div><div class="ctl"><span class="small mute" style="width:6.5em">${T('numérateur','numerator')}</span><button class="soft" data-w="${w}" data-p="n" data-s="-1" aria-label="−">−</button><button class="soft" data-w="${w}" data-p="n" data-s="1" aria-label="+">+</button></div>
 <div class="ctl" style="margin-top:6px"><span class="small mute" style="width:6.5em">${T('dénominateur','denominator')}</span><button class="soft" data-w="${w}" data-p="d" data-s="-1" aria-label="−">−</button><button class="soft" data-w="${w}" data-p="d" data-s="1" aria-label="+">+</button></div></div></div>
 <div class="vis">${bars(n,dd,col)}</div><p class="small">${T('Décimal','Decimal')} : <b>${fmt(Math.round(n/dd*1000)/1000)}</b> · ${T('Pourcentage','Percent')} : <b>${pct(Math.round(n/dd*1000)/10)}</b> · ${T('Forme réduite','Simplest form')} : <b>${FF(...simp(n,dd))}</b><br>${T('Équivalentes','Equivalent')} : ${[2,3,4].map(k=>F(n*k,dd*k)).join(' = ')}</p></div>`;
 return `<div class="top"><h2>${T('Labo des fractions','Fraction lab')}</h2>${back()}</div>
 <div class="lab">${ctl('a',cur.a,'var(--frac)')}<div class="card" style="text-align:center"><span class="big">${F(a,b)} ${sym} ${F(c,d)}</span><p class="small mute">${T(`Sur le dénominateur commun ${m} : `,`Over the common denominator ${m}: `)}${F(a*m/b,m)} ${sym} ${F(c*m/d,m)}</p>
 <div class="row" style="justify-content:center"><span class="pill">${F(a,b)} + ${F(c,d)} = ${FF(...simp(a*d+c*b,b*d))}</span><span class="pill">${F(a,b)} − ${F(c,d)} = ${FF(...simp(a*d-c*b,b*d))}</span>${kid().grade==='s1'?`<span class="pill">${F(a,b)} × ${F(c,d)} = ${FF(...simp(a*c,b*d))}</span><span class="pill">${F(a,b)} ÷ ${F(c,d)} = ${c?FF(...simp(a*d,b*c)):'—'}</span>`:''}</div></div>${ctl('b',cur.b,'var(--k)')}</div>`};
BIND.lab=()=>{$('#back').onclick=()=>go('subj',{subj:'math'});app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const f=cur[b.dataset.w].slice();const i=b.dataset.p==='n'?0:1;f[i]=Math.max(i?1:0,Math.min(i?12:24,f[i]+ +b.dataset.s));cur[b.dataset.w]=f;render()})};

/* ---- answers ---- */
const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[’`ʼ]/g,"'").replace(/\s+/g,' ').trim().replace(/[.!]+$/,'').trim();
function ansHtml(a){if(a.k==='num')return fmt(a.v);if(a.k==='frac')return FF(...(a.simplest?[a.n,a.d]:simp(a.n,a.d)));if(a.k==='mixed')return M(a.w,a.n,a.d);if(a.k==='text')return esc(a.acc[0]);return a.opts[a.i]}
const yourAns=(a,v)=>a.k==='mc'?a.opts[v]:a.k==='num'?fmt(v):a.k==='text'?esc(v):a.k==='frac'?(v[1]===1?fmt(v[0]):FF(v[0],v[1])):M(v[0],v[1],v[2]);
function inputHtml(a){const pm=a.neg?`<button class="soft" id="pm" aria-label="${T('changer le signe','toggle sign')}">±</button>`:'';
 if(a.k==='num')return `<div class="row">${pm}<input id="i0" inputmode="decimal" autocomplete="off" aria-label="${T('réponse','answer')}"></div>`;
 if(a.k==='text')return `<div class="row"><input id="i0" class="txt" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${T('réponse','answer')}"></div>`;
 if(a.k==='frac')return `<div class="row">${pm}<span class="fin"><input id="i0" inputmode="numeric" autocomplete="off" aria-label="${T('numérateur','numerator')}"><i></i><input id="i1" inputmode="numeric" autocomplete="off" aria-label="${T('dénominateur','denominator')}"></span></div>`;
 if(a.k==='mixed')return `<div class="row"><input id="iw" inputmode="numeric" autocomplete="off" aria-label="${T('entier','whole')}" style="width:80px"><span class="fin"><input id="i0" inputmode="numeric" autocomplete="off" aria-label="${T('numérateur','numerator')}"><i></i><input id="i1" inputmode="numeric" autocomplete="off" aria-label="${T('dénominateur','denominator')}"></span></div>`;
 return `<div class="mc">${a.opts.map((o,i)=>`<button data-mc="${i}">${o}</button>`).join('')}</div>`}
const pnum=s=>{s=(s||'').replace(/[\s  $%°]/g,'').replace(',','.').replace(/[−–]/g,'-');if(!/^-?(\d+\.?\d*|\.\d+)$/.test(s))return null;return parseFloat(s)};
function readAns(a){if(a.k==='mc')return cur.sel;if(a.k==='num')return pnum($('#i0').value);if(a.k==='text'){const v=$('#i0').value.trim();return v?v:null}
 const n=pnum($('#i0').value),dv=$('#i1').value.trim(),d=dv===''?1:pnum(dv);
 if(a.k==='frac'){if(n==null||d==null)return null;return [n,d]}
 const w=$('#iw').value.trim()===''?0:pnum($('#iw').value);if(w==null||n==null||d==null)return null;return [w,n,d]}
function check(a,v){if(v==null)return 'empty';
 if(a.k==='mc')return v===a.i?'ok':'bad';
 if(a.k==='num')return Math.abs(v-a.v)<1e-6?'ok':'bad';
 if(a.k==='text')return a.acc.some(x=>norm(x)===norm(v))?'ok':'bad';
 if(a.k==='frac'){const [n,d]=v;if(!d||!Number.isInteger(n)||!Number.isInteger(d))return 'bad';if(n*a.d!==a.n*d)return 'bad';if(a.simplest&&(gcd(n,d)!==1||d<0))return 'equiv';return 'ok'}
 const [w,n,d]=v;if(!d)return 'bad';if(Math.abs((w+n/d)-(a.w+a.n/a.d))>1e-9)return 'bad';if(n>=d||gcd(n,d)!==1)return 'equiv';return 'ok'}
function bindInput(a,onEnter){cur.sel=null;app.querySelectorAll('[data-mc]').forEach(b=>b.onclick=()=>{cur.sel=+b.dataset.mc;app.querySelectorAll('[data-mc]').forEach(x=>x.classList.toggle('sel',x===b));if(cur.autoMc)onEnter()});
 const pm=$('#pm');if(pm)pm.onclick=()=>{const i=$('#i0');i.value=/^[-−]/.test(i.value)?i.value.slice(1):'-'+i.value;i.focus()};
 app.querySelectorAll('input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();onEnter()}});
 const f=$('#iw')||$('#i0');if(f&&matchMedia('(pointer:fine)').matches)f.focus()}

/* ---- practice ---- */
function startPractice(uid){kid().lastU=uid;cur.sess={uid,n:0,ok:0,run:0,q:null};go('q',{unit:uid})}
function nextQ(){cur.sess.q=null;render()}
VIEWS.q=()=>{const s=cur.sess,k=kid(),u=UNIT[s.uid];if(!s.q){s.q=genQ(u,lvl(mst(k,u.id).m));s.tries=0;s.hint=false;s.done=false;s.fb='';s.last=null;s.mood='happy'}const q=s.q,m=mst(k,u.id).m,st=ust(k,u.id);
 return `<div class="top"><div><h2 style="margin:0">${esc(u.name())}</h2><span class="stars">${stars(m)}</span> <span class="small mute">${u.math?T('niveau','level')+' '+lvl(m)+' · ':''}${T('maîtrise','mastery')} ${pct(m)} · ${T('pratique','practice')} ${Math.min(st.prac,PRAC_GOAL)}/${PRAC_GOAL}</span></div>
 <div class="row"><span class="pill">${s.ok}/${s.n}</span><span class="pill">${T('Série','Streak')} ${s.run}</span><button class="ghost" id="back">${T('Terminer','Finish')}</button></div></div>
 <div class="dots big">${Array.from({length:PRAC_GOAL},(_,i)=>`<i class="${i<st.prac?'on':''}"></i>`).join('')}</div>
 <div class="card qcard pop"><span class="qpet">${kpet(k,s.mood||'happy',s.mood==='cheer'?'jump':'')}</span><div class="q">${q.q}</div>${q.vis?`<div class="vis">${q.vis}</div>`:''}
 <div id="inp">${inputHtml(q.a)}</div>
 <div class="row" style="margin-top:16px">${s.done?`<button id="next">${T('Question suivante','Next question')}</button>`:`<button id="chk">${T('Vérifier','Check')}</button><button class="soft" id="hint" ${s.hint?'disabled':''}>${T('Indice','Hint')}</button>`}<button class="ghost" id="learn">${T('Revoir la leçon','Review lesson')}</button></div>
 <div id="fb">${s.fb||''}</div></div>`};
BIND.q=()=>{const s=cur.sess,q=s.q;$('#back').onclick=()=>go(s.n?'psum':'unit');$('#learn').onclick=()=>go('lesson',{step:0,ex:null});
 if(s.done){$('#next').onclick=nextQ;$('#next').focus();app.querySelectorAll('#inp input,#inp button').forEach(x=>x.disabled=true);if(s.last!=null)fillLast(q.a,s.last);return}
 bindInput(q.a,doCheck);$('#chk').onclick=doCheck;$('#hint').onclick=()=>{s.hint=true;s.fb=`<div class="fb hint pop">${q.hint}</div>`;$('#fb').innerHTML=s.fb;$('#hint').disabled=true}};
function fillLast(a,v){try{if(a.k==='mc'){const b=app.querySelector(`[data-mc="${v}"]`);if(b)b.classList.add('sel')}else if(a.k==='num'||a.k==='text')$('#i0').value=a.k==='num'?String(v).replace('.',L==='fr'?',':'.'):v;else if(a.k==='frac'){$('#i0').value=v[0];$('#i1').value=v[1]}else{$('#iw').value=v[0];$('#i0').value=v[1];$('#i1').value=v[2]}}catch(e){}}
function doCheck(){const s=cur.sess,q=s.q,k=kid();if(s.done)return;const v=readAns(q.a),r=check(q.a,v);
 if(r==='empty'){toast(T('Écris une réponse d’abord !','Enter an answer first!'));return}
 s.tries++;s.last=v;
 if(r==='ok'){const pts=s.tries===1?(s.hint?7:10):5;s.run++;k.stats.maxRun=Math.max(k.stats.maxRun,s.run);const bonus=s.run%5===0?5:0;k.pts+=pts+bonus;s.n++;s.ok++;
  record(s.uid,true,s.tries===1);s.done=true;s.mood='cheer';sfx.ok();if(s.run%5===0)confetti(50);const st=ust(k,s.uid);s.fb=`<div class="fb ok pop"><b>${pick(T(['Bravo !','Excellent !','Super !','Parfait !'],['Great job!','Excellent!','Awesome!','Perfect!']))}</b> +${pts+bonus} pts${bonus?T(' (bonus de série !)',' (streak bonus!)'):''}${q.ex&&q.ex.length&&!UNIT[s.uid].math?`<div class="small" style="margin-top:6px">${q.ex[0]}</div>`:''}${st.prac===PRAC_GOAL?`<div style="margin-top:8px">${T('Pratique terminée ! Tu es prêt·e pour le test de l’unité.','Practice complete! You’re ready for the unit test.')} <button id="goTest" class="soft">${T('Passer le test','Take the test')}</button></div>`:''}</div>`;render();const gt=$('#goTest');if(gt)gt.onclick=()=>startUnitTest(s.uid);return}
 if(s.tries===1&&q.a.k!=='mc'||s.tries===1&&q.a.opts.length>2){s.fb=`<div class="fb bad pop">${r==='equiv'?(q.a.k==='mixed'?T('Bonne valeur, mais la partie fraction doit être plus petite que 1 et réduite.','Right value, but the fraction part must be less than 1 and simplified.'):T('C’est équivalent, mais pas encore réduit au maximum ! Essaie encore.','That is equivalent, but not fully simplified yet! Try again.')):T('Pas tout à fait… Essaie encore !','Not quite… try again!')}${s.hint?'':`<br><span class="small">${q.hint}</span>`}</div>`;s.hint=true;sfx.bad();s.mood='think';const qp=app.querySelector('.qpet');if(qp)qp.innerHTML=kpet(k,'think');$('#fb').innerHTML=s.fb;$('#hint').disabled=true;return}
 s.run=0;s.n++;record(s.uid,false,false);s.done=true;s.mood='think';sfx.bad();
 s.fb=`<div class="fb bad pop">${T('La bonne réponse est','The right answer is')} <b>${ansHtml(q.a)}</b>. ${T('Voici pourquoi :','Here is why:')}<ol class="steps">${q.ex.map(x=>`<li>${x}</li>`).join('')}</ol></div>`;render()}
VIEWS.psum=()=>{const s=cur.sess,k=kid(),m=mst(k,s.uid).m,st=ust(k,s.uid);return `<div class="card pop" style="max-width:640px;margin:auto;text-align:center">${kpet(k,s.ok>=s.n/2?'cheer':'happy','bob mid')}<h2>${T('Belle séance !','Nice session!')}</h2><p class="big">${s.ok} / ${s.n}</p><p>${esc(tname(s.uid))} — ${T('maîtrise','mastery')} ${pct(m)} <span class="stars">${stars(m)}</span></p><div class="bar"><i style="width:${m}%"></i></div>
 <div class="row" style="justify-content:center;margin-top:18px"><button id="again">${T('Continuer','Keep going')}</button>${st.prac>=PRAC_GOAL?`<button class="soft" id="test">${T('Passer le test de l’unité','Take the unit test')}</button>`:''}<button class="ghost" id="home">${T('Retour à l’unité','Back to the unit')}</button></div></div>`};
BIND.psum=()=>{$('#again').onclick=()=>startPractice(cur.sess.uid);const t=$('#test');if(t)t.onclick=()=>startUnitTest(cur.sess.uid);$('#home').onclick=()=>go('unit',{unit:cur.sess.uid})};

/* ---- tests (unit, term, fraction, mixed) ---- */
let timerId=null;function stopTimer(){clearInterval(timerId);timerId=null}
function startUnitTest(uid){const k=kid(),u=UNIT[uid];const qs=testQs(u,10,Math.max(2,lvl(mst(k,uid).m)));startTest({type:'unit',subj:u.subj,unit:uid,secs:0,items:qs.map(q=>({u,q}))})}
function startTerm(t){const k=kid(),sid=cur.subj,tu=units(k.grade,sid).filter(u=>u.term===t);const per=Math.floor(20/tu.length),extra=20-per*tu.length;const ex=shuffle(tu).slice(0,extra).map(u=>u.id);
 let items=[];for(const u of tu){const n=per+(ex.includes(u.id)?1:0);items.push(...testQs(u,n,R(2,3)).map(q=>({u,q})))}startTest({type:'term',subj:sid,term:t,secs:30*60,items:shuffle(items)})}
function startTest(t){t.i=0;t.end=t.secs?Date.now()+t.secs*1000:0;t.items.forEach(it=>it.v=null);cur.test=t;cur.autoMc=false;go('test')}
const testName=t=>t.type==='unit'?T('Test : ','Test: ')+tname(t.unit):t.type==='term'?`${sname(subj(t.subj))} — ${T('examen de l’étape','term exam')} ${t.term}`:t.type==='frac'?T('Grand test des fractions','Big fraction test'):t.type==='mix'?T('Révision mixte','Mixed review'):T('Test','Test');
const clockTxt=end=>{const left=Math.max(0,Math.round((end-Date.now())/1000));return [left,`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`]};
VIEWS.test=()=>{const t=cur.test,it=t.items[t.i];return `<div class="top"><div><h2 style="margin:0">${esc(testName(t))}</h2><span class="mute small">${esc(it.u.name())}</span></div><div class="row"><span class="pill">${T('Question','Question')} ${t.i+1}/${t.items.length}</span>${t.end?`<span class="pill" id="clock">${clockTxt(t.end)[1]}</span>`:''}<button class="ghost" id="quit">${T('Abandonner','Quit')}</button></div></div>
 <div class="bar" style="margin-bottom:14px"><i style="width:${t.i/t.items.length*100}%"></i></div>
 <div class="card pop"><div class="q">${it.q.q}</div>${it.q.vis?`<div class="vis">${it.q.vis}</div>`:''}<div id="inp">${inputHtml(it.q.a)}</div>
 <div class="row" style="margin-top:16px"><button id="tnext">${t.i<t.items.length-1?T('Suivante','Next'):T('Terminer le test','Finish test')}</button><button class="ghost" id="skip">${T('Passer','Skip')}</button></div></div><div id="qconfirm"></div>`};
BIND.test=()=>{const t=cur.test,it=t.items[t.i];bindInput(it.q.a,()=>adv(true));$('#tnext').onclick=()=>adv(true);$('#skip').onclick=()=>adv(false);
 $('#quit').onclick=()=>{$('#qconfirm').innerHTML=`<div class="fb bad">${T('Abandonner ce test ? Tes réponses seront perdues.','Quit this test? Your answers will be lost.')} <button id="qy">${T('Oui, abandonner','Yes, quit')}</button> <button class="ghost" id="qn">${T('Non','No')}</button></div>`;$('#qy').onclick=()=>go(t.unit?'unit':'subj');$('#qn').onclick=()=>$('#qconfirm').innerHTML=''};
 if(t.end&&!timerId)timerId=setInterval(()=>{const [left,s]=clockTxt(t.end);const c=$('#clock');if(c)c.textContent=s;if(left<=0){stopTimer();finishTest()}},500);
 function adv(read){if(read){const v=readAns(it.q.a);if(v==null){toast(T('Écris une réponse ou clique sur Passer.','Enter an answer or press Skip.'));return}it.v=v}else it.v=null;
  if(t.i<t.items.length-1){t.i++;render()}else{stopTimer();finishTest()}}};
function finishTest(){const t=cur.test,k=kid();if(t.finished)return;t.finished=true;let score=0;const per={};
 for(const it of t.items){const r=it.v==null?'bad':check(it.q.a,it.v);it.r=r;const ok=r==='ok';if(ok)score++;const id=it.u.id;per[id]=per[id]||[0,0];per[id][1]++;if(ok)per[id][0]++;
  const m={...mst(k,id)};m.att++;if(ok)m.cor++;m.m=Math.round((ok?m.m+(100-m.m)*.12:m.m*.88)*10)/10;k.mastery[id]=m}
 const p=Math.round(score/t.items.length*100);t.score=score;t.pc=p;t.unlock='';
 k.pts+=score*15;k.stats.ans+=t.items.length;k.stats.cor+=score;bumpDay(k,t.items.length);
 if(t.type==='unit'){const was=ust(k,t.unit);setU(k,t.unit,{best:Math.max(was.best,p),passed:was.passed||p>=PASS});if(p>=PASS&&!was.passed){k.pts+=50;const u=UNIT[t.unit],tu=units(k.grade,u.subj).filter(x=>x.term===u.term),i=tu.findIndex(x=>x.id===u.id);t.unlock=i<tu.length-1?T('Unité débloquée : ','Unit unlocked: ')+esc(tu[i+1].name()):termOpen(k,u.subj,u.term)?T(`Examen de l’étape ${u.term} débloqué !`,`Term ${u.term} exam unlocked!`):''}}
 if(t.type==='term'){const key=termKey(t.subj,k.grade,t.term),was=k.terms[key]||{best:0,passed:false};k.terms[key]={best:Math.max(was.best,p),passed:was.passed||p>=PASS};if(p>=PASS&&!was.passed)k.pts+=150}
 k.tests.push({date:today(),type:t.type,subj:t.subj,unit:t.unit||'',term:t.term||0,score,total:t.items.length});if(k.tests.length>80)k.tests=k.tests.slice(-80);
 t.per=per;checkBadges();save();stopTimer();cur.view='result';render();window.scrollTo(0,0)}
VIEWS.result=()=>{const t=cur.test,p=t.pc,graded=t.type==='unit'||t.type==='term',pass=p>=PASS;
 const msg=graded?(pass?T('Réussi !','Passed!'):T('Presque ! Il faut '+PASS+' % pour réussir.','Almost! You need '+PASS+'% to pass.')):p>=90?T('Extraordinaire !','Outstanding!'):p>=70?T('Très bon travail !','Very good work!'):p>=50?T('Bon effort, continue !','Good effort, keep going!'):T('On va pratiquer ensemble ces notions.','Let’s practise these together.');
 const weak=Object.entries(t.per).filter(([,v])=>v[0]/v[1]<.7).map(([id])=>id);
 const good=graded?pass:p>=70;if(!t.fx){t.fx=1;setTimeout(()=>{if(good){sfx.win();confetti(p===100?200:120)}else sfx.bad()},250)}
 return `<div class="card res pop ${good?'win':''}" style="text-align:center;border-color:${graded?(pass?'var(--ok)':'var(--bad)'):'var(--line)'}">${kpet(kid(),good?'cheer':'think','bob mid')}<span class="small mute">${esc(testName(t))}</span><h2>${msg}</h2><p class="big">${t.score} / ${t.items.length} <span style="font-size:24px">(${pct(p)})</span></p><p class="mute">+${t.score*15} points${graded&&pass?' + '+T('bonus de réussite','pass bonus'):''}</p>
 ${t.unlock?`<p class="pill" style="display:inline-block">${t.unlock}</p>`:''}
 ${weak.length?`<p>${T('À pratiquer','To practise')} :</p><div class="row" style="justify-content:center">${weak.map(id=>`<button class="soft" data-pr="${id}">${esc(tname(id))}</button>`).join('')}</div>`:''}
 <div class="row" style="justify-content:center;margin-top:14px">${graded&&!pass?`<button id="retry">${T('Réessayer','Try again')}</button>`:''}<button ${graded&&!pass?'class="ghost"':''} id="tback">${T('Retour à la matière','Back to the subject')}</button></div></div>
 <h3 style="margin-top:22px">${T('Corrigé','Answer key')}</h3>
 <div style="display:grid;gap:12px">${t.items.map((it,i)=>`<div class="card" style="border-color:${it.r==='ok'?'var(--ok)':'var(--bad)'}"><div class="row" style="justify-content:space-between"><b>${i+1}. ${esc(it.u.name())}</b><span class="pill" style="background:${it.r==='ok'?'var(--okbg)':'var(--badbg)'}">${it.r==='ok'?T('Réussi','Correct'):it.v==null?T('Sans réponse','No answer'):T('À revoir','Review')}</span></div><div style="margin:8px 0">${it.q.q}</div>
 ${it.r==='ok'?'':`<div>${T('Ta réponse','Your answer')} : <b>${it.v==null?'—':yourAns(it.q.a,it.v)}</b> · ${T('Bonne réponse','Right answer')} : <b>${ansHtml(it.q.a)}</b></div><details><summary>${T('Voir l’explication','See the explanation')}</summary><ol class="steps">${it.q.ex.map(x=>`<li>${x}</li>`).join('')}</ol></details>`}</div>`).join('')}</div>`};
BIND.result=()=>{const t=cur.test;$('#tback').onclick=()=>go('subj',{subj:t.subj});const r=$('#retry');if(r)r.onclick=()=>t.type==='unit'?startUnitTest(t.unit):(cur.subj=t.subj,startTerm(t.term));app.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>startPractice(b.dataset.pr))};

/* ---- daily warm-up ---- */
const WARM={g5:['g5_mul','g5_div','g5_fof','g5_feq','g5_fsimp','g5_fdec','g5_dec','g5_int'],s1:['s1_int','s1_pow','g5_fof','s1_fpct','g5_fsimp','s1_fmul','s1_prio','s1_eq']};
function quick(k){const t=pick(WARM[k.grade]);const u=UNIT[t];
 if(t==='g5_mul'&&Math.random()<.6){const a=R(2,12),b=R(2,12);return {u,q:{q:`${a} × ${b} = ?`,a:{k:'num',v:a*b},ex:[`${a} × ${b} = ${a*b}`]}}}
 if(t==='g5_div'){const a=R(2,12),b=R(2,12);return {u,q:{q:`${a*b} ÷ ${a} = ?`,a:{k:'num',v:b},ex:[`${a} × ${b} = ${a*b}`]}}}
 return {u,q:G[t](1,k.name)}}
function startWarm(){const k=kid();cur.warm={qs:Array.from({length:10},()=>quick(k)),i:0,ok:0,end:Date.now()+180000,fb:''};cur.autoMc=true;go('warmq')}
VIEWS.warmq=()=>{const w=cur.warm,it=w.qs[w.i];return `<div class="top"><h2>${T('Échauffement du jour','Daily warm-up')}</h2><div class="row"><span class="pill">${w.i+1}/10</span><span class="pill">${T('Bonnes','Right')} : ${w.ok}</span><span class="pill" id="clock">${clockTxt(w.end)[1]}</span></div></div>
 <div class="card pop" style="max-width:720px"><div class="q" style="font-size:30px">${it.q.q}</div>${it.q.vis?`<div class="vis">${it.q.vis}</div>`:''}<div id="inp">${inputHtml(it.q.a)}</div><div class="row" style="margin-top:16px"><button id="wgo">OK</button></div><div id="fb">${w.fb}</div></div>`};
BIND.warmq=()=>{const w=cur.warm,it=w.qs[w.i];bindInput(it.q.a,go2);$('#wgo').onclick=go2;
 if(!timerId)timerId=setInterval(()=>{const [left,s]=clockTxt(w.end);const c=$('#clock');if(c)c.textContent=s;if(left<=0){stopTimer();endWarm()}},500);
 function go2(){const v=readAns(it.q.a);if(v==null){toast(T('Écris une réponse !','Enter an answer!'));return}const ok=check(it.q.a,v)==='ok';if(ok){w.ok++;kid().pts+=5;sfx.ok()}else sfx.bad();
  w.fb=ok?`<div class="fb ok">${T('Oui !','Yes!')}</div>`:`<div class="fb bad">${T('Réponse','Answer')} : ${ansHtml(it.q.a)}</div>`;
  if(w.i<9){w.i++;render()}else{stopTimer();endWarm()}}};
function endWarm(){const k=kid(),w=cur.warm,d=today();if(w.ended)return;w.ended=true;k.warm[d]=Math.max(k.warm[d]||0,w.ok);const keys=Object.keys(k.warm).sort();if(keys.length>40)delete k.warm[keys[0]];bumpDay(k,10);checkBadges();save();cur.autoMc=false;cur.view='warmres';render()}
VIEWS.warmres=()=>{const w=cur.warm;if(!w.fx){w.fx=1;if(w.ok>=7)setTimeout(()=>{sfx.win();confetti(90)},200)}return `<div class="card pop" style="max-width:600px;margin:auto;text-align:center">${kpet(kid(),w.ok>=7?'cheer':'happy','bob mid')}<h2>${T('Échauffement terminé','Warm-up done')}</h2><p class="big">${w.ok} / 10</p><p>+${w.ok*5} points</p><div class="row" style="justify-content:center"><button id="again">${T('Recommencer','Try again')}</button><button class="ghost" id="home">${T('Mon tableau','My board')}</button></div></div>`};
BIND.warmres=()=>{$('#again').onclick=startWarm;$('#home').onclick=()=>go('dash')};

/* ---- badges & progress ---- */
VIEWS.badges=()=>{const k=kid();const tot=k.stats.ans?k.stats.cor/k.stats.ans*100:0;return `<div class="top"><h2>${T('Badges et progrès','Badges and progress')}</h2>${back()}</div>
 <div class="grid">${BADGES(k).map(b=>`<div class="badge ${k.badges.includes(b[0])?'':'off'}">${medal(k.badges.includes(b[0]),b[4])}<div><b>${b[1]}</b><div class="small mute">${b[2]}</div></div></div>`).join('')}</div>
 <h3 style="margin-top:24px">${T('Mes matières','My subjects')}</h3><p class="small mute">${T('Réussite globale','Overall accuracy')} : ${pct(tot)} · ${k.stats.ans} ${T('questions','questions')} · ${T('meilleure série','best streak')} : ${k.best} ${T('jours','days')}</p>
 <div style="display:grid;gap:10px">${subjectsWith(k.grade).map(s=>{const p=subjProgress(k,s.id);return `<div class="row"><span style="flex:1 1 220px"><b>${sname(s)}</b></span><span class="small mute">${p.p}/${p.n} ${T('unités','units')}</span><span class="bar" style="flex:1 1 160px"><i style="width:${p.pc}%;background:${s.col}"></i></span><b style="width:3.5em;text-align:right">${pct(p.pc)}</b></div>`}).join('')}</div>`};
BIND.badges=()=>{$('#back').onclick=()=>go('dash')};

/* ---- parent ---- */
VIEWS.pin=()=>`<div class="card pop" style="max-width:460px;margin:40px auto;text-align:center"><h2>${S.pin?T('Espace parent','Parent area'):T('Crée ton NIP parent','Create your parent PIN')}</h2><p class="mute">${S.pin?T('Entre ton NIP à 4 chiffres.','Enter your 4-digit PIN.'):T('Choisis 4 chiffres. Les enfants n’auront pas accès à cet espace.','Choose 4 digits. The kids won’t have access to this area.')}</p>
 <form id="pf"><input id="pinI" class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="NIP"><div class="row" style="justify-content:center;margin-top:16px"><button>${T('Entrer','Enter')}</button><button type="button" class="ghost" id="back">${T('Retour','Back')}</button></div></form><div id="pmsg"></div></div>`;
BIND.pin=()=>{$('#back').onclick=()=>go('home');$('#pinI').focus();$('#pf').onsubmit=e=>{e.preventDefault();const v=$('#pinI').value.trim();if(!/^\d{4}$/.test(v)){$('#pmsg').innerHTML=`<div class="fb bad">${T('4 chiffres, s’il te plaît.','4 digits, please.')}</div>`;return}
 if(!S.pin){S.pin=v;save();go('parent')}else if(v===S.pin)go('parent');else{$('#pmsg').innerHTML=`<div class="fb bad">${T('NIP incorrect.','Wrong PIN.')}</div>`;$('#pinI').value=''}}};
function weekCount(k){let n=0,d=today();for(let i=0;i<7;i++){n+=k.days[d]||0;d=dayBefore(d)}return n}
const ptestName=(k,t)=>t.type==='unit'?(UNIT[t.unit]?UNIT[t.unit].name():t.unit):t.type==='term'?`${sname(subj(t.subj)||SUBJ[0])} · ${T('étape','term')} ${t.term}`:t.type==='frac'?T('Test fractions','Fraction test'):t.type==='mix'?T('Révision mixte','Mixed review'):t.type==='kdefi'?(KTM[t.unit]?KTM[t.unit].fr:'')+' · '+T('défi','challenge'):T('Examen','Exam');
VIEWS.parent=()=>`<div class="top"><h2>${T('Tableau de bord parent','Parent dashboard')}</h2><button class="ghost" id="back">${T('Quitter','Exit')}</button></div>
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));align-items:start">${Object.entries(S.kids).map(([id,k])=>{if(k.grade==='k')return parentK(id,k);const acc=k.stats.ans?k.stats.cor/k.stats.ans*100:0;
 const all=subjectsWith(k.grade).flatMap(s=>units(k.grade,s.id));const weak=all.filter(u=>mst(k,u.id).att>=5&&mst(k,u.id).m<50);const failed=all.filter(u=>{const s=ust(k,u.id);return s.best>=0&&!s.passed});
 const days7=[];let d=today();for(let i=0;i<7;i++){days7.unshift([d,k.days[d]||0]);d=dayBefore(d)}const mx=Math.max(k.goal,...days7.map(x=>x[1]));
 return `<div class="card" style="border-color:${k.color}"><div class="row"><span class="pav">${kpet(k,'happy')}</span><div><h3 style="margin:0">${esc(k.name)}</h3><span class="small mute">${gradeName(k.grade)}</span></div></div>
 <div class="row" style="gap:22px;margin:14px 0"><div><b class="big" style="font-size:28px">${k.pts}</b><div class="small mute">points</div></div><div><b class="big" style="font-size:28px">${pct(acc)}</b><div class="small mute">${T('réussite','accuracy')}</div></div><div><b class="big" style="font-size:28px">${weekCount(k)}</b><div class="small mute">${T('questions (7 j)','questions (7 d)')}</div></div><div><b class="big" style="font-size:28px">${liveStreak(k)}</b><div class="small mute">${T('jours de suite','day streak')}</div></div></div>
 <p class="small mute" style="margin:0 0 4px">${T('Questions par jour (ligne = objectif)','Questions per day (line = goal)')}</p>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:90px;position:relative;border-bottom:2px solid var(--line)">${days7.map(([dd,n])=>`<div title="${dd}: ${n}" style="height:${Math.max(2,n/mx*100)}%;background:${n>=k.goal?k.color:'var(--line)'};border-radius:6px 6px 0 0"></div>`).join('')}<div style="position:absolute;left:0;right:0;bottom:${k.goal/mx*100}%;border-top:2px dashed var(--mute)"></div></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px" class="small mute">${days7.map(([dd])=>`<span style="text-align:center">${dd.slice(8)}</span>`).join('')}</div>
 <h3 style="margin-top:16px">${T('Par matière','By subject')}</h3><table><thead><tr><th>${T('Matière','Subject')}</th><th>${T('Unités réussies','Units passed')}</th><th>${T('Examens d’étape','Term exams')}</th></tr></thead><tbody>${subjectsWith(k.grade).map(s=>{const p=subjProgress(k,s.id);return `<tr><td><b>${sname(s)}</b></td><td><div class="bar" style="width:70px;display:inline-block;vertical-align:middle"><i style="width:${p.pc}%;background:${s.col}"></i></div> ${p.p}/${p.n}</td><td>${[1,2,3].map(t=>{const x=k.terms[termKey(s.id,k.grade,t)];return `<span class="chip ${x?x.passed?'on':'no':''}">É${t} ${x?pct(x.best):'—'}</span>`}).join(' ')}</td></tr>`}).join('')}</tbody></table>
 ${weak.length?`<div class="fb bad small"><b>${T('Points faibles (maîtrise sous 50 %)','Weak spots (mastery under 50%)')}</b> : ${weak.map(u=>esc(u.name())).join(', ')}</div>`:''}
 ${failed.length?`<div class="fb hint small"><b>${T('Tests d’unité à reprendre','Unit tests to retake')}</b> : ${failed.map(u=>esc(u.name())+' ('+pct(ust(k,u.id).best)+')').join(', ')}</div>`:''}
 <details style="margin-top:12px"><summary><b>${T('Détail de la maîtrise par unité','Mastery by unit')}</b></summary><table><thead><tr><th>${T('Unité','Unit')}</th><th>${T('Essais','Tries')}</th><th>${T('Maîtrise','Mastery')}</th></tr></thead><tbody>${all.map(u=>{const r=mst(k,u.id);return `<tr><td>${u.strand==='f'?'<span class="tag">½</span> ':''}${esc(u.name())}</td><td>${r.att}</td><td>${pct(r.m)}</td></tr>`}).join('')}</tbody></table></details>
 <h3 style="margin-top:16px">${T('Tests récents','Recent tests')}</h3>${k.tests.length?`<table><tbody>${k.tests.slice(-8).reverse().map(t=>`<tr><td>${esc(t.date)}</td><td>${esc(ptestName(k,t))}</td><td><b>${t.score}/${t.total}</b></td></tr>`).join('')}</tbody></table>`:`<p class="small mute">${T('Aucun test.','No tests yet.')}</p>`}
 ${kidSettings(id,k)}</div>`}).join('')}</div>
 <div class="card" style="margin-top:16px"><h3>${T('Déblocage des unités','Unit unlocking')}</h3><p class="small">${T('Par défaut, chaque unité se débloque quand le test de l’unité précédente est réussi (70 %), et l’examen d’étape quand toutes les unités de l’étape sont réussies. Chaque étape commence débloquée, pour suivre ce qui se fait en classe.','By default, each unit unlocks when the previous unit test is passed (70%), and the term exam unlocks when every unit in the term is passed. Each term starts unlocked, so the kids can follow what is being taught in class.')}</p>
 <button id="free" class="${S.free?'':'soft'}">${S.free?T('Tout est débloqué — remettre le blocage','Everything unlocked — turn locking back on'):T('Tout débloquer','Unlock everything')}</button></div>
 <div class="card" style="margin-top:16px"><h3>${T('NIP','PIN')}</h3><div class="row"><input id="newpin" class="pin" type="password" inputmode="numeric" maxlength="4" aria-label="${T('nouveau NIP','new PIN')}" style="font-size:22px;width:130px"><button id="setpin">${T('Changer le NIP','Change PIN')}</button></div>
 <p class="small mute">${window.claude?T('La progression est enregistrée dans votre compte Claude et sur cet appareil.','Progress is saved to your Claude account and on this device.'):T('La progression est enregistrée sur cet appareil seulement.','Progress is saved on this device only.')}</p></div>
 <div class="card" style="margin-top:16px"><h3>${T('Sauvegarde','Backup')}</h3><p class="small">${T('Télécharge un fichier avec toute la progression des enfants, puis garde-le en lieu sûr (par exemple dans Fichiers ou iCloud Drive). Tu pourras le restaurer sur cet appareil ou un autre.','Download a file with all of the kids’ progress and keep it somewhere safe (for example in Files or iCloud Drive). You can restore it on this device or another one.')}${S.lastBackup?' '+T('Dernière sauvegarde : ','Last backup: ')+esc(S.lastBackup):''}</p>
 <div class="row"><button id="bk">${T('Télécharger une sauvegarde','Download a backup')}</button><button class="soft" id="rs">${T('Restaurer une sauvegarde','Restore a backup')}</button><input type="file" id="rsf" accept=".json,application/json" hidden></div><div id="rsmsg"></div></div>`;
BIND.parent=()=>{$('#back').onclick=()=>go('home');
 app.querySelectorAll('[data-goal]').forEach(i=>i.onchange=()=>{const v=Math.max(5,Math.min(100,parseInt(i.value)||20));S.kids[i.dataset.goal].goal=v;save();toast(T('Enregistré','Saved'))});
 app.querySelectorAll('[data-name]').forEach(i=>i.onchange=()=>{const v=i.value.trim().slice(0,20);if(v){S.kids[i.dataset.name].name=v;save();toast(T('Enregistré','Saved'));render()}});
 app.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>{S.kids[b.dataset.gr].grade=b.dataset.v;save();render()});
 app.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{const id=b.dataset.reset,box=$('#rc_'+id);box.innerHTML=`<div class="fb bad small">${T('Effacer toute la progression de ','Erase all progress for ')}${esc(S.kids[id].name)} ? ${T('C’est définitif.','This cannot be undone.')} <button id="ry">${T('Oui, effacer','Yes, erase')}</button> <button class="ghost" id="rn">${T('Annuler','Cancel')}</button></div>`;
  $('#ry').onclick=()=>{const k=S.kids[id];S.kids[id]={...newKid(k.name,k.grade,k.color),pet:k.pet};S.kids[id].goal=k.goal;save();render()};$('#rn').onclick=()=>box.innerHTML=''});
 $('#free').onclick=()=>{S.free=!S.free;save();render()};
 $('#bk').onclick=()=>{S.lastBackup=today();save();const blob=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`quest-sauvegarde-${today()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast(T('Sauvegarde téléchargée','Backup downloaded'))};
 $('#rs').onclick=()=>$('#rsf').click();
 $('#rsf').onchange=async e=>{const f=e.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text());if(!d||!d.kids||!d.kids.bolbol)throw 0}catch(x){$('#rsmsg').innerHTML=`<div class="fb bad">${T('Ce fichier n’est pas une sauvegarde valide.','This file is not a valid backup.')}</div>`;return}
  const sum=Object.values(d.kids).map(k=>`${esc(k.name)} : ${k.pts||0} pts`).join(' · ');
  $('#rsmsg').innerHTML=`<div class="fb hint">${T('Remplacer la progression actuelle par cette sauvegarde ?','Replace the current progress with this backup?')} (${sum}) <button id="rsy">${T('Oui, restaurer','Yes, restore')}</button> <button class="ghost" id="rsn">${T('Annuler','Cancel')}</button></div>`;
  $('#rsn').onclick=()=>{$('#rsmsg').innerHTML='';e.target.value=''};
  $('#rsy').onclick=()=>{const pin=S.pin;S=migrate(d);if(!S.pin)S.pin=pin;L=S.lang||L;save();toast(T('Progression restaurée','Progress restored'));render()}};
 $('#setpin').onclick=()=>{const v=$('#newpin').value.trim();if(/^\d{4}$/.test(v)){S.pin=v;save();toast(T('NIP changé','PIN changed'));$('#newpin').value=''}else toast(T('4 chiffres, s’il te plaît.','4 digits, please.'))}};

/* ============ Petits : French from scratch for a 5-year-old (grade 'k') ============ */
/* Everything is picture + voice, so she never has to read to play. */
const SHP={cercle:'<circle cx="50" cy="50" r="42"/>',carre:'<rect x="10" y="10" width="80" height="80" rx="5"/>',triangle:'<path d="M50 6L95 90H5z"/>',rectangle:'<rect x="3" y="24" width="94" height="52" rx="5"/>',etoile:'<path d="M50 3l13.5 30.5 33 3-25 22 7.5 32.5L50 74 21 91l7.5-32.5-25-22 33-3z"/>',coeur:'<path d="M50 92S5 63 5 33a23 23 0 0 1 45-7 23 23 0 0 1 45 7c0 30-45 59-45 59z"/>',ovale:'<ellipse cx="50" cy="50" rx="46" ry="30"/>',losange:'<path d="M50 3l40 47-40 47-40-47z"/>'};
const KT=[
 {id:'k_hi',fr:'Bonjour !',en:'Hello!',e:'👋',col:'#f0600f',items:[['bonjour','hello','🌞'],['au revoir','goodbye','👋'],['merci','thank you','🙏'],['oui','yes','👍'],['non','no','👎'],['bonne nuit','good night','🌙'],['je t’aime','I love you','❤️'],['bravo','well done','👏']]},
 {id:'k_col',fr:'Les couleurs',en:'Colours',e:'🎨',col:'#d6246e',items:[['rouge','red',{c:'#e11d48'}],['bleu','blue',{c:'#2563eb'}],['jaune','yellow',{c:'#facc15'}],['vert','green',{c:'#16a34a'}],['orange','orange',{c:'#f97316'}],['violet','purple',{c:'#8b5cf6'}],['rose','pink',{c:'#f472b6'}],['brun','brown',{c:'#8b5a2b'}],['noir','black',{c:'#161616'}],['blanc','white',{c:'#ffffff'}],['gris','grey',{c:'#9ca3af'}]]},
 {id:'k_n1',fr:'Les nombres de 1 à 10',en:'Numbers 1 to 10',e:'🔢',col:'#1f6feb',num:1,items:[['un','one',{n:1}],['deux','two',{n:2}],['trois','three',{n:3}],['quatre','four',{n:4}],['cinq','five',{n:5}],['six','six',{n:6}],['sept','seven',{n:7}],['huit','eight',{n:8}],['neuf','nine',{n:9}],['dix','ten',{n:10}]]},
 {id:'k_ani',fr:'Les animaux',en:'Animals',e:'🐶',col:'#0e8f6e',items:[['le chat','cat','🐱'],['le chien','dog','🐶'],['l’oiseau','bird','🐦'],['le poisson','fish','🐟'],['le lapin','rabbit','🐰'],['la vache','cow','🐮'],['le cheval','horse','🐴'],['le cochon','pig','🐷'],['le canard','duck','🦆'],['l’ours','bear','🐻'],['le lion','lion','🦁'],['la souris','mouse','🐭']]},
 {id:'k_fam',fr:'La famille',en:'Family',e:'👨‍👩‍👧',col:'#6d4aff',items:[['maman','mom','👩'],['papa','dad','👨'],['le bébé','baby','👶'],['la sœur','sister','👧'],['le frère','brother','👦'],['grand-maman','grandma','👵'],['grand-papa','grandpa','👴'],['la famille','family','👨‍👩‍👧‍👦']]},
 {id:'k_body',fr:'Mon corps',en:'My body',e:'🙂',col:'#e8590c',items:[['les yeux','eyes','👀'],['le nez','nose','👃'],['la bouche','mouth','👄'],['l’oreille','ear','👂'],['la main','hand','✋'],['le pied','foot','🦶'],['les dents','teeth','🦷'],['le bras','arm','💪'],['la jambe','leg','🦵'],['la langue','tongue','👅']]},
 {id:'k_food',fr:'Miam ! La nourriture',en:'Yum! Food',e:'🍎',col:'#c2410c',items:[['la pomme','apple','🍎'],['la banane','banana','🍌'],['la fraise','strawberry','🍓'],['l’orange','orange','🍊'],['les raisins','grapes','🍇'],['le pain','bread','🍞'],['le lait','milk','🥛'],['l’eau','water','💧'],['le fromage','cheese','🧀'],['l’œuf','egg','🥚'],['le gâteau','cake','🎂'],['la carotte','carrot','🥕']]},
 {id:'k_shp',fr:'Les formes',en:'Shapes',e:'⭐',col:'#0891b2',items:[['le cercle','circle',{s:'cercle',c:'#e11d48'}],['le carré','square',{s:'carre',c:'#2563eb'}],['le triangle','triangle',{s:'triangle',c:'#16a34a'}],['le rectangle','rectangle',{s:'rectangle',c:'#f97316'}],['l’étoile','star',{s:'etoile',c:'#eab308'}],['le cœur','heart',{s:'coeur',c:'#ec4899'}],['l’ovale','oval',{s:'ovale',c:'#8b5cf6'}],['le losange','diamond',{s:'losange',c:'#0d9488'}]]},
 {id:'k_clo',fr:'Mes vêtements',en:'My clothes',e:'🧤',col:'#b7791f',items:[['le chandail','shirt','👕'],['le pantalon','pants','👖'],['la robe','dress','👗'],['la casquette','cap','🧢'],['les bottes','boots','👢'],['les chaussettes','socks','🧦'],['le manteau','coat','🧥'],['les mitaines','mittens','🧤'],['le foulard','scarf','🧣'],['les souliers','shoes','👟']]},
 {id:'k_home',fr:'À la maison',en:'At home',e:'🏠',col:'#be185d',items:[['la maison','house','🏠'],['le lit','bed','🛏️'],['la chaise','chair','🪑'],['la porte','door','🚪'],['le livre','book','📖'],['le ballon','ball','⚽'],['l’auto','car','🚗'],['le vélo','bike','🚲'],['l’arbre','tree','🌳'],['la fleur','flower','🌸'],['le crayon','pencil','✏️']]},
 {id:'k_wea',fr:'La météo et les saisons',en:'Weather and seasons',e:'⛄',col:'#2b7bb9',items:[['le soleil','sun','☀️'],['la pluie','rain','🌧️'],['la neige','snow','❄️'],['le nuage','cloud','☁️'],['le vent','wind','🌬️'],['l’hiver','winter','⛄'],['le printemps','spring','🌷'],['l’été','summer','🏖️'],['l’automne','fall','🍂']]},
 {id:'k_n2',fr:'Les nombres de 11 à 20',en:'Numbers 11 to 20',e:'🎈',col:'#4338ca',num:2,items:[['onze','eleven',{n:11}],['douze','twelve',{n:12}],['treize','thirteen',{n:13}],['quatorze','fourteen',{n:14}],['quinze','fifteen',{n:15}],['seize','sixteen',{n:16}],['dix-sept','seventeen',{n:17}],['dix-huit','eighteen',{n:18}],['dix-neuf','nineteen',{n:19}],['vingt','twenty',{n:20}]]}];
for(const t of KT)t.items=t.items.map(a=>({fr:a[0],en:a[1],p:a[2]}));
const KTM=Object.fromEntries(KT.map(t=>[t.id,t]));
const KDEFI=8;
const COUNTERS=['🍎','⭐','🐞','🎈','🐟','🌸','🧁','🐥'];

/* ---- voice: built-in iPad voices work offline; Québec French first ---- */
const VO={fr:null,en:null},canSay='speechSynthesis' in window;
function pickVoices(){const vs=speechSynthesis.getVoices(),f=l=>vs.find(v=>v.lang.replace('_','-').toLowerCase().startsWith(l));VO.fr=f('fr-ca')||f('fr');VO.en=f('en-ca')||f('en-us')||f('en')}
if(canSay){pickVoices();speechSynthesis.onvoiceschanged=pickVoices}
function say(text,lang='fr',o={}){if(!canSay){o.end&&o.end();return}const u=new SpeechSynthesisUtterance(text);u.lang=lang==='fr'?'fr-CA':'en-CA';if(VO[lang])u.voice=VO[lang];u.rate=o.rate||.82;u.pitch=1.05;if(o.start)u.onstart=o.start;if(o.end)u.onend=o.end;if(!o.queue)speechSynthesis.cancel();speechSynthesis.speak(u)}
const hush=()=>{if(canSay)speechSynthesis.cancel()};
const ISPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

/* ---- pictures ---- */
function kpic(p){if(typeof p==='string')return `<span class="kemo">${p}</span>`;if(p.n!=null)return `<span class="knum">${p.n}</span>`;
 if(p.s)return `<svg class="kshp" viewBox="0 0 100 100" aria-hidden="true"><g fill="${p.c}" stroke="rgba(0,0,0,.15)" stroke-width="2">${SHP[p.s]}</g></svg>`;return `<span class="kcol" style="background:${p.c}"></span>`}
const kcount=(n,e)=>`<span class="kcnt ${n>10?'many':''}">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
const kLearnPic=it=>it.p.n!=null?`<span class="knumwrap">${kpic(it.p)}${kcount(it.p.n,'🍎')}</span>`:kpic(it.p);
const kstars=(k,t)=>{const b=ust(k,t.id).best;const n=b>=100?3:b>=PASS?2:b>0?1:0;return '★'.repeat(n)+'<span style="opacity:.35">'+'★'.repeat(3-n)+'</span>'};
const kNext=k=>{const l=k.lastU&&KTM[k.lastU];if(l&&!ust(k,l.id).passed)return l;return KT.find(t=>!ust(k,t.id).passed)||null};
const kStickers=k=>KT.filter(t=>ust(k,t.id).passed).length;
const KBADGES=()=>[
 ['first',T('Première étoile','First star'),T('Réussir une première question','Get a first answer right'),k=>k.stats.cor>=1,'★'],
 ['klook',T('Toutes les images','All the pictures'),T('Regarder les images de tous les thèmes','Look at the pictures in every theme'),k=>KT.every(t=>ust(k,t.id).les),'12'],
 ['kstk1',T('Premier autocollant','First sticker'),T('Réussir un premier défi','Pass a first challenge'),k=>kStickers(k)>=1,'1'],
 ['kstk6',T('Six autocollants','Six stickers'),T('Réussir 6 défis','Pass 6 challenges'),k=>kStickers(k)>=6,'6'],
 ['kall',T('Album complet','Full album'),T('Réussir tous les défis','Pass every challenge'),k=>kStickers(k)===KT.length,'12'],
 ['run10',T('En feu','On fire'),T('10 bonnes réponses de suite','10 right answers in a row'),k=>k.stats.maxRun>=10,'10'],
 ['test100',T('Sans faute','Perfect'),T('8 sur 8 à un défi','8 out of 8 on a challenge'),k=>k.tests.some(t=>t.score===t.total),'8'],
 ['streak3',T('3 jours de suite','3-day streak'),T('Finir la mission du jour 3 jours de suite','Finish the daily mission 3 days in a row'),k=>k.best>=3,'3'],
 ['p500',T('500 points','500 points'),T('Gagner 500 points','Earn 500 points'),k=>k.pts>=500,'500']];

/* ---- dashboard ---- */
function kGreet(k){const done=k.days[today()]||0;if(!k.stats.ans)return T(`Salut ${k.name} ! On apprend le français ensemble ? Touche-moi pour m’entendre !`,`Hi ${k.name}! Let’s learn French together! Tap me to hear me talk!`);
 if(done>=k.goal)return T('Bravo ! Ta mission du jour est finie.','Well done! Today’s mission is done.');
 return pick(T([`Coucou ${k.name} !`,'On joue avec les mots ?','Choisis une image !'],[`Hi ${k.name}!`,'Shall we play with words?','Pick a picture!']))}
VIEWS.kdash=()=>{const k=kid(),d=today(),done=k.days[d]||0,g=k.goal,lv=lvInfo(k.pts),nx=kNext(k),ns=kStickers(k);
 return `<section class="sky bleed">${scene()}<div class="skyin dashin">
 <div class="buddy"><div class="bubble pop">${esc(kGreet(k))}</div><button class="petbtn" id="kpet" aria-label="${T('Dire bonjour','Say hello')}">${kpet(k,done>=g?'cheer':'happy','bob big')}</button><button class="chipb" id="buddy">${T('Changer mon compagnon','Change my buddy')}</button></div>
 <div class="hud pop"><div class="row" style="gap:14px;flex-wrap:nowrap"><span class="lvbig"><small>${T('niv.','lvl')}</small>${lv.n}</span><div style="flex:1"><b class="rank">${leaf}${lv.rank}</b><div class="xp"><i style="width:${lv.pc}%"></i></div></div></div>
 <div class="stats"><div>${ring(done/g*100,'var(--k)',62,Math.min(done,g)+'')}<span>${T(`sur ${g} aujourd’hui`,`of ${g} today`)}</span></div><div><span class="ico flame">${liveStreak(k)}</span><span>${T('jours de suite','day streak')}</span></div><div><span class="ico gem">${k.pts}</span><span>points</span></div><div><span class="ico med">${ns}</span><span>${T('autocollants','stickers')}</span></div></div></div></div></section>
 ${nx?`<button class="cont pop" id="cont" style="--sc:${nx.col}"><span class="kemo sm">${nx.e}</span><span><small>${T('On continue !','Let’s keep going!')}</small><b>${nx.fr}</b><small>${nx.en}</small></span><span class="go">Go !</span></button>`:''}
 <h2 class="sec">${T('Mes thèmes','My themes')}</h2>
 <div class="ktiles">${KT.map(t=>{const s=ust(k,t.id);return `<button class="ktile" data-kt="${t.id}" style="--sc:${t.col}">${s.passed?'<span class="stk">🏅</span>':''}<span class="kemo">${t.e}</span><b>${t.fr}</b><span class="ken">${t.en}</span><span class="kst">${kstars(k,t)}</span></button>`}).join('')}
 <button class="ktile" id="album" style="--sc:#c2417a"><span class="kemo">📒</span><b>${T('Mon album','My album')}</b><span class="ken">${ns}/${KT.length} ${T('autocollants','stickers')}</span></button></div>`};
BIND.kdash=()=>{const k=kid();$('#buddy').onclick=()=>go('buddy');$('#kpet').onclick=()=>{say(`Bonjour ${k.name} !`);const p=$('#kpet svg');if(p){p.classList.remove('jump');void p.offsetWidth;p.classList.add('jump')}};
 app.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{sfx.tap();go('ktheme',{kt:b.dataset.kt})});$('#album').onclick=()=>go('kalbum');
 const c=$('#cont');if(c)c.onclick=()=>go('ktheme',{kt:kNext(k).id})};

/* ---- theme page: look, play, challenge ---- */
VIEWS.ktheme=()=>{const k=kid(),t=KTM[cur.kt],s=ust(k,t.id);k.lastU=t.id;const nx=s.passed?0:!s.les?1:s.prac<PRAC_GOAL?2:3;
 const tip=s.passed?T('Tu as gagné l’autocollant !','You won the sticker!'):!s.les?T('Regarde d’abord les images !','Look at the pictures first!'):s.prac<PRAC_GOAL?T('On joue ensemble ?','Shall we play together?'):T('Prête pour le défi ?','Ready for the challenge?');
 const st=(n,ico,title,desc,btn,id,done)=>`<div class="stone kstone ${done?'done':''} ${nx===n?'nx':''}"><span class="kemo">${ico}</span><span class="sn">${done?ICK:n}</span><h3>${title}</h3><p class="small">${desc}</p><button id="${id}" class="${nx===n?'':'soft'}">${btn}</button></div>`;
 return `<section class="band bleed" style="--sc:${t.col}"><div class="bandin"><div>${back()}<h1><button class="say" id="tsay" aria-label="${T('Écouter','Listen')}">${ISPK}</button> ${t.fr}</h1><p>${t.en} · ${t.items.length} ${T('mots','words')} · <span class="stars">${kstars(k,t)}</span></p></div>
 <div class="buddy sm"><div class="bubble">${tip}</div>${kpet(k,s.passed?'cheer':'happy','bob')}</div></div></section>
 <div class="stones" style="--sc:${t.col}">
 ${st(1,'👀',T('Regarder et écouter','Look and listen'),T('Touche les images pour entendre les mots.','Tap the pictures to hear the words.'),s.les?T('Revoir les images','See them again'):T('Commencer','Start'),'s1',s.les)}
 ${st(2,'⭐',T('Jouer','Play'),T('Écoute et trouve la bonne image.','Listen and find the right picture.')+`<span class="dots">${Array.from({length:PRAC_GOAL},(_,i)=>`<i class="${i<s.prac?'on':''}"></i>`).join('')}</span>`,T('Jouer','Play'),'s2',s.prac>=PRAC_GOAL)}
 ${st(3,'🏆',T('Le défi','The challenge'),T(`${KDEFI} questions. Gagne l’autocollant !`,`${KDEFI} questions. Win the sticker!`)+(s.best>=0?' '+T('Meilleur : ','Best: ')+pct(s.best):''),s.passed?T('Refaire le défi','Do it again'):T('Le défi !','Challenge!'),'s3',s.passed)}
 </div>`};
BIND.ktheme=()=>{const t=KTM[cur.kt];$('#back').onclick=()=>{hush();go('dash')};$('#tsay').onclick=()=>say(t.fr.replace(/ !$/,''));
 $('#s1').onclick=()=>go('klearn',{ci:0});$('#s2').onclick=()=>kStart('play');$('#s3').onclick=()=>kStart('defi')};

/* ---- look and listen (picture cards) ---- */
VIEWS.klearn=()=>{const k=kid(),t=KTM[cur.kt],i=cur.ci,it=t.items[i],last=i===t.items.length-1;if(last&&!ust(k,t.id).les){setU(k,t.id,{les:1});checkBadges();save()}
 return `<div class="top"><h2 style="margin:0">${t.fr} <span class="small mute">${t.en}</span></h2>${back()}</div>
 <div class="kprog">${t.items.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>
 <div class="kcard pop" style="--sc:${t.col}"><button class="kbig" id="kpic" aria-label="${T('Écouter','Listen')}">${kLearnPic(it)}</button>
 <button class="kfr" id="kfr">${ISPK}<span>${esc(it.fr)}</span></button><button class="ken2" id="ken" lang="en">${esc(it.en)}</button></div>
 <div class="row knav"><button class="soft kar" id="prev" ${i?'':'disabled'} aria-label="${T('Précédent','Previous')}">◀</button>${last?`<button class="kgo" id="kdone">${T('J’ai fini ! On joue ?','Done! Let’s play?')}</button>`:`<button class="kar" id="next" aria-label="${T('Suivant','Next')}">▶</button>`}</div>`};
BIND.klearn=()=>{const t=KTM[cur.kt],it=t.items[cur.ci];const hear=()=>say(it.fr);
 $('#back').onclick=()=>{hush();go('ktheme')};$('#kpic').onclick=hear;$('#kfr').onclick=hear;$('#ken').onclick=()=>say(it.en,'en');
 const p=$('#prev');p.onclick=()=>{cur.ci--;render()};const n=$('#next');if(n)n.onclick=()=>{cur.ci++;render()};const d=$('#kdone');if(d)d.onclick=()=>kStart('play');
 if(cur.said!==cur.kt+cur.ci){cur.said=cur.kt+cur.ci;hear()}};

/* ---- play and challenge ---- */
function kMakeQ(t,idx,s){const it=t.items[idx];const types=t.num===1?['hear','hear','count']:['hear','hear','see'];const type=pick(types);
 const others=shuffle(t.items.filter((_,j)=>j!==idx)).slice(0,2);const opts=shuffle([it,...others]);return {t:it,type,opts,ans:opts.indexOf(it),cnt:pick(COUNTERS)}}
function kStart(mode){const t=KTM[cur.kt],total=mode==='defi'?KDEFI:10;const s={tid:t.id,mode,total,n:0,res:[],recent:[],q:null};
 if(mode==='defi')s.order=shuffle(t.items.map((_,i)=>i)).slice(0,KDEFI);cur.ks=s;hush();go('kq')}
function kNewQ(){const s=cur.ks,t=KTM[s.tid];let idx;if(s.mode==='defi')idx=s.order[s.n%s.order.length];else{let g=0;do{idx=R(0,t.items.length-1)}while(s.recent.includes(idx)&&++g<40);s.recent.push(idx);if(s.recent.length>3)s.recent.shift()}
 s.q=kMakeQ(t,idx,s);s.tries=0;s.wrong=[];s.done=false;s.mood='happy'}
function kPrompt(q){if(q.type==='hear')say(q.t.fr);else if(q.type==='count')say('Combien ?');else{const bs=()=>[...app.querySelectorAll('[data-o]')];
 q.opts.forEach((o,i)=>say(o.fr,'fr',{queue:i>0,start:()=>bs().forEach((b,j)=>b.classList.toggle('hl',j===i)),end:i===q.opts.length-1?()=>bs().forEach(b=>b.classList.remove('hl')):null}))}}
VIEWS.kq=()=>{const s=cur.ks,t=KTM[s.tid],k=kid();if(!s.q)kNewQ();const q=s.q;
 const prompt=q.type==='hear'?`<button class="khear" id="hear">${ISPK}<span>${T('Écoute, puis touche la bonne image','Listen, then tap the right picture')}</span></button>`
  :q.type==='count'?`<div class="kshow">${kcount(q.t.p.n,q.cnt)}</div><p class="kask"><button class="say" id="hear" aria-label="${T('Écouter','Listen')}">${ISPK}</button> Combien ? <span class="mute">${L==='en'?'How many?':''}</span></p>`
  :`<div class="kshow">${kpic(q.t.p)}</div><p class="kask"><button class="say" id="hear" aria-label="${T('Écouter','Listen')}">${ISPK}</button> ${T('Comment on dit en français ?','How do you say it in French?')}</p>`;
 const opt=(o,i)=>`<button class="kopt ${q.type==='hear'?'pic':q.type==='count'?'num':'word'} ${s.wrong.includes(i)?'no':''} ${s.done&&i===q.ans?'yes':''}" data-o="${i}" ${s.done||s.wrong.includes(i)?'disabled':''} aria-label="${esc(q.type==='hear'?T('image','picture')+' '+(i+1):o.fr)}">${q.type==='hear'?kpic(o.p):q.type==='count'?`<span class="knum">${o.p.n}</span>`:esc(o.fr)}</button>`;
 return `<div class="top"><div><h2 style="margin:0">${t.fr}</h2><span class="small mute">${s.mode==='defi'?T('Le défi','The challenge'):T('Jouer','Play')} · ${Math.min(s.n+1,s.total)}/${s.total}</span></div><button class="ghost" id="back">${T('Arrêter','Stop')}</button></div>
 <div class="kstars">${Array.from({length:s.total},(_,i)=>`<i class="${i<s.res.length?(s.res[i]?'on':'off'):''}">★</i>`).join('')}</div>
 <div class="card kqcard pop" style="--sc:${t.col}"><span class="qpet">${kpet(k,s.mood,s.mood==='cheer'?'jump':'')}</span>${prompt}<div class="kopts">${q.opts.map(opt).join('')}</div>
 ${s.done?`<div class="row" style="justify-content:center;margin-top:22px"><button class="kgo" id="knext">${s.n+1<s.total?T('Suivant','Next')+' ▶':T('Fini !','Done!')+' 🎉'}</button></div>`:''}</div>`};
BIND.kq=()=>{const s=cur.ks,q=s.q;$('#back').onclick=()=>{hush();go(s.mode==='play'&&s.res.length?'kpsum':'ktheme')};$('#hear').onclick=()=>kPrompt(q);
 if(s.done){$('#knext').onclick=kAdvance;return}
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>kAnswer(+b.dataset.o));if(!q.said){q.said=1;kPrompt(q)}};
function kAnswer(i){const s=cur.ks,q=s.q,k=kid(),t=KTM[s.tid];if(s.done)return;const right=q.t.fr;
 if(i===q.ans){const first=!s.tries;s.done=true;s.mood='cheer';s.res.push(1);sfx.ok();say(`${pick(['Bravo','Super','Oui','Génial','Bien joué'])} ! ${right} !`);
  if(s.mode==='play'){s.run=(s.run||0)+1;k.stats.maxRun=Math.max(k.stats.maxRun,s.run);k.pts+=first?5:3;record(t.id,true,first);if(s.run%5===0)confetti(50)}
  render();return}
 s.tries++;s.wrong.push(i);sfx.bad();s.mood='think';s.run=0;
 if(s.mode==='play'&&s.wrong.length<q.opts.length-1){say('Essaie encore !');if(q.type==='hear')say(right,'fr',{queue:true});render();return}
 s.done=true;s.res.push(0);if(s.mode==='play')record(t.id,false,false);say(q.type==='count'?`C’est ${right}.`:`C’est… ${right}.`);render()}
function kAdvance(){const s=cur.ks;s.n++;if(s.n>=s.total){s.mode==='defi'?kFinish():go('kpsum');return}s.q=null;render()}
function kFinish(){const s=cur.ks,k=kid(),t=KTM[s.tid];if(s.finished)return;s.finished=true;const score=s.res.reduce((a,b)=>a+b,0),p=Math.round(score/s.total*100);
 const m={...mst(k,t.id)};m.att+=s.total;m.cor+=score;m.m=Math.round((m.m+(p-m.m)*.4)*10)/10;k.mastery[t.id]=m;
 const was=ust(k,t.id);s.pass=p>=PASS;s.newSticker=s.pass&&!was.passed;setU(k,t.id,{best:Math.max(was.best,p),passed:was.passed||s.pass});
 k.pts+=score*10+(s.newSticker?30:0);k.stats.ans+=s.total;k.stats.cor+=score;bumpDay(k,s.total);s.score=score;s.pc=p;
 k.tests.push({date:today(),type:'kdefi',subj:'kfr',unit:t.id,term:0,score,total:s.total});if(k.tests.length>80)k.tests=k.tests.slice(-80);checkBadges();save();go('kres')}
VIEWS.kpsum=()=>{const s=cur.ks,k=kid(),t=KTM[s.tid],st=ust(k,t.id),ok=s.res.reduce((a,b)=>a+b,0);
 return `<div class="card pop kend" style="--sc:${t.col}">${kpet(k,ok>=s.res.length/2?'cheer':'happy','bob mid')}<h2>${T('Bien joué !','Well played!')}</h2><div class="kstars big">${s.res.map(r=>`<i class="${r?'on':'off'}">★</i>`).join('')}</div><p class="big">${ok} / ${s.res.length}</p>
 <div class="row" style="justify-content:center;margin-top:12px"><button class="kgo" id="again">${T('Encore !','Again!')}</button>${st.prac>=PRAC_GOAL?`<button class="kgo" id="defi" style="--k:#e8a400;--kd:#9a6c00">🏆 ${T('Le défi','The challenge')}</button>`:''}<button class="ghost" id="home">${T('Retour','Back')}</button></div></div>`};
BIND.kpsum=()=>{const s=cur.ks;$('#again').onclick=()=>kStart('play');const d=$('#defi');if(d)d.onclick=()=>kStart('defi');$('#home').onclick=()=>go('ktheme',{kt:s.tid});
 const ok=s.res.reduce((a,b)=>a+b,0);if(!s.fx){s.fx=1;say(ok>=s.res.length/2?'Bravo ! Tu as bien joué !':'Bien essayé ! On recommence ?')}};
VIEWS.kres=()=>{const s=cur.ks,k=kid(),t=KTM[s.tid];
 return `<div class="card pop kend ${s.pass?'win':''}" style="--sc:${t.col}">${s.pass?`<div class="sticker pop"><span class="kemo">${t.e}</span></div><h2>${s.newSticker?T('Tu as gagné l’autocollant !','You won the sticker!'):T('Encore réussi !','You did it again!')}</h2>`:`${kpet(k,'think','bob mid')}<h2>${T('Presque ! On pratique encore un peu ?','Almost! Shall we practise a bit more?')}</h2>`}
 <div class="kstars big">${s.res.map(r=>`<i class="${r?'on':'off'}">★</i>`).join('')}</div><p class="big">${s.score} / ${s.total}</p><p class="mute">+${s.score*10+(s.newSticker?30:0)} points</p>
 <div class="row" style="justify-content:center;margin-top:12px">${s.pass?`<button class="kgo" id="album">📒 ${T('Mon album','My album')}</button><button class="ghost" id="home">${T('Mes thèmes','My themes')}</button>`:`<button class="kgo" id="play">⭐ ${T('Jouer','Play')}</button><button class="soft" id="retry">${T('Refaire le défi','Try again')}</button><button class="ghost" id="home">${T('Retour','Back')}</button>`}</div></div>`};
BIND.kres=()=>{const s=cur.ks;const a=$('#album');if(a)a.onclick=()=>go('kalbum');const p=$('#play');if(p)p.onclick=()=>kStart('play');const r=$('#retry');if(r)r.onclick=()=>kStart('defi');$('#home').onclick=()=>go(s.pass?'dash':'ktheme',{kt:s.tid});
 if(!s.fx){s.fx=1;if(s.pass){setTimeout(()=>{sfx.win();confetti(160)},250);say(s.newSticker?'Bravo ! Tu as gagné un autocollant !':'Bravo !')}else{sfx.bad();say('Presque ! On pratique encore un peu ?')}}};

/* ---- sticker album ---- */
VIEWS.kalbum=()=>{const k=kid();return `<div class="top"><h2 style="margin:0">${T('Mon album d’autocollants','My sticker album')}</h2>${back()}</div>
 <div class="card"><div class="album">${KT.map(t=>{const on=ust(k,t.id).passed;return `<button class="slot ${on?'':'off'}" data-kt="${t.id}" style="--sc:${t.col}"><span class="sticker"><span class="kemo">${t.e}</span></span><span>${t.fr}</span><span class="small mute">${t.en}</span></button>`}).join('')}</div></div>
 <h3 style="margin-top:22px">${T('Mes médailles','My medals')}</h3><div class="grid">${KBADGES().map(b=>`<div class="badge ${k.badges.includes(b[0])?'':'off'}">${medal(k.badges.includes(b[0]),b[4])}<div><b>${b[1]}</b><div class="small mute">${b[2]}</div></div></div>`).join('')}</div>`};
BIND.kalbum=()=>{$('#back').onclick=()=>go('dash');app.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{const t=KTM[b.dataset.kt];if(ust(kid(),t.id).passed)say(t.fr.replace(/ !$/,''));else go('ktheme',{kt:t.id})})};

/* ---- parent: card for the little one, shared settings ---- */
const gradeSeg=(id,k)=>`<div class="seg" style="background:var(--line)">${[['k',T('Maternelle','Kindergarten')],['g5',T('5e année','Grade 5')],['s1',T('Sec 1','Sec 1')]].map(([v,n])=>`<button data-gr="${id}" data-v="${v}" class="${k.grade===v?'on':''}" style="color:var(--ink)">${n}</button>`).join('')}</div>`;
const kidSettings=(id,k)=>`<h3 style="margin-top:16px">${T('Réglages','Settings')}</h3>
 <div class="row"><label class="small" for="n_${id}">${T('Prénom','Name')}</label><input id="n_${id}" data-name="${id}" value="${esc(k.name)}" maxlength="20" autocomplete="off" style="width:170px;font-size:18px"></div>
 <div class="row" style="margin-top:8px"><label class="small" for="g_${id}">${T('Objectif quotidien','Daily goal')}</label><input id="g_${id}" data-goal="${id}" type="number" min="5" max="100" value="${k.goal}" style="width:90px;font-size:18px"></div>
 <div class="row" style="margin-top:8px"><span class="small">${T('Niveau','Grade')}</span>${gradeSeg(id,k)}</div>
 <div class="row" style="margin-top:8px"><button class="ghost small" data-reset="${id}">${T('Remettre à zéro','Reset progress')}</button></div><div id="rc_${id}"></div>`;
function parentK(id,k){const acc=k.stats.ans?k.stats.cor/k.stats.ans*100:0;const days7=[];let d=today();for(let i=0;i<7;i++){days7.unshift([d,k.days[d]||0]);d=dayBefore(d)}const mx=Math.max(k.goal,...days7.map(x=>x[1]));
 return `<div class="card" style="border-color:${k.color}"><div class="row"><span class="pav">${kpet(k,'happy')}</span><div><h3 style="margin:0">${esc(k.name)}</h3><span class="small mute">${gradeName(k.grade)} · ${T('le français depuis le début','French from the very start')}</span></div></div>
 <div class="row" style="gap:22px;margin:14px 0"><div><b class="big" style="font-size:28px">${k.pts}</b><div class="small mute">points</div></div><div><b class="big" style="font-size:28px">${pct(acc)}</b><div class="small mute">${T('réussite','accuracy')}</div></div><div><b class="big" style="font-size:28px">${kStickers(k)}/${KT.length}</b><div class="small mute">${T('autocollants','stickers')}</div></div><div><b class="big" style="font-size:28px">${liveStreak(k)}</b><div class="small mute">${T('jours de suite','day streak')}</div></div></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:70px;position:relative;border-bottom:2px solid var(--line)">${days7.map(([dd,n])=>`<div title="${dd}: ${n}" style="height:${Math.max(2,n/mx*100)}%;background:${n>=k.goal?k.color:'var(--line)'};border-radius:6px 6px 0 0"></div>`).join('')}<div style="position:absolute;left:0;right:0;bottom:${k.goal/mx*100}%;border-top:2px dashed var(--mute)"></div></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px" class="small mute">${days7.map(([dd])=>`<span style="text-align:center">${dd.slice(8)}</span>`).join('')}</div>
 <h3 style="margin-top:16px">${T('Par thème','By theme')}</h3><table><thead><tr><th>${T('Thème','Theme')}</th><th>${T('Images','Pictures')}</th><th>${T('Jeu','Play')}</th><th>${T('Défi','Challenge')}</th></tr></thead><tbody>${KT.map(t=>{const s=ust(k,t.id);return `<tr><td>${t.e} <b>${t.fr}</b><br><span class="small mute">${t.en}</span></td><td>${s.les?'✓':'—'}</td><td>${Math.min(s.prac,PRAC_GOAL)}/${PRAC_GOAL}</td><td><span class="chip ${s.passed?'on':s.best>=0?'no':''}">${s.best>=0?pct(s.best):'—'}</span></td></tr>`}).join('')}</tbody></table>
 <p class="small mute">${T('La voix vient de l’iPad. Pour une voix plus naturelle : Réglages › Accessibilité › Contenu énoncé › Voix › Français (Canada).','The voice comes from the iPad. For a more natural voice: Settings › Accessibility › Spoken Content › Voices › French (Canada).')}</p>
 ${kidSettings(id,k)}</div>`}
render();

/* ============ cloud sync (when opened from Claude) ============ */
(async()=>{try{const c=window.claude;if(!c||!c.use)return;const [d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;const ref=d.doc('data/users/'+id+'/state');
 const snap=await ref.get();if(snap.exists){const r=snap.data();if(r&&r.json&&(r.ts||0)>(S.ts||0)){const s=migrate(JSON.parse(r.json));S=s;L=S.lang||L;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(['home','dash','parent','badges','subj','unit'].includes(cur.view))render()}}
 docRef=ref;if(!snap.exists||(snap.data()?.ts||0)<(S.ts||0)){if(S.ts)push()}}catch(e){}})();
}
