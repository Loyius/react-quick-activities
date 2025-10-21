import "./App.css";
import { CartProvider } from "./context/CartContext";
import Cart from "./components/Cart";
import Product from "./components/Product";

function App() {
  return (
    <>  <CartProvider>
        <Product id={1} name="Produto 01"></Product>
        <Product id={2} name="Produto 02"></Product>
        <Product id={3} name="Produto 03"></Product>
        <Cart></Cart>
    </CartProvider>
    </>
  
  );
}

export default App;
