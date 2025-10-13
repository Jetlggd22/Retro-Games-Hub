window.onload = async function() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') || '';  
    const selectedCategory = urlParams.get('category') || 'all'; 

    try {
        const response = await fetch(`/search?search=${searchQuery}&category=${selectedCategory}`);
        const products = await response.json();

        const productList = document.getElementById("productsTable").getElementsByTagName("tbody")[0];
        productList.innerHTML = "";  

        if (products.length === 0) {
            const row = productList.insertRow();
            const cell = row.insertCell();
            cell.colSpan = 3;
            cell.innerHTML = "No products match the search term.";
        } else {
            products.forEach(product => {
                const row = productList.insertRow();
                row.innerHTML = `
                    <td>${product.name}</td>
                    <td>${product.price} €</td>
                    <td>${product.category}</td>
                `;
            });
        }

    } catch (error) {
        console.error('Error while loading products:', error);
    }
};
