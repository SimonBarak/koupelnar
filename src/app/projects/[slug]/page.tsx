import IpadMockup from "@/components/Mockup/Ipad";
import { Text } from "@radix-ui/themes";

type Props = {
  params: {
    slug: string;
  };
};

export default function ProjectPage({ params }: Props) {
  return (
    <main className="container mx-auto px-4 py-8">
      <Text size="8" weight="bold" className="mb-4">
        Project: {params.slug}
      </Text>
      <Text size="8" weight="bold" className="mb-4">
        Project: {params.slug}
      </Text>
      <IpadMockup />
    </main>
  );
}
