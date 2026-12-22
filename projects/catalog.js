const apps = [
 ['arcade','PlayIndex','Find free browser games by genre and save a shortlist to play later.','FreeToGame','https://www.freetogame.com/api-doc','#49359a','#eeeaff','M7 7h10q3 0 4 5l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-5 4-5M6 12h4m-2-2v4m7-2h.1m2-2h.1','Browser games','Search title or genre','Newest first','My library'],
 ['travel','RouteCheck','Look up a destination’s risk score and compare countries before checking official travel advisories.','Travel Risk API','https://travelriskapi.com/docs','#075469','#d8f3f6','M12 2a10 10 0 1 0 .1 0M2 12h20M12 2q-9 10 0 20 9-10 0-20','Countries','Country or ISO code','Lowest score','Trip list'],
 ['shop','PriceScout','Compare offers in Singapore, sort by price and save products to a wishlist.','BuyWhere','https://buywhere.ai/docs/api-reference/search','#993922','#ffe8dc','M4 8h16l1 13H3L4 8M8 10V6a4 4 0 0 1 8 0v4','Singapore offers','Search products or stores','Lowest price','Wishlist'],
 ['menu','MenuLens','Compare calories and protein across Five Guys menu items and total your selected meal.','HealthyFastFood','https://healthyfastfood.org/five-guys','#166345','#dcf4de','M2 11h20q-1 10-10 10T2 11M6 8q-2-2 0-5m6 5q-2-2 0-5m6 5q-2-2 0-5','Five Guys · US','Search menu or category','Most protein','My meal'],
 ['cook','Weekplate','Find recipes by ingredient, compare cooking times and save dishes for the week.','Racion','https://racion.app/en/developers','#8a4810','#fff0c9','M6 16a5 5 0 0 1 0-10q6-9 12 0a5 5 0 0 1 0 10v5H6ZM6 17h12M10 13v-3m4 3v-3','Recipe ideas','Search recipes','Quickest first','Meal plan']
];
function mark(app){
 return '<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+app[7]+'"/></svg>';
}

const covers=[0,4,8,12,14];
function photo(tile){
 const frame=document.createElement('div');
 frame.className='photo';
 const image=document.createElement('span');
 image.style.setProperty('--x',((tile%4)*33.3333)+'%');
 image.style.setProperty('--y',(Math.floor(tile%16/4)*33.3333)+'%');
 if(tile>=16)image.className='products';
 frame.append(image);
 return frame;
}
function usePhoto(frame,item,lazy=false){
 if(!item || !item.img || !/^https:\/\//i.test(item.img))return;
 const img=new Image();
 img.alt='';
 img.referrerPolicy='no-referrer';
 img.loading=lazy?'lazy':'eager';
 img.onload=()=>frame.classList.add('has-image');
 img.onerror=()=>img.remove();
 frame.append(img);
 img.src=item.img;
}
const gallery = document.querySelector('#gallery');
if (gallery) {
  const categories = ['Game discovery', 'Travel planning', 'Price comparison', 'Meal nutrition', 'Recipe planning'];
  apps.forEach(([id, name, description, provider], i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-shots">
        <img loading="lazy" decoding="async" src="projects/previews/${id}-web.jpg"
             width="990" height="710" alt="${name} desktop view showing ${categories[i].toLowerCase()} filters and results">
        <img loading="lazy" decoding="async" src="projects/previews/${id}-ios.jpg"
             width="390" height="810" alt="${name} mobile web layout with search and saved items controls">
      </div>
      <div class="project-info">
        <p class="project-category">${categories[i]} · Web</p>
        <h3>${name}</h3>
        <p>${description}</p>
        <p class="project-api">API integration · ${provider}</p>
        <div class="project-actions">
          <button type="button" aria-haspopup="dialog" aria-label="Preview ${name} layouts">Preview layouts</button>
          <a href="projects/index.html?mode=web#${id}" aria-label="Open ${name} demo">Open demo <span aria-hidden="true">↗</span></a>
        </div>
      </div>`;
    gallery.append(card);
  });
}
