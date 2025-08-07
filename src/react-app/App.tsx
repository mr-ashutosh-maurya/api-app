import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from '@getmocha/users-service/react';
import Navbar from "@/react-app/components/Navbar";
import Footer from "@/react-app/components/Footer";
import HomePage from "@/react-app/pages/Home";
import Categories from "@/react-app/pages/Categories";
import Documentation from "@/react-app/pages/Documentation";
import Favorites from "@/react-app/pages/Favorites";
import Usage from "@/react-app/pages/Usage";
import AuthCallback from "@/react-app/pages/AuthCallback";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/documentation" element={<Documentation />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/usage" element={<Usage />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
