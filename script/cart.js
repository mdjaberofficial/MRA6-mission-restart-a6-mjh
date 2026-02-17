document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmptyMessage = document.getElementById('cart-empty');
    const cartSummary = document.getElementById('cart-summary');
    const totalPriceElement = document.getElementById('total-price');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const updateTotalPrice = () => {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        totalPriceElement.textContent = `Total: $${total.toFixed(2)}`;
    };

    if (cart.length === 0) {
        cartEmptyMessage.style.display = 'block';
        cartSummary.style.display = 'none';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="border rounded-lg p-4">
                <img src="${item.image}" alt="${item.title}" class="h-64 w-full object-cover rounded-md mb-4">
                <h2 class="text-xl font-bold">${item.title}</h2>
                <p class="text-gray-600">$${item.price}</p>
                <p class="text-gray-600">Quantity: ${item.quantity}</p>
                <button class="remove-from-cart bg-red-500 text-white px-4 py-2 rounded mt-2" data-id="${item.id}">Remove</button>
            </div>
        `).join('');
        updateTotalPrice();
    }

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-from-cart')) {
            const itemId = e.target.dataset.id;
            cart = cart.filter(item => item.id !== Number(itemId));
            localStorage.setItem('cart', JSON.stringify(cart));
            window.location.reload();
        }
    });
});