import { ActionIcon, Divider, Flex, Group, Image, Stack, Text } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { useCart } from "../../context/CartContext";

export function CartPanel() {
    const { items, totalPrice, increase, decrease } = useCart();

    if (items.length === 0) {
        return (
            <Stack align="center" p="md">
                <Text c="dimmed" size="sm">
                    Your cart is empty
                </Text>
            </Stack>
        )
    }

    return (
        <Stack p="md" gap="sm">
            {items.map((entry, index) => (
                <div key={entry.product.id}>
                    <Flex justify="space-between" align="center">
                        <Group gap="xs">
                            <Image 
                            src={entry.product.image}
                            h={40}
                            w={40}
                            fit="contain"
                            radius="sm"
                            />
                            <div>
                                <Text size="sm" fw={600}>
                                    {entry.product.name}
                                </Text>
                                <Text size="sm" fw={600}>
                                    ${entry.product.price}
                                </Text>
                            </div>
                        </Group>

                        <Group gap={4}>
                            <ActionIcon
                            size="sm"
                            variant="light"
                            color="gray"
                            onClick={() => decrease(entry.product.id)}>
                                <IconMinus size={14} />
                            </ActionIcon>

                            <Text fw={600}>{entry.quantity}</Text>

                            <ActionIcon
                            size="sm"
                            variant="light"
                            color="gray"
                            onClick={() => increase(entry.product.id)}>
                                <IconPlus size={14} />
                            </ActionIcon>
                        </Group>
                    </Flex>

                    {index < items.length - 1 && <Divider ml={48} mt="xs" />}
                </div>
            ))}

            <Divider />

            <Flex justify="space-between">
                <Text fw={700}>Total</Text>
                <Text fw={700}>${totalPrice}</Text>
            </Flex>
        </Stack>
    )
}