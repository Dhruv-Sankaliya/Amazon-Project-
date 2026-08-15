import {cart, clearCart} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import {getDeliveryOption} from '../../data/deliveryOption.js';
import {formatCurrency} from '../utils/money.js';
import {addOrder} from '../../data/orders.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

function generateOrderId(){
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}


export function renderPaymentSummary(){
    let productPriceCents = 0;
    let shippingPriceCents = 0;
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
        const product =getProduct(cartItem.productId);
        productPriceCents += product.priceCents * cartItem.quantity;
        const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents;
        cartQuantity += cartItem.quantity;
    });
    const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
    const taxCents = totalBeforeTaxCents * 0.1;
    const totalCents = totalBeforeTaxCents + taxCents;

    const paymentSummaryHTML = 
    `
        <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cartQuantity}):</div>
            <div class="payment-summary-money">
                $${formatCurrency(productPriceCents)}
            </div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">
                $${formatCurrency(shippingPriceCents)}
            </div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">
                $${formatCurrency(totalBeforeTaxCents)}
            </div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">
                $${formatCurrency(taxCents)}
            </div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">
                $${formatCurrency(totalCents)}
            </div>
          </div>

          <button class="place-order-button button-primary js-place-order-button">
            Place your order
          </button>
    `;
    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

    // Place order button handler
    document.querySelector('.js-place-order-button')
      .addEventListener('click', async () => {
        try {
          const response = await fetch('https://supersimplebackend.dev/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              cart: cart
            })
          });

          const order = await response.json();
          addOrder(order);
          clearCart();
          window.location.href = 'orders.html';
        } catch(error) {
          // If backend is unavailable, create order locally
          const {addOrder: addLocalOrder} = await import('../../data/orders.js');
          const {clearCart: clearLocalCart} = await import('../../data/cart.js');
          
          const order = {
            id: generateOrderId(),
            orderTime: new Date().toISOString(),
            totalCostCents: totalCents,
            products: cart.map((cartItem) => {
              const product = getProduct(cartItem.productId);
              const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
              const today = dayjs();
              const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
              return {
                productId: cartItem.productId,
                productName: product.name,
                productImage: product.image,
                quantity: cartItem.quantity,
                estimatedDeliveryTime: deliveryDate.toISOString()
              };
            })
          };
          addLocalOrder(order);
          clearLocalCart();
          window.location.href = 'orders.html';
        }
      });
}