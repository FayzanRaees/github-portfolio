const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Project image picker: selected files are previewed locally in this browser.
// Static GitHub Pages cannot publish files to the repository; add approved images
// to /assets and update the relevant image src to make them visible to all visitors.
document.querySelectorAll('.project-image-slot input[type="file"]').forEach(input => {
  input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    const slot = input.closest('.project-image-slot');
    const img = slot.querySelector('img');
    const placeholder = slot.querySelector('.image-placeholder');
    if (img.dataset.previewUrl) URL.revokeObjectURL(img.dataset.previewUrl);
    const previewUrl = URL.createObjectURL(file);
    img.dataset.previewUrl = previewUrl;
    img.src = previewUrl;
    img.hidden = false;
    placeholder.hidden = true;
    slot.classList.add('has-uploaded-preview');
  });
});
