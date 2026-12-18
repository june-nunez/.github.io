module.exports={
 arcade:j=>j.slice(0,60).map(r=>({img:r.thumbnail,n:r.title,m:r.genre,d:r.platform+' · '+r.publisher+' · '+r.release_date,v:-Date.parse(r.release_date),u:r.freetogame_profile_url})),
 travel:j=>(j.items||j.countries||j.results||j).filter(r=>r.risk_score!=null).map(r=>({n:r.name,m:r.risk_score+' / 5',d:r.iso_code+' · Travel Risk API · '+new Date().toISOString().slice(0,10),v:+r.risk_score})),
 shop:j=>j.results.map(r=>({img:r.image_url,n:r.title||r.name,m:r.price.currency+' '+Number(r.price.amount).toFixed(2),d:r.merchant?.name||r.merchant,v:Number(r.price.amount),u:r.url})),
 menu:j=>j.items.map(r=>({n:r.name,m:r.calories+' kcal',d:r.category+' · '+r.protein+' g protein · '+r.carbs+' g carbs · '+r.fat+' g fat',v:-Number(r.protein),cal:Number(r.calories),u:r.url})),
 cook:j=>j.items.map(r=>({img:r.Image?new URL(r.Image,'https://racion.app').href:null,n:r.Title,m:r.TimeLabel,d:r.Slot_+' · '+r.KcalLabel,v:r.TimeMin,u:new URL(r.Href,'https://racion.app').href}))
};
