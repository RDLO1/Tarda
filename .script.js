let count = 0;
const productList = document.getElementById('product-list');

function addNewProduct() {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const img = document.getElementById('p-img').value || "https://via.placeholder.com/150";

    if (name && price) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${img}">
            <h4>${name}</h4>
            <p>${price} ريال</p>
            <button onclick="addToCart()">إضافة للسلة</button>
        `;
        productList.appendChild(card);
        
        // مسح الخانات
        document.getElementById('p-name').value = '';
        document.getElementById('p-price').value = '';
        document.getElementById('p-img').value = '';
    } else {
        alert("يرجى كتابة الاسم والسعر");
    }
}

function addToCart() {
    count++;
    document.getElementById('cart-count').innerText = count;
}
