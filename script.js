window.addEventListener("scroll",()=>{
  document.getElementById("header")
    .classList.toggle("scrolled",window.scrollY>50)
})

const products=[
{id:1,name:"Jaket Gunung",price:300000,image:"https://images.unsplash.com/photo-1516826957135-700dedea698c"},
{id:2,name:"Carrier Pro",price:600000,image:"https://images.unsplash.com/photo-1526178613658-3f1622045557"},
{id:3,name:"Sepatu Hiking",price:450000,image:"https://images.unsplash.com/photo-1520256862855-398228c41684"},
{id:4,name:"Tenda Premium",price:900000,image:"https://images.unsplash.com/photo-1504280390368-3971c59a1f58"}
]

let cart=[]
let isLogin=false

function renderProducts(){
  const el=document.getElementById("products")
  el.innerHTML=""

  products.forEach(p=>{
    el.innerHTML+=`
    <div class="product">
      <img src="${p.image}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>Rp ${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})">Tambah</button>
      </div>
    </div>`
  })
}

function addToCart(id){
  cart.push(products.find(p=>p.id===id))
  renderCart()
}

function removeFromCart(index){
  cart.splice(index,1)
  renderCart()
}

function renderCart(){
  let total=0
  const el=document.getElementById("cart")
  el.innerHTML=""

  cart.forEach((i,index)=>{
    total+=i.price
    el.innerHTML+=`
      <p>
        ${i.name}
        <button class="remove-btn" onclick="removeFromCart(${index})">X</button>
      </p>`
  })

  document.getElementById("total")
    .innerText=total.toLocaleString()
}

/* LOGIN */
function openLogin(){
  document.getElementById("loginModal").style.display="flex"
}

function closeLogin(){
  document.getElementById("loginModal").style.display="none"
}

function login(){
  const user=document.getElementById("username").value
  const pass=document.getElementById("password").value

  if(user==="admin" && pass==="123"){
    isLogin=true
    alert("Login berhasil!")
    closeLogin()
  }else{
    alert("Username / Password salah")
  }
}

/* CHECKOUT */
function checkout(){
  if(!isLogin){
    alert("Silakan login dulu!")
    openLogin()
    return
  }

  if(cart.length===0){
    alert("Keranjang kosong!")
    return
  }

  alert("Checkout berhasil! Terima kasih sudah berbelanja")
  cart=[]
  renderCart()
}

renderProducts()