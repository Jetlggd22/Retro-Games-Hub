document.getElementById("addToCartButton").addEventListener("click", function() {
    const productName = document.querySelector(".product-name").textContent;
    const productPrice = parseFloat(document.querySelector(".product-price").textContent.replace('$', ''));
    const productImage = document.querySelector(".product-image").src;
    

    const product = {
        id: Math.random().toString(36),
        name: productName,
        price: productPrice,
        quantity: 1,
        image: document.querySelector('.product-image').src
    };

    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
    
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }

    sessionStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById('modal-message').textContent = "Product has been added to cart.";
})