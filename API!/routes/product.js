const express= require('express');
const { getProducts, getProductById } = require('../controlers/productControllers');
const router = express.Router();

router.route("/products").get(getProducts)
router.route("/products/:id").get(getProductById)

module.exports = router;