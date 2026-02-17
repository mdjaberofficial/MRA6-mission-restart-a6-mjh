const productDetailsContainer = document.getElementById('product-details-container');

const getProductDetails = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        productDetailsContainer.innerHTML = '<p class="text-red-500 text-center">Product ID not found in URL.</p>';
        return;
    }

    try {
        const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const product = await res.json();

        const productDetails = `
            <div class="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 justify-items-center gap-8">
                <div>
                    <img class="w-100 h-100 object-cover rounded-lg shadow-md" src="${product.image}" alt="${product.title}">
                </div>
                <div>
                    <h1 class="text-3xl font-bold mb-4">${product.title}</h1>
                    <p class="text-gray-600 mb-4 text-2xl font-semibold">$${product.price}</p>
                    <p class="text-gray-800 mb-6">${product.description}</p>
                    <div class="flex items-center mb-4">
                        <span class="text-yellow-500 mr-2">${'★'.repeat(Math.round(product.rating.rate))}</span>
                        <span class="text-gray-600">(${product.rating.count} reviews)</span>
                    </div>
                    <button class="btn btn-primary"><i class="fa-solid fa-cart-arrow-down"></i> Add to Cart</button>
                </div>
            </div>
        `;
        productDetailsContainer.innerHTML = productDetails;

        const addToCartButton = productDetailsContainer.querySelector('.btn-primary');
        addToCartButton.addEventListener('click', () => {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const productToAdd = {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: 1
            };

            const existingProductIndex = cart.findIndex(item => item.id === productToAdd.id);
            if (existingProductIndex > -1) {
                cart[existingProductIndex].quantity += 1;
            } else {
                cart.push(productToAdd);
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            alert('Product added to cart!');
            updateCartIcon();
        });

    } catch (error) {
        productDetailsContainer.innerHTML = '<p class="text-red-500 text-center">There was an error loading the product details. Please try again later.</p>';
        console.error('Error fetching product details:', error);
    }
}

getProductDetails();

const updateCartIcon = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIcon = document.getElementById('cart-icon');
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadge = cartIcon.querySelector('.badge');
    cartBadge.textContent = cartItemCount;
};

updateCartIcon();