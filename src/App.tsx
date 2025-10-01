import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { UsedCarsPage } from "./pages/UsedCarsPage";
import { NewCarsPage } from "./pages/NewCarsPage";
import { CustomOrderPage } from "./pages/CustomOrderPage";
import { ContactsPage } from "./pages/ContactsPage";
import { CarDetailPage } from "./pages/CarDetailPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <Router>
      <div className="min-h-screen bg-background flex flex-col">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onNavigate={setCurrentPage} />} />
            <Route path="/used" element={<UsedCarsPage />} />
            <Route path="/new" element={<NewCarsPage />} />
            <Route path="/custom" element={<CustomOrderPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/car/:carId" element={<CarDetailPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}