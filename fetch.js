const fetch = require('node-fetch') || globalThis.fetch;
fetch('https://www.skfdecor.com/')
  .then(r => r.text())
  .then(t => {
    const match = t.match(/Why Choose Us[\s\S]*?(?=class="footer"|<footer|<section class="testimonial)/i);
    if (match) {
        console.log(match[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    } else {
        console.log('Not found');
    }
  });
