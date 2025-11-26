// Product List Array
let products = [
    { name: "Black Trench Coat", price: 189, img: "etsy shop/milittary front.jpg" },
    { name: "Brown Leather Jacket", price: 159, img: "etsy shop/black brown jacket front.jpg" },
    { name: "Black Red jacket", price: 169, img: "etsy shop/black red front.jpg" },
    { name: "Men's Street Jacket", price: 158, img: "etsy shop/black mehroon front.jpg" },
    { name: "Men's Black Blue Jacket", price: 149, img: "etsy shop/black blue front.jpg" },
];

// Apply 10% discount to ONLY first jacket
products[0].oldPrice = products[0].price;
let discount = products[0].price * 0.10;
products[0].price = products[0].price - discount;

// Display cards
let container = document.getElementById("productContainer");

products.forEach(p => {

    // If no discount, then oldPrice should not appear
    let priceHTML = p.oldPrice
        ? `<span class="old-price">$${p.oldPrice}</span> → $${p.price.toFixed(2)}`
        : `$${p.price}`;

    container.innerHTML += `
        <div class="card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div class="price">${priceHTML}</div>
        </div>
    `;
});
