var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartvalue = document.querySelector(".cart-value");
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".Mobile-Menu");
const bars = document.querySelector(".fa-bars");

cartIcon.addEventListener("click", () =>
  cartTab.classList.add("cart-tab-active"),
);
closeBtn.addEventListener("click", () =>
  cartTab.classList.remove("cart-tab-active"),
);

hamburger.addEventListener("click", () =>
  mobileMenu.classList.toggle("Mobile-Menu-active"),
);
hamburger.addEventListener("click", () => bars.classList.toggle("fa-xmark"));

let productlist = [];
let cartProduct = [];

const updateTotals = () => {
  let totalprice = 0;
  let totalQuantity = 0;
  document.querySelectorAll(".item").forEach((item) => {
    const quantity = parseInt(
      item.querySelector(".quantity-value").textContent,
    );
    const price = parseFloat(
      item.querySelector(".item-total").textContent.replace("$", ""),
    );

    totalprice += price;
    totalQuantity += quantity;
  });
  cartTotal.textContent = `$${totalprice.toFixed(2)}`;
  cartvalue.textContent = totalQuantity;
};
const showCards = () => {
  productlist.forEach((product) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
    <div class="card-image">
        <img src="${product.image}" >
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
    <a href="#" class="btn card-btn">Add to Cart</a>
    `;
    cardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector(".card-btn");

    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(product);
    });
  });
};

const addToCart = (product) => {
  const existingProduct = cartProduct.find((item) => item.id === product.id);
  if (existingProduct) {
    alert("Item already in your cart!");
    return;
  }
  cartProduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
  <div class="item-image">
     <img src="${product.image}">
  </div>
   <div class="detail">
     <h4>${product.name}</h4>
     <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex quantity">
          <a href="#" class="quantity-btn minus">
            <i class="fa-solid fa-minus"></i>
          </a>
           <h4 class="quantity-value">${quantity}</h4>
          <a href="#" class="quantity-btn plus">
             <i class="fa-solid fa-plus"></i>
          </a>
      </div>
  `;

  cartList.appendChild(cartItem);
  updateTotals();
  const plusBtn = cartItem.querySelector(".plus");
  const quantityValue = cartItem.querySelector(".quantity-value");
  const itemTotal = cartItem.querySelector(".item-total");
  const minusbtn = cartItem.querySelector(".minus");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });
  minusbtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.classList.add("slide-out");
      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter((item) => item.id !== product.id);
        updateTotals();
      }, 300);
    }
  });
};
const initApp = () => {
  fetch("/api/foods")
    .then((response) => response.json())
    .then((data) => {
      productlist = data;
      showCards();
    })
    .catch((error) => console.error("Error fetching foods:", error));
};

initApp();

// --- NEW LOGIC ADDED BELOW --- //

const authBtn = document.getElementById('auth-btn');
const mobileAuthBtn = document.getElementById('mobile-auth-btn');
const authModal = document.getElementById('auth-modal');
const closeAuth = document.getElementById('close-auth');
const authTitle = document.getElementById('auth-title');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');
const switchToRegister = document.getElementById('switch-to-register');
const switchToLogin = document.getElementById('switch-to-login');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const checkoutSummary = document.getElementById('checkout-summary');
const checkoutError = document.getElementById('checkout-error');
const orderHistorySection = document.getElementById('order-history');
const ordersList = document.getElementById('orders-list');

let currentUser = JSON.parse(localStorage.getItem('userInfo'));

const updateNav = () => {
  if (currentUser) {
    const nameStr = currentUser.name.split(' ')[0];
    authBtn.innerHTML = `${nameStr} (Logout) &nbsp;<i class="fa-solid fa-arrow-right-from-bracket"></i>`;
    mobileAuthBtn.innerHTML = `${nameStr} (Logout) &nbsp;<i class="fa-solid fa-arrow-right-from-bracket"></i>`;
    if(orderHistorySection) orderHistorySection.style.display = 'block';
    fetchOrderHistory();
  } else {
    authBtn.innerHTML = 'Sign in &nbsp;<i class="fa-solid fa-arrow-right-from-bracket"></i>';
    mobileAuthBtn.innerHTML = 'Sign in &nbsp;<i class="fa-solid fa-arrow-right-from-bracket"></i>';
    if(orderHistorySection) orderHistorySection.style.display = 'none';
  }
};

const handleAuthClick = (e) => {
  e.preventDefault();
  if (currentUser) {
    localStorage.removeItem('userInfo');
    currentUser = null;
    updateNav();
  } else {
    showLoginForm();
    authModal.classList.add('active');
  }
};

if(authBtn) authBtn.addEventListener('click', handleAuthClick);
if(mobileAuthBtn) mobileAuthBtn.addEventListener('click', handleAuthClick);
if(closeAuth) closeAuth.addEventListener('click', () => authModal.classList.remove('active'));

const showLoginForm = () => {
  if(authTitle) authTitle.textContent = "Welcome Back";
  if(loginForm) {
      loginForm.classList.add('active-form');
      loginForm.style.display = 'flex';
  }
  if(registerForm) {
      registerForm.classList.remove('active-form');
      registerForm.style.display = 'none';
  }
  if(loginError) loginError.style.display = 'none';
};

const showRegisterForm = () => {
  if(authTitle) authTitle.textContent = "Create Your Account";
  if(registerForm) {
      registerForm.classList.add('active-form');
      registerForm.style.display = 'flex';
  }
  if(loginForm) {
      loginForm.classList.remove('active-form');
      loginForm.style.display = 'none';
  }
  if(registerError) registerError.style.display = 'none';
};

if(switchToRegister) switchToRegister.addEventListener('click', (e) => { e.preventDefault(); showRegisterForm(); });
if(switchToLogin) switchToLogin.addEventListener('click', (e) => { e.preventDefault(); showLoginForm(); });

if(loginForm) loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  if(loginError) loginError.style.display = 'none';
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('userInfo', JSON.stringify(data));
      currentUser = data;
      if(authModal) authModal.classList.remove('active');
      loginForm.reset();
      updateNav();
    } else {
      if(loginError) {
          loginError.textContent = data.message || "Invalid email or password";
          loginError.style.display = 'block';
      }
    }
  } catch (error) {
    if(loginError) {
        loginError.textContent = 'Server error. Please try again.';
        loginError.style.display = 'block';
    }
  }
});

if(registerForm) registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;
  
  if(registerError) registerError.style.display = 'none';
  
  if (password !== confirmPassword) {
      if(registerError) {
          registerError.textContent = "Passwords do not match.";
          registerError.style.display = 'block';
      }
      return;
  }
  if (password.length < 6) {
      if(registerError) {
          registerError.textContent = "Password must be at least 6 characters.";
          registerError.style.display = 'block';
      }
      return;
  }

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (res.ok) {
      registerForm.reset();
      alert("Account created successfully! Please log in.");
      showLoginForm();
    } else {
      if(registerError) {
          registerError.textContent = data.message || "Registration failed";
          registerError.style.display = 'block';
      }
    }
  } catch (error) {
      if(registerError) {
          registerError.textContent = 'Server error. Please try again.';
          registerError.style.display = 'block';
      }
  }
});

if(checkoutBtn) checkoutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  if (cartProduct.length === 0) {
    alert('Your cart is empty. Add some delicious food first!');
    return;
  }
  if (!currentUser) {
    showLoginForm();
    if(authModal) authModal.classList.add('active');
    if(loginError) {
        loginError.textContent = "Please login or create an account before placing an order.";
        loginError.style.display = 'block';
    }
    return;
  }
  
  let totalprice = 0;
  cartProduct.forEach(item => {
      let q = 1;
      document.querySelectorAll('.item').forEach(el => {
          if (el.querySelector('h4').textContent === item.name) {
             q = parseInt(el.querySelector('.quantity-value').textContent);
          }
      });
      totalprice += parseFloat(item.price.replace('$', '')) * q;
  });
  
  if(checkoutSummary) checkoutSummary.textContent = `Total Items: ${cartProduct.length} | Total Amount: $${totalprice.toFixed(2)}`;
  if(checkoutModal) checkoutModal.classList.add('active');
});

if(closeCheckout) closeCheckout.addEventListener('click', () => checkoutModal.classList.remove('active'));

if(checkoutForm) checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if(checkoutError) checkoutError.style.display = 'none';
  
  const customerName = document.getElementById('co-name').value;
  const email = document.getElementById('co-email').value;
  const phone = document.getElementById('co-phone').value;
  const address = document.getElementById('co-address').value;
  const city = document.getElementById('co-city').value;
  const pincode = document.getElementById('co-pincode').value;
  
  let totalAmount = 0;
  const items = cartProduct.map(item => {
      let q = 1;
      document.querySelectorAll('.item').forEach(el => {
          if (el.querySelector('h4').textContent === item.name) {
             q = parseInt(el.querySelector('.quantity-value').textContent);
          }
      });
      const p = parseFloat(item.price.replace('$', ''));
      totalAmount += p * q;
      return {
          name: item.name,
          quantity: q,
          image: item.image,
          price: p,
          product: item._id 
      };
  });
  
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
      },
      body: JSON.stringify({
          items,
          customerName, email, phone, address, city, pincode, totalAmount
      })
    });
    
    if (res.ok) {
        alert('Your order was placed successfully!');
        if(checkoutModal) checkoutModal.classList.remove('active');
        checkoutForm.reset();
        cartProduct = [];
        if(cartList) cartList.innerHTML = '';
        updateTotals();
        if(cartTab) cartTab.classList.remove('cart-tab-active');
        fetchOrderHistory();
    } else {
        const data = await res.json();
        if(checkoutError) {
            checkoutError.textContent = data.message || 'Error placing order';
            checkoutError.style.display = 'block';
        }
    }
  } catch (error) {
      if(checkoutError) {
          checkoutError.textContent = 'Server error. Please try again.';
          checkoutError.style.display = 'block';
      }
  }
});

const fetchOrderHistory = async () => {
    if(!currentUser) return;
    try {
        const res = await fetch('/api/orders/my-orders', {
            headers: {
                'Authorization': `Bearer ${currentUser.token}`
            }
        });
        const data = await res.json();
        if(res.ok) {
            if(ordersList) {
                ordersList.innerHTML = '';
                if(data.length === 0) {
                    ordersList.innerHTML = '<p class="para text-center">No orders found.</p>';
                    return;
                }
                data.forEach(order => {
                    const date = new Date(order.createdAt).toLocaleDateString();
                    const itemsHtml = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
                    const orderDiv = document.createElement('div');
                    orderDiv.classList.add('order-card-history');
                    orderDiv.innerHTML = `
                        <div class="order-header">
                            <strong>Order #${order._id.substring(order._id.length - 6)}</strong>
                            <span style="color: var(--gold-finger); font-weight:bold;">${order.orderStatus}</span>
                        </div>
                        <div>
                            <p class="para" style="margin-bottom:0.5rem"><strong>Date:</strong> ${date}</p>
                            <p class="para" style="margin-bottom:0.5rem"><strong>Items:</strong> ${itemsHtml}</p>
                            <p class="para" style="color:var(--lead);"><strong>Total:</strong> $${order.totalAmount.toFixed(2)}</p>
                        </div>
                    `;
                    ordersList.appendChild(orderDiv);
                });
            }
        }
    } catch (e) {
        console.error("Failed to fetch order history", e);
    }
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if(id === '#') return;
        const element = document.querySelector(id);
        if(element) {
            e.preventDefault();
            element.scrollIntoView({
                behavior: 'smooth'
            });
            if(mobileMenu) mobileMenu.classList.remove('Mobile-Menu-active');
            if(bars) bars.classList.remove('fa-xmark');
        }
    });
});

updateNav();