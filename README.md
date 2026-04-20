# Shopping Cart System

**Creator:** Brian Vivas

## Overview
A JavaScript-based shopping cart system that allows users to register, login, and manage products and shopping carts. The system supports two user roles: **Admin** and **User**.

---

## Features

### 1. **User Authentication**
- **Register**: Create a new account with a username, password, and role selection
- **Login**: Authenticate as Admin or User
- **Role-Based Access**: Different functionalities for Admin and User roles
- **Display Username**: Upon login, the username is displayed in the panel header

### 2. **Admin Functions**
The Admin can manage the product inventory:

- **Add Product**
  - Enter product name, quantity, and price
  - Adds new products to the inventory

- **Remove Product**
  - Select a product from the list
  - Removes the entire product from the inventory

- **Edit Product**
  - Select a product from the list
  - Modify product name, quantity, and price

- **View Products**
  - Display all available products with their name, quantity, and price

- **Logout**
  - Return to the main menu

### 3. **User Functions**
The User can browse and manage shopping carts:

- **Add to Cart**
  - View all available products (quantity > 0)
  - Select a product
  - Input the quantity to add
  - Validation:
    - Quantity must be greater than 0
    - Cannot add more than available quantity
  - Product quantity decreases, cart item quantity increases
  - Displays success message

- **Remove from Cart**
  - View cart items
  - Select an item to remove
  - Input the quantity to remove
  - Validation:
    - Quantity must be greater than 0
    - Cannot remove more than in cart
  - If item quantity becomes 0, remove item from cart
  - Product quantity is restored
  - Displays success message

- **View Cart**
  - Display all items in the cart with name, quantity, and price
  - Shows empty message if cart is empty

- **Logout**
  - Return to the main menu

---

## Data Structure

### Users Array
```javascript
users = [
  {username: "string", password: "string", role: "admin|user"}
]
```

### Products Array
```javascript
products = [
  {name: "string", quantity: number, price: number}
]
```
**Default Products:**
- Apple: Quantity 10, Price $1.5
- Banana: Quantity 20, Price $0.8
- Orange: Quantity 15, Price $2.0

### Cart Array
```javascript
cart = [
  {name: "string", quantity: number, price: number}
]
```

---

## Main Menu Options
```
1. Login as Admin
2. Login as User
3. Register
4. Exit
```

---

## Code Organization

### Variables (#region Variables)
- `users`: Stores registered user accounts
- `products`: Stores available products
- `cart`: Stores current shopping cart items

### Main Panel Function (#region Main Panel Function)
- `mainPanel()`: Main menu loop that handles initial user choices

### Registration and Login Functions (#region Registration and Login Functions)
- `register()`: Handles user registration
- `login()`: Authenticates user and returns user object

### Admin and User Panel Functions (#region Admin and User Panel Functions)
- `adminPanel(user)`: Admin interface for product management
- `userPanel(user)`: User interface for shopping cart management

---

## How to Use

### For First-Time Users:
1. Run the script (call `mainPanel()`)
2. Choose option **3** to Register
3. Enter username, password, and select role (1 for Admin, 2 for User)
4. Once registered, login with your credentials

### For Admin:
1. Login as Admin
2. Manage products using the menu options
3. Add new products, edit existing ones, or remove products

### For Regular Users:
1. Login as User
2. Browse available products
3. Add products to cart with desired quantity
4. View cart contents
5. Remove items from cart as needed
6. Logout when done

---

## Validation Rules

### Add to Cart:
- Quantity must be a positive number
- Quantity cannot exceed available stock
- Cannot have 0 or negative quantities

### Remove from Cart:
- Quantity must be a positive number
- Cannot remove more items than currently in cart
- Items are completely removed when quantity reaches 0

### Registration:
- Username and password cannot be empty
- Username must be unique (no duplicates)
- Role must be either Admin (1) or User (2)

---

## Files
- `IS.js`: Main application file containing all functions
- `IS.html`: HTML file to load the JavaScript application
- `README.md`: Documentation (this file)
