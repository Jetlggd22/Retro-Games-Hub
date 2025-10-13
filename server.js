const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');
const app = express();
const cors = require('cors');

app.use(cors({
    origin: ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:8081'],
    credentials: true
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(__dirname));



const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '2204',
    database: 'userDB'
});


console.log('Starting server - attempting to connect to MySQL database');


app.post(['/register', '/api/register'], async (req, res) => {
    try {
        console.log('Registration attempt received:', req.body);
        const { title, name, email, password, address, houseNumber, postalCode, city, birthdate, notes } = req.body;
        const sql = 'INSERT INTO users (title, name, email, password, address, houseNumber, postalCode, city, birthdate, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        const values = [title, name, email, password, address, houseNumber, postalCode, city, birthdate, notes];
        const [result] = await pool.execute(sql, values);
        console.log('Successfully added user.');
        
    } catch (err) {
        console.error('Error during entering of values:', err);
        return res.status(500).send('Error during registration');
    }
});


app.post(['/login', '/api/login'], async (req, res) => {
    try {
        console.log('Login attempt received:', req.body);
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }
        const [rows] = await pool.query("SELECT id, title, name FROM users WHERE email = ? AND password = ?", [email, password]);
        if (rows.length === 0) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const user = rows[0];
        return res.json({
            message: "Login successful!",
            id: user.id,
            title: user.title,
            name: user.name
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Server error. Please try again later." });
    }
});


app.get(['/products', '/api/products'], async (req, res) => {
    try {
        console.log('Fetching all products');
        const [rows] = await pool.query('SELECT * FROM products');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

app.post('/products', async (req, res) => {
    try {
        const { name, price, description, category, image } = req.body;
        const sql = 'INSERT INTO products (name, price, description, category, image_url) VALUES (?, ?, ?, ?, ?)';
        const values = [name, price, description, category, image];
        const [result] = await pool.execute(sql, values);

        const newProduct = {
            id: result.insertId,
            name: name,
            price: price,
            description: description,
            category: category,
            image: image
        };

        res.status(201).json({ message: 'Product added successfully', product: newProduct });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ error: 'Failed to add product' });
    }
});


    app.get(['/products/search', '/api/products/search'], async (req, res) => {
        try {
            console.log('Search request received:', req.query);
            const { category, query } = req.query;
            let sql = 'SELECT * FROM products WHERE 1=1';
            const params = [];
            if (category) {
                sql += ' AND category = ?';
                params.push(category);
            }
            if (query) {
                sql += ' AND (name LIKE ? OR description LIKE ?)';
                const searchTerm = `%${query}%`;
                params.push(searchTerm, searchTerm);
            }
            console.log('Executing search with SQL:', sql, 'and params:', params);
            const [rows] = await pool.query(sql, params);
            console.log(`Found ${rows.length} products`);
            res.json(rows);
        } catch (error) {
            console.error('Error searching products:', error);
            res.status(500).json({ error: 'Failed to search products' });
        }
    });





    app.post('/api/add-transaction', async (req, res) => {
        try {
            console.log("Incoming Request Origin: " + req.headers.origin);
            
            const { userId, paymentMethod, cart, totalPrice } = req.body;
            const purchaseDate = new Date().toISOString().slice(0, 19).replace('T', ' ');
            const productsPurchased = JSON.stringify(cart.map(item => item.name)); 
        
            
            const [transactionResult] = await pool.execute(
                'INSERT INTO transactions (UserID, date_of_purchase, products_purchased, total_price, payment_method) VALUES (?, NOW(), ?, ?, ?)',
                [userId, productsPurchased, totalPrice, paymentMethod]
            );
            
            const transactionId = transactionResult.insertId; 
            
            res.status(200).json({ message: 'Transaction added successfully', transactionId });
        } catch (error) {
            console.error('Error adding transaction to database:', error);
            res.status(500).json({ error: 'Failed to add transaction to database' });
        }
    });


app.delete('/products/:id', async (req, res) => {
    const productId = req.params.id;
    try {
        const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [productId]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Failed to delete product' });
    }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
 