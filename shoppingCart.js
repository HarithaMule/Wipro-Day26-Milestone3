class ShoppingCart{
    constructor(){
        //holds items name price quantity
        this.items=[];
    }
    //us-01: add item to cart
    additem(item){
        //to push the details
        this.items.push({
            name:item.name,
            price:item.price,
            quantity:item.quantity,
        });
    }
    //us-02: remove item from cart
    removeItem(itemName){
        //using filter to remove any item with given name
        this.items=this.items.filter(item=>item.name!==itemName);
    }
    //us-03: calculate total price
    calculateTotalPrice(){
        //sum of price*Quantity
        return this.items.reduce(
            (total,item)=>total+item.price*item.quantity,0
        );
    }
    //us-04: apply discount code
    applyDiscountCode(code){
        const codes={
            //discount rates
            SAVE10:0.10,
            SAVE20:0.20,
            SAVE30:0.30,

        };
        //return discount amount 
        const subtotal = this.calculateTotalPrice();
        const ratio = codes[code]??0;
        return subtotal*ratio;
    }
    //us-05 : calculate tax before discount
    calculateTax(taxRate){
        //calculating tax decimal
        const subtotal = this.calculateTotalPrice();
        return subtotal*taxRate;
    }
    //us-06: checkout
    //return final amount then clear the cart

    checkout(taxRate=0,discountCode=null){
        const subtotal=this.calculateTotalPrice();
        const tax=this.calculateTax(taxRate);
        const discount=discountCode?this.applyDiscountCode(discountCode):0;
         finalAmount =subtotal+tax-discount;
         //ffor clearing cart
         this.items=[];
         return finalAmount;

    }
}
module.exports=ShoppingCart;
