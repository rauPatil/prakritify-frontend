import {
  Box,
  Button,
  HStack,
  Heading,
  SimpleGrid,
  Stack,
  Tag,
  Text,
  Image,
  Divider,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import PageHero from "../Components/PageHero";

const productFilters = [
  "All",
  "Diabetes",
  "PCOS",
  "Liver Health",
  "Hypertension",
  "Heart & Lipids",
];

const catalog = [
  {
    title: "MetaboGuard Powder",
    image:
      "https://res.cloudinary.com/dlsv90kui/image/upload/v1760604100/p4_tjh2m1.jpg",
    description:
      "Jamun seed, Triphala, and Gymnema micro-powder to stabilise glucose, lipids, and inflammation for type 2 diabetes care.",
    price: "₹1,249",
    size: "30 servings",
  },
  {
    title: "Lunar Balance Capsules",
    image:
      "https://res.cloudinary.com/dlsv90kui/image/upload/v1760604100/p3_kyy5ht.jpg",
    description:
      "Vitex, Shatavari, and magnesium to harmonise hormones, improve ovulation, and calm inflammation in PCOS.",
    price: "₹1,599",
    size: "60 capsules",
  },
  {
    title: "Prana Shield Kadha",
    image:
      "https://res.cloudinary.com/dlsv90kui/image/upload/v1760604100/p1_joetlh.jpg",
    description:
      "Tulsi, licorice, mulethi, and black pepper to strengthen respiratory defence and lower infection recurrence.",
    price: "₹949",
    size: "200 ml",
  },
  {
    title: "Deep Sleep Elixir",
    image:
      "https://res.cloudinary.com/dlsv90kui/image/upload/v1760604100/p2_yuc4fu.jpg",
    description:
      "Ashwagandha, Jatamansi, valerian, and nutmeg oils to reset cortisol rhythm and improve recovery for stress-linked hypertension.",
    price: "₹1,099",
    size: "50 ml",
  },
  {
    title: "Radiant Skin Tonic",
    image:
      "https://images.unsplash.com/photo-1458538977777-0549b2370168?auto=format&fit=crop&w=800&q=80",
    description:
      "Manjistha, neem, turmeric, and probiotics to detoxify the liver, calm inflammation, and support eczema and acne relief.",
    price: "₹1,399",
    size: "150 ml",
  },
  {
    title: "Calm Focus Adaptogen Mix",
    image:
      "https://images.unsplash.com/photo-1484981137413-e9408f695bee?auto=format&fit=crop&w=800&q=80",
    description:
      "Brahmi, Shankhpushpi, L-theanine, and cacao nibs to enhance cognitive resilience for thyroid, autoimmune, and burnout recovery.",
    price: "₹1,299",
    size: "45 servings",
  },
];

const plans = [
  {
    title: "Starter Ritual",
    price: "₹2,999",
    frequency: "Monthly kit",
    perks: [
      "Two targeted condition formulations",
      "Disease-specific meal & habit guide",
      "Weekly biomarker logging templates",
    ],
  },
  {
    title: "Transform 90",
    price: "₹7,999",
    frequency: "12-week program",
    perks: [
      "Monthly progress review calls",
      "Custom herbal refills + titration",
      "Diagnostic lab partner discounts",
    ],
  },
  {
    title: "Premium Concierge",
    price: "₹12,499",
    frequency: "Quarterly plan",
    perks: [
      "Dedicated condition coach",
      "Unlimited follow-up check-ins",
      "Access to clinical research pilots",
    ],
  },
];

function ProductsPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Herbal disease kits"
        title="Condition-specific formulations engineered for reversal and remission."
        description="Doctor-designed kits that combine high-bioavailability herbs, clinical supplementation, and regimen guides for diabetes, PCOS, liver disorders, hypertension, cardiac health, and lipid management."
        primaryAction={{
          label: "Match My Condition",
          as: NavLink,
          to: "/conditions",
        }}
        secondaryAction={{
          label: "Connect With Care Team",
          as: NavLink,
          to: "/contact",
        }}
        image="https://images.unsplash.com/photo-1484981137413-e9408f695bee?auto=format&fit=crop&w=900&q=80"
      />

      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
        <HStack spacing={4} flexWrap="wrap">
          {productFilters.map((filter) => (
            <Button
              key={filter}
              variant={filter === "All" ? "solid" : "outline"}
              colorScheme={filter === "All" ? "accent" : "brand"}
              size="sm"
              rounded="full"
            >
              {filter}
            </Button>
          ))}
        </HStack>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mt={{ base: 10, md: 12 }}>
          {catalog.map((product) => (
            <Stack
              key={product.title}
              bg="white"
              border="1px solid"
              borderColor="neutral.100"
              rounded="2xl"
              overflow="hidden"
              boxShadow="lg"
              spacing={0}
              transition="transform 0.3s ease"
              _hover={{ transform: "translateY(-8px)" }}
            >
              <Image
                src={product.image}
                alt={product.title}
                h="220px"
                w="full"
                objectFit="cover"
              />
              <Stack spacing={4} p={6}>
                <Stack spacing={2}>
                  <Heading size="md">{product.title}</Heading>
                  <Text fontSize="sm" color="neutral.500">
                    {product.size}
                  </Text>
                </Stack>
                <Text color="neutral.600">{product.description}</Text>
                <HStack justify="space-between" align="center">
                  <Text fontWeight="700" fontSize="lg" color="deepGreen">
                    {product.price}
                  </Text>
                  <Button size="sm">Add to Cart</Button>
                </HStack>
              </Stack>
            </Stack>
          ))}
        </SimpleGrid>

        <Box mt={{ base: 16, md: 24 }}>
          <Heading fontSize={{ base: "1.8rem", md: "2.2rem" }} mb={6}>
            Disease-care subscriptions designed for consistency.
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            {plans.map((plan) => (
              <Stack
                key={plan.title}
                bg="brand.50"
                border="1px solid"
                borderColor="neutral.100"
                rounded="2xl"
                px={8}
                py={10}
                spacing={6}
              >
                <Stack spacing={2}>
                  <Tag
                    alignSelf="flex-start"
                    bg="white"
                    color="brand.700"
                    rounded="full"
                    px={3}
                    py={1}
                  >
                    {plan.frequency}
                  </Tag>
                  <Heading size="lg">{plan.title}</Heading>
                  <Text fontSize="2xl" fontWeight="700" color="deepGreen">
                    {plan.price}
                  </Text>
                </Stack>
                <Divider borderColor="neutral.200" />
                <Stack spacing={3}>
                  {plan.perks.map((perk) => (
                    <Text key={perk} color="neutral.600">
                      • {perk}
                    </Text>
                  ))}
                </Stack>
                <Button colorScheme="accent">Choose Plan</Button>
              </Stack>
            ))}
          </SimpleGrid>
        </Box>
      </Box>
    </Box>
  );
}

export default ProductsPage;
