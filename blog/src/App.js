import { Footer } from "./Components/Footer";
import { Navbar } from "./Components/Layout";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import NotFund from "./Pages/NotFound";
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import ProductList from "./Pages/admin/products/ProductList";

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Navbar/>
      <Routes>
   <Route path="/" element={  <Home/>}/>
   <Route path="/Contact" element={  <Contact/>}/>
   <Route path="/admin/products" element={  <ProductList/>}/>
   <Route path="*" element={  <NotFund/>}/>
      </Routes>
 
    <Footer/>
    </div>
    </BrowserRouter>
  );
}

export default App;
