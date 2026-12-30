/* Left-side chapter contents, shared by all articles. Built from each page's own contents menu. */
(function(){
var arts=[].slice.call(document.querySelectorAll('#article>article.wrap')),menu=[].slice.call(document.querySelectorAll('details.contents nav a'));
if(!arts.length||!menu.length||document.querySelector('.sidetoc'))return;
var css='.sidetoc{display:none}@media screen and (min-width:1000px){'
+'#article>article.wrap.has-toc{display:grid;grid-template-columns:238px minmax(0,1fr);column-gap:34px;width:min(1200px,94%);max-width:none;align-items:start}'
+'#article .herotop{grid-column:1/-1;min-width:0;overflow:hidden;overflow:clip}#article .maincol{grid-column:2;min-width:0}'
+'#article .maincol .chapter::before{left:0;right:0;width:auto;transform:none;margin:0}'
+'#article .maincol blockquote,#article .maincol .graph,#article .maincol .lab{width:auto;max-width:100%;left:auto;right:auto;transform:none;margin-left:0;margin-right:0;box-sizing:border-box}'
+'#article .sidetoc{display:block;grid-column:1;position:sticky;top:88px;max-height:calc(100vh - 104px);overflow-y:auto;margin-top:24px;padding:0 14px 0 0;border:0;border-right:1px solid #dbe8df;background:none;box-shadow:none;border-radius:0}'
+'#article .sidetoc>p{display:flex;gap:8px;align-items:center;font-weight:700;color:#0b3b2c;margin:0 0 10px;padding:0 8px;font-size:15px}'
+'#article .sidetoc>p svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}'
+'#article .sidetoc nav{display:block;position:static;width:auto;max-height:none;overflow:visible;background:none;border:0;border-radius:0;box-shadow:none;padding:0;margin:0}'
+'#article .sidetoc nav a{display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;padding:8px;border-radius:10px;text-decoration:none;color:#4a5f57;font-size:13.5px;line-height:1.45;overflow-wrap:anywhere}'
+'#article .sidetoc nav a span{font-family:inherit;font-weight:inherit;color:inherit;width:auto}'
+'#article .sidetoc nav a>b{font:700 12px/1.7 DM,sans-serif;color:#07704e}'
+'#article .sidetoc .sl{display:none}#article .sidetoc a span.i{display:block}html[data-lang=both] #article .sidetoc a .en.i{font-size:11px;color:#6b7d76}'
+'#article .sidetoc nav a:hover{background:#f3f9f4}#article .sidetoc nav a[aria-current]{background:#e6f3e9;font-weight:700;color:#0b3b2c}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var both=document.documentElement.hasAttribute('data-lang');
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
arts.forEach(function(art){
/* a page with one article per language lists only that article's chapters */
var items=arts.length>1?menu.filter(function(m){var t=document.getElementById(m.getAttribute('href').slice(1));return t&&art.contains(t)}):menu;
if(!items.length)return;art.classList.add('has-toc');
var side=el('aside','sidetoc'),p=el('p'),nav=el('nav');side.setAttribute('aria-label','Table of contents');
p.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/></svg>'+(both?'<span class="th i" lang="th">สารบัญ</span><span class="sl"> / </span><span class="en i" lang="en">Contents</span>':'สารบัญ');
items.forEach(function(m){
var a=el('a'),b=el('b'),d=el('div'),c=m.cloneNode(true),first=c.firstElementChild;a.setAttribute('href',m.getAttribute('href'));
if(first&&!first.hasAttribute('lang')){b.textContent=first.textContent;c.removeChild(first)}
while(c.firstChild)d.appendChild(c.firstChild);a.appendChild(b);a.appendChild(d);nav.appendChild(a)});
side.appendChild(p);side.appendChild(nav);
/* cover spans the full width; contents sit beside the text below it */
var top=null,main=el('div','maincol'),first=art.firstElementChild,hero=first&&first.querySelector('header.hero');
if(hero){top=el('div',first.className+' herotop');while(first.firstChild){var n=first.firstChild;top.appendChild(n);if(n===hero)break}}
while(art.firstChild)main.appendChild(art.firstChild);
if(top)art.appendChild(top);art.appendChild(side);art.appendChild(main);
var links=[].slice.call(nav.children),targets=links.map(function(a){return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))}),cur=-1;
function spy(){var c=-1;targets.forEach(function(t,i){if(t&&t.getClientRects().length&&t.getBoundingClientRect().top<=140)c=i});
if(c<0)c=0;if(c===cur)return;cur=c;links.forEach(function(a,i){i===c?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')});
var a=links[c],r=a.getBoundingClientRect(),s=side.getBoundingClientRect();if(r.bottom>s.bottom)side.scrollTop+=r.bottom-s.bottom+8;else if(r.top<s.top)side.scrollTop-=s.top-r.top+8}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);
spy();
});
if(location.hash){var h=document.getElementById(location.hash.slice(1));if(h)h.scrollIntoView()}
})();
