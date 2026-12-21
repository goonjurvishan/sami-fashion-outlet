const products = Array.from(document.querySelectorAll('#casual-products .product-card'));
const previous = document.getElementById('casual-previous');
const next = document.getElementById('casual-next');
const status = document.getElementById('casual-status');
const visibleCount = 4;
let firstVisible = 0;

function updateProducts() {
    products.forEach((product, index) => {
        product.hidden = index < firstVisible || index >= firstVisible + visibleCount;
    });
    previous.disabled = firstVisible === 0;
    next.disabled = firstVisible >= products.length - visibleCount;
    status.textContent = `Showing dresses ${firstVisible + 1}–${Math.min(firstVisible + visibleCount, products.length)} of ${products.length}`;
}

previous.addEventListener('click', () => {
    firstVisible = Math.max(0, firstVisible - 1);
    updateProducts();
});

next.addEventListener('click', () => {
    firstVisible = Math.min(products.length - visibleCount, firstVisible + 1);
    updateProducts();
});

updateProducts();
