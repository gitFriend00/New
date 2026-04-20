//#region Variables
// Array to store users
let users = [];

// Array to store products
let products = [
  { name: "Apple", quantity: 10, price: 1.5 },
  { name: "Banana", quantity: 20, price: 0.8 },
  { name: "Orange", quantity: 15, price: 2.0 },
];

// Each user has its own cart stored on the user object

//#region Main Panel Function
// Main function with menu
function mainPanel() {
  while (true) {
    let choice = prompt(
      "Choose an option:\n1. Admin\n2. User\n3. Register\n4. Exit",
    );
    if (choice === "1") {
      let user = login("admin");
      if (user) {
        adminPanel(user);
      }
    } else if (choice === "2") {
      let user = login("user");
      if (user) {
        userPanel(user);
      }
    } else if (choice === "3") {
      register();
    } else if (choice === "4") {
      break;
    } else {
      alert("Invalid choice");
    }
  }
}

//#region Registration and Login Functions
// Register function
function register() {
  let username = prompt("Enter username:");
  if (!username) return alert("Username cannot be empty");

  let password = prompt("Enter password:");
  if (!password) return alert("Password cannot be empty");

  let roleChoice = prompt("Enter role:\n1. Admin\n2. User");
  let role = roleChoice === "1" ? "admin" : roleChoice === "2" ? "user" : null;
  if (!role) {
    alert("Invalid role choice");
    return;
  }

  // Check if username already exists
  let exists = users.find((u) => u.username === username);
  if (exists) {
    alert("User already exists");
    return;
  }

  // Add user with a personal cart
  users.push({ username, password, role, cart: [] });
  alert("Registered successfully as " + role);
}

// Login function
function login(requiredRole) {
  let username = prompt("Enter username:");
  if (!username) {
    alert("Username cannot be empty");
    return null;
  }

  let password = prompt("Enter password:");
  if (!password) {
    alert("Password cannot be empty");
    return null;
  }

  // Find user
  let user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (user && user.role === requiredRole) {
    if (!user.cart) {
      user.cart = [];
    }
    alert(
      "Logged in successfully as " + user.username + " (" + user.role + ")",
    );
    return user;
  } else {
    alert("Invalid credentials or not " + requiredRole);
    return null;
  }
}

//#region Admin and User Panel Functions
// Admin panel function
function adminPanel(user) {
  while (true) {
    let choice = prompt(
      "Logged in as: " +
        user.username +
        "\nAdmin Panel:\n1. Add product\n2. Remove product\n3. Edit product\n4. View products\n5. Log out",
    );
    if (choice === "1") {
      let name = prompt("Enter product name:");
      let quantity = prompt("Enter quantity:");
      let price = prompt("Enter price:");
      if (name && quantity && price) {
        products.push({
          name,
          quantity: parseInt(quantity),
          price: parseFloat(price),
        });
        alert("Product added");
      } else {
        alert("All fields are required");
      }
    } else if (choice === "2") {
      if (products.length === 0) {
        alert("No products to remove");
        continue;
      }
      let list = products
        .map(
          (p, i) =>
            `${i + 1}. Name: ${p.name}, Quantity: ${p.quantity}, Price: ${p.price}`,
        )
        .join("\n");
      let index = prompt("Select product to remove:\n" + list);
      index = parseInt(index) - 1;
      if (index >= 0 && index < products.length) {
        products.splice(index, 1);
        alert("Product removed");
      } else {
        alert("Invalid selection");
      }
    } else if (choice === "3") {
      if (products.length === 0) {
        alert("No products to edit");
        continue;
      }
      let list = products
        .map(
          (p, i) =>
            `${i + 1}. Name: ${p.name}, Quantity: ${p.quantity}, Price: ${p.price}`,
        )
        .join("\n");
      let index = prompt("Select product to edit:\n" + list);
      index = parseInt(index) - 1;
      if (index >= 0 && index < products.length) {
        let newName = prompt("Enter new name:", products[index].name);
        let newQuantity = prompt(
          "Enter new quantity:",
          products[index].quantity,
        );
        let newPrice = prompt("Enter new price:", products[index].price);
        if (newName && newQuantity && newPrice) {
          products[index] = {
            name: newName,
            quantity: parseInt(newQuantity),
            price: parseFloat(newPrice),
          };
          alert("Product edited");
        } else {
          alert("All fields are required");
        }
      } else {
        alert("Invalid selection");
      }
    } else if (choice === "4") {
      if (products.length === 0) {
        alert("No products");
      } else {
        let list = products
          .map(
            (p, i) =>
              `${i + 1}. Name: ${p.name}, Quantity: ${p.quantity}, Price: ${p.price}`,
          )
          .join("\n");
        alert("Products:\n" + list);
      }
    } else if (choice === "5") {
      break;
    } else {
      alert("Invalid choice");
    }
  }
}

// User panel function
function  userPanel(user) {
  while (true) {
    let choice = prompt(
      "Logged in as: " +
        user.username +
        "\nUser Panel:\n1. Add to cart\n2. Remove from cart\n3. View cart\n4. Log out",
    );
    if (choice === "1") {
      // Add to cart
      let availableProducts = products.filter((p) => p.quantity > 0);
      if (availableProducts.length === 0) {
        alert("No products available");
        continue;
      }
      let list = availableProducts
        .map(
          (p, i) =>
            `${i + 1}. Name: ${p.name}, Quantity: ${p.quantity}, Price: ${p.price}`,
        )
        .join("\n");
      let index = prompt("Select product to add to cart:\n" + list);
      index = parseInt(index) - 1;
      if (index >= 0 && index < availableProducts.length) {
        let product = availableProducts[index];
        let qty = prompt("How many to add?");
        qty = parseInt(qty);
        if (isNaN(qty) || qty <= 0) {
          alert("Invalid quantity");
          continue;
        }
        if (qty > product.quantity) {
          alert("Not enough quantity available");
          continue;
        }
        // Find original index in products
        let originalIndex = products.findIndex((p) => p.name === product.name);
        products[originalIndex].quantity -= qty;
        // Add to cart
        let cartItem = user.cart.find((c) => c.name === product.name);
        if (cartItem) {
          cartItem.quantity += qty;
        } else {
          user.cart.push({
            name: product.name,
            quantity: qty,
            price: product.price,
          });
        }
        alert("Added to cart");
      } else {
        alert("Invalid selection");
      }
    } else if (choice === "2") {
      // Remove from cart
      if (user.cart.length === 0) {
        alert("Cart is empty");
        continue;
      }
      let list = user.cart
        .map(
          (c, i) =>
            `${i + 1}. Name: ${c.name}, Quantity: ${c.quantity}, Price: ${c.price}`,
        )
        .join("\n");
      let index = prompt("Select item to remove from cart:\n" + list);
      index = parseInt(index) - 1;
      if (index >= 0 && index < user.cart.length) {
        let item = user.cart[index];
        let qty = prompt("How many to remove?");
        qty = parseInt(qty);
        if (isNaN(qty) || qty <= 0) {
          alert("Invalid quantity");
          continue;
        }
        if (qty > item.quantity) {
          alert("Cannot remove more than in cart");
          continue;
        }
        item.quantity -= qty;
        if (item.quantity === 0) {
          user.cart.splice(index, 1);
        }
        // Increase product quantity
        let product = products.find((p) => p.name === item.name);
        if (product) {
          product.quantity += qty;
        }
        alert("Removed from cart");
      } else {
        alert("Invalid selection");
      }
    } else if (choice === "3") {
      // View cart
      if (user.cart.length === 0) {
        alert("Cart is empty");
      } else {
        let list = user.cart
          .map(
            (c, i) =>
              `${i + 1}. Name: ${c.name}, Quantity: ${c.quantity}, Price: ${c.price}`,
          )
          .join("\n");
        alert("Cart:\n" + list);
      }
    } else if (choice === "4") {
      break;
    } else {
      alert("Invalid choice");
    }
  }
}

//#region Run the Main Function
// Run the main function
mainPanel();
