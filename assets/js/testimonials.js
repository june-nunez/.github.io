// Public file: add only verified quotes and details approved for publication.
// Each entry needs a nonempty quote and name. Optional fields: role,
// affiliation, and photo (an authorized local file under assets/img/).
// Never put drafts, private messages or unapproved identities in this file.
(() => {
  const testimonials = [];

  const section = document.querySelector('.testimonials');
  const list = section.querySelector('.testimonials__list');
  const template = section.querySelector('template');
  const clean = value => typeof value === 'string' ? value.trim() : '';

  for (const entry of testimonials) {
    const name = clean(entry?.name);
    const quote = clean(entry?.quote);
    if (!name || !quote) continue;

    const card = template.content.cloneNode(true);
    card.querySelector('blockquote').textContent = quote;
    card.querySelector('strong').textContent = name;
    const details = [entry.role, entry.affiliation].map(clean).filter(Boolean);
    const caption = card.querySelector('small');
    if (details.length) caption.textContent = details.join(' · ');
    else caption.remove();

    const photo = clean(entry.photo);
    if (/^assets\/img\/[\w-]+\.(png|jpe?g|webp|avif)$/i.test(photo)) {
      const img = new Image(48, 48);
      img.alt = '';
      img.loading = 'lazy';
      img.onerror = () => img.remove();
      img.src = photo;
      card.querySelector('figcaption').prepend(img);
    }
    list.append(card);
  }
  section.hidden = !list.childElementCount;
})();
