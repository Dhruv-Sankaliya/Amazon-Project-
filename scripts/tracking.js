import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {getOrder} from '../data/orders.js';
import {loadProductsFetch, getProduct} from '../data/products.js';
import {cart} from '../data/cart.js';

loadProductsFetch().then(() => {
  renderTrackingPage();
});

function renderTrackingPage(){
  // Read URL params
  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');
  
  // Update cart quantity in header
  updateCartQuantity();
  
  // Get order and product
  const order = getOrder(orderId);
  if(!order){
    document.querySelector('.js-order-tracking').innerHTML = '<p>Order not found. <a href="orders.html">View all orders</a></p>';
    return;
  }
  
  let matchingProduct;
  order.products.forEach((product) => {
    if(product.productId === productId){
      matchingProduct = product;
    }
  });
  
  if(!matchingProduct){
    document.querySelector('.js-order-tracking').innerHTML = '<p>Product not found. <a href="orders.html">View all orders</a></p>';
    return;
  }

  const productDetails = getProduct(productId);
  if(!productDetails){
    document.querySelector('.js-order-tracking').innerHTML = '<p>Product details not found. <a href="orders.html">View all orders</a></p>';
    return;
  }
  
  // Calculate progress
  const deliveryTime = dayjs(matchingProduct.estimatedDeliveryTime);
  const orderTime = dayjs(order.orderTime);
  const today = dayjs();
  const dateString = deliveryTime.format('dddd, MMMM D');
  
  let progressPercentage;
  let currentStatusLabel;
  
  const totalDays = deliveryTime.diff(orderTime, 'days');
  const elapsedDays = today.diff(orderTime, 'days');
  
  if(elapsedDays >= totalDays){
    progressPercentage = 100;
    currentStatusLabel = 'Delivered';
  } else if(elapsedDays < totalDays / 2){
    progressPercentage = Math.max(1, Math.round((elapsedDays / totalDays) * 100));
    currentStatusLabel = 'Preparing';
  } else {
    progressPercentage = Math.round((elapsedDays / totalDays) * 100);
    currentStatusLabel = 'Shipped';
  }
  
  // Render
  document.querySelector('.js-order-tracking').innerHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>
    <div class="delivery-date">
      Arriving on ${dateString}
    </div>
    <div class="product-info">
      ${productDetails.name}
    </div>
    <div class="product-info">
      Quantity: ${matchingProduct.quantity}
    </div>
    <img class="product-image" src="${productDetails.image}">
    <div class="progress-labels-container">
      <div class="progress-label ${currentStatusLabel === 'Preparing' ? 'current-status' : ''}">
        Preparing
      </div>
      <div class="progress-label ${currentStatusLabel === 'Shipped' ? 'current-status' : ''}">
        Shipped
      </div>
      <div class="progress-label ${currentStatusLabel === 'Delivered' ? 'current-status' : ''}">
        Delivered
      </div>
    </div>
    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${progressPercentage}%;"></div>
    </div>
  `;
}

function updateCartQuantity(){
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}
