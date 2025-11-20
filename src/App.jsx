import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import "./index.css";
import Cart from "./Pages/Cart";
import Navbar from "./Component/Navbar";

function App() {
  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/category/:categoryName" element={<Home />}></Route>
        <Route path="/Cart" element={<Cart />}></Route>
      </Routes>
    </div>
  );
}

export default App;
