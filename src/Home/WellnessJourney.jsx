import {
  Box,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";

const journeySteps = [
  {
    title: "Root-cause diagnostics",
    description:
      "In-depth dosha assessment, lifestyle mapping, and lab work review to pinpoint imbalances.",
  },
  {
    title: "Personalized protocol",
    description:
      "Custom blends, diet guidance, breathwork, and sleep rituals delivered in a weekly plan.",
  },
  {
    title: "Digital habit coaching",
    description:
      "Track progress, sync wearables, and receive nudges from your Ayurvedic coach in-app.",
  },
  {
    title: "Measure & elevate",
    description:
      "Monthly progress labs, evolving formulations, and advanced therapies to keep you thriving.",
  },
];

function WellnessJourney() {
  return (
    <Box bg="neutral.50" py={{ base: 16, md: 20 }}>
      <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }}>
        <Stack spacing={4} textAlign={{ base: "center", md: "left" }} mb={12}>
          <Text
            textTransform="uppercase"
            fontSize="sm"
            letterSpacing="widest"
            color="brand.700"
          >
            The pranista method
          </Text>
          <Heading fontSize={{ base: "2.1rem", md: "2.6rem" }}>
            Designed to create sustainable health shifts in 90 days.
          </Heading>
          <Text maxW="620px" mx={{ base: "auto", md: "0" }}>
            Your dedicated Ayurvedic care team blends diagnostics, hyper-personal
            rituals, and supportive coaching so every choice moves you toward
            lasting vitality.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
          {journeySteps.map((step, index) => (
            <VStack
              key={step.title}
              align="flex-start"
              bg="white"
              px={6}
              py={8}
              rounded="2xl"
              border="1px solid"
              borderColor="neutral.100"
              boxShadow="lg"
              position="relative"
            >
              <Box
                position="absolute"
                top={-4}
                left={6}
                bg="brand.600"
                color="white"
                rounded="full"
                px={3}
                py={1}
                fontWeight="600"
                fontSize="sm"
              >
                {String(index + 1).padStart(2, "0")}
              </Box>
              <Heading size="md" pt={6}>
                {step.title}
              </Heading>
              <Text color="neutral.600">{step.description}</Text>
            </VStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default WellnessJourney;
