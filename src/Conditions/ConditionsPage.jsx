import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import PageHero from "../Components/PageHero";
import { NavLink } from "react-router-dom";

const conditions = [
  {
    name: "Diabetes Reversal",
    summary:
      "Stabilise fasting and post-prandial sugars, revive pancreatic health, and reduce dependency on medication through targeted herbal stacks and lifestyle rewiring.",
    highlights: [
      "Guduchi · Vijaysar · Berberine complex",
      "Metabolic habit coaching & CGM integration",
      "Clinical markers: HbA1c, fasting insulin, HOMA-IR",
    ],
  },
  {
    name: "PCOS & Hormonal Balance",
    summary:
      "Restore ovulatory cycles, manage insulin resistance, and calm inflammation with hormone-responsive botanicals and cycle-synced nutrition.",
    highlights: [
      "Shatavari · Myo-inositol · Nirgundi blend",
      "Cycle tracking, stress modulation, gut reset",
      "Clinical markers: AMH, LH/FSH, fasting insulin",
    ],
  },
  {
    name: "Liver Regeneration",
    summary:
      "Detoxify and rejuvenate the liver matrix, improve bile flow, and balance enzymes to prevent fatty liver progression.",
    highlights: [
      "Kalmegh · Bhumyamalaki · Dandelion complex",
      "Correct circadian eating & herbal bitters",
      "Clinical markers: SGPT/SGOT, GGT, lipid profile",
    ],
  },
  {
    name: "Hypertension Support",
    summary:
      "Normalise blood pressure, support vascular elasticity, and reduce sympathetic overdrive using cardio-protective herbs and breath protocols.",
    highlights: [
      "Sarpagandha · Arjuna · Jatamansi synergy",
      "Nerve-calming pranayama + sleep programmes",
      "Clinical markers: 24hr BP, HRV, lipid panel",
    ],
  },
  {
    name: "Heart Health Optimisation",
    summary:
      "Build cardiac resilience, optimise cholesterol ratios, and improve circulation with antioxidant-rich formulations.",
    highlights: [
      "Arjuna bark · CoQ10 · Guggul antioxidants",
      "Cardio-nutrition plans + functional training",
      "Clinical markers: LDL particle size, ApoB, hsCRP",
    ],
  },
  {
    name: "Lipid Balance",
    summary:
      "Lower triglycerides, balance LDL/HDL, and protect arterial walls through Ayurvedic lipid modulation and metabolic conditioning.",
    highlights: [
      "Guggul · Triphala · Omega phytonutrients",
      "Detoxifying rituals + movement sequencing",
      "Clinical markers: triglycerides, LDL/HDL ratio",
    ],
  },
];

const careModel = [
  {
    title: "Detect & Decode",
    description:
      "Comprehensive intake, biomarker analysis, and prakriti assessment to understand root drivers of every condition.",
  },
  {
    title: "Design Protocol",
    description:
      "Personalised herbal formulations, therapeutic nutrition, and habit loops mapped to your medical history and lifestyle.",
  },
  {
    title: "Deliver & Monitor",
    description:
      "Weekly follow-ups, digital habit tracking, and iterative adjustments anchored in lab markers and symptom relief.",
  },
  {
    title: "Defend & Sustain",
    description:
      "Maintenance rituals, relapse prevention strategies, and community workshops to keep you thriving long term.",
  },
];

function ConditionsPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Conditions we treat"
        title="Herbal disease-care protocols engineered for measurable remission."
        description="Each programme combines targeted phytochemistry, medical coaching, and lifestyle design to restore balance across chronic metabolic, hormonal, hepatic, and cardiovascular disorders."
        primaryAction={{
          label: "View Herbal Kits",
          as: NavLink,
          to: "/products",
        }}
        secondaryAction={{
          label: "Book Condition Consult",
          as: NavLink,
          to: "/wellness",
        }}
      />

      <Box bg="neutral.50" py={{ base: 16, md: 20 }}>
        <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "2rem", md: "2.4rem" }} mb={10}>
            Targeted disease programmes
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
            {conditions.map((condition) => (
              <Card key={condition.name} rounded="2xl" boxShadow="lg">
                <CardHeader pb={2}>
                  <Heading size="md">{condition.name}</Heading>
                </CardHeader>
                <CardBody pt={0}>
                  <Stack spacing={5}>
                    <Text color="neutral.600">{condition.summary}</Text>
                    <Stack spacing={3}>
                      {condition.highlights.map((highlight) => (
                        <Badge
                          key={highlight}
                          colorScheme="green"
                          bg="brand.50"
                          color="brand.700"
                          rounded="full"
                          px={3}
                          py={2}
                          fontWeight="500"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </Stack>
                    <Button alignSelf="flex-start" colorScheme="accent">
                      Explore protocol
                    </Button>
                  </Stack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      <Box py={{ base: 16, md: 20 }}>
        <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }}>
          <Heading fontSize={{ base: "2rem", md: "2.4rem" }} mb={10}>
            Our disease-care model
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
            {careModel.map((stage) => (
              <Stack
                key={stage.title}
                bg="white"
                border="1px solid"
                borderColor="neutral.100"
                rounded="2xl"
                px={6}
                py={8}
                spacing={4}
                boxShadow="md"
              >
                <Heading size="md">{stage.title}</Heading>
                <Text color="neutral.600">{stage.description}</Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Box>
      </Box>
    </Box>
  );
}

export default ConditionsPage;
