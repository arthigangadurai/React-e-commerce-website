const productModels = require('../models/productModels');


//get products api- /api/v1/product


exports.getProducts = async (req,res,next) => {

    const products= await productModels.find({});


    res.json({
        success: true,
        products
    })
}

// get single product api- /api/v1/product/:id
exports.getSingleProducts = async(req,res,next) => {

    try{
        const product = await productModels.findById(req.params.id);
        res.json({
        success: true,
        product
    })

    }catch (error) {
        res.json({
        success: false,
        message: error.message
    })

    }
}
    //console.log(req.params.id);
    //const product = await productModels.findById(req.params.id);