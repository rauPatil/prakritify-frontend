import {
  Box,
  Button,
  Heading,
  HStack,
  Icon,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { FiDroplet, FiHeart, FiTrendingUp } from "react-icons/fi";

const highlights = [
  {
    icon: FiHeart,
    title: "Tailored Ayurvedic rituals",
  },
  {
    icon: FiTrendingUp,
    title: "Clinical research backed formulas",
  },
  {
    icon: FiDroplet,
    title: "Clean herbal extracts",
  },
];

function HeroSection() {
  return (
    <Box
      bgGradient="linear(to-br, deepGreen, brand.700)"
      color="white"
      pt={{ base: 16, md: 28 }}
      pb={{ base: 20, md: 28 }}
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        inset="0"
        bgImage="radial-gradient(circle at top right, rgba(226, 170, 111, 0.35), transparent 45%)"
      />
      <Box position="relative" maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 12, md: 16 }}>
          <Stack spacing={8} maxW="520px">
            <Text
              textTransform="uppercase"
              fontSize="sm"
              letterSpacing="widest"
              color="whiteAlpha.700"
            >
              Ancient wisdom · Modern science
            </Text>
            <Heading
              fontSize={{ base: "2.8rem", md: "3.4rem" }}
              lineHeight="1.1"
              color="white"
            >
              Awaken Your Body’s Natural Power
            </Heading>
            <Text fontSize={{ base: "md", md: "lg" }} color="whiteAlpha.800">
              Explore high-potency formulations, nutrition protocols, and
              personalized rituals designed to restore balance from the inside
              out.
            </Text>
            <HStack spacing={4} flexWrap="wrap">
              <Button size="lg">Shop Wellness Kits</Button>
              <Button size="lg" variant="outline" colorScheme="whiteAlpha">
                Explore Wellness Programs
              </Button>
            </HStack>
            <Stack spacing={5} direction={{ base: "column", md: "row" }}>
              {highlights.map((item) => (
                <HStack
                  key={item.title}
                  spacing={3}
                  bg="whiteAlpha.100"
                  px={4}
                  py={3}
                  rounded="xl"
                >
                  <Icon as={item.icon} boxSize={5} color="accent.500" />
                  <Text fontWeight="500" color="whiteAlpha.900">
                    {item.title}
                  </Text>
                </HStack>
              ))}
            </Stack>
          </Stack>
          <Box position="relative">
            <Box
              position="absolute"
              inset="0"
              rounded="3xl"
              bg="whiteAlpha.200"
              filter="blur(60px)"
            />
            <Image
              position="relative"
              src="/t2.png"
              alt="Herbal disease-care rituals"
              w="full"
              left={{base : 0 ,md : "100px"}}
              maxW={{ base: "300px", md: "500px" }}
              mx="auto"
            />
            <Box
              position="absolute"
              bottom={{ base: -6, md: -8 }}
              left={{ base: "50%", md: "40%" }}
              transform={{ base: "translateX(-50%)", md: "none" }}
              bg="white"
              color="deepGreen"
              px={6}
              py={4}
              rounded="2xl"
              boxShadow="xl"
            >
              <Text fontWeight="700" fontSize="xl">
                500k+
              </Text>
              <Text fontSize="sm" color="neutral.500">
                Healing journeys empowered across the globe
              </Text>
            </Box>
          </Box>
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default HeroSection;
