{
/* ---------- Ilustrações dos produtos (SVG gerado) ---------- */
const ART = {
  rosary:(f,a)=>`<g fill="none" stroke="${f}" stroke-width="2.5"><ellipse cx="100" cy="82" rx="46" ry="40"/></g>
    <g fill="${f}">${Array.from({length:22},(_,i)=>{const t=i/22*Math.PI*2;return`<circle cx="${100+46*Math.cos(t)}" cy="${82+40*Math.sin(t)}" r="${i%11?4.5:6.5}"/>`}).join('')}</g>
    <path d="M100 122v18" stroke="${f}" stroke-width="2.5"/><circle cx="100" cy="132" r="5" fill="${f}"/>
    <path d="M95 142h10v14h12v9h-12v22H95v-22H83v-9h12z" fill="${a}"/>`,
  statue:(f,a)=>`<ellipse cx="100" cy="176" rx="44" ry="8" fill="#000" opacity=".15"/>
    <path d="M70 172c4-40 8-74 30-104 22 30 26 64 30 104z" fill="${f}"/>
    <path d="M84 172c3-32 6-60 16-80 10 20 13 48 16 80z" fill="#fff" opacity=".85"/>
    <circle cx="100" cy="58" r="13" fill="#f2d5bf"/><path d="M84 66c0-20 8-28 16-28s16 8 16 28c-6-10-26-10-32 0z" fill="${f}"/>
    <circle cx="100" cy="52" r="24" fill="none" stroke="${a}" stroke-width="3"/>
    <path d="M94 118h12v10h-12z" fill="#f2d5bf" opacity=".9"/>`,
  cross:(f,a)=>`<path d="M90 28h20v40h34v20h-34v86H90V88H56V68h34z" fill="${f}"/>
    <path d="M94 32h6v138h-6z" fill="#fff" opacity=".25"/>
    <circle cx="100" cy="78" r="9" fill="${a}"/>`,
  book:(f,a)=>`<path d="M52 44h88a10 10 0 0 1 10 10v116H62a10 10 0 0 1-10-10z" fill="${f}"/>
    <path d="M62 160h88v10H62a5 5 0 0 1 0-10z" fill="#fff"/>
    <path d="M96 70h10v22h18v10h-18v34H96v-34H78V92h18z" fill="${a}"/>
    <path d="M128 44v44l8-6 8 6V44" fill="#c7385a"/>`,
  medal:(f,a)=>`<path d="M84 30l16 26 16-26" fill="none" stroke="${f}" stroke-width="4"/>
    <ellipse cx="100" cy="112" rx="40" ry="52" fill="${a}"/><ellipse cx="100" cy="112" rx="32" ry="43" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
    <path d="M100 82c10 14 12 34 10 56H90c-2-22 0-42 10-56z" fill="#fff" opacity=".8"/><circle cx="100" cy="78" r="7" fill="#fff" opacity=".8"/>
    <circle cx="100" cy="60" r="6" fill="none" stroke="${f}" stroke-width="3"/>`,
  candle:(f,a)=>`<ellipse cx="100" cy="176" rx="40" ry="7" fill="#000" opacity=".15"/>
    <rect x="76" y="78" width="48" height="98" rx="6" fill="#fffaf0"/><rect x="76" y="78" width="12" height="98" fill="#000" opacity=".06"/>
    <rect x="76" y="112" width="48" height="30" fill="${f}"/><path d="M95 120h10v6h6v6h-6v8H95v-8h-6v-6h6z" fill="${a}"/>
    <path d="M100 40c12 14 12 26 0 34-12-8-12-20 0-34z" fill="#f6b73c"/><path d="M100 54c5 6 5 12 0 16-5-4-5-10 0-16z" fill="#fff3b0"/>`,
  scapular:(f,a)=>`<path d="M60 40c0 30 10 50 30 66M140 40c0 30-10 50-30 66" fill="none" stroke="${f}" stroke-width="3"/>
    <rect x="52" y="104" width="44" height="56" rx="4" fill="${f}"/><rect x="104" y="104" width="44" height="56" rx="4" fill="${f}"/>
    <circle cx="74" cy="132" r="12" fill="${a}"/><circle cx="126" cy="132" r="12" fill="${a}"/>`,
  tshirt:(f,a)=>`<path d="M72 36l-36 20 14 30 16-8v96h68V78l16 8 14-30-36-20c-4 12-14 18-28 18s-24-6-28-18z" fill="${f}"/>
    <path d="M72 36c4 12 14 18 28 18s24-6 28-18" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="3"/>
    <path d="M95 84h10v16h14v10h-14v28H95v-28H81v-10h14z" fill="${a}"/>`,
  hoodie:(f,a)=>`<path d="M70 44l-34 22 10 100h22l2-8h60l2 8h22l10-100-34-22c-4-14-16-22-30-22S74 30 70 44z" fill="${f}"/>
    <path d="M78 46c4 16 12 26 22 26s18-10 22-26" fill="#000" opacity=".18"/>
    <path d="M78 130h44v24H78z" fill="#000" opacity=".1"/><path d="M95 88h10v12h12v10h-12v14H95v-14H83v-10h12z" fill="${a}"/>
    <path d="M94 72v20M106 72v20" stroke="#fff" stroke-width="2"/>`,
  cap:(f,a)=>`<path d="M44 122c0-44 26-66 56-66s56 22 56 66z" fill="${f}"/>
    <path d="M30 122h140c4 0 4 12-6 14-30 6-98 6-128 0-10-2-10-14-6-14z" fill="${f}"/><path d="M36 128h128" stroke="#000" stroke-opacity=".2" stroke-width="3"/>
    <circle cx="100" cy="56" r="5" fill="${a}"/><path d="M96 80h8v10h10v8h-10v14h-8V98H86v-8h10z" fill="${a}"/>`,
  veil:(f,a)=>`<path d="M100 30c-46 0-66 40-66 80 0 30 10 54 20 68 14-30 30-46 46-46s32 16 46 46c10-14 20-38 20-68 0-40-20-80-66-80z" fill="${f}"/>
    <path d="M100 30c-46 0-66 40-66 80 0 30 10 54 20 68" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="2 5"/>
    <path d="M100 30c46 0 66 40 66 80 0 30-10 54-20 68" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="2 5"/>
    <path d="M70 70c10 14 50 14 60 0" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="3"/>`,
  bracelet:(f,a)=>`<ellipse cx="100" cy="104" rx="56" ry="36" fill="none" stroke="${f}" stroke-width="2"/>
    <g fill="${f}">${Array.from({length:10},(_,i)=>{const t=i/10*Math.PI*2;return`<circle cx="${100+56*Math.cos(t)}" cy="${104+36*Math.sin(t)}" r="7"/>`}).join('')}</g>
    <path d="M96 128h8v12h8v8h-8v16h-8v-16h-8v-8h8z" fill="${a}"/>`
};
const art = (p,cls='') => `<svg viewBox="0 0 200 200" class="${cls}" role="img" aria-label="${p.name}">
  <rect width="200" height="200" fill="${p.bg}"/><circle cx="100" cy="96" r="78" fill="#fff" opacity=".35"/>${ART[p.art](p.fg,p.ac)}</svg>`;

/* ---------- Catálogo (exemplo) ---------- */
const CATS = [
  {id:'tercos', name:'Terços', group:'religiosos', art:'rosary', bg:'#e7ecfb', fg:'#2443b3', ac:'#c9a227'},
  {id:'imagens', name:'Imagens', group:'religiosos', art:'statue', bg:'#e7ecfb', fg:'#2443b3', ac:'#c9a227'},
  {id:'crucifixos', name:'Crucifixos', group:'religiosos', art:'cross', bg:'#f3eadf', fg:'#7a4b2a', ac:'#c9a227'},
  {id:'livros', name:'Livros', group:'religiosos', art:'book', bg:'#f3e3e7', fg:'#6b1f33', ac:'#c9a227'},
  {id:'devocao', name:'Devoção', group:'religiosos', art:'medal', bg:'#efe9d6', fg:'#8c7320', ac:'#c9a227'},
  {id:'camisetas', name:'Camisetas', group:'vestuario', art:'tshirt', bg:'#f3e3e7', fg:'#ffffff', ac:'#c7385a'},
  {id:'moletons', name:'Moletons', group:'vestuario', art:'hoodie', bg:'#e7ecfb', fg:'#1b2f86', ac:'#c9a227'},
  {id:'acessorios', name:'Bonés e véus', group:'vestuario', art:'veil', bg:'#eef0f4', fg:'#ffffff', ac:'#c9a227'}
];
const TEE = ['P','M','G','GG'];
const P = [
  {id:1, cat:'tercos', name:'Terço de madeira de oliveira', price:59.9, art:'rosary', bg:'#efe4d2', fg:'#7a4b2a', ac:'#c9a227', tag:'Mais vendido', desc:'Contas de madeira de oliveira de 6 mm, crucifixo em metal ouro velho e entremeio de Nossa Senhora das Graças. Comprimento total de 46 cm.'},
  {id:2, cat:'tercos', name:'Terço de cristal azul', price:79.9, old:94.9, art:'rosary', bg:'#e3ebfc', fg:'#3f63d6', ac:'#c9a227', desc:'Contas de cristal lapidado em azul mariano, corrente reforçada niquelada e crucifixo vazado. Acompanha saquinho de veludo.'},
  {id:3, cat:'tercos', name:'Dezena de São Bento', price:24.9, art:'bracelet', bg:'#e8e8ea', fg:'#2b2b33', ac:'#c9a227', desc:'Pulseira-dezena com elástico resistente, contas de hematita e cruz-medalha de São Bento. Ajusta-se a punhos de 15 a 19 cm.'},
  {id:4, cat:'imagens', name:'Nossa Senhora Aparecida 20 cm', price:129.9, art:'statue', bg:'#e3ebfc', fg:'#1b2f86', ac:'#c9a227', tag:'Novo', desc:'Imagem em resina com pintura à mão e manto azul com acabamento dourado. Altura de 20 cm, base de 7 cm.'},
  {id:5, cat:'imagens', name:'Nossa Senhora das Graças 30 cm', price:189.9, art:'statue', bg:'#eef3fd', fg:'#7ea3e6', ac:'#c9a227', desc:'Imagem em resina com olhos de vidro e pintura à mão. Altura de 30 cm, ideal para oratórios e salas.'},
  {id:6, cat:'imagens', name:'São Francisco de Assis 15 cm', price:89.9, art:'statue', bg:'#efe4d2', fg:'#7a5a3a', ac:'#c9a227', desc:'Imagem em resina com hábito marrom e pombas na mão. Altura de 15 cm.'},
  {id:7, cat:'crucifixos', name:'Crucifixo de parede em madeira', price:69.9, art:'cross', bg:'#efe4d2', fg:'#7a4b2a', ac:'#c9a227', desc:'Cruz em madeira maciça com Cristo em metal envelhecido. 25 × 14 cm, com gancho para parede.'},
  {id:8, cat:'crucifixos', name:'Cruz de São Bento de mesa', price:49.9, art:'cross', bg:'#e8e8ea', fg:'#2b2b33', ac:'#c9a227', desc:'Cruz de mesa em metal com medalha de São Bento ao centro e base em resina. Altura de 14 cm.'},
  {id:9, cat:'livros', name:'Bíblia Sagrada edição de bolso', price:54.9, art:'book', bg:'#f3e3e7', fg:'#6b1f33', ac:'#c9a227', tag:'Mais vendido', desc:'Tradução católica com introduções a cada livro, capa em couro sintético e fitas marcadoras. 12 × 17 cm.'},
  {id:10, cat:'livros', name:'Liturgia das Horas — volume único', price:119.9, art:'book', bg:'#e3ebfc', fg:'#1b2f86', ac:'#c9a227', desc:'Ofício divino completo para leigos e religiosos, papel bíblia e quatro fitas marcadoras.'},
  {id:11, cat:'devocao', name:'Medalha Milagrosa prata 925', price:99.9, art:'medal', bg:'#eef0f4', fg:'#7c8396', ac:'#c6cad6', desc:'Medalha Milagrosa em prata 925 de 2 cm, acompanha corrente de 45 cm e certificado de garantia.'},
  {id:12, cat:'devocao', name:'Escapulário de Nossa Senhora do Carmo', price:19.9, art:'scapular', bg:'#efe4d2', fg:'#5a3a22', ac:'#c9a227', desc:'Escapulário em tecido marrom com bordado das imagens de Nossa Senhora do Carmo e do Sagrado Coração.'},
  {id:13, cat:'devocao', name:'Vela devocional 7 dias', price:29.9, old:34.9, art:'candle', bg:'#e3ebfc', fg:'#2443b3', ac:'#ffffff', desc:'Vela de parafina em copo de vidro, queima de aproximadamente 7 dias. Rótulo com oração no verso.'},
  {id:14, cat:'camisetas', name:'Camiseta “Totus Tuus”', price:79.9, art:'tshirt', bg:'#f3e3e7', fg:'#ffffff', ac:'#2443b3', sizes:TEE, out:['GG'], tag:'Novo', desc:'100% algodão penteado fio 30.1, estampa em silk de alta durabilidade. Lema de São João Paulo II.'},
  {id:15, cat:'camisetas', name:'Camiseta Sagrado Coração', price:79.9, art:'tshirt', bg:'#e3ebfc', fg:'#1b2f86', ac:'#c7385a', sizes:TEE, desc:'100% algodão penteado, cor azul-marinho, estampa do Sagrado Coração de Jesus no peito.'},
  {id:16, cat:'camisetas', name:'Camiseta “Ave Maria” baby look', price:69.9, art:'tshirt', bg:'#fbe9ee', fg:'#f7c6d3', ac:'#2443b3', sizes:['P','M','G'], desc:'Modelagem feminina acinturada, malha com elastano e estampa delicada em azul.'},
  {id:17, cat:'moletons', name:'Moletom “Rezai o Terço”', price:179.9, old:209.9, art:'hoodie', bg:'#e3ebfc', fg:'#1b2f86', ac:'#c9a227', sizes:TEE, out:['P'], desc:'Moletom canguru com capuz, interior flanelado, 50% algodão. Bordado no peito e frase nas costas.'},
  {id:18, cat:'moletons', name:'Moletom Fé off-white', price:169.9, art:'hoodie', bg:'#efe9d6', fg:'#fffaf0', ac:'#c7385a', sizes:TEE, desc:'Moletom com capuz em off-white, cruz bordada em rosa e punhos canelados.'},
  {id:19, cat:'acessorios', name:'Boné bordado com cruz', price:59.9, art:'cap', bg:'#e8e8ea', fg:'#2b2b33', ac:'#c9a227', desc:'Boné aba curva em sarja, cruz bordada em dourado, regulagem com fivela metálica.'},
  {id:20, cat:'acessorios', name:'Véu de missa em renda branca', price:89.9, art:'veil', bg:'#e3ebfc', fg:'#ffffff', ac:'#c9a227', tag:'Feito à mão', desc:'Mantilha em renda francesa com acabamento à mão, 140 × 60 cm. Acompanha estojo de tecido.'},
  {id:21, cat:'acessorios', name:'Véu de missa em renda preta', price:89.9, art:'veil', bg:'#eef0f4', fg:'#24242c', ac:'#c9a227', desc:'Mantilha em renda francesa preta com acabamento à mão, 140 × 60 cm. Acompanha estojo de tecido.'}
];

/* ---------- Estado ---------- */
const $ = s => document.querySelector(s);
const brl = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const FREE = 199, SHIP = 19.9, GIFT = 9.9, PIX = .05;
const COUPONS = {FE10:.10};
const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
let cart = load('as-cart', []);       // {id,size,qty}
let favs = load('as-favs', []);
let gift = false, coupon = '';
let filter = 'todos', query = '', sort = 'rel';
const byId = id => P.find(p => p.id === id);
const catOf = id => CATS.find(c => c.id === id);

/* ---------- Categorias e filtros ---------- */
$('#catTiles').innerHTML = CATS.map(c => `<button class="cat" data-cat="${c.id}">${art({...c,name:c.name})}
  <strong>${c.name}</strong><span>${P.filter(p=>p.cat===c.id).length} produtos</span></button>`).join('');
const CHIPS = [{id:'todos',name:'Todos'},{id:'religiosos',name:'Artigos religiosos'},{id:'vestuario',name:'Vestuário'},...CATS,{id:'favoritos',name:'♥ Favoritos'}];
function renderChips(){
  $('#chips').innerHTML = CHIPS.map(c => `<button class="chip" role="tab" data-f="${c.id}" aria-selected="${c.id===filter}">${c.name}</button>`).join('');
}
function setFilter(f, scroll){
  filter = f; renderChips(); renderGrid();
  if (scroll) $('#loja').scrollIntoView({behavior:'smooth'});
}

function list(){
  const q = query.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  let r = P.filter(p => {
    const c = catOf(p.cat);
    if (filter==='favoritos' && !favs.includes(p.id)) return false;
    if (['religiosos','vestuario'].includes(filter) && c.group!==filter) return false;
    if (CATS.some(x=>x.id===filter) && p.cat!==filter) return false;
    if (!q) return true;
    return (p.name+' '+c.name+' '+p.desc).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q);
  });
  if (sort==='asc') r.sort((a,b)=>a.price-b.price);
  if (sort==='desc') r.sort((a,b)=>b.price-a.price);
  if (sort==='az') r.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  return r;
}
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>';
function renderGrid(){
  const r = list();
  const title = CHIPS.find(c=>c.id===filter).name.replace('♥ ','');
  $('#shopTitle').textContent = filter==='todos' ? 'Todos os produtos' : title;
  $('#count').textContent = `${r.length} ${r.length===1?'produto':'produtos'}${query?` para “${query}”`:''}`;
  $('#grid').innerHTML = r.length ? r.map(p => `<article class="card">
    <div style="position:relative"><button class="thumb" data-open="${p.id}" aria-label="Ver ${p.name}">${art(p)}</button>
      ${p.old?`<span class="tag sale">−${Math.round((1-p.price/p.old)*100)}%</span>`:p.tag?`<span class="tag">${p.tag}</span>`:''}
      <button class="fav" data-fav="${p.id}" aria-pressed="${favs.includes(p.id)}" aria-label="Favoritar ${p.name}">${heart}</button></div>
    <div class="card-body">
      <span class="cat-name">${catOf(p.cat).name}</span>
      <h3><button data-open="${p.id}">${p.name}</button></h3>
      <div class="price"><strong>${brl(p.price)}</strong>${p.old?`<s>${brl(p.old)}</s>`:''}<small>ou 6× de ${brl(p.price/6)} · ${brl(p.price*(1-PIX))} no Pix</small></div>
      <button class="btn blue" data-${p.sizes?'open':'add'}="${p.id}">${p.sizes?'Escolher tamanho':'Adicionar ao carrinho'}</button>
    </div></article>`).join('')
    : `<p class="empty">${filter==='favoritos'?'Você ainda não favoritou nenhum produto. Toque no coração de um item para guardá-lo aqui.':'Nenhum produto encontrado. Tente outra palavra ou limpe os filtros.'}</p>`;
}

/* ---------- Carrinho ---------- */
function add(id, size=null, qty=1){
  const p = byId(id);
  const l = cart.find(x => x.id===id && x.size===size);
  if (l) l.qty = Math.min(10, l.qty+qty); else cart.push({id,size,qty});
  save('as-cart', cart); renderCart();
  toast(`${p.name}${size?` (${size})`:''} adicionado ao carrinho`);
  const b = $('#cartCount'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}
function totals(){
  const sub = cart.reduce((s,l)=>s+byId(l.id).price*l.qty,0);
  const disc = COUPONS[coupon] ? sub*COUPONS[coupon] : 0;
  const ship = sub===0 || sub-disc>=FREE ? 0 : SHIP;
  const g = gift && sub ? GIFT : 0;
  return {sub, disc, ship, g, total: sub-disc+ship+g};
}
function renderCart(){
  const n = cart.reduce((s,l)=>s+l.qty,0);
  $('#cartCount').hidden = !n; $('#cartCount').textContent = n;
  $('#favCount').hidden = !favs.length; $('#favCount').textContent = favs.length;
  const t = totals();
  const left = FREE - (t.sub - t.disc);
  $('#ship').innerHTML = !n ? 'Frete grátis em compras acima de ' + brl(FREE)
    : left>0 ? `Faltam <strong>${brl(left)}</strong> para o frete grátis<div class="bar"><i style="width:${Math.min(100,(t.sub-t.disc)/FREE*100)}%"></i></div>`
    : `<strong>Você ganhou frete grátis!</strong><div class="bar"><i style="width:100%"></i></div>`;
  $('#lines').innerHTML = n ? cart.map((l,i) => { const p = byId(l.id); return `<li class="line">${art(p)}
    <div><h4>${p.name}</h4><small>${l.size?`Tamanho ${l.size} · `:''}${brl(p.price)}</small>
      <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Diminuir">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Aumentar">+</button></div></div>
    <div class="line-end"><strong>${brl(p.price*l.qty)}</strong><br><button class="rm" data-rm="${i}">Remover</button></div></li>`}).join('')
    : `<li class="empty-cart">Seu carrinho está vazio.<br><br><button class="btn blue" data-close data-go="todos">Ver produtos</button></li>`;
  $('#drawerFoot').innerHTML = n ? `
    <form class="news-row" id="couponForm"><input id="coupon" placeholder="Cupom (experimente FE10)" value="${coupon}" aria-label="Cupom de desconto" style="flex:1"><button class="btn ghost" type="submit">Aplicar</button></form>
    <label class="gift"><input type="checkbox" id="gift" ${gift?'checked':''}> Embalagem para presente (+${brl(GIFT)})</label>
    <div class="row"><span>Subtotal</span><span>${brl(t.sub)}</span></div>
    ${t.disc?`<div class="row"><span>Cupom ${coupon}</span><span>−${brl(t.disc)}</span></div>`:''}
    <div class="row"><span>Frete</span><span>${t.ship?brl(t.ship):'Grátis'}</span></div>
    ${t.g?`<div class="row"><span>Presente</span><span>${brl(t.g)}</span></div>`:''}
    <div class="row total"><span>Total</span><span>${brl(t.total)}</span></div>
    <small style="color:var(--muted)">ou ${brl(t.total*(1-PIX))} no Pix · até 6× de ${brl(t.total/6)}</small>
    <button class="btn primary full" id="checkout">Finalizar compra</button>` : '';
}
function openCart(){ $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden','false'); $('#scrim').hidden=false; }
function closeCart(){ $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden','true'); $('#scrim').hidden=true; }

/* ---------- Modal de produto ---------- */
const modal = $('#modal');
const closeBtn = '<button class="icon-btn close-x" data-mclose aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
function openProduct(id){
  const p = byId(id); let size = null, qty = 1;
  const draw = () => {
    $('#modalBody').innerHTML = `<div class="pd"><div class="pd-art">${art(p)}</div><div class="pd-info">${closeBtn}
      <span class="cat-name" style="color:var(--muted);font-size:14px">${catOf(p.cat).name}</span>
      <h2>${p.name}</h2>
      <div class="price"><strong>${brl(p.price)}</strong>${p.old?`<s>${brl(p.old)}</s>`:''}<small>ou 6× de ${brl(p.price/6)} sem juros · ${brl(p.price*(1-PIX))} no Pix</small></div>
      <p>${p.desc}</p>
      ${p.sizes?`<span class="lbl">Tamanho</span><div class="opts">${p.sizes.map(s=>`<button class="opt" data-size="${s}" aria-pressed="${s===size}" ${p.out?.includes(s)?'disabled aria-label="'+s+' esgotado"':''}>${s}</button>`).join('')}</div>`:''}
      <span class="lbl">Quantidade</span>
      <div class="qty" style="width:max-content"><button data-mq="-1" aria-label="Diminuir">−</button><span>${qty}</span><button data-mq="1" aria-label="Aumentar">+</button></div>
      <p class="warn" id="warn"></p>
      <button class="btn primary full" data-madd>Adicionar ao carrinho</button>
      <button class="btn ghost full" data-fav="${p.id}" aria-pressed="${favs.includes(p.id)}">${favs.includes(p.id)?'♥ Nos favoritos':'♡ Favoritar'}</button>
    </div></div>`;
  };
  draw();
  $('#modalBody').onclick = e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.size){ size = t.dataset.size; draw(); }
    else if (t.dataset.mq){ qty = Math.max(1, Math.min(10, qty + +t.dataset.mq)); draw(); }
    else if ('madd' in t.dataset){
      if (p.sizes && !size){ $('#warn').textContent = 'Escolha um tamanho para continuar.'; return; }
      add(p.id, size, qty); modal.close(); openCart();
    } else if (t.dataset.fav){ toggleFav(p.id); draw(); }
    else if ('mclose' in t.dataset) modal.close();
  };
  modal.showModal();
}
function toggleFav(id){
  favs = favs.includes(id) ? favs.filter(x=>x!==id) : [...favs, id];
  save('as-favs', favs); renderCart(); renderGrid();
}

/* ---------- Checkout ---------- */
function openCheckout(){
  closeCart();
  const t = totals();
  const draw = pay => {
    const pixOff = pay==='pix' ? t.total*PIX : 0;
    return `<div class="co">${closeBtn}<h2>Finalizar compra</h2>
    <form id="coForm" novalidate>
      <label class="field wide">Nome completo<input name="nome" required autocomplete="name"></label>
      <label class="field">E-mail<input name="email" type="email" required autocomplete="email"></label>
      <label class="field">Celular<input name="tel" required inputmode="tel" autocomplete="tel" placeholder="(11) 99999-9999"></label>
      <label class="field">CEP<input name="cep" required inputmode="numeric" maxlength="9" placeholder="00000-000" autocomplete="postal-code"></label>
      <label class="field">Número<input name="num" required></label>
      <label class="field wide">Endereço<input name="end" required autocomplete="street-address" placeholder="Rua, bairro"></label>
      <label class="field">Cidade<input name="cid" required autocomplete="address-level2"></label>
      <label class="field">UF<select name="uf" required>${['','AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(u=>`<option ${u?'':'value=""'}>${u||'Selecione'}</option>`).join('')}</select></label>
      <div class="wide"><span class="lbl">Pagamento</span><div class="pay">
        ${[['pix','Pix (−5%)'],['cartao','Cartão até 6×'],['boleto','Boleto']].map(([v,l])=>`<label><input type="radio" name="pay" value="${v}" ${v===pay?'checked':''}> ${l}</label>`).join('')}</div></div>
      <div class="summary wide">
        ${cart.map(l=>`<div class="row"><span>${l.qty}× ${byId(l.id).name}${l.size?` (${l.size})`:''}</span><span>${brl(byId(l.id).price*l.qty)}</span></div>`).join('')}
        ${t.disc?`<div class="row"><span>Cupom ${coupon}</span><span>−${brl(t.disc)}</span></div>`:''}
        <div class="row"><span>Frete</span><span>${t.ship?brl(t.ship):'Grátis'}</span></div>
        ${t.g?`<div class="row"><span>Embalagem para presente</span><span>${brl(t.g)}</span></div>`:''}
        ${pixOff?`<div class="row"><span>Desconto Pix</span><span>−${brl(pixOff)}</span></div>`:''}
        <div class="row total"><span>Total</span><span>${brl(t.total-pixOff)}</span></div>
      </div>
      <p class="warn wide" id="coWarn"></p>
      <button class="btn primary full wide" type="submit">Confirmar pedido</button>
    </form></div>`;
  };
  let pay = 'pix';
  $('#modalBody').innerHTML = draw(pay);
  $('#modalBody').onclick = e => { if (e.target.closest('[data-mclose]')) modal.close(); };
  $('#modalBody').onchange = e => {
    if (e.target.name==='pay'){
      const keep = Object.fromEntries(new FormData($('#coForm')));
      pay = e.target.value; $('#modalBody').innerHTML = draw(pay);
      for (const [k,v] of Object.entries(keep)) { const el = $('#coForm').elements[k]; if (el && k!=='pay') el.value = v; }
    }
  };
  $('#modalBody').oninput = e => {
    if (e.target.name==='cep'){ const d = e.target.value.replace(/\D/g,'').slice(0,8); e.target.value = d.length>5 ? d.slice(0,5)+'-'+d.slice(5) : d; }
  };
  $('#modalBody').onsubmit = e => {
    e.preventDefault();
    const f = e.target, data = Object.fromEntries(new FormData(f));
    const bad = [...f.elements].find(el => el.required && !el.value.trim());
    if (bad){ $('#coWarn').textContent = 'Preencha todos os campos obrigatórios.'; bad.focus(); return; }
    if (!f.elements.email.checkValidity()){ $('#coWarn').textContent = 'Confira o e-mail informado.'; f.elements.email.focus(); return; }
    if (data.cep.replace(/\D/g,'').length!==8){ $('#coWarn').textContent = 'O CEP precisa ter 8 dígitos.'; f.elements.cep.focus(); return; }
    const num = 'AS' + Date.now().toString().slice(-7);
    const nome = data.nome.trim().split(' ')[0];
    const how = {pix:'O código Pix seria exibido aqui e o pedido confirmado após o pagamento.',cartao:'O pagamento com cartão seria processado aqui.',boleto:'O boleto seria gerado aqui, com vencimento em 3 dias úteis.'}[data.pay];
    $('#modalBody').innerHTML = `<div class="ok">${closeBtn}
      <svg viewBox="0 0 24 24" fill="none" stroke="#2a8a7a" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3 3 7-7"/></svg>
      <h2>Obrigado, <span id="okName"></span>!</h2>
      <p>Pedido <code>${num}</code> registrado.</p>
      <p style="color:var(--muted)">${how} Esta é uma loja de demonstração: nenhum pagamento foi cobrado e nenhum e-mail foi enviado.</p>
      <button class="btn blue" data-mclose>Continuar comprando</button></div>`;
    $('#okName').textContent = nome;
    cart = []; coupon = ''; gift = false; save('as-cart', cart); renderCart();
  };
  modal.showModal();
}

/* ---------- Avisos ---------- */
let tt;
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>el.classList.remove('show'), 2400); }

