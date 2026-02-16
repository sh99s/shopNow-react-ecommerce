import "./App.css";
import About from "./components/About";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="bg-[#242424] text-white h-screen w-full flex items-center justify-center">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="*"
          element={<h1 className="text-4xl">404 Page not found</h1>}
        />
      </Routes>
    </div>
  );
}

export default App;
