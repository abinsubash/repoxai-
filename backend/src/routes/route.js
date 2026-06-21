const express = require("express");
const {addProduct, getAllProducts, deleteProduct, updateProduct} = require("../controller/controller");
const router = express.Router();
 
router.post("/addProducts", addProduct);
router.get("/getAllProducts", getAllProducts);
router.put("/updateProduct/:id", updateProduct);
router.delete("/deleteProudcts/:id", deleteProduct);

module.exports = router;