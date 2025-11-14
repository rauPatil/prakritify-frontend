import {
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Input,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";
import PageHero from "../Components/PageHero";

const categories = [
  "All",
  "Metabolic Health",
  "Women’s Wellness",
  "Mental Wellbeing",
  "Nutrition",
  "Movement",
];

const posts = [
  {
    title: "Designing your morning ritual for balanced doshas",
    excerpt:
      "Incorporate breathwork, herbs, and mindful nourishment to align with your constitution.",
    image:
      "https://images.unsplash.com/photo-1484981137413-e9408f695bee?auto=format&fit=crop&w=900&q=80",
    category: "Lifestyle",
    readTime: "6 min read",
    date: "Jan 12, 2025",
  },
  {
    title: "A doctor’s guide to reversing burnout with Ayurveda",
    excerpt:
      "Unpack vata imbalance, adrenal fatigue, and the rituals that rebuild resilience.",
    image:
      "https://images.unsplash.com/photo-1457410129867-5999af49daf7?auto=format&fit=crop&w=900&q=80",
    category: "Mental Wellbeing",
    readTime: "8 min read",
    date: "Jan 5, 2025",
  },
  {
    title: "The role of adaptogens in women’s hormonal harmony",
    excerpt:
      "From Shatavari to Maca, explore the botanicals that nurture endocrine health.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
    category: "Women’s Wellness",
    readTime: "7 min read",
    date: "Dec 22, 2024",
  },
  {
    title: "Seasonal eating guide for kapha balance",
    excerpt:
      "Light, warming recipes and spices that keep kapha grounded during colder months.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    category: "Nutrition",
    readTime: "5 min read",
    date: "Dec 15, 2024",
  },
  {
    title: "How to interpret lab work through an Ayurvedic lens",
    excerpt:
      "Decode your biomarkers to understand imbalances and build targeted protocols.",
    image:
      "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80",
    category: "Metabolic Health",
    readTime: "9 min read",
    date: "Nov 28, 2024",
  },
  {
    title: "Yoga nidra for deep nervous system repair",
    excerpt:
      "Reset your parasympathetic flow with guided practices rooted in ancient scripts.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
    category: "Mental Wellbeing",
    readTime: "6 min read",
    date: "Nov 12, 2024",
  },
];

function BlogPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Journal"
        title="Insights, rituals, and research for conscious wellbeing."
        description="Each week our doctors, nutritionists, and coaches share the science behind Ayurvedic living and decode new studies for everyday habits."
      />

      <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }} pb={{ base: 12, md: 16 }}>
        <HStack spacing={4} flexWrap="wrap" mb={10}>
          {categories.map((category, idx) => (
            <Button
              key={category}
              variant={idx === 0 ? "solid" : "outline"}
              colorScheme={idx === 0 ? "accent" : "brand"}
              size="sm"
              rounded="full"
            >
              {category}
            </Button>
          ))}
        </HStack>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
          {posts.map((post) => (
            <Stack
              key={post.title}
              bg="white"
              border="1px solid"
              borderColor="neutral.100"
              rounded="2xl"
              overflow="hidden"
              spacing={0}
              boxShadow="lg"
              transition="transform 0.3s ease"
              _hover={{ transform: "translateY(-6px)" }}
            >
              <Image
                src={post.image}
                alt={post.title}
                h="240px"
                w="full"
                objectFit="cover"
              />
              <Stack spacing={4} p={6}>
                <HStack spacing={3}>
                  <Tag
                    bg="brand.50"
                    color="brand.700"
                    rounded="full"
                    px={3}
                    py={1}
                  >
                    {post.category}
                  </Tag>
                  <Text fontSize="sm" color="neutral.500">
                    {post.date} · {post.readTime}
                  </Text>
                </HStack>
                <Heading size="md">{post.title}</Heading>
                <Text color="neutral.600">{post.excerpt}</Text>
                <Button
                  variant="ghost"
                  alignSelf="flex-start"
                  rightIcon={<span>→</span>}
                >
                  Read Article
                </Button>
              </Stack>
            </Stack>
          ))}
        </SimpleGrid>
      </Box>

      <Box bg="brand.50" py={{ base: 16, md: 20 }}>
        <Box maxW="720px" mx="auto" px={{ base: 4, md: 8 }}>
          <Stack spacing={6} textAlign="center">
            <Heading fontSize={{ base: "1.9rem", md: "2.3rem" }}>
              Join 40,000+ readers receiving bite-sized Ayurvedic wisdom.
            </Heading>
            <Text color="neutral.600">
              Weekly rituals, research highlights, and seasonal guides curated by the
              Prakritify care collective.
            </Text>
            <HStack
              spacing={4}
              flexDirection={{ base: "column", md: "row" }}
              align="stretch"
            >
              <Input
                placeholder="Your email address"
                bg="white"
                color="neutral.700"
                _placeholder={{ color: "neutral.400" }}
              />
              <Button colorScheme="accent" w={{ base: "full", md: "auto" }}>
                Subscribe
              </Button>
            </HStack>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}

export default BlogPage;