/* ---------- Eventos ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  const d = t.dataset;
  if (d.go){ if (t.tagName==='A') e.preventDefault(); if ('close' in d) closeCart(); setFilter(d.go, true); return; }
  if (d.cat) return setFilter(d.cat, true);
  if (d.f) return setFilter(d.f);
  if (d.open && !t.closest('#modal')) return openProduct(+d.open);
  if (d.add) return add(+d.add);
  if (d.fav && !t.closest('#modal')) return toggleFav(+d.fav);
  if (d.q !== undefined){ const l = cart[+d.q]; l.qty = Math.min(10, l.qty + +d.d); if (l.qty<1) cart.splice(+d.q,1); save('as-cart',cart); return renderCart(); }
  if (d.rm !== undefined){ cart.splice(+d.rm,1); save('as-cart',cart); return renderCart(); }
  if ('close' in d) return closeCart();
  if (t.id==='cartBtn') return openCart();
  if (t.id==='favBtn') return setFilter('favoritos', true);
  if (t.id==='checkout') return openCheckout();
});
$('#scrim').addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key==='Escape') closeCart(); });
$('#drawer').addEventListener('change', e => { if (e.target.id==='gift'){ gift = e.target.checked; renderCart(); } });
$('#drawer').addEventListener('submit', e => {
  e.preventDefault();
  const c = $('#coupon').value.trim().toUpperCase();
  if (!c){ coupon=''; renderCart(); return; }
  if (COUPONS[c]){ coupon = c; renderCart(); toast(`Cupom ${c} aplicado: ${COUPONS[c]*100}% de desconto`); }
  else toast('Cupom inválido');
});
modal.addEventListener('click', e => { if (e.target===modal) modal.close(); });
$('#q').addEventListener('input', e => { query = e.target.value; renderGrid(); });
$('#sort').addEventListener('change', e => { sort = e.target.value; renderGrid(); });
$('#news').addEventListener('submit', e => {
  e.preventDefault();
  $('#newsMsg').textContent = 'Inscrição anotada nesta demonstração. Em produção, conecte aqui o seu serviço de e-mail.';
  e.target.reset();
});
$('#year').textContent = new Date().getFullYear();

renderChips(); renderGrid(); renderCart();
}
