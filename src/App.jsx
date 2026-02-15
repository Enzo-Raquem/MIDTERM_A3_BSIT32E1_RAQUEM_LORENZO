import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddQuote from "./pages/AddQuote";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Random Quote Generator</h1>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddQuote />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
