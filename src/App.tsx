import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Hardware from './components/HardwareProductList';
import ProductDetails from './components/ProductOverview';
import ContactUs from './components/Contactus';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      {/* ✅ Common header across all pages */}
      <Header />

      {/* ✅ Page content */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/hardware" element={<Hardware />} />
        <Route path="/product/:prdid" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
