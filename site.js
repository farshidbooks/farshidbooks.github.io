const $=s=>document.querySelector(s);
function theme(){document.body.classList.toggle('dark',localStorage.theme==='dark');$('#theme').textContent=localStorage.theme==='dark'?'☀':'☾'}
theme();$('#theme').onclick=()=>{localStorage.theme=localStorage.theme==='dark'?'light':'dark';theme()};
if($('#shelf'))fetch('/books.json').then(r=>r.json()).then(books=>{
if(!books.length)return;
$('#empty').hidden=true;
for(const b of books){
let card=document.createElement('article');card.className='panel center';
function add(tag,t){let el=document.createElement(tag);el.textContent=t;card.append(el);return el}
if(b.cover){let im=add('img','');im.src=b.cover;im.alt=b.title}
add('h2',b.title);add('p',b.author);let link=add('a','دانلود رایگان کتاب');link.href=b.pdf;link.className='btn primary';link.download='';
$('#shelf').append(card)
}
}).catch(()=>$('#empty').textContent='برای دریافت فهرست، صفحه را دوباره بارگذاری کنید.');

if(!document.querySelector('#contact'))document.querySelector('footer').insertAdjacentHTML('afterbegin','<a href="/about/#contact" class="btn">ارتباط با من</a>');