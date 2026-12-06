/* Cronache dei Sette Regni - avvio (cdsrgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "wsl:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'wsl:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  document.documentElement.classList.add('ws-skin');
  /* tema: notte (predefinito) o giorno */
  try { if (localStorage.getItem('wg-theme') === 'light') document.documentElement.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo questa lettera sigillata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  document.documentElement.classList.add('al-locked');
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="al-box"><div class="al-seal" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6.5v27M16.5 12h7"/><path fill="currentColor" stroke="none" d="M11 25.5v-7l2.6 2.8 2.8-5 2.2 3.6L20 15l1.4 4.9 2.2-3.6 2.8 5 2.6-2.8v7z"/><path d="M11 28h18"/></svg></div>' +
    '<span class="al-kick2">ai viaggiatori che bussano alle porte</span><h1><small>Cronache</small>dei Sette Regni</h1>' +
    '<div class="al-sub">Un gioco di ruolo ambientato a Westeros</div>' +
    '<p>Le porte del castello si aprono solo a chi porta un nome. Accedi con il tuo account ForumFree, oppure registrati e dì il tuo al cancello.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089040">Registrati</a></div></div>';
  b.appendChild(g);
})();
