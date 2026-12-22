const $ = selector => document.querySelector(selector);
const menu = $('#nav-menu');
const toggle = $('#nav-toggle');
function setMenu(open) {
  menu.classList.toggle('show', open);
  toggle.setAttribute('aria-expanded', open);
}
const narrowNav = matchMedia('(max-width: 767px)');
narrowNav.addEventListener('change', () => setMenu(false));
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget) && event.relatedTarget !== toggle) setMenu(false);
});
toggle.onclick = () => setMenu(!menu.classList.contains('show'));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('show')) {
    setMenu(false);
    toggle.focus();
  }
});
const sections = [...document.querySelectorAll('main section[id]')];
function markSection() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 100).pop() || sections[0];
  document.querySelectorAll('.nav__link').forEach(link => {
    const current = link.hash === '#' + active.id;
    if (current === link.classList.contains('active-link') && current === link.hasAttribute('aria-current')) return;
    link.classList.toggle('active-link', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
markSection();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.home__data,.home__img,.about__container,.skills__group,.work__card,.offerings > div').forEach(el => observer.observe(el));
}

const dialog = $('#workModal');
const views = [...document.querySelectorAll('.views button')];
const demo = $('#concept');
const catalogs = [
  ['Beauty essentials','💄 Lip tint','🧴 Moisturizer','🧼 Facial soap','🪞 Compact mirror'],
  ['Fresh groceries','🥑 Avocados','🥕 Carrots','🍎 Apples','🥛 Milk'],
  ['Plant-based recipes','🥗 Garden salad','🍜 Miso noodles','🌮 Bean tacos','🍲 Lentil stew']
];
let project,personal=-1;
const preview=$('#preview');
const expand=$('#expand');
dialog.addEventListener('close',()=>{
 preview.removeAttribute('src');
 personal=-1;
});
window.addEventListener('message',e=>{
 if(e.source===preview.contentWindow && e.data==='close-preview')dialog.close();
});
document.querySelectorAll('#gallery button').forEach((button,i)=>{
 button.onclick=()=>{
  personal=i;
  $('#modalCompany').textContent=apps[i][1];
  selectView(0);
  dialog.showModal();
  dialog.scrollTop=0;
 };
});
function selectView(index) {
  views.forEach((button,i) => button.setAttribute('aria-pressed', i === index));
  const isApp=personal>=0;
  dialog.classList.toggle('personal',isApp);
  $('#modalLogo').hidden=isApp;
  preview.hidden=expand.hidden=!isApp;
  if(isApp){
    demo.hidden=$('.modal__body').hidden=true;
    const mode=['ios','android','web'][index];
    const suffix='mode='+mode+'#'+apps[personal][0];
    expand.href='projects/index.html?'+suffix;
    preview.title=apps[personal][1]+' '+views[index].textContent+' demo';
    preview.src='projects/index.html?embed=1&'+suffix;
    return;
  }
  $('.modal__body').hidden = index !== 0;
  demo.hidden = index === 0;
  if (!index) return;
  const [heading,...items] = catalogs[project];
  const saved = project === 2;
  demo.classList.toggle('android', index === 1);
  demo.innerHTML = '<small></small><section><header><strong></strong><output></output></header><input type="search" aria-label="Search demo" placeholder="Search"><div class="catalog"></div><p hidden>No matches</p></section>';
  demo.querySelector('small').textContent = views[index].textContent + ' design concept · Sample content';
  demo.querySelector('strong').textContent = heading;
  const grid = demo.querySelector('.catalog');
  function update() {
    demo.querySelector('output').textContent = (saved ? 'Saved ' : 'Bag ') + grid.querySelectorAll('[aria-pressed=true]').length;
  }
  items.forEach((item,i) => {
    const card = document.createElement('button');
    const [, ...name] = item.split(' ');
    card.append(photo(16+project*4+i));
    const meta=document.createElement('small');
    meta.textContent=[['₱495','₱650','₱220','₱350'],['₱120 / pair','₱85 / kg','₱160 / kg','₱110 / L'],['10 min','25 min','20 min','35 min']][project][i];
    card.append(name.join(' '),meta,document.createElement('b'));
    function render(on) {
      card.setAttribute('aria-pressed', on);
      card.querySelector('b').textContent = on ? '✓ Remove' : saved ? '+ Save' : '+ Add';
    }
    render(false);
    card.onclick = () => {
      render(card.getAttribute('aria-pressed') !== 'true');
      update();
    };
    grid.append(card);
  });
  update();
  demo.querySelector('input').oninput = e => {
    const query = e.target.value.trim().toLowerCase();
    [...grid.children].forEach((card,i) => card.hidden = !items[i].toLowerCase().includes(query));
    demo.querySelector('p').hidden = !!grid.querySelector('button:not([hidden])');
  };
}
views.forEach((button,i) => button.onclick = () => selectView(i));
document.querySelectorAll('.work__card').forEach((card,i) => {
  card.querySelector('.work__open').onclick = () => {
    project = i;
    const screenshot = card.querySelector('.work__preview');
    $('#modalLogo').src = card.querySelector('.work__identity img').src;
    $('#modalCompany').textContent = card.querySelector('h3').textContent;
    $('#modalScreenshot').src = screenshot.src;
    $('#modalScreenshot').alt = screenshot.alt;
    const list = card.querySelector('ul').cloneNode(true);
    list.hidden = false;
    const heading = document.createElement('h4');
    heading.textContent = 'My iOS contributions';
    $('#modalDesc').replaceChildren(heading, list);
    selectView(0);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
});
$('#closeModal').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

dialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    dialog.close();
  }
});

// Show readable links even when the icon CDN is unavailable.
document.fonts.ready.then(() => {
  if ([...document.fonts].some(f => f.family.includes('Brands') && f.status === 'loaded')
      && [...document.fonts].some(f => f.family.includes('Free') && f.status === 'loaded')) {
    document.body.classList.add('icons-ready');
  }
});
