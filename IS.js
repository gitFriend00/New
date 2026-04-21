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

//#region Helper Functions
// Helper function to select product by name or number
function selectProduct(productList, promptMessage) {
  if (productList.length === 0) return null;
  let list = productList
    .map(
      (p, i) =>
        `${i + 1}. 名前 (Name): ${p.name}, 数量 (Quantity): ${p.quantity}, 価格 (Price): ${p.price}`,
    )
    .join("\n");
  let input = prompt(promptMessage + "\n" + list + "\n名前または番号を入力してください (Enter name or number):");
  if (!input) return null;
  let index = parseInt(input) - 1;
  if (!isNaN(index) && index >= 0 && index < productList.length) {
    return productList[index];
  }
  // Try to find by name
  let product = productList.find(p => p.name.toLowerCase() === input.toLowerCase());
  return product || null;
}

// Helper function to select cart item by name or number
function selectCartItem(cart, promptMessage) {
  if (cart.length === 0) return null;
  let list = cart
    .map(
      (c, i) =>
        `${i + 1}. 名前 (Name): ${c.name}, 数量 (Quantity): ${c.quantity}, 価格 (Price): ${c.price}`,
    )
    .join("\n");
  let input = prompt(promptMessage + "\n" + list + "\n名前または番号を入力してください (Enter name or number):");
  if (!input) return null;
  let index = parseInt(input) - 1;
  if (!isNaN(index) && index >= 0 && index < cart.length) {
    return { item: cart[index], index };
  }
  // Try to find by name
  let itemIndex = cart.findIndex(c => c.name.toLowerCase() === input.toLowerCase());
  if (itemIndex !== -1) {
    return { item: cart[itemIndex], index: itemIndex };
  }
  return null;
}

//#region Main Panel Function
// Main function with menu
function mainPanel() {
  while (true) {
    let choice = prompt(
      "オプションを選択してください (Choose an option):\n1. 管理者 (Admin)\n2. ユーザー (User)\n3. 登録 (Register)\n4. 終了 (Exit)",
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
      alert("無効な選択 (Invalid choice)");
    }
  }
}

//#region Registration and Login Functions
// Validate username and password rules
function isValidCredential(value) {
  return (
    typeof value === "string" &&
    value.length >= 8 &&
    value.length <= 16 &&
    !/\s/.test(value)
  );
}

// Register function
function register() {
  let username = prompt("ユーザー名を入力してください (Enter username):\n(8〜16文字、スペースなし) [8-16 chars, no spaces]");
  if (!username) return alert("ユーザー名は空にできません (Username cannot be empty)");
  if (!isValidCredential(username)) {
    return alert("ユーザー名は8〜16文字で、スペースを含めないでください (Username must be 8-16 chars with no spaces)");
  }

  let password = prompt("パスワードを入力してください (Enter password):\n(8〜16文字、スペースなし) [8-16 chars, no spaces]");
  if (!password) return alert("パスワードは空にできません (Password cannot be empty)");
  if (!isValidCredential(password)) {
    return alert("パスワードは8〜16文字で、スペースを含めないでください (Password must be 8-16 chars with no spaces)");
  }

  let roleChoice = prompt("役割を入力してください (Enter role):\n1. 管理者 (Admin)\n2. ユーザー (User)");
  let role = roleChoice === "1" ? "admin" : roleChoice === "2" ? "user" : null;
  if (!role) {
    alert("無効な役割選択 (Invalid role choice)");
    return;
  }

  // Check if username already exists
  let exists = users.find((u) => u.username === username);
  if (exists) {
    alert("ユーザーは既に存在します (User already exists)");
    return;
  }

  // Add user with a personal cart
  users.push({ username, password, role, cart: [] });
  alert("登録が完了しました " + role + " として (Registered successfully as " + role + ")");
}

// Login function
function login(requiredRole) {
  let username = prompt("ユーザー名を入力してください (Enter username):");
  if (!username) {
    alert("ユーザー名は空にできません (Username cannot be empty)");
    return null;
  }

  let password = prompt("パスワードを入力してください (Enter password):");
  if (!password) {
    alert("パスワードは空にできません (Password cannot be empty)");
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
      "ログイン成功 " + user.username + " (" + user.role + ") として (Logged in successfully as " + user.username + " (" + user.role + "))",
    );
    return user;
  } else {
    alert("無効な資格情報または " + requiredRole + " ではありません (Invalid credentials or not " + requiredRole + ")");
    return null;
  }
}

//#region Admin and User Panel Functions
// Admin panel function
function adminPanel(user) {
  while (true) {
    let choice = prompt(
      "ログイン中: " +
        user.username +
        "\n管理者パネル (Admin Panel):\n1. 商品を追加 (Add product)\n2. 数量を削除 (Delete quantity)\n3. 商品を編集 (Edit product)\n4. 商品を表示 (View products)\n5. ログアウト (Log out)",
    );
    if (choice === "1") {
      let name = prompt("商品名を入力してください (Enter product name):");
      let quantity = prompt("数量を入力してください (Enter quantity):");
      let price = prompt("価格を入力してください (Enter price):");
      if (name && quantity && price) {
        products.push({
          name,
          quantity: parseInt(quantity),
          price: parseFloat(price),
        });
        alert("商品が追加されました (Product added)");
      } else {
        alert("すべてのフィールドが必要です (All fields are required)");
      }
    } else if (choice === "2") {
      // Delete specific quantity
      let product = selectProduct(products, "数量を削除する商品を選択してください (Select product to delete quantity from):");
      if (!product) {
        alert("無効な選択 (Invalid selection)");
        continue;
      }
      let qty = prompt("削除する数量を入力してください (How many to delete)?");
      qty = parseInt(qty);
      if (isNaN(qty) || qty <= 0) {
        alert("無効な数量 (Invalid quantity)");
        continue;
      }
      if (qty > product.quantity) {
        alert("利用可能な数量を超えて削除できません (Cannot delete more than available)");
        continue;
      }
      product.quantity -= qty;
      alert("数量が削除されました (Quantity deleted)");
    } else if (choice === "3") {
      // Edit product
      let product = selectProduct(products, "編集する商品を選択してください (Select product to edit):");
      if (!product) {
        alert("無効な選択 (Invalid selection)");
        continue;
      }
      let newName = prompt("新しい名前を入力してください (Enter new name):", product.name);
      let newQuantity = prompt("新しい数量を入力してください (Enter new quantity):", product.quantity);
      let newPrice = prompt("新しい価格を入力してください (Enter new price):", product.price);
      if (newName && newQuantity && newPrice) {
        product.name = newName;
        product.quantity = parseInt(newQuantity);
        product.price = parseFloat(newPrice);
        alert("商品が編集されました (Product edited)");
      } else {
        alert("すべてのフィールドが必要です (All fields are required)");
      }
    } else if (choice === "4") {
      // View products
      if (products.length === 0) {
        alert("商品がありません (No products)");
      } else {
        let list = products
          .map(
            (p, i) =>
              `${i + 1}. 名前 (Name): ${p.name}, 数量 (Quantity): ${p.quantity}, 価格 (Price): ${p.price}`,
          )
          .join("\n");
        alert("商品 (Products):\n" + list);
      }
    } else if (choice === "5") {
      break;
    } else {
      alert("無効な選択 (Invalid choice)");
    }
  }
}

// User panel function
function  userPanel(user) {
  while (true) {
    let choice = prompt(
      "ログイン中: " +
        user.username +
        "\nユーザーパネル (User Panel):\n1. カートに追加 (Add to cart)\n2. カートから削除 (Remove from cart)\n3. カートを表示 (View cart)\n4. 購入 (Buy)\n5. ログアウト (Log out)",
    );
    if (choice === "1") {
      // Add to cart
      let availableProducts = products.filter((p) => p.quantity > 0);
      if (availableProducts.length === 0) {
        alert("利用可能な商品がありません (No products available)");
        continue;
      }
      let product = selectProduct(availableProducts, "カートに追加する商品を選択してください (Select product to add to cart):");
      if (!product) {
        alert("無効な選択 (Invalid selection)");
        continue;
      }
      let qty = prompt("追加する数量を入力してください (How many to add)?");
      qty = parseInt(qty);
      if (isNaN(qty) || qty <= 0) {
        alert("無効な数量 (Invalid quantity)");
        continue;
      }
      if (qty > product.quantity) {
        alert("利用可能な数量が不足しています (Not enough quantity available)");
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
      alert("カートに追加されました (Added to cart)");
    } else if (choice === "2") {
      // Remove from cart
      if (user.cart.length === 0) {
        alert("カートが空です (Cart is empty)");
        continue;
      }
      let result = selectCartItem(user.cart, "カートから削除するアイテムを選択してください (Select item to remove from cart):");
      if (!result) {
        alert("無効な選択 (Invalid selection)");
        continue;
      }
      let item = result.item;
      let index = result.index;
      let qty = prompt("削除する数量を入力してください (How many to remove)?");
      qty = parseInt(qty);
      if (isNaN(qty) || qty <= 0) {
        alert("無効な数量 (Invalid quantity)");
        continue;
      }
      if (qty > item.quantity) {
        alert("カート内の数量を超えて削除できません (Cannot remove more than in cart)");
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
      alert("カートから削除されました (Removed from cart)");
    } else if (choice === "3") {
      // View cart
      if (user.cart.length === 0) {
        alert("カートが空です (Cart is empty)");
      } else {
        let list = user.cart
          .map(
            (c, i) =>
              `${i + 1}. 名前 (Name): ${c.name}, 数量 (Quantity): ${c.quantity}, 価格 (Price): ${c.price}`,
          )
          .join("\n");
        alert("カート (Cart):\n" + list);
      }
    } else if (choice === "4") {
      // Buy
      if (user.cart.length === 0) {
        alert("カートが空です。購入するものがありません (Cart is empty. Nothing to buy)");
        continue;
      }
      let total = user.cart.reduce((sum, item) => sum + (item.quantity * item.price), 0);
      alert("合計金額: $" + total.toFixed(2) + " (Total: $" + total.toFixed(2) + ")");
      // Clear the cart after purchase
      user.cart = [];
      alert("購入が完了しました。カートが空になりました (Purchase completed. Cart has been emptied)");
    } else if (choice === "5") {
      break;
    } else {
      alert("無効な選択 (Invalid choice)");
    }
  }
}

//#region Run the Main Function
// Run the main function
mainPanel();
