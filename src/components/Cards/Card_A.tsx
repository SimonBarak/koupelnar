import { Box, Card, Inset, Text } from "@radix-ui/themes";
import Image from "next/image";

type CardProps = {
  title?: string;
  description?: string;
  image?: string;
};

export default function CardA({
  title = "Default Title",
  description = "Default description",
  image = "/images/default.webp",
}: CardProps) {
  return (
    <Box maxWidth="440px">
      <Card size="2">
        <Inset clip="padding-box" side="top" pb="current">
          <div className="">
            <Image
              src={image}
              alt="Bold typography"
              width={600}
              height={400}
              style={{
                display: "block",
                objectFit: "cover",
                width: "100%",
                height: 300,
                backgroundColor: "var(--gray-5)",
              }}
            />
          </div>
        </Inset>
        <Box>
          <Text as="div" size="6" weight="bold" className="mb-4">
            {title}
          </Text>
          <Text as="div" size="4" color="gray">
            {description}
          </Text>
        </Box>
      </Card>
    </Box>
  );
}
