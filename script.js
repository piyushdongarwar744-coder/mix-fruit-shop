let cart = [];

function addToCart(name, price){

  let item = cart.find(product => product.name === name);

  if(item){
    item.quantity++;
  } else{
    cart.push({
      name,
      price,
      quantity:1
    });
  }

  updateCart();
}

function updateCart(){

  let cartItems = document.getElementById("cartItems");

  let totalBox = document.getElementById("total");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item,index)=>{

    total += item.price * item.quantity;

    cartItems.innerHTML += `
    
      <div class="cart-item">

        <div>
          <strong>${item.name}</strong><br>
          ₹${item.price} × ${item.quantity}
        </div>

        <button onclick="removeItem(${index})">
          ❌
        </button>

      </div>

    `;
  });

  totalBox.innerHTML = `Total: ₹${total}`;
}

function removeItem(index){

  cart.splice(index,1);

  updateCart();
}

function sendWhatsAppOrder(){

  let name = document.getElementById("name").value;

  let phone = document.getElementById("phone").value;

  let address = document.getElementById("address").value;

  if(cart.length === 0){
    alert("Cart Empty");
    return;
  }

  let message = `🍹 *New Fruit Order* %0A%0A`;

  message += `👤 Name: ${name}%0A`;
  message += `📞 Phone: ${phone}%0A`;
  message += `🏠 Address: ${address}%0A%0A`;

  let total = 0;

  cart.forEach(item => {

    message += `✅ ${item.name} × ${item.quantity} = ₹${item.price * item.quantity}%0A`;

    total += item.price * item.quantity;
  });

  message += `%0A💰 Total = ₹${total}`;

  let whatsappNumber = "918010895755";

  let url = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(url,"_blank");
}