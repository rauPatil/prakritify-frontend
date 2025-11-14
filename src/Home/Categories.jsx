import {
  Box,
  Button,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Tag,
} from "@chakra-ui/react";

const productCategories = [
  {
    img: "https://images.unsplash.com/photo-1576136124394-0a70034a0b13?auto=format&fit=crop&w=900&q=80",
    title: "Diabetes",
    description:
      "Balance blood sugar, enhance insulin sensitivity, and protect pancreatic function with targeted botanicals.",
  },
  {
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    title: "PCOS",
    description:
      "Regulate cycles, support hormonal harmony, and reduce inflammation with clinically-backed Ayurvedic blends.",
  },
  {
    img: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8a?auto=format&fit=crop&w=900&q=80",
    title: "Liver",
    description:
      "Detoxify, regenerate, and elevate liver performance with antioxidant-rich herbs and nutraceuticals.",
  },
  {
    img: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80",
    title: "Blood Pressure",
    description:
      "Stabilize blood pressure, improve circulation, and ease stress responses with adaptogenic formulations.",
  },
  {
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    title: "Heart Health",
    description:
      "Strengthen cardiac function, optimize lipids, and protect vascular integrity with cardiotonic herbs.",
  },
  {
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    title: "Lipids",
    description:
      "Manage cholesterol, reduce triglycerides, and boost metabolic resilience through evidence-led botanicals.",
  },
];

function Categories() {
  return (
    <Box bg="neutral.50" py={{ base: 16, md: 20 }}>
      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
        <Stack spacing={4} textAlign="center" mb={12}>
          <Text
            textTransform="uppercase"
            fontSize="sm"
            letterSpacing="widest"
            color="brand.700"
          >
            Conditions we specialise in
          </Text>
          <Heading fontSize={{ base: "2rem", md: "2.6rem" }}>
            Doctor-designed disease programmes backed by potent herbology.
          </Heading>
          <Text maxW="620px" mx="auto" color="neutral.600">
            Every condition is supported by clinically validated herbal stacks,
            nutrition roadmaps, and coaching to address underlying dysfunction.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
          {productCategories.map((item) => (
            <Stack
              key={item.title}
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
                src={item.img}
                alt={item.title}
                h="220px"
                w="full"
                objectFit="cover"
              />
              <Stack spacing={4} p={6}>
                <Tag
                  alignSelf="flex-start"
                  bg="brand.50"
                  color="brand.700"
                  rounded="full"
                  px={3}
                  py={1}
                >
                  {item.title}
                </Tag>
                <Text color="neutral.600">{item.description}</Text>
                <Button size="sm" alignSelf="flex-start">
                  View Disease Protocol
                </Button>
              </Stack>
            </Stack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default Categories;
