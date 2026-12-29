(() => {
  if (sessionStorage.getItem('zatloukal-age-confirmed') === 'yes') return;

  function showAgeCheck() {
    const dialog = document.createElement('dialog');
    dialog.className = 'age-check';
    dialog.setAttribute('aria-labelledby', 'age-check-title');
    dialog.setAttribute('aria-describedby', 'age-check-description');
    dialog.innerHTML = '<div class="age-check__content"><span class="kicker">Vinařství Zatloukal · Pavlov</span><h2 id="age-check-title">Vítejte u nás</h2><p id="age-check-description">Pro vstup na stránky prosím potvrďte, že vám je alespoň 18 let.</p><button class="button age-check__confirm" type="button">Je mi 18 let nebo více</button><a class="age-check__leave" href="https://www.seznam.cz/">Je mi méně než 18 let — odejít</a></div>';
    document.body.appendChild(dialog);
    dialog.addEventListener('cancel', event => event.preventDefault());
    dialog.querySelector('.age-check__confirm').addEventListener('click', () => {
      sessionStorage.setItem('zatloukal-age-confirmed', 'yes');
      dialog.close();
      dialog.remove();
    });
    dialog.showModal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showAgeCheck);
  else showAgeCheck();
})();
