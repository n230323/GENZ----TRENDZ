
// Image safety net: if any remote fashion photo fails, try a second photo and
// finally show a branded visual fallback instead of leaving an empty image area.
const imageFallbacks = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80"
];
const fallbackArtwork = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#f6dce4"/><stop offset="1" stop-color="#f7eee9"/>
    </linearGradient></defs>
    <rect width="900" height="700" fill="url(#g)"/>
    <circle cx="450" cy="270" r="118" fill="#ffffff" opacity=".65"/>
    <path d="M300 570c18-150 90-220 150-220s132 70 150 220" fill="#bd8295" opacity=".8"/>
    <text x="450" y="640" text-anchor="middle" font-family="Arial,sans-serif"
      font-size="34" font-weight="700" letter-spacing="8" fill="#49333c">GENZ TRENDZ</text>
  </svg>`
);
document.addEventListener("error", event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const tries = Number(img.dataset.fallbackTry || 0);
  if (tries < imageFallbacks.length) {
    img.dataset.fallbackTry = String(tries + 1);
    img.src = imageFallbacks[tries];
  } else if (tries === imageFallbacks.length) {
    img.dataset.fallbackTry = String(tries + 1);
    img.src = fallbackArtwork;
  }
}, true);

const P=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=82`;const productImage=id=>id.startsWith("images/")?id:P(id);
const cats=[
["T-shirts & Tops","photo-1521572163474-6864f9cf17ab"],["Shirts","photo-1598033129183-c4f50c736f10"],["Hoodies & Sweatshirts","photo-1556821840-3a63f95609a7"],["Jeans & Denim","photo-1542272604-787c3835535d"],["Trousers & Cargo","images/trousers-cargo-look.webp"],["Dresses","photo-1595777457583-95e059d581b8"],["Ethnic Wear","images/ethnic-wear-pink-embroidered.webp"],["Co-ord Sets","photo-1566206091558-7f218b696731"],["Jackets","photo-1551028719-00167b16eac5"],["Kidswear","photo-1519238263530-99bdd11df2ea"],["Footwear & Accessories","photo-1542291026-7eec264c27ff"]];
const products=[
[1,"Oversized Everyday Tee","T-shirts & Tops","Men & Women",599,"photo-1521572163474-6864f9cf17ab","top"],[2,"Classic White Tee","T-shirts & Tops","Men & Women",499,"photo-1503342217505-b0a15ec3261c","top"],[3,"Graphic Print Tee","T-shirts & Tops","Men & Women",649,"photo-1503341455253-b2e723bb3dbb","top"],
[4,"Cotton Casual Shirt","Shirts","Men & Women",899,"photo-1598033129183-c4f50c736f10","top"],[5,"Striped Shirt","Shirts","Men & Women",999,"photo-1603252109303-2751441dd157","top"],
[6,"Relaxed Hoodie","Hoodies & Sweatshirts","Men & Women",1199,"photo-1556821840-3a63f95609a7","top"],[7,"Classic Sweatshirt","Hoodies & Sweatshirts","Men & Women",1099,"photo-1578681994506-b8f463449011","top"],
[8,"Straight Fit Denim","Jeans & Denim","Men & Women",1299,"photo-1542272604-787c3835535d","bottom"],[9,"Everyday Blue Jeans","Jeans & Denim","Men & Women",1199,"photo-1541099649105-f69ad21f3246","bottom"],
[10,"Utility Cargo Pants","Trousers & Cargo","Men & Women",1099,"photo-1506629905607-d9c297d5c7c4","bottom"],[11,"Tailored Trousers","Trousers & Cargo","Men & Women",1199,"photo-1515886657613-9f3515b0c78f","bottom"],
[28,"Relaxed Beige Cargo Trousers","Trousers & Cargo","Women",1499,"images/trousers-cargo-look.webp","bottom"],
[12,"Everyday Midi Dress","Dresses","Women",1399,"photo-1595777457583-95e059d581b8","top"],[13,"Floral Day Dress","Dresses","Women",1499,"photo-1515886657613-9f3515b0c78f","top"],
[14,"Modern Ethnic Set","Ethnic Wear","Women",1799,"photo-1583391733956-6c78276477e1","top"],[15,"Festive Kurta","Ethnic Wear","Men",1299,"photo-1610030469983-98e550d6193c","top"],
[26,"Blush Pink Embroidered Lehenga","Ethnic Wear","Women",3499,"images/ethnic-wear-pink-embroidered.webp","top"],
[27,"Red Bridal Embroidered Lehenga","Ethnic Wear","Women",4299,"images/ethnic-wear-red-bridal-lehenga.jpg","top"],
[16,"Easy Co-ord Set","Co-ord Sets","Men & Women",1499,"photo-1566206091558-7f218b696731","top"],[17,"Minimal Co-ord Look","Co-ord Sets","Women",1599,"photo-1483985988355-763728e1935b","top"],
[18,"Lightweight Jacket","Jackets","Men & Women",1599,"photo-1551028719-00167b16eac5","top"],[19,"Denim Jacket","Jackets","Men & Women",1699,"photo-1543076447-215ad9ba6923","top"],
[20,"Playday Kids Set","Kidswear","Kids",799,"photo-1519238263530-99bdd11df2ea","top"],[21,"Little Explorer Outfit","Kidswear","Kids",899,"photo-1516627145497-ae6968895b74","top"],
[22,"Everyday Sneakers","Footwear & Accessories","Everyone",1299,"photo-1542291026-7eec264c27ff","shoe"],[23,"Classic Sneakers","Footwear & Accessories","Men & Women",1499,"photo-1495555961986-6d4c1ecb7be3","shoe"],[24,"Crossbody Bag","Footwear & Accessories","Women",699,"photo-1584917865442-de89df76afd3","accessory"],[25,"Sunglasses","Footwear & Accessories","Everyone",499,"photo-1511499767150-a48a237f0083","accessory"]];
let filter="All",cart=[],wish=[];const $=s=>document.querySelector(s),money=n=>"₹"+n.toLocaleString("en-IN");
function renderCats(){$("#categoriesGrid").innerHTML=cats.map(c=>`<button class="cat" data-cat="${c[0]}"><img src="${c[1].startsWith("images/")?c[1]:P(c[1])}" alt="${c[0]}" loading="lazy"><div>${c[0]} <span>↗</span></div></button>`).join("");document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{setFilter(b.dataset.cat);$("#shop").scrollIntoView({behavior:"smooth"})})}
function renderFilters(){let names=["All",...cats.map(c=>c[0])];$("#filters").innerHTML=names.map(n=>`<button class="filter ${filter===n?"active":""}" data-filter="${n}">${n}</button>`).join("");document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>setFilter(b.dataset.filter))}
function renderProducts(){let q=$("#search").value.toLowerCase();let list=products.filter(p=>(filter==="All"||p[2]===filter)&&p.slice(1,4).join(" ").toLowerCase().includes(q));$("#products").innerHTML=list.length?list.map(p=>`<article class="product"><img src="${productImage(p[5])}" alt="${p[1]}" loading="lazy"><button class="heart" data-wish="${p[0]}">${wish.includes(p[0])?"♥":"♡"}</button><div class="prodtop"><div><b>${p[1]}</b><small>${p[3]} · ${p[2]}</small></div><span class="price">${money(p[4])}</span></div><div class="actions"><button class="add" data-add="${p[0]}">Add to cart</button><button data-detail="${p[0]}">Details</button></div></article>`).join(""):`<div class="empty">No products found. Try another search.</div>`;document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{cart.push(+b.dataset.add);counts();toast("Added to cart 🛒")});document.querySelectorAll("[data-wish]").forEach(b=>b.onclick=()=>{let id=+b.dataset.wish;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];counts();renderProducts()});document.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>toast("Sample catalogue item — product details can be customised."))}
function setFilter(n){filter=n;renderFilters();renderProducts()}function counts(){$("#cartCount").textContent=cart.length;$("#wishCount").textContent=wish.length}let timer;function toast(t){$("#toast").textContent=t;$("#toast").classList.add("show");clearTimeout(timer);timer=setTimeout(()=>$("#toast").classList.remove("show"),2200)}
const groups={top:products.filter(p=>p[6]==="top"),bottom:products.filter(p=>p[6]==="bottom"),shoe:products.filter(p=>p[6]==="shoe"),accessory:products.filter(p=>p[6]==="accessory")};for(let [id,arr] of Object.entries(groups)){let el=$("#"+id);arr.forEach(p=>el.insertAdjacentHTML("beforeend",`<option value="${p[0]}">${p[1]} — ${money(p[4])}</option>`));el.onchange=updateLook}
function updateLook(){let ids=["top","bottom","shoe","accessory"].map(id=>+$("#"+id).value).filter(Boolean),items=ids.map(id=>products.find(p=>p[0]===id));$("#lookTitle").textContent=items.length?items.length+" piece(s) selected":"Your look starts here";$("#lookText").textContent=items.length?items.map(p=>p[1]).join(" + "):"Choose items from the options to build your outfit." ;$("#total").textContent=money(items.reduce((s,p)=>s+p[4],0))}
["top","bottom","shoe","accessory"].forEach(id=>$("#"+id).onchange=updateLook);$("#addLook").onclick=()=>{let ids=["top","bottom","shoe","accessory"].map(id=>+$("#"+id).value).filter(Boolean);if(!ids.length)return toast("Choose at least one item first");cart.push(...ids);counts();toast("Outfit items added to cart 🛒")};
$("#search").oninput=renderProducts;$("#searchBtn").onclick=()=>{$("#shop").scrollIntoView({behavior:"smooth"});$("#search").focus()};$("#theme").onclick=()=>{document.body.classList.toggle("dark");$("#theme").textContent=document.body.classList.contains("dark")?"☀️":"🌙"};$("#menu").onclick=()=>$("#nav").classList.toggle("open");document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));$("#year").textContent=new Date().getFullYear();renderCats();renderFilters();renderProducts();