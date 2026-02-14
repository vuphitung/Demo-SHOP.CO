import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ShopLanding from './pages/ShopLanding';
import ProductDetailPage from './pages/ProductDetailPage';
import CategoryPage from './pages/CategoryPage';
import Cartpage from './pages/Cartpage';

function App() {
  return (
    <Router>
      <div>
        {/* Navbar & Footer bọc ngoài cùng sẽ luôn luôn hiện ở mọi trang */}
        <Navbar />

        <main>
          <Routes>
            {/* Trang chủ */}
            <Route path="/" element={<ShopLanding />} />
            
            {/* Trang chi tiết sản phẩm */}
            <Route path="/product" element={<ProductDetailPage />} />

            <Route path='/Casual' element={<CategoryPage />} />

            <Route path='/Cart' element={<Cartpage />} />
            
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;