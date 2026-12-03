/* © 2026 Silvano Rinaldi. Alle rechten voorbehouden. Niet kopiëren, hergebruiken of verspreiden zonder mijn toestemming. Zie LICENSE. */
/* Matrix-regen op de achtergrond van elke pagina.
   Rustig en gedimd, zodat de tekst goed leesbaar blijft.
   Staat stil als iemand "minder beweging" heeft ingesteld, en pauzeert als het tabblad niet zichtbaar is. */
(function () {
  var c = document.createElement('canvas');
  c.className = 'matrix-achtergrond';
  c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  var x = c.getContext('2d');

  var TEKENS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/$#{}';
  var GROOTTE = 16;
  var stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kolommen, druppels, breed, hoog;

  function maat() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    breed = window.innerWidth;
    hoog = window.innerHeight;
    c.width = breed * dpr;
    c.height = hoog * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.fillStyle = '#050805';
    x.fillRect(0, 0, breed, hoog);
    kolommen = Math.ceil(breed / GROOTTE);
    druppels = [];
    for (var i = 0; i < kolommen; i++) druppels.push(Math.random() * -hoog / GROOTTE);
  }

  function stap() {
    x.fillStyle = 'rgba(5, 8, 5, 0.09)';
    x.fillRect(0, 0, breed, hoog);
    x.font = GROOTTE + 'px "JetBrains Mono", monospace';
    for (var i = 0; i < kolommen; i++) {
      var teken = TEKENS[Math.floor(Math.random() * TEKENS.length)];
      var y = druppels[i] * GROOTTE;
      x.fillStyle = Math.random() < 0.08 ? 'rgba(200, 255, 190, 0.55)' : 'rgba(57, 255, 20, 0.25)';
      x.fillText(teken, i * GROOTTE, y);
      if (y > hoog && Math.random() > 0.975) druppels[i] = 0;
      druppels[i] += 0.55;
    }
  }

  maat();
  window.addEventListener('resize', maat);

  if (stil) {
    for (var n = 0; n < 120; n++) stap();
    return;
  }
  var vorige = 0;
  function lus(t) {
    if (!document.hidden && t - vorige > 50) {
      stap();
      vorige = t;
    }
    requestAnimationFrame(lus);
  }
  requestAnimationFrame(lus);
})();
