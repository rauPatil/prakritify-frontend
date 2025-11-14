import {
  Box,
  Heading,
  SimpleGrid,
  Stack,
  Tag,
  Text,
  HStack,
  Avatar,
  Divider,
  Card,
  CardHeader,
  CardBody,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import PageHero from "../Components/PageHero";

const programs = [
  {
    title: "Metabolic Reset",
    duration: "12 weeks",
    focus:
      "Reverse insulin resistance, balance blood sugar, and amplify metabolic flexibility.",
    inclusions: [
      "Root-cause lab interpretation",
      "Custom herbs & nutraceuticals",
      "Meal + movement protocol",
      "Weekly coach check-ins",
    ],
  },
  {
    title: "Women's Vitality",
    duration: "16 weeks",
    focus:
      "Stabilize hormones, support fertility, and harmonize menstrual cycles.",
    inclusions: [
      "Hormonal mapping session",
      "Targeted phytoestrogen blends",
      "Cycle-sync nutrition",
      "Guided breathwork & meditation",
    ],
  },
  {
    title: "Stress & Sleep Recode",
    duration: "8 weeks",
    focus:
      "Calm the nervous system, improve sleep architecture, and fortify emotional resilience.",
    inclusions: [
      "HRV & sleep score analysis",
      "Neurocalming herbal stacks",
      "Evening somatic rituals",
      "Mindfulness micro-practices",
    ],
  },
];

const ritualPhases = [
  {
    title: "Intake & Assessment",
    description:
      "Deep ayurvedic assessment, dosha evaluation, and integrative lab review.",
  },
  {
    title: "Personalized Roadmap",
    description:
      "Custom protocol across nutrition, herbs, movement, and lifestyle rituals.",
  },
  {
    title: "Coaching & Tracking",
    description:
      "Weekly coach check-ins, digital habit tracking, and adaptive adjustments.",
  },
  {
    title: "Evolution & Sustain",
    description:
      "Advanced therapies, maintenance rituals, and lifelong community access.",
  },
];

const careTeam = [
  {
    name: "Dr. Kavya Iyer",
    role: "Lead Ayurvedic Physician",
    bio: "15+ years in integrative medicine, specializes in endocrine and metabolic disorders.",
    avatar: "https://i.pravatar.cc/120?img=15",
  },
  {
    name: "Dr. Arjun Patel",
    role: "Clinical Research Director",
    bio: "PhD in Pharmacognosy, leads formulation research and evidence validation.",
    avatar: "https://i.pravatar.cc/120?img=51",
  },
  {
    name: "Meera Nair",
    role: "Senior Health Coach",
    bio: "Certified yoga therapist and breathwork guide with focus on stress regulation.",
    avatar: "https://i.pravatar.cc/120?img=29",
  },
];

function WellnessPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Programs"
        title="Doctor-led wellness programs that rewire habits and health markers."
        description="Designed around your dosha, biology, and lifestyle, our programs blend medical rigor with compassionate coaching."
        primaryAction={{
          label: "Book Discovery Call",
          as: NavLink,
          to: "/contact",
          colorScheme: "accent",
        }}
        secondaryAction={{
          label: "Download Program Guide",
        }}
        image="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80"
      />

      <Box bg="neutral.50" py={{ base: 16, md: 20 }}>
        <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }} mb={10}>
            Choose the pathway aligned with your health goals.
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            {programs.map((program) => (
              <Stack
                key={program.title}
                bg="white"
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
                    bg="brand.50"
                    color="brand.700"
                    rounded="full"
                    px={3}
                    py={1}
                  >
                    {program.duration}
                  </Tag>
                  <Heading size="lg">{program.title}</Heading>
                </Stack>
                <Text color="neutral.600">{program.focus}</Text>
                <Divider borderColor="neutral.200" />
                <Stack spacing={3}>
                  {program.inclusions.map((item) => (
                    <Text key={item} color="neutral.600">
                      • {item}
                    </Text>
                  ))}
                </Stack>
              </Stack>
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      <Box py={{ base: 16, md: 20 }}>
        <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }} mb={12}>
            The Prakritify ritual arc.
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
            {ritualPhases.map((phase, index) => (
              <Stack
                key={phase.title}
                bg="white"
                border="1px solid"
                borderColor="neutral.100"
                rounded="2xl"
                px={6}
                py={10}
                spacing={4}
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
                  {phase.title}
                </Heading>
                <Text color="neutral.600">{phase.description}</Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      <Box bg="brand.50" py={{ base: 16, md: 20 }}>
        <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }} mb={10}>
            Your multidisciplinary care team.
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {careTeam.map((member) => (
              <Card key={member.name} rounded="2xl" boxShadow="lg">
                <CardHeader>
                  <HStack spacing={4}>
                    <Avatar src={member.avatar} name={member.name} size="lg" />
                    <Stack spacing={1}>
                      <Heading size="md">{member.name}</Heading>
                      <Text fontSize="sm" color="neutral.500">
                        {member.role}
                      </Text>
                    </Stack>
                  </HStack>
                </CardHeader>
                <CardBody pt={0}>
                  <Text color="neutral.600">{member.bio}</Text>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </Box>
      </Box>
    </Box>
  );
}

export default WellnessPage;
