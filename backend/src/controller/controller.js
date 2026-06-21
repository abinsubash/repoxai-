const products = require("../model/products");
const Product = require("../model/products");

const addProduct = async (req, res) => {
    try {

        const { productname, quantity, supplier } = req.body;

        const data = await Product.create({
            productname,
            quantity: Number(quantity),
            supplier,
        });

        console.log(data);

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const allProducts = await Product.find();
        console.log('getAllProducts:', allProducts);
        
        res.status(200).json({
            success: true,
            data: allProducts,
        });
    } catch (error) {
        console.error(error);
        
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedProduct = await Product.findByIdAndDelete(id);
        
        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        
        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct,
        });
    } catch (error) {
        console.error(error);
        
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { productname, quantity, supplier } = req.body;
        
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { productname, quantity, supplier }
        );
        
        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        
        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct,
        });
    } catch (error) {
        console.error(error);
        
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {addProduct, getAllProducts, deleteProduct, updateProduct};