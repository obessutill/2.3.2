import { ActionIcon, Button, Card, Flex, Group, Image, Text, rem } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import type { Product } from "../../types/product";
import { useCart } from "../../context/CartContext";
import cartIcon from '../../assets/cart-green.svg';

interface Props {
    product: Product;
}

export function ProductCard({ product }: Props) {
    const [count, setCount] = useState(1);
    const { addItem } = useCart();

    const increase = () => setCount((c) => c + 1);
    const decrease = () => setCount((c) => Math.max(1, c - 1));

    const handleAdd = () => {
        addItem(product, count);
        setCount(1);
    }

    return (
        <Card radius="md" withBorder>
            <Card.Section>
                <div
                style={{
                    height: 300,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 10,
                }}>
                    <Image 
                    src={product.image}
                    alt={product.name}
                    fit="contain"
                    style={{ width: "90%", maxHeight: "100%" }}/>
                </div>
            </Card.Section>

            <Flex justify="space-between" align="center" mt="sm">
                <Text fw={600}>{product.name}</Text>

                <Group gap={4}>
                    <ActionIcon
                    aria-label="decrease"
                    size="sm"
                    variant="light"
                    color="gray"
                    radius="md"
                    onClick={decrease}>
                        <IconMinus style={{ width: rem(16), height: rem(16) }} />
                    </ActionIcon>

                    <Text fw={600} w={30} ta="center">
                        {count}
                    </Text>

                    <ActionIcon
                    aria-label="increase"
                    size="sm"
                    variant="light"
                    color="gray"
                    radius="md"
                    onClick={increase}>
                        <IconPlus style={{ width: rem(16), height: rem(16) }} />
                    </ActionIcon>
                </Group>
            </Flex>

            <Flex justify="space-between" align="center" mt="sm" gap="sm">
                <Text fw={700} size="lg">
                    ${product.price}
                </Text>

                <Button
                fullWidth
                variant="light"
                radius="md"
                color="#3B944E"
                rightSection={<Image src={cartIcon} w={18} h={18} />}
                onClick={handleAdd}>
                    Add to Cart
                </Button>
            </Flex>
        </Card>
    )
}