import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import FlowerList from "@/pages/FlowerList";
import FlowerDetail from "@/pages/FlowerDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flowers" element={<FlowerList />} />
        <Route path="/flower/:id" element={<FlowerDetail />} />
      </Routes>
    </Router>
  );
}
