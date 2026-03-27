import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import MainLayout from "./layouts/mainlayout";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/home";
import Pets from "./pages/pets";
import Bookings from "./pages/bookings";
import Rating from "./pages/rating";
import Login from "./pages/login";
import Register from "./pages/register";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/rating" element={<Rating />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
