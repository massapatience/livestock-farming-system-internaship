import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Animals from "./pages/Animals";
import Health from "./pages/Health";
import Feeding from "./pages/Feeding";
import Production from "./pages/Production";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/health" element={<Health />} />
            <Route path="/feeding" element={<Feeding />} />
            <Route path="/production" element={<Production />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
