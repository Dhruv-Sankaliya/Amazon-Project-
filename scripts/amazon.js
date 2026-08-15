import {cart , addToCart} from '../data/cart.js';
import {products,loadProducts} from '../data/products.js';
import { formatCurrency } from './utils/money.js';


loadProducts(renderProductsGrid);

function renderProductsGrid(searchText){
    let filteredProducts = products;

    if(searchText && searchText.trim() !== ''){
        const search = searchText.toLowerCase();
        filteredProducts = products.filter((product) => {
            let matchesName = product.name.toLowerCase().includes(search);
            let matchesKeyword = false;
            if(product.keywords){
                product.keywords.forEach((keyword) => {
                    if(keyword.toLowerCase().includes(search)){
                        matchesKeyword = true;
                    }
                });
            }
            return matchesName || matchesKeyword;
        });
    }

    let productsHTML = '';

    if(filteredProducts.length === 0){
        productsHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <p style="font-size: 20px; color: #888;">No products found for "${searchText}"</p>
                <p style="font-size: 14px; color: #aaa; margin-top: 10px;">Try searching for something else.</p>
            </div>
        `;
    }

    filteredProducts.forEach((product) => {
        productsHTML += `
            <div class="product-container">
            <div class="product-image-container">
                <img class="product-image"
                src="${product.image}">
            </div>

            <div class="product-name limit-text-to-2-lines">
                ${product.name}
            </div>

            <div class="product-rating-container">
                <img class="product-rating-stars"
                src="${product.getStarsUrl()}">
                <div class="product-rating-count link-primary">
                ${product.rating.count}
                </div>
            </div>

            <div class="product-price">
                ${product.getPrice()}
            </div>

            <div class="product-quantity-container">
                <select class="js-quantity-selector-${product.id}">
                <option selected value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                </select>
            </div>

            ${product.extraInfoHTML()}
            <div class="product-spacer"></div>

            <div class="added-to-cart js-added-to-cart-${product.id}">
                <img src="images/icons/checkmark.png">
                Added
            </div>

            <button class="add-to-cart-button button-primary js-add-to-cart"
            data-product-id="${product.id}">
                Add to Cart
            </button>
            </div>
        `;
    });
    document.querySelector('.js-products-grid').innerHTML = productsHTML;

    function updateCartQuantity(){
        let cartQuantity = 0;
            cart.forEach((cartItem) => {
                cartQuantity += cartItem.quantity;
            });
            document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    }

    // Track timeouts for "Added to cart" animations per product
    const addedMessageTimeouts = {};

    document.querySelectorAll('.js-add-to-cart').forEach((button) => {
        button.addEventListener('click',() => {
            const productId = button.dataset.productId;

            // Read quantity from the selector
            const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
            const quantity = Number(quantitySelector.value);

            addToCart(productId, quantity);
            updateCartQuantity();

            // Show "Added to Cart" animation
            const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);
            addedMessage.classList.add('added-to-cart-visible');

            // Clear any previous timeout for this product
            if(addedMessageTimeouts[productId]){
                clearTimeout(addedMessageTimeouts[productId]);
            }

            // Hide the message after 2 seconds
            const timeoutId = setTimeout(() => {
                addedMessage.classList.remove('added-to-cart-visible');
            }, 2000);

            addedMessageTimeouts[productId] = timeoutId;
        });
    });

    // Initialize cart quantity on page load
    updateCartQuantity();

    // Search bar functionality
    const searchBar = document.querySelector('.js-search-bar');
    const searchButton = document.querySelector('.js-search-button');

    if(searchButton){
        searchButton.addEventListener('click', () => {
            const searchText = searchBar.value;
            renderProductsGrid(searchText);
        });
    }

    if(searchBar){
        searchBar.addEventListener('keydown', (event) => {
            if(event.key === 'Enter'){
                renderProductsGrid(searchBar.value);
            }
        });
    }
}