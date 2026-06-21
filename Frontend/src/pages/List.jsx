import React, { useEffect, useState } from "react";
import axios from "axios";

const List = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [formData, setFormData] = useState({
    productname: "",
    quantity: "",
    supplier: "",
  });

  useEffect(() => {
    getAllProducts();
  }, []);

  const getAllProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/getAllProducts",
      );
      setProducts(response.data.data);
      
      // Extract unique suppliers
      const uniqueSuppliers = [...new Set(response.data.data.map((product) => product.supplier))];
      setSuppliers(uniqueSuppliers);
      setSelectedSupplier("");
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Filter products based on selected supplier
  const filteredProducts = selectedSupplier 
    ? products.filter((product) => product.supplier === selectedSupplier)
    : products;

  const handleDelete = async (id) => {
    if (window.confirm("Do you want to delete this product")) {
      try {
        await axios.delete(`http://localhost:3000/api/deleteProudcts/${id}`);
        setProducts(products.filter((product) => product._id !== id));
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  const handleEdit = (id) => {
    const product = products.find((p) => p._id === id);
    if (product) {
      setEditingProduct(product);
      setFormData({
        productname: product.productname,
        quantity: product.quantity,
        supplier: product.supplier,
      });
      setIsModalOpen(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSaveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:3000/api/updateProduct/${editingProduct._id}`,
        {
          productname: formData.productname,
          quantity: Number(formData.quantity),
          supplier: formData.supplier,
        },
      );

      setProducts(
        products.map((p) =>
          p._id === editingProduct._id
            ? { ...p, ...formData, quantity: Number(formData.quantity) }
            : p,
        ),
      );

      setIsModalOpen(false);
      setEditingProduct(null);
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };


  return (
    <div className="p-6">
      {isModalOpen && (
        <div className="fixed flex items-center justify-center ">
          <div className="bg-white rounded-lg  p-6 w-96">
            <h2 className="text-2xl font-bold">Edit Product</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Product Name
              </label>
              <input
                type="text"
                name="productname"
                value={formData.productname}
                onChange={handleInputChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Supplier</label>
              <input
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={handleCloseModal}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Filter by Supplier</label>
        <select
          value={selectedSupplier}
          onChange={(e) => setSelectedSupplier(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Suppliers</option>
          {suppliers.map((supplier) => (
            <option key={supplier} value={supplier}>
              {supplier}
            </option>
          ))}
        </select>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Quantity
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Supplier
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Last Updated
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product._id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">
                {product.productname}
              </td>

              <td
                className={`border border-gray-300 px-4 py-2 ${
                  product.quantity < 10
                    ? "bg-red-100 text-red-700 font-bold"
                    : ""
                }`}
              >
                {product.quantity}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {product.supplier}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {new Date(product.updatedAt).toLocaleDateString()}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  onClick={() => handleEdit(product._id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 ml-2"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default List;
