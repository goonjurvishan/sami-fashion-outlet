document.querySelectorAll('[data-secondary-photo]').forEach((photo) => {
    const placeholder = photo.parentElement.querySelector('[data-secondary-placeholder]');
    photo.addEventListener('load', () => {
        photo.hidden = false;
        placeholder.hidden = true;
    });
    photo.addEventListener('error', () => {
        photo.hidden = true;
        placeholder.hidden = false;
    });
    photo.src = photo.dataset.src;
});
