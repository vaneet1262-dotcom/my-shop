// ========================================
// PRODUCTS
// ========================================

let products = [];


// ========================================
// CART
// ========================================

let cartItems =
    JSON.parse(localStorage.getItem("cart")) || [];


// ========================================
// USERS
// ========================================

let users =
    JSON.parse(localStorage.getItem("users")) || [];


// ========================================
// ORDERS
// ========================================

let orders =
    JSON.parse(localStorage.getItem("orders")) || [];


// ========================================
// PRODUCT QUANTITY
// ========================================

let productQuantity = 1;


// ========================================
// LOAD PRODUCTS FROM API
// ========================================

async function loadProducts() {

    try {

        let response =
            await fetch(
                "https://fakestoreapi.com/products"
            );


        products =
            await response.json();


        showProducts(products);

    }

    catch (error) {

        console.log(
            "Products load nahi hue:",
            error
        );


        document.getElementById(
            "productList"
        ).innerHTML = `

            <div class="col-12">

                <div class="alert alert-danger text-center">

                    Products load nahi ho rahe.

                </div>

            </div>

        `;

    }

}


// ========================================
// SHOW PRODUCTS
// ========================================

function showProducts(productArray) {

    let productList =
        document.getElementById(
            "productList"
        );


    productList.innerHTML = "";


    if (productArray.length === 0) {

        productList.innerHTML = `

            <div class="col-12">

                <div class="alert alert-warning text-center">

                    😔 No products found

                </div>

            </div>

        `;

        return;

    }


    productArray.forEach(
        function(product) {

            let price =
                Math.round(
                    product.price * 85
                );


            productList.innerHTML += `

                <div class="col-12 col-sm-6 col-lg-3">

                    <div
                        class="
                            card
                            h-100
                            shadow-sm
                            border-0
                        "
                    >

                        <!-- IMAGE -->

                        <div class="p-3 text-center">

                            <img
                                src="${product.image}"
                                class="img-fluid"
                                style="
                                    height:200px;
                                    width:100%;
                                    object-fit:contain;
                                "
                                alt="${product.title}"
                            >

                        </div>


                        <!-- BODY -->

                        <div
                            class="
                                card-body
                                d-flex
                                flex-column
                            "
                        >

                            <!-- CATEGORY -->

                            <span
                                class="
                                    badge
                                    bg-secondary
                                    align-self-start
                                    mb-2
                                "
                            >

                                ${product.category}

                            </span>


                            <!-- TITLE -->

                            <h5 class="card-title">

                                ${product.title}

                            </h5>


                            <!-- RATING -->

                            <p class="mb-2">

                                ⭐ ${product.rating.rate}

                                <small class="text-muted">

                                    (${product.rating.count}
                                    reviews)

                                </small>

                            </p>


                            <!-- PRICE -->

                            <h5
                                class="
                                    text-primary
                                    fw-bold
                                "
                            >

                                ₹${price}

                            </h5>


                            <!-- BUTTONS -->

                            <div class="mt-auto">


                                <!-- DETAILS -->

                                <button
                                    class="
                                        btn
                                        btn-outline-primary
                                        w-100
                                        mb-2
                                    "
                                    onclick="
                                        viewDetails(${product.id})
                                    "
                                >

                                    👁️ View Details

                                </button>


                                <!-- CART -->

                                <button
                                    class="
                                        btn
                                        btn-primary
                                        w-100
                                    "
                                    onclick="
                                        addToCart(${product.id})
                                    "
                                >

                                    🛒 Add to Cart

                                </button>


                            </div>

                        </div>

                    </div>

                </div>

            `;

        }
    );

}


// ========================================
// PRODUCT DETAILS
// ========================================

function viewDetails(id) {

    let product =
        products.find(
            function(product) {

                return product.id === id;

            }
        );


    if (!product) {

        return;

    }


    // Quantity reset

    productQuantity = 1;


    let price =
        Math.round(
            product.price * 85
        );


    let details =
        document.getElementById(
            "productDetails"
        );


    details.innerHTML = `

        <div class="col-md-10">

            <div
                class="
                    card
                    shadow
                    border-0
                "
            >

                <div class="row g-0">


                    <!-- IMAGE -->

                    <div class="col-md-6">

                        <img
                            src="${product.image}"
                            class="img-fluid p-4"
                            style="
                                height:400px;
                                width:100%;
                                object-fit:contain;
                            "
                            alt="${product.title}"
                        >

                    </div>


                    <!-- DETAILS -->

                    <div class="col-md-6">

                        <div class="card-body p-4">


                            <!-- CATEGORY -->

                            <span
                                class="
                                    badge
                                    bg-secondary
                                    mb-3
                                "
                            >

                                ${product.category}

                            </span>


                            <!-- TITLE -->

                            <h2>

                                ${product.title}

                            </h2>


                            <!-- PRICE -->

                            <h3
                                class="
                                    text-primary
                                    fw-bold
                                    my-3
                                "
                            >

                                ₹${price}

                            </h3>


                            <!-- RATING -->

                            <p>

                                ⭐ ${product.rating.rate}

                                <span class="text-muted">

                                    (${product.rating.count}
                                    reviews)

                                </span>

                            </p>


                            <!-- DESCRIPTION -->

                            <p class="text-muted">

                                ${product.description}

                            </p>


                            <hr>


                            <!-- QUANTITY -->

                            <h6>

                                Quantity

                            </h6>


                            <div
                                class="
                                    d-flex
                                    align-items-center
                                    gap-2
                                    mb-4
                                "
                            >

                                <button
                                    class="
                                        btn
                                        btn-secondary
                                    "
                                    onclick="
                                        changeProductQuantity(-1)
                                    "
                                >

                                    −

                                </button>


                                <span
                                    id="productQuantity"
                                    class="
                                        fw-bold
                                        fs-5
                                        px-3
                                    "
                                >

                                    1

                                </span>


                                <button
                                    class="
                                        btn
                                        btn-secondary
                                    "
                                    onclick="
                                        changeProductQuantity(1)
                                    "
                                >

                                    +

                                </button>

                            </div>


                            <!-- ADD CART -->

                            <button
                                class="
                                    btn
                                    btn-primary
                                    me-2
                                    mb-2
                                "
                                onclick="
                                    addProductWithQuantity(
                                        ${product.id}
                                    )
                                "
                            >

                                🛒 Add to Cart

                            </button>


                            <!-- BUY NOW -->

                            <button
                                class="
                                    btn
                                    btn-success
                                    mb-2
                                "
                                onclick="
                                    buyNow(${product.id})
                                "
                            >

                                ⚡ Buy Now

                            </button>


                        </div>

                    </div>

                </div>

            </div>

        </div>

    `;


    document
        .getElementById(
            "products"
        )
        .classList
        .add("d-none");


    document
        .getElementById(
            "productDetailsSection"
        )
        .classList
        .remove("d-none");


    document
        .getElementById(
            "productDetailsSection"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// CHANGE PRODUCT QUANTITY
// ========================================

function changeProductQuantity(change) {

    productQuantity =
        productQuantity + change;


    if (productQuantity < 1) {

        productQuantity = 1;

    }


    let quantityElement =
        document.getElementById(
            "productQuantity"
        );


    if (quantityElement) {

        quantityElement.textContent =
            productQuantity;

    }

}


// ========================================
// ADD PRODUCT WITH QUANTITY
// ========================================

function addProductWithQuantity(id) {

    let product =
        products.find(
            function(product) {

                return product.id === id;

            }
        );


    if (!product) {

        return;

    }


    let existing =
        cartItems.find(
            function(item) {

                return item.id === id;

            }
        );


    if (existing) {

        existing.quantity +=
            productQuantity;

    }

    else {

        cartItems.push({

            id:
                product.id,

            title:
                product.title,

            price:
                product.price,

            image:
                product.image,

            quantity:
                productQuantity

        });

    }


    saveCart();

    showCart();


    alert(
        productQuantity +
        " product cart mein add ho gaya 🛒"
    );


    productQuantity = 1;

}


// ========================================
// BUY NOW
// ========================================

function buyNow(id) {

    addProductWithQuantity(id);


    openCheckout();

}


// ========================================
// BACK TO PRODUCTS
// ========================================

function backToProducts() {

    document
        .getElementById(
            "productDetailsSection"
        )
        .classList
        .add("d-none");


    document
        .getElementById(
            "products"
        )
        .classList
        .remove("d-none");


    goToProducts();

}


// ========================================
// SEARCH
// ========================================

function searchProduct() {

    let search =
        document
        .getElementById(
            "searchInput"
        )
        .value
        .toLowerCase()
        .trim();


    let result =
        products.filter(
            function(product) {

                return product.title
                    .toLowerCase()
                    .includes(search);

            }
        );


    showProducts(result);

}


// ========================================
// LIVE SEARCH
// ========================================

document
    .getElementById(
        "searchInput"
    )
    .addEventListener(
        "input",
        searchProduct
    );


// ========================================
// CATEGORY FILTER
// ========================================

function filterCategory(category) {

    if (category === "All") {

        showProducts(products);

        return;

    }


    let result =
        products.filter(
            function(product) {

                return product.category
                    .toLowerCase()
                    .includes(
                        category.toLowerCase()
                    );

            }
        );


    showProducts(result);

}


// ========================================
// SORT PRODUCTS
// ========================================

function sortProducts() {

    let value =
        document
        .getElementById(
            "sortSelect"
        )
        .value;


    let sortedProducts =
        [...products];


    if (value === "low") {

        sortedProducts.sort(
            function(a, b) {

                return a.price - b.price;

            }
        );

    }


    else if (value === "high") {

        sortedProducts.sort(
            function(a, b) {

                return b.price - a.price;

            }
        );

    }


    showProducts(
        sortedProducts
    );

}


// ========================================
// ADD TO CART
// ========================================

function addToCart(id) {

    let product =
        products.find(
            function(product) {

                return product.id === id;

            }
        );


    if (!product) {

        return;

    }


    let existing =
        cartItems.find(
            function(item) {

                return item.id === id;

            }
        );


    if (existing) {

        existing.quantity++;

    }

    else {

        cartItems.push({

            id:
                product.id,

            title:
                product.title,

            price:
                product.price,

            image:
                product.image,

            quantity:
                1

        });

    }


    saveCart();

    showCart();


    alert(
        "Product cart mein add ho gaya 🛒"
    );

}


// ========================================
// SAVE CART
// ========================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cartItems)
    );

}


// ========================================
// SHOW CART
// ========================================

function showCart() {

    let cartBox =
        document.getElementById(
            "cartItems"
        );


    let total = 0;

    let quantity = 0;


    cartBox.innerHTML = "";


    cartItems.forEach(
        function(product, index) {

            let price =
                Math.round(
                    product.price * 85
                );


            let subtotal =
                price *
                product.quantity;


            total += subtotal;


            quantity +=
                product.quantity;


            cartBox.innerHTML += `

                <div
                    class="
                        border-bottom
                        pb-3
                        mb-3
                    "
                >

                    <div
                        class="
                            d-flex
                            justify-content-between
                            align-items-start
                        "
                    >

                        <div>

                            <h6>

                                ${product.title}

                            </h6>


                            <small class="text-muted">

                                ₹${price}

                            </small>

                        </div>


                        <button
                            class="
                                btn
                                btn-danger
                                btn-sm
                            "
                            onclick="
                                removeFromCart(${index})
                            "
                        >

                            Remove

                        </button>

                    </div>


                    <!-- QUANTITY -->

                    <div class="mt-3">

                        <button
                            class="
                                btn
                                btn-secondary
                                btn-sm
                            "
                            onclick="
                                decreaseQuantity(${index})
                            "
                        >

                            −

                        </button>


                        <span
                            class="
                                mx-3
                                fw-bold
                            "
                        >

                            ${product.quantity}

                        </span>


                        <button
                            class="
                                btn
                                btn-primary
                                btn-sm
                            "
                            onclick="
                                increaseQuantity(${index})
                            "
                        >

                            +

                        </button>

                    </div>


                    <div class="mt-2">

                        Subtotal:

                        <strong>

                            ₹${subtotal}

                        </strong>

                    </div>

                </div>

            `;

        }
    );


    if (cartItems.length === 0) {

        cartBox.innerHTML = `

            <p
                class="
                    text-center
                    text-muted
                "
            >

                Your cart is empty.

            </p>

        `;

    }


    document
        .getElementById(
            "cartTotal"
        )
        .textContent =
        "₹" + total;


    document
        .getElementById(
            "cartCount"
        )
        .textContent =
        quantity;

}


// ========================================
// INCREASE CART QUANTITY
// ========================================

function increaseQuantity(index) {

    cartItems[index].quantity++;


    saveCart();

    showCart();

}


// ========================================
// DECREASE CART QUANTITY
// ========================================

function decreaseQuantity(index) {

    if (
        cartItems[index].quantity > 1
    ) {

        cartItems[index].quantity--;

    }

    else {

        cartItems.splice(
            index,
            1
        );

    }


    saveCart();

    showCart();

}


// ========================================
// REMOVE FROM CART
// ========================================

function removeFromCart(index) {

    cartItems.splice(
        index,
        1
    );


    saveCart();

    showCart();

}


// ========================================
// CHECKOUT
// ========================================

function openCheckout() {

    let loggedInUser =
        JSON.parse(
            sessionStorage.getItem(
                "loggedInUser"
            )
        );


    if (!loggedInUser) {

        alert(
            "Please login before checkout."
        );


        showLogin();

        return;

    }


    if (
        cartItems.length === 0
    ) {

        alert(
            "Your cart is empty!"
        );


        return;

    }


    document
        .getElementById(
            "checkoutSection"
        )
        .classList
        .remove("d-none");


    document
        .getElementById(
            "checkoutSection"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// PLACE ORDER
// ========================================

document
    .getElementById(
        "checkoutForm"
    )
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let loggedInUser =
                JSON.parse(
                    sessionStorage.getItem(
                        "loggedInUser"
                    )
                );


            if (!loggedInUser) {

                alert(
                    "Please login first."
                );


                showLogin();


                return;

            }


            let name =
                document
                .getElementById(
                    "name"
                )
                .value
                .trim();


            let email =
                document
                .getElementById(
                    "email"
                )
                .value
                .trim();


            let address =
                document
                .getElementById(
                    "address"
                )
                .value
                .trim();


            let phone =
                document
                .getElementById(
                    "phone"
                )
                .value
                .trim();


            let error =
                document
                .getElementById(
                    "checkoutError"
                );


            error.textContent = "";


            if (name === "") {

                error.textContent =
                    "Name is required.";

                return;

            }


            if (email === "") {

                error.textContent =
                    "Email is required.";

                return;

            }


            if (address === "") {

                error.textContent =
                    "Address is required.";

                return;

            }


            if (
                phone.length !== 10
            ) {

                error.textContent =
                    "Phone must be 10 digits.";

                return;

            }


            let orderProducts =
                cartItems.map(
                    function(product) {

                        return {

                            id:
                                product.id,

                            title:
                                product.title,

                            price:
                                product.price,

                            quantity:
                                product.quantity

                        };

                    }
                );


            let total =
                cartItems.reduce(
                    function(sum, product) {

                        return (
                            sum +
                            Math.round(
                                product.price * 85
                            ) *
                            product.quantity
                        );

                    },
                    0
                );


            let order = {

                id:
                    Date.now(),

                userEmail:
                    loggedInUser.email,

                customerName:
                    name,

                email:
                    email,

                address:
                    address,

                phone:
                    phone,

                products:
                    orderProducts,

                total:
                    total,

                date:
                    new Date()
                    .toLocaleString()

            };


            orders.push(order);


            localStorage.setItem(
                "orders",
                JSON.stringify(
                    orders
                )
            );


            cartItems = [];


            saveCart();

            showCart();


            document
                .getElementById(
                    "checkoutForm"
                )
                .reset();


            document
                .getElementById(
                    "checkoutSection"
                )
                .classList
                .add("d-none");


            alert(
                "Order placed successfully! 🎉"
            );

        }
    );


// ========================================
// SHOW ORDERS
// ========================================

function showOrders() {

    let loggedInUser =
        JSON.parse(
            sessionStorage.getItem(
                "loggedInUser"
            )
        );


    if (!loggedInUser) {

        alert(
            "Please login to see orders."
        );


        showLogin();


        return;

    }


    let myOrders =
        orders.filter(
            function(order) {

                return (
                    order.userEmail ===
                    loggedInUser.email
                );

            }
        );


    let ordersList =
        document.getElementById(
            "ordersList"
        );


    ordersList.innerHTML = "";


    document
        .getElementById(
            "ordersSection"
        )
        .classList
        .remove("d-none");


    if (
        myOrders.length === 0
    ) {

        ordersList.innerHTML = `

            <div class="text-center">

                <h5>

                    No Orders Found 📦

                </h5>


                <p class="text-muted">

                    You haven't placed
                    any order yet.

                </p>

            </div>

        `;


        return;

    }


    myOrders.forEach(
        function(order) {

            ordersList.innerHTML += `

                <div
                    class="
                        card
                        shadow-sm
                        mb-4
                    "
                >

                    <div class="card-body">


                        <div
                            class="
                                d-flex
                                justify-content-between
                            "
                        >

                            <div>

                                <h5>

                                    Order #${order.id}

                                </h5>


                                <small
                                    class="text-muted"
                                >

                                    ${order.date}

                                </small>

                            </div>


                            <span
                                class="
                                    badge
                                    bg-success
                                    h-100
                                "
                            >

                                Placed

                            </span>

                        </div>


                        <hr>


                        ${order.products.map(
                            function(product) {

                                let price =
                                    Math.round(
                                        product.price * 85
                                    );


                                let subtotal =
                                    price *
                                    product.quantity;


                                return `

                                    <div
                                        class="
                                            d-flex
                                            justify-content-between
                                            mb-2
                                        "
                                    >

                                        <span>

                                            ${product.title}

                                            ×

                                            ${product.quantity}

                                        </span>


                                        <strong>

                                            ₹${subtotal}

                                        </strong>

                                    </div>

                                `;

                            }
                        ).join("")}


                        <hr>


                        <div
                            class="
                                d-flex
                                justify-content-between
                            "
                        >

                            <strong>

                                Total

                            </strong>


                            <strong
                                class="text-primary"
                            >

                                ₹${order.total}

                            </strong>

                        </div>


                    </div>

                </div>

            `;

        }
    );


    document
        .getElementById(
            "ordersSection"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// LOGIN
// ========================================

document
    .getElementById(
        "loginForm"
    )
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let email =
                document
                .getElementById(
                    "loginEmail"
                )
                .value
                .trim()
                .toLowerCase();


            let password =
                document
                .getElementById(
                    "loginPassword"
                )
                .value
                .trim();


            let error =
                document
                .getElementById(
                    "loginError"
                );


            error.textContent = "";


            let user =
                users.find(
                    function(user) {

                        return (
                            user.email ===
                            email &&

                            user.password ===
                            password
                        );

                    }
                );


            if (!user) {

                error.textContent =
                    "Invalid email or password.";

                return;

            }


            sessionStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );


            alert(
                "Login successful! 🎉"
            );


            document
                .getElementById(
                    "loginSection"
                )
                .classList
                .add("d-none");


            updateNavbar();

        }
    );


// ========================================
// SIGNUP
// ========================================

document
    .getElementById(
        "signupForm"
    )
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            let name =
                document
                .getElementById(
                    "signupName"
                )
                .value
                .trim();


            let email =
                document
                .getElementById(
                    "signupEmail"
                )
                .value
                .trim()
                .toLowerCase();


            let password =
                document
                .getElementById(
                    "signupPassword"
                )
                .value
                .trim();


            let error =
                document
                .getElementById(
                    "signupError"
                );


            error.textContent = "";


            if (name === "") {

                error.textContent =
                    "Name is required.";

                return;

            }


            if (email === "") {

                error.textContent =
                    "Email is required.";

                return;

            }


            if (
                password.length < 6
            ) {

                error.textContent =
                    "Password must be at least 6 characters.";

                return;

            }


            let existingUser =
                users.find(
                    function(user) {

                        return (
                            user.email ===
                            email
                        );

                    }
                );


            if (existingUser) {

                error.textContent =
                    "Email already registered.";

                return;

            }


            let newUser = {

                name:
                    name,

                email:
                    email,

                password:
                    password

            };


            users.push(
                newUser
            );


            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            alert(
                "Signup successful! 🎉"
            );


            showLogin();

        }
    );


// ========================================
// SHOW LOGIN
// ========================================

function showLogin() {

    document
        .getElementById(
            "signupSection"
        )
        .classList
        .add("d-none");


    document
        .getElementById(
            "loginSection"
        )
        .classList
        .remove("d-none");


    document
        .getElementById(
            "loginSection"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// SHOW SIGNUP
// ========================================

function showSignup() {

    document
        .getElementById(
            "loginSection"
        )
        .classList
        .add("d-none");


    document
        .getElementById(
            "signupSection"
        )
        .classList
        .remove("d-none");


    document
        .getElementById(
            "signupSection"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// LOGOUT
// ========================================

function logout() {

    sessionStorage.removeItem(
        "loggedInUser"
    );


    updateNavbar();


    document
        .getElementById(
            "ordersSection"
        )
        .classList
        .add("d-none");


    goToProducts();

}


// ========================================
// UPDATE NAVBAR
// ========================================

function updateNavbar() {

    let user =
        JSON.parse(
            sessionStorage.getItem(
                "loggedInUser"
            )
        );


    let loginButton =
        document.getElementById(
            "loginButton"
        );


    let logoutButton =
        document.getElementById(
            "logoutButton"
        );


    let ordersButton =
        document.getElementById(
            "ordersButton"
        );


    let userName =
        document.getElementById(
            "userName"
        );


    if (user) {

        loginButton
            .classList
            .add("d-none");


        logoutButton
            .classList
            .remove("d-none");


        ordersButton
            .classList
            .remove("d-none");


        userName.textContent =
            "Hi, " +
            user.name;

    }

    else {

        loginButton
            .classList
            .remove("d-none");


        logoutButton
            .classList
            .add("d-none");


        ordersButton
            .classList
            .add("d-none");


        userName.textContent =
            "";

    }

}


// ========================================
// GO TO PRODUCTS
// ========================================

function goToProducts() {

    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// PAGE LOAD
// ========================================

loadProducts();

showCart();

updateNavbar();