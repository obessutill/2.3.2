import type { Product } from "../types/product";

const URL = 'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json';

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch(URL);
    const data = (await response.json()) as Product[];
    return data;
}