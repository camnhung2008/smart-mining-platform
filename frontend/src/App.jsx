import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Safety from "./pages/Safety";
import Environment from "./pages/Environment";
import Energy from "./pages/Energy";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/environment" element={<Environment />} />
          <Route path="/energy" element={<Energy />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
