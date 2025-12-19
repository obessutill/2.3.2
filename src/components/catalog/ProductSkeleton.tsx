import { Button, Card, Group, Skeleton } from "@mantine/core";

export function ProductSkeleton() {
    return (
        <Card radius="md" withBorder>
            <Card.Section>
                <Skeleton height={300} />
            </Card.Section>

            <Skeleton height={20} mt="sm" width="70%" />
            <Skeleton height={20} mt="xs" width="35%" />

            <Group mt="sm">
                <Skeleton height={36} width={80} />
                <Button fullWidth disabled variant="light">
                    Loading...
                </Button>
            </Group>
        </Card>
    )
}