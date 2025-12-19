import { Container, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products";
import type { Product } from "../types/product";
import { ProductGrid } from "../components/catalog/ProductGrid";

export function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts().then((data) => {
            setProducts(data);
            setLoading(false)
        })
    }, [])

    return (
        <Container size="xl" py="lg" style={{ backgroundColor: "#f4f6fa" }}>
            <Title order={2} mb="md">
                Catalog
            </Title>

            <ProductGrid products={products} loading={loading} />
        </Container>
    )
}