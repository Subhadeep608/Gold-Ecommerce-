import { Routes, Route } from "react-router-dom";
import MainLayout from "../component/layout/MainLayout";
import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound/NotFound";
import Placeholder from "../pages/Placeholder/Placeholder";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="products" element={<Placeholder title="products" />} />
        <Route path="cart" element={<Placeholder title="Shopping Cart" />} />
        <Route path="wishlist" element={<Placeholder title="Wishlist" />} />
        <Route path="login" element={<Placeholder title="Login" />} />

        <Route path=" product/:id " element={" Product Details "} />
        <Route path=" guides/:slug " element={" Jewellery Guide "} />
        <Route path=" pages/:slug " element={" Information Page "} />
        <Route path="*" element={<NotFound />} />

        
      </Route>
    </Routes>
  );
}
