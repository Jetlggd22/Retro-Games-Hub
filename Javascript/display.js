
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
  });
  
  async function fetchProducts() {
    try {
      const response = await fetch('/api/products');
      const products = await response.json();
      displayProducts(products);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  
  function displayProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    products.forEach(product => {
      const productElement = document.createElement('div');
      productElement.className = 'product';
      productElement.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>$${product.price}</p>
        <p>Category: ${product.category}</p>
      `;
      container.appendChild(productElement);
    });
  }