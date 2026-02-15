import { Routes, Route } from 'react-router-dom';
import PharmacyHome from './pages';
import ProductPage from './pages/products';

function App() {
  return (
    <Routes>
      <Route path="/" element={
          <PharmacyHome/>
      } />
       <Route path="/products" element={
          <ProductPage/>
      } />
    </Routes>
  );
}

export default App;
