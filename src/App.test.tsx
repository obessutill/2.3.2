import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeAll } from "vitest"
import App from './App';
import { ProductCard } from './components/catalog/ProductCard';
import { ProductGrid } from './components/catalog/ProductGrid';
import { SiteHeader } from './components/layout/SiteHeader';
import { CatalogPage } from './pages/CatalogPage';
import { CartPanel } from './components/cart/CartPanel';
import { CartProvider } from './context/CartContext';
import type { Product } from './types/product';
import { MantineProvider } from '@mantine/core';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

// данные
const mockProduct: Product = {
    id: 1,
    name: 'Broccoli',
    price: 120,
    image: 'test.jpg',
    category: 'vegetables'
}

// App
describe("App", () => {
    it("рендерит Header и CatalogPage", () => {
        render(
            <MantineProvider>
                <App />
            </MantineProvider>
        )

        expect(screen.getByText("Vegetable")).toBeInTheDocument();
        expect(screen.getByText("Catalog")).toBeInTheDocument();
    })
})

// ProductCard
describe("ProductCard", () => {
    it("рендерит инфу о продукте", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductCard product={mockProduct} />
                </CartProvider>
            </MantineProvider>
        )
        expect(screen.getByText(/Broccoli/i)).toBeInTheDocument();
        expect(screen.getByText('$120')).toBeInTheDocument()
    })

    it("увеличивает и уменьшает количество", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductCard product={mockProduct} />
                </CartProvider>
            </MantineProvider>
        )

        const plus = screen.getByRole("button", { name: /increase/i });
        const minus = screen.getByRole("button", { name: /decrease/i })

        fireEvent.click(plus);
        expect(screen.getByText('2')).toBeInTheDocument();

        fireEvent.click(minus);
        expect(screen.getByText('1')).toBeInTheDocument();
    })

    it("добавляет продукт в корзину", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductCard product={mockProduct} />
                    <CartPanel />
                </CartProvider>
            </MantineProvider>
        )

        fireEvent.click(screen.getByText(/Add to Cart/i));
        expect(screen.getAllByText(/Broccoli/i).length).toBeGreaterThan(1);
    })
})

// ProductGrid
describe("ProducGrid", () => {
    it("показывает скелетон если loading = true", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductGrid products={[]} loading={true} />
                </CartProvider>
            </MantineProvider>
        );
        
        expect(screen.getAllByText(/Loading/i).length).toBeGreaterThan(0);
    })

    it("рендерит карточки продуктов", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductGrid products={[mockProduct]} loading={false} />
                </CartProvider>
            </MantineProvider>
        )

        expect(screen.getByText(/Broccoli/i)).toBeInTheDocument();
    })
})

// SiteHeader
describe("SiteHeader", () => {
    it("рендерит название и кнопку Cart", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <SiteHeader />
                </CartProvider>
            </MantineProvider>
        )

        expect(screen.getByText("Vegetable")).toBeInTheDocument();
        expect(screen.getByText('Cart')).toBeInTheDocument();
    })

    it("показывает кол-во товаров в корзине", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <ProductCard product={mockProduct} />
                    <SiteHeader />
                </CartProvider>
            </MantineProvider>
        );

        fireEvent.click(screen.getByText(/Add to Cart/i));
        expect(screen.getAllByText("1").length).toBeGreaterThan(0);
    })
})

// CatalogPage
describe("CatalogPage", () => {
    it("рендерит тайтл каталога", () => {
        render(
            <MantineProvider>
                <CatalogPage />
            </MantineProvider>
        );
        
        expect(screen.getByText('Catalog')).toBeInTheDocument();
    })
})

// CartPanel
describe("CartPanel", () => {
    it("показывает сообщение о пустой корзине", () => {
        render(
            <MantineProvider>
                <CartProvider>
                    <CartPanel />
                </CartProvider>
            </MantineProvider>
        )

        expect(screen.getByText(/empty/i)).toBeInTheDocument();
    })
})

