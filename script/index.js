const productContainer = document.getElementById('product-container');
const categoryContainer = document.getElementById('category-container');

const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

const displayCategories = () => {
    categoryContainer.innerHTML = categories.map(category =>
        `<button class="btn btn-outline-primary category-btn" data-category="${category}">${category}</button>`
    ).join('');

    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove selected class from all buttons
            categoryButtons.forEach(btn => {
                btn.classList.remove('bg-yellow-900', 'text-white');
                btn.classList.add('btn-outline-primary');
            });
            // Add selected class to clicked button
            button.classList.remove('btn-outline-primary');
            button.classList.add('bg-yellow-900', 'text-white');

            const category = button.dataset.category;
            getProducts(category);
        });
    });

    // Set "All" as selected by default
    const allButton = document.querySelector('.category-btn[data-category="All"]');
    if (allButton) {
        allButton.classList.remove('btn-outline-primary');
        allButton.classList.add('bg-yellow-900', 'text-white');
    }
}

const getProducts = async (category = 'All', limit) => {
    try {
        let url = 'https://fakestoreapi.com/products';
        if (category !== 'All') {
            url = `https://fakestoreapi.com/products/category/${category.toLowerCase()}`;
        }

        const res = await fetch(url);
        let products = await res.json();

        // Clear loading spinner or old products
        productContainer.innerHTML = '';

        if (limit) {
            products = products.slice(0, limit);
        }

        // Add new products
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'bg-white rounded-lg shadow-md p-4';
            productCard.innerHTML = `
                <div class="card bg-white shadow-md p-4 rounded-lg flex flex-col h-full">
    
                    <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-contain mb-4 rounded">
                    
                    <h2 class="text-lg font-bold mb-2 line-clamp-2">${product.title}</h2>
                    
                    <p class="text-gray-600 mb-4">$${product.price}</p>
                    
                    <div class="flex justify-between mt-auto w-full">
                        <a href="product.html?id=${product.id}" class="btn btn-outline btn-primary">
                            <i class="fa-solid fa-info-circle"></i> Details
                        </a>
                        <button class="btn btn-primary add-to-cart-btn">
                            <i class="fa-solid fa-cart-arrow-down"></i> Add to Cart
                        </button>
                    </div>

                </div>
            `;

            const addToCartBtn = productCard.querySelector('.add-to-cart-btn');
            addToCartBtn.addEventListener('click', () => {
                addToCart(product);
            });

            productContainer.appendChild(productCard);
        });

        // Add 'View All' button if limit is applied
        if (limit && products.length > 0) {
            const viewAllButton = document.createElement('div');
            viewAllButton.className = 'text-center mt-8';
            viewAllButton.innerHTML = `
                <button class="btn btn-primary" id="view-all-btn">View All</button>
            `;
            productContainer.insertAdjacentElement('afterend', viewAllButton);

            const viewAllBtn = document.getElementById('view-all-btn');
            viewAllBtn.addEventListener('click', () => {
                getProducts(category); // Fetch all products in the category
                viewAllButton.remove(); // Remove the button after clicking
            });
        }
    } catch (error) {
        productContainer.innerHTML = '<p class="text-red-500 text-center">There was an error loading the products. Please try again later.</p>';
        console.error('Error fetching products:', error);
    }
}

const addToCart = (product) => {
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
};

const updateCartIcon = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIcon = document.getElementById('cart-icon');
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadge = cartIcon.querySelector('.badge');
    cartBadge.textContent = cartItemCount;
};

// Initial load
getProducts('All', 6);
displayCategories();
updateCartIcon();