const $=s=>document.querySelector(s), en=localStorage.lang==='en';
function applyLanguage(){
document.documentElement.lang=en?'en':'fa';
document.documentElement.dir=en?'ltr':'rtl';
if(en)document.querySelectorAll('[data-en]').forEach(x=>x.textContent=x.dataset.en);
$('#lang').textContent=en?'فا':'EN';
}
applyLanguage();
$('#lang').onclick=()=>{localStorage.lang=en?'fa':'en';location.reload()};
function theme(){document.body.classList.toggle('dark',localStorage.theme==='dark');$('#theme').textContent=localStorage.theme==='dark'?'☀':'☾'}
theme();$('#theme').onclick=()=>{localStorage.theme=localStorage.theme==='dark'?'light':'dark';theme()};
if($('#shelf'))fetch('/books.json').then(r=>r.json()).then(books=>{
if(!books.length)return;
$('#empty').hidden=true;
for(const b of books){
let card=document.createElement('article');card.className='panel center';
function add(tag,t){let el=document.createElement(tag);el.textContent=t;card.append(el);return el}
if(b.cover){let im=add('img','');im.src=b.cover;im.alt=b.title}
add('h2',b.title);add('p',b.author);let link=add('a',en?'Download PDF':'دانلود رایگان PDF');link.href=b.pdf;link.className='btn primary';link.download='';
$('#shelf').append(card)
}
}).catch(()=>$('#empty').textContent=en?'Please reload the page.':'برای دریافت فهرست، صفحه را دوباره بارگذاری کنید.');
if($('#coins')){
const coins={USDT:['₮','#209c7e','TRC20','Ethereum','Solana'],USDC:['$','#2775ca','Base','Arbitrum','Ethereum','Solana'],BTC:['₿','#ed9223','Bitcoin'],ETH:['♦','#687fd3','Ethereum','Base','Arbitrum']};
let c='USDT',n='TRC20',v=5;
function group(id,list,current,fn){
let root=$(id);root.replaceChildren();
for(const val of list){
let b=document.createElement('button');b.textContent=id==='#amounts'?'$'+val:val;
if(id==='#coins'){let i=document.createElement('i');i.style.background=coins[val][1];i.textContent=coins[val][0];b.prepend(i)}
b.classList.toggle('on',val===current);b.setAttribute('aria-pressed',String(val===current));b.onclick=()=>{fn(val);render()};root.append(b)
}}
function render(){
group('#coins',Object.keys(coins),c,x=>{c=x;n=coins[x][2]});
group('#nets',coins[c].slice(2),n,x=>n=x);
group('#amounts',[1,5,10,20],$('#amount').value?null:v,x=>{v=x;$('#amount').value=''});
$('output').textContent=v>0&&Number.isFinite(v)?'$'+v+'  ·  '+c+'  /  '+n:'—'
}
$('#amount').placeholder=en?'Custom amount':'مبلغ دلخواه';
$('#amount').oninput=e=>{v=Number(e.target.value);render()};render()
}
