document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('main .gallery');
  if (!gallery) return;
  const photos = [
    ['02', 'Ochutnávání vína ve sklepě'],
    ['09', 'Sklizeň hroznů na vinici'],
    ['03', 'Setkání ve vinném sklepě'],
    ['01', 'Přípitek s přáteli'],
    ['05', 'Práce u vinařského lisu'],
    ['12', 'Ve vinohradu pod Pálavou'],
    ['07', 'Ochutnávka vína ze sudu'],
    ['04', 'Společná chvíle ve sklepě'],
    ['10', 'Vinař u traktoru'],
    ['08', 'Návštěva vinného sklepa'],
    ['11', 'Archiv vín ve sklepě'],
    ['06', 'Pohostění ve vinném sklepě']
  ];
  photos.forEach(([file, description]) => {
    const image = document.createElement('img');
    image.src = `assets/galerie-archiv/${file}.jpeg`;
    image.alt = description;
    image.loading = 'lazy';
    gallery.appendChild(image);
  });
});
