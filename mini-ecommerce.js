// Mini Ecommerce en JavaScript
// Permite ver productos, agregar al carrito, eliminar, limpiar y comprar


/* 

Requerimentos:
[x] Mostrar Menu
[x] Mostrar productos
[x] Anadir al carrito
[x] Mostrar carrito
[x] Eliminar del carrito
[x] Limpiar todo el carrito
[x] Comprar

*/  1

const productos = [
    {id: 1, name: 'Laptop', price: 2300},
    {id: 2, name: 'Mouse', price: 200},
    {id: 3, name: 'Keyboard', price: 500},
    {id: 4, name: 'Monitor', price: 1500},   
];

let cart = [];

function showProducts(){
    console.log("---- Productos Disponibles ----");
    productos.forEach(product => 
        console.log(`${product.id} - ${product.name} - ${product.price}`)
    ); 
}   

function addToCart(){
    const productId = Number(prompt("Ingresa el ID del Producto"));

    const product = productos.find(product => product.id === productId);    
   
    if(!product){
        console.log('--- Producto no encontrado ---');
        return;
    }

    const cartProduct = cart.find(p => p.id === productId);

    if(cartProduct){
        cartProduct.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    console.log(`${product.name} ha sido agregado al carrito`);
}

function showCart(){
    console.log('---- Tu Carrito ----');

    if(cart.length === 0){
        console.log('---- Tu carrito esta vacio ----');
        return;
    }

    let total = 0;

    cart.forEach(product => {
        console.log(`${product.name} x${product.quantity} - ${product.price}`);
        total = total + (product.price * product.quantity);
    });

    console.log("Total: ", total);   
}

function removeFromCart(){
    const productId = Number(prompt("Ingresa el ID del producto a eliminar"));

    const cartProduct = cart.find(p => p.id === productId);

    if(!cartProduct){
        console.log("Producto no esta en el carrito");
        return;
    }

    cartProduct.quantity -= 1;

    if(cartProduct.quantity === 0){
        cart = cart.filter(p => p.id !== productId);
    }

    console.log("Producto actualizado en el carrito");
}

function clearCart(){
    if(cart.length === 0){
        console.log("---- Tu carrito ya esta vacio ----");
        return;
    }

    cart = [];
    console.log("---- Carrito vaciado correctamente ----");
}

function checkout(){
    console.log('---- Checkout ----');

    if(cart.length === 0){
        console.log('---- Tu carrito esta vacio ----');
        return;
    }

    const total = cart.reduce((acc, product) => {
        return acc + (product.price * product.quantity);
    }, 0);

    console.log(`El total a pagar es: ${total}`);

    const confirmacion = prompt("Deseas confirmar la compra? (si/no)");

    if(confirmacion.toLowerCase() === "si"){
        console.log("Compra realizada con exito");
        cart = [];
    } else {
        console.log("Compra cancelada");
    }
}

function startStore(){
    let running = true;

    while(running){
        const option = prompt(`
         1 - Ver Productos
         2 - Agregar Producto
         3 - Ver Carrito
         4 - Eliminar el producto
         5 - Limpiar carrito
         6 - Comprar
         7 - Salir del programa
         `);

        switch(option){
            case "1":
                showProducts();
                break;
            case "2":
                addToCart();
                break;
            case "3":
                showCart();
                break;
            case "4":
                removeFromCart();
                break;
            case "5":
                clearCart();
                break;
            case "6":
                checkout();
                break;
            case "7":
                running = false;
                console.log("Gracias por comprar en CatzeroStore");
                break;
            default:
                console.log("Opcion invalida");
        }   
    }
}

startStore();
