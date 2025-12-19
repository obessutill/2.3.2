import { SiteHeader } from "./components/layout/SiteHeader";
import { CartProvider } from "./context/CartContext";
import { CatalogPage } from "./pages/CatalogPage";

export default function App() {
  return (
    <CartProvider>
      <SiteHeader />
      <CatalogPage />
    </CartProvider>
  );
}
