import {
  Avatar,
  Box,
  Divider,
  Heading,
  SimpleGrid,
  Stack,
  Tag,
  Text,
  HStack,
} from "@chakra-ui/react";
import PageHero from "../Components/PageHero";

const values = [
  {
    title: "Integrity in sourcing",
    description:
      "Every herb is traceable to origin, sustainably harvested, and third-party tested for potency.",
  },
  {
    title: "Science with soul",
    description:
      "We blend clinical research, data science, and Ayurvedic philosophy to deliver lasting healing.",
  },
  {
    title: "Designing for inclusivity",
    description:
      "Wellness experiences built for diverse bodies, cultures, and lifestyles across the globe.",
  },
];

const timeline = [
  {
    year: "1948",
    milestone:
      "Our founder’s grandfather opens the first Prakritify Ayurvedic clinic in Veyangoda, Sri Lanka.",
  },
  {
    year: "1996",
    milestone:
      "Second-generation practitioners expand into manufacturing classical formulations for hospitals.",
  },
  {
    year: "2018",
    milestone:
      "Prakritify research lab launches in Bengaluru, uniting doctors, data scientists, and herbalists.",
  },
  {
    year: "2024",
    milestone:
      "Digital-first programs bring personalized Ayurveda to 20+ countries with 100k+ members.",
  },
];

const leadership = [
  {
    name: "Rohan Jayaratne",
    role: "Co-founder & CEO",
    bio: "Fifth-generation Ayurvedic entrepreneur passionate about integrative health innovation.",
    avatar: "https://i.pravatar.cc/120?img=64",
  },
  {
    name: "Dr. Ishita Mehra",
    role: "Chief Science Officer",
    bio: "MD Ayurveda & clinical researcher driving evidence-backed formulations.",
    avatar: "https://i.pravatar.cc/120?img=52",
  },
  {
    name: "Ananya Rao",
    role: "Head of Experience",
    bio: "Design leader focused on building empathetic, digital wellness journeys.",
    avatar: "https://i.pravatar.cc/120?img=45",
  },
];

function AboutPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Our mission"
        title="Preserving Ayurvedic mastery while reimagining wellness for modern life."
        description="We exist to make personalized, evidence-backed Ayurveda accessible to every home, weaving ancient rituals into daily routines."
        image="https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80"
      />

      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 16, md: 20 }}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mb={{ base: 12, md: 16 }}>
          {values.map((value) => (
            <Stack
              key={value.title}
              bg="white"
              border="1px solid"
              borderColor="neutral.100"
              rounded="2xl"
              px={8}
              py={10}
              spacing={4}
            >
              <Heading size="md">{value.title}</Heading>
              <Text color="neutral.600">{value.description}</Text>
            </Stack>
          ))}
        </SimpleGrid>

        <Stack spacing={6} mb={{ base: 12, md: 16 }} id="story">
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }}>Legacy timeline</Heading>
          <Stack spacing={8}>
            {timeline.map((item) => (
              <HStack
                key={item.year}
                align="flex-start"
                spacing={8}
                bg="brand.50"
                border="1px solid"
                borderColor="neutral.100"
                rounded="2xl"
                px={8}
                py={6}
              >
                <Tag
                  bg="white"
                  color="brand.700"
                  rounded="full"
                  px={4}
                  py={2}
                  fontWeight="700"
                  fontSize="lg"
                >
                  {item.year}
                </Tag>
                <Text color="neutral.600">{item.milestone}</Text>
              </HStack>
            ))}
          </Stack>
        </Stack>

        <Box>
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }} mb={8}>
            Leadership
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {leadership.map((leader) => (
              <Stack
                key={leader.name}
                bg="white"
                border="1px solid"
                borderColor="neutral.100"
                rounded="2xl"
                px={8}
                py={10}
                spacing={4}
                textAlign="center"
              >
                <Avatar
                  src={leader.avatar}
                  name={leader.name}
                  size="xl"
                  alignSelf="center"
                />
                <Heading size="md">{leader.name}</Heading>
                <Text fontSize="sm" color="neutral.500">
                  {leader.role}
                </Text>
                <Text color="neutral.600">{leader.bio}</Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      <Box bg="brand.50" py={{ base: 16, md: 20 }} id="impact">
        <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "1.9rem", md: "2.4rem" }} mb={6}>
            Impact metrics
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            {[
              { stat: "100k+", label: "Members supported globally" },
              { stat: "4.9/5", label: "Average program satisfaction" },
              { stat: "85%", label: "Renew their next program" },
            ].map((item) => (
              <Stack
                key={item.label}
                bg="white"
                rounded="2xl"
                px={8}
                py={10}
                spacing={3}
                border="1px solid"
                borderColor="neutral.100"
                textAlign={{ base: "left", md: "center" }}
              >
                <Text fontSize="3xl" fontWeight="700" color="deepGreen">
                  {item.stat}
                </Text>
                <Text color="neutral.600">{item.label}</Text>
              </Stack>
            ))}
          </SimpleGrid>
          <Divider borderColor="neutral.200" my={12} />
          <Text color="neutral.600" maxW="720px">
            We partner with global health institutions, research labs, and
            conscious suppliers to ensure every ritual we create is ecosystem
            positive. Our commitment is to community, planet, and the purity of
            traditional wisdom.
          </Text>
        </Box>
      </Box>
    </Box>
  );
}

export default AboutPage;
