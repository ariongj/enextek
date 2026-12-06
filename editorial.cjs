const photos = {
  solar: { source: 'Solis', alt: ['Rreshta panelesh fotovoltaike në dritën e mëngjesit.', 'Rows of solar modules in the morning light.'] },
  hydro: { source: 'Kochendörfer', alt: ['Pamje nga lart e kurorës së digës, rezervuarit dhe ujit që shkarkohet poshtë saj.', 'Overhead view of the dam crest, reservoir and water discharging below.'] },
  steel: { source: 'Atom Steel', alt: ['Saldator duke fiksuar një element metalik në një seksion çeliku në fabrikën e Atom Steel.', 'A welder fixes an attachment to a steel section in the Atom Steel workshop.'] },
  topoloveni: { source: 'Neopet', alt: ['Stacion transformator mes rreshtave fotovoltaikë në Topoloveni.', 'A transformer station between solar arrays in Topoloveni.'] }
};

function picture(key, { asset, local }, eager = false) {
  const path = 'editorial/' + key;
  return `<picture><source media="(max-width: 600px)" srcset="${asset(path + '-portrait.webp')}"><img src="${asset(path + '.webp')}" alt="${local(photos[key].alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}

module.exports={photos,picture};
