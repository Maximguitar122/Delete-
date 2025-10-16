import React, { useState, useEffect, useContext } from "react";
import { Toaster } from "react-hot-toast";
import './style/App.css'
import Header from "./components/Header";
import Side from "./components/Side";
import ProductList from "./components/ProductList";
import { getCategories, getProducts,  } from "./api/api.js";
import CartModal from "./pages/CartModal.jsx";
import { CartProvider, CartContext } from "./State/CartContext.jsx";
import { OrderProvider } from "./State/OrderContext.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./components/Orders.jsx";




function AppContent() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
 const [searchTerm, setSearchTerm] = useState("");
  const { isCartOpen, closeCart } = useContext(CartContext);

     useEffect(() => {
       getCategories().then((data) => {
         setCategories(data);
         setLoading(false);
       });
}, [])
     useEffect(() => {
       if (!selectedCategory) return;
       getProducts(selectedCategory.name).then((data) => setProducts(data))
         .finally(() => setLoadingProducts(false));


     }, [selectedCategory]);
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="App">
      <Header  searchTerm = {searchTerm} setSearchTerm={setSearchTerm} />


      <div className="main">
        <Routes>
          <Route
            path="/"
            element={
              <>

              {loading ? (
          <p className="loading">Завантаження...</p>
        ) : (
          <Side

            categories={categories}
            oneSelectCategory={setSelectedCategory}
          />
        )}

        <div className="content">
          {loadingProducts && (
            <p className="loading">Завантаження товарів...</p>
          )}

          {!loadingProducts && selectedCategory && (
            <>
              <h1>{selectedCategory.name}</h1>

              <ProductList products={filteredProducts}  />
            </>

          )}
        </div>
              </>
            }
          />


          <Route path="/checkout" element={<Checkout />} />


          <Route path="/orders" element={<Orders />} />
        </Routes>

        <Toaster position="top-right" reverseOrder={false} />
        {isCartOpen && <CartModal />}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
    <CartProvider>
            <OrderProvider>
      <AppContent />
            </OrderProvider>
    </CartProvider>
    </Router>
  );
}

export default App
