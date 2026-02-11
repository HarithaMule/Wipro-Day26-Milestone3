const ShoppingCart=require('./shoppingCart');
test('Add item to cart',()=>{
    const cart=new ShoppingCart();
    cart.additem({name:'Book',price:100,quantity:2});
});
test('Remove item',()=>{
    const cart=new ShoppingCart();
    cart.additem({name:'pen',price:10,quantity:1});
    cart.removeItem('pen');
});
test('Calculate total pricee',()=>{
    const cart=new ShoppingCart();
    cart.additem({name:'Book',price:100,quantity:2});
    
})