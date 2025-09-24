const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const productQuantityInput = document.getElementById('product-quantity')
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;

let Slist =[];

addProductButton.addEventListener('click', addProduct)

function addProduct(){
    const productName = productNameInput.value;
    const productPrice = productPriceInput.value;
    const productQuantity = productQuantityInput.value;
    const subtotal = parseFloat(productPrice) * parseInt(productQuantity);


    if (!productName || !productPrice || !productQuantity){
        alert('Please Enter Item, Price and Quantity');
        return;
    }

    const product = { productName, productPrice, productQuantity, subtotal}
    Slist.push(product);
    displayTask(product);

    productNameInput.value = "";
    productPriceInput.value = "";
    productQuantityInput.value = "";

}

function displayTask(product){
    const newLi = document.createElement('li');
    newLi.classList.add('cart-item')
    newLi.dataset.price = product.subtotal

    newLi.innerHTML = `
    <span>${product.productName}</span>
    <span class="cost">${product.productPrice}</span>
    <span>  <button class="decrease">-</button>
            <span class="quantity">
            ${product.productQuantity}
            </span>
            <button class="increase">+</button>
    </span>
    
    <span class="subtotal">$${product.subtotal}</span>
    <button class="remove-btn">Remove</button>
    `;

   

    // newLi.textContent = `${product.productName} - ${product.productPrice} - ${product.productQuantity}`
     cart.appendChild(newLi);
     updateTotalPrice(product.subtotal);


}


    cart.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-btn')) {
            removeItem(event);
        }
    
        if (event.target.classList.contains('increase')) {
            inc(event);
        }
   
        if (event.target.classList.contains('decrease')) {
            dec(event);
        }
    });


function inc(event){
    const item = event.target.closest('li');
    let qty = parseInt(item.querySelector('.quantity').textContent);
    qty++;
    item.querySelector('.quantity').textContent = qty;

    const price = parseFloat(item.querySelector('.cost').textContent);
    console.log(price)
    console.log(qty)
    const oldSubtotal = parseFloat(item.dataset.price);
    const newSubtotal = price * qty;
    item.dataset.price = newSubtotal
    console.log(newSubtotal)
    item.querySelector('.subtotal').textContent = `$${newSubtotal}`;
    updateTotalPrice(newSubtotal - oldSubtotal)
    

}

function dec(event){
    const item = event.target.closest('li');
    let qty = parseInt(item.querySelector('.quantity').textContent);
    if (qty>1){
    qty--;}
    else{
        removeItem(event);
    }
    item.querySelector('.quantity').textContent = qty;

    const price = parseFloat(item.querySelector('.cost').textContent);
    const oldSubtotal = parseFloat(item.dataset.price);
    const newSubtotal = price * qty;
    item.dataset.price = newSubtotal
    item.querySelector('.subtotal').textContent = `$${newSubtotal}`;
    updateTotalPrice(newSubtotal - oldSubtotal)

}

 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}