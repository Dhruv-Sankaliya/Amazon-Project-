import {orders} from '../data/orders.js';
import {cart, addToCart} from '../data/cart.js';
import {loadProductsFetch, getProduct} from '../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

loadProductsFetch().then(() => {
  renderOrdersPage();
});

function renderOrdersPage(searchText){
  // Update cart quantity in header
  updateCartQuantity();

  let filteredOrders = orders;

  if(searchText && searchText.trim() !== ''){
    const search = searchText.toLowerCase();
    filteredOrders = orders.filter((order) => {
      let matches = false;
      order.products.forEach((product) => {
        const matchingProduct = getProduct(product.productId);
        if(matchingProduct && matchingProduct.name.toLowerCase().includes(search)){
          matches = true;
        }
      });
      return matches;
    });
  }

  let ordersHTML = '';

  if(filteredOrders.length === 0){
    if(searchText){
      ordersHTML = `
        <div style="text-align: center; padding: 40px 20px;">
          <p style="font-size: 18px; color: #888;">No orders found for "${searchText}"</p>
        </div>
      `;
    } else {
      ordersHTML = `
        <div style="text-align: center; padding: 40px 20px;">
          <p style="font-size: 18px; color: #888;">You haven't placed any orders yet.</p>
          <p style="font-size: 14px; color: #aaa; margin-top: 10px;">
            <a href="amazon.html" class="link-primary">Start shopping</a>
          </p>
        </div>
      `;
    }
  }

  filteredOrders.forEach((order) => {
    const orderTime = dayjs(order.orderTime);
    const orderDateString = orderTime.format('MMMM D');

    let productsListHTML = '';

    order.products.forEach((product) => {
      const deliveryTime = dayjs(product.estimatedDeliveryTime);
      const deliveryDateString = deliveryTime.format('MMMM D');
      const matchingProduct = getProduct(product.productId);

      if (matchingProduct) {
        productsListHTML += `
          <div class="product-image-container">
            <img src="${matchingProduct.image}">
          </div>

          <div class="product-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-delivery-date">
              Arriving on: ${deliveryDateString}
            </div>
            <div class="product-quantity">
              Quantity: ${product.quantity}
            </div>
            <button class="buy-again-button button-primary js-buy-again-button"
              data-product-id="${product.productId}">
              <img class="buy-again-icon" src="images/icons/buy-again.png">
              <span class="buy-again-message">Buy it again</span>
            </button>
          </div>

          <div class="product-actions">
            <a href="tracking.html?orderId=${order.id}&productId=${product.productId}">
              <button class="track-package-button button-secondary">
                Track package
              </button>
            </a>
          </div>
        `;
      }
    });

    const totalDollars = order.totalCostCents
      ? `$${(Math.round(order.totalCostCents) / 100).toFixed(2)}`
      : 'N/A';

    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderDateString}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>${totalDollars}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">
          ${productsListHTML}
        </div>
      </div>
    `;
  });

  document.querySelector('.js-orders-grid').innerHTML = ordersHTML;

  // Add event listeners for "Buy it again" buttons
  document.querySelectorAll('.js-buy-again-button').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.productId);
      updateCartQuantity();

      // Show feedback
      button.innerHTML = '<img class="buy-again-icon" src="images/icons/checkmark.png"><span class="buy-again-message">Added!</span>';
      setTimeout(() => {
        button.innerHTML = '<img class="buy-again-icon" src="images/icons/buy-again.png"><span class="buy-again-message">Buy it again</span>';
      }, 1500);
    });
  });
}

function updateCartQuantity(){
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

// Search functionality for orders
const searchBar = document.querySelector('.js-order-search-bar');
const searchButton = document.querySelector('.js-order-search-button');

if(searchButton){
  searchButton.addEventListener('click', () => {
    renderOrdersPage(searchBar.value);
  });
}

if(searchBar){
  searchBar.addEventListener('keydown', (event) => {
    if(event.key === 'Enter'){
      renderOrdersPage(searchBar.value);
    }
  });
}
