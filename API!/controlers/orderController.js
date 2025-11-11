const orderModel=require("../models/orderModel")
const productModel=require("../models/productModels")
exports.createOrder= async(req,res,next)=>{
    //console.log(req.body);
    const cartItems=req.body;
    const amount = Number(cartItems.reduce((acc,ele)=> acc+ele.product.price * ele.qnty,0)).toFixed(0)
    const status ="pending"
    // console.log(amount);
    
    const order = await orderModel.create({cartItems,amount,status})

    //updating product stock

    cartItems.forEach(async (item)=>{
        const product=await productModel.findById(item.product._id)
        console.log(product);
        
        product.stock=product.stock -item.qnty;
        await product.save()
    })
    res.json({
        success:true,
        message:"Order works",
      // order
    })
}



