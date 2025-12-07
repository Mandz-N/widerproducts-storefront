import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProductGrid } from "./components/Product";
import { CartDrawer } from "./components/CartDrawer";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ProductGrid />
              <CartDrawer />
            </>
          }
        />
        <Route path="/products" element={<Navigate to="/" replace />} />     
      </Routes>
    </Layout>
  );
}
