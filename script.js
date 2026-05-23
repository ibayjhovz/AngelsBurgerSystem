
const cart = [];
let total = 0;

function addItem(name, price){
  cart.push({name, price});
  total += price;

  renderCart();
}

function renderCart(){
  const cartElement = document.getElementById('cart');
  cartElement.innerHTML = '';

  cart.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.name}</span><span>₱${item.price}</span>`;
    cartElement.appendChild(li);
  });

  document.getElementById('total').textContent = total;
}

document.querySelector('.checkout').addEventListener('click', () => {
  alert('Order Successfully Processed!');
});
