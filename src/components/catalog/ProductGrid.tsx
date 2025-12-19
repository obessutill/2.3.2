import { SimpleGrid } from "@mantine/core";
import type { Product } from "../../types/product";
import { ProductSkeleton } from "./ProductSkeleton";
import { ProductCard } from "./ProductCard";

interface Props {
    products: Product[];
    loading: boolean;
}

export function ProductGrid({ products, loading }: Props) {
    const count = loading ? 30 : products.length;

    return (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
            {loading ? Array.from({ length: count }).map((_, index) => (
                <ProductSkeleton key={index} />
            )) : products.map((p) => <ProductCard key={p.id} product={p} />)}
        </SimpleGrid>
    )
}