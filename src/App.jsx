import { Router, Route } from "@solidjs/router";

import Layout from "./components/Layout/Layout";

import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import SizeGuide from "./pages/SizeGuide/SizeGuide";

import "./App.css";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/productos" component={Products} />
      <Route path="/productos/categoria/:categoria" component={Products} />
      <Route path="/productos/:id" component={ProductDetail} />
      <Route path="/guia-tallas" component={SizeGuide} />
    </Router>
  );
}

export default App;