class InventoryManager{
    constructor(){
        //holds products productid,name,category,price,stock,quantity
        this.products=[];
    }
    //us-01: Add Product
    addProduct(product){
        //checks if product id exists already
        const exists=this.products.some(p=>p.productID===product.productID);
        if(exists){
            throw new Error("Product with ID ${product.productID}already exists");
        }
        this.products.push({
            productID:product.productID,
            name:product.name,
            category:product.category,
            price:product.price,
            stock:product.stock,
        });
    }
    //us-02: retrieve product by ID
    getProductByID(productID){
        const found=this.products.find(p=>p.productID===productID);
        return found || null;//return null if not found
    }
   // us-03:Update product
   updateProduct(productID,updates){
    const product=this.products.find(p=>p.productID===productID);
    if(!product){
        throw new Error("Product with ID ${productID} does not exist");
    }
    //update only provide fields specially name category price stock
    if(updates.name!==undefined){
        product.name=updates.name;
    }
    if(updates.category!==undefined){
        product.category=updates.category;
    }
    if(products.price!==undefined){
        product.price=updates.price;
    }
    if(updates.stock!==undefined){
        product.stock=updates.stock;
    }
   }
   //us-04:Delete Product
   deleteProduct(productID){
    const productIndex=this.products.findIndex(
        p=>p.productID===productID
    );
    if(productIndex === -1){
        throw new Error("Product with ID ${productID} does not exists");

    }
    //remove the product
    this.products.splice(productIndex,1);
   }
   //us-05: List All Products
   listAllProducts(){
    //returns a shallow copy 
    return[...this.products];
   }

}
