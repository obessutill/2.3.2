import { Badge, Box, Button, Group, Image, Popover, Text } from "@mantine/core";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { CartPanel } from '../cart/CartPanel';
import cartIcon from '../../assets/cart.svg';

export function SiteHeader() {
    const { totalCount } = useCart();
    const [opened, setOpened] = useState(false);

    return (
        <Box
        style={{
            backgroundColor: "#fff",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
            position: "sticky",
            top: 0,
            zIndex: 100,
        }}>
            <Group justify="space-between" p="md">
                <Group
                gap="xs"
                style={{
                    backgroundColor: "#F7F7F7",
                    borderRadius: 20,
                    padding: "6px 10px",
                }}>
                    <Text fw={600} size="xl">
                        Vegetable
                    </Text>
                    <Badge color="green" size="lg" radius="md">
                        SHOP
                    </Badge>
                </Group>

                <Popover
                opened={opened}
                onChange={setOpened}
                position="bottom-end"
                width={350}
                shadow="md"
                withArrow>
                    <Popover.Target>
                        <Button
                        onClick={() => setOpened((o) => !o)}
                        color="green"
                        radius="md"
                        rightSection={<Image src={cartIcon} w={20} h={20} />}
                        leftSection={
                            totalCount > 0 ? (
                                <Badge
                                circle
                                size="sm"
                                color="white"
                                style={{ color: "black", fontWeight: 700 }}>
                                    {totalCount}
                                </Badge>
                            ) : null
                        }>
                            Cart
                        </Button>
                    </Popover.Target>

                    <Popover.Dropdown>
                        <CartPanel />
                    </Popover.Dropdown>
                </Popover>
            </Group>
        </Box>
    )
}