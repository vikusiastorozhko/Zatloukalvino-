document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#checkout-form');
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  form.appendChild(status);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const cart = getCart();
    const entries = Object.entries(cart);
    if (!entries.length || entries.some(([id, quantity]) => !product(id) || !Number.isSafeInteger(quantity) || quantity < 1)) {
      status.textContent = 'Zkontrolujte prosím obsah košíku a počet lahví.';
      return;
    }

    const customer = Object.fromEntries(new FormData(form));
    const items = entries.map(([id, quantity]) => {
      const wine = product(id);
      return `${wine.name} ${wine.year} (${wine.type}) — ${quantity} ks × ${money(wine.price)} = ${money(quantity * wine.price)}`;
    });
    const orderTotal = entries.reduce((sum, [id, quantity]) => sum + product(id).price * quantity, 0);
    const payload = {
      _subject: 'Nová objednávka — Vinařství Zatloukal',
      email: customer.email,
      'Jméno a příjmení': customer.name,
      Telefon: customer.phone,
      Město: customer.city || 'Neuvedeno',
      'Adresa pro doručení': customer.address || 'Neuvedena',
      'Poznámka': customer.note || 'Bez poznámky',
      'Objednaná vína': items.join('\n'),
      'Cena vín celkem': money(orderTotal),
      Doprava: orderTotal > 2000 ? 'Doprava zdarma při nákupu nad 2 000 Kč' : 'Cena dopravy bude domluvena',
      Platba: 'Převod nebo QR kód — faktura po potvrzení objednávky'
    };

    button.disabled = true;
    button.textContent = 'Odesíláme…';
    status.textContent = 'Odesíláme objednávku. Prosím vyčkejte.';
    try {
      const response = await fetch('https://formspree.io/f/xkjbeler', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('Formulář nebyl přijat.');
      if (JSON.stringify(getCart()) === JSON.stringify(cart)) localStorage.removeItem('zatloukal-cart');
      updateCartCount();
      document.querySelector('.cart-layout').innerHTML = '<div class="empty"><h2>Děkujeme za objednávku.</h2><p>Objednávku jsme přijali. Vinařství vás bude kontaktovat ohledně potvrzení a doručení.</p><a class="button" href="eshop.html">Zpět do e-shopu</a></div>';
      form.hidden = true;
      form.style.display = 'none';
    } catch (error) {
      status.textContent = 'Odeslání se nepodařilo potvrdit. Košík i vyplněné údaje zůstaly zachované. Než objednávku odešlete znovu, ověřte její přijetí na telefonu 773 691 314 nebo e-mailu vinarstvizatloukal@gmail.com.';
      button.disabled = false;
      button.textContent = 'Odeslat objednávku';
    }
  });
});
