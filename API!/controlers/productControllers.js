
const productModel=require("../models/productModels")

exports.getProducts=async (req, res) => {
    const products=await productModel.find();
    res.json({
        success: true,
        message: "List of products",
        products
    });
}
exports.getProductById = async (req, res) => {
   try{
     const productId = req.params.id;
    let p = await productModel.findById(productId)
    res.json({
        success: true,
        message: `Product details for ID: ${productId}`,
        p

    }); 
   }
   catch (error){
         res.status(404).json({
            success:false,
            message:'enter valid id',
            error
         })
    }
}