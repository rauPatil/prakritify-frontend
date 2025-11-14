import { Box, Heading, Icon, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { BiLeaf } from "react-icons/bi";
import { TbHeartbeat, TbMicroscope, TbDeviceMobileHeart } from "react-icons/tb";

const pillars = [
  {
    title: "Personalized care rituals",
    description:
      "Clinical experts decode chronic disease drivers, interpret labs, and craft remission-focused plans.",
    icon: TbHeartbeat,
  },
  {
    title: "Clinically validated formulations",
    description:
      "Each blend undergoes multi-stage testing, stability checks, and independent lab validation for safety.",
    icon: TbMicroscope,
  },
  {
    title: "End-to-end digital care",
    description:
      "Condition dashboards, habit trackers, and progress insights make tracking remissions effortless.",
    icon: TbDeviceMobileHeart,
  },
  {
    title: "Sustainably harvested botanicals",
    description:
      "We partner with regenerative farms and fair-trade growers to ensure potent, condition-ready botanicals.",
    icon: BiLeaf,
  },
];

const stats = [
  { value: "87%", label: "see clinical improvements in 90 days" },
  { value: "25k+", label: "chronic care journeys supported" },
  { value: "180+", label: "potent botanicals in active disease kits" },
];

function ValuePropositions() {
  return (
    <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 16, md: 24 }}>
      <Stack spacing={6} maxW="680px" mb={12}>
        <Text
          textTransform="uppercase"
          fontSize="sm"
          letterSpacing="widest"
          color="brand.700"
        >
          Why Prakritify works for chronic disease
        </Text>
        <Heading fontSize={{ base: "2.2rem", md: "2.8rem" }}>
          Condition-personalised protocols backed by data, guided by doctors, and powered by clean formulations.
        </Heading>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        {pillars.map((pillar) => (
          <Box
            key={pillar.title}
            bg="white"
            border="1px solid"
            borderColor="neutral.100"
            boxShadow="lg"
            px={8}
            py={10}
            rounded="2xl"
            transition="all 0.3s ease"
            _hover={{ transform: "translateY(-8px)", boxShadow: "2xl" }}
          >
            <Icon
              as={pillar.icon}
              boxSize={10}
              color="accent.600"
              mb={6}
              bg="accent.100"
              p={2}
              rounded="xl"
            />
            <Heading size="md" mb={4}>
              {pillar.title}
            </Heading>
            <Text color="neutral.600">{pillar.description}</Text>
          </Box>
        ))}
      </SimpleGrid>

      <SimpleGrid
        columns={{ base: 1, md: 3 }}
        spacing={8}
        mt={{ base: 12, md: 16 }}
      >
        {stats.map((stat) => (
          <Stack
            key={stat.label}
            bg="brand.700"
            color="white"
            rounded="2xl"
            px={8}
            py={10}
            boxShadow="xl"
            spacing={3}
            textAlign={{ base: "left", md: "center" }}
          >
            <Text fontSize="3xl" fontWeight="700">
              {stat.value}
            </Text>
            <Text color="whiteAlpha.800">{stat.label}</Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Box>
  );
}

export default ValuePropositions;
