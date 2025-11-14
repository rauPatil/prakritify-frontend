import {
  Box,
  Heading,
  Text,
  Image,
  SimpleGrid,
  Stack,
  HStack,
  Icon,
  Tag,
} from "@chakra-ui/react";
import { IoCheckbox } from "react-icons/io5";

const ourStoryContent = [
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img1_mb0him.png",
    title: "Health by Nature",
    description:
      "We believe in harnessing the natural power of herbs to promote fitness and healing. Herbs are incredibly potent, and the human body possesses remarkable self-healing abilities. Our formulations are thoughtfully designed to naturally activate and enhance the body’s innate healing capabilities, supporting holistic wellness and balanced health.",
  },
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img2_z4xsj2.png",
    title: "Innovation at the Forefront",
    description:
      "Innovation is a daily commitment. Our research team brings outstanding academic and clinical backgrounds in herbal pharmacology, clinical validation, and scientific formulation. We stay current with global breakthroughs across Ayurveda, herbal science, nutraceuticals, advanced extraction, phytochemical profiling, nanotechnology, and modern wellness solutions—engineering evidence-backed, high-efficacy products that honour tradition while embracing discovery.",
  },
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img4_tf4hhi.png",
    title: "Ingredientz: Best-in-Class Sourcing",
    description:
      "At the heart of every formulation lies an uncompromising commitment to ingredient integrity. We partner with trusted, certified suppliers to guarantee purity and transparency.",
    points: [
      "Top Quality: Species identification, heavy metal screening, and microbial analysis ensure potent, safe botanicals in every batch.",
      "Certified & Traceable: Good Agricultural and Collection Practices (GACP) certified sources with full batch traceability.",
      "Sustainably & Ethically Sourced: Eco-conscious cultivation that protects biodiversity and supports grower communities.",
      "Globally Compliant: Adherence to Indian and international pharmacopoeias and FSSAI nutraceutical regulations.",
    ],
  },
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img3_al1uat.png",
    title: "Scientific Approach",
    description:
      "Our multidisciplinary R&D team blends classical Ayurvedic texts with modern analytical science to design holistic, evidence-backed formulations.",
    points: [
      "Integrative Methodology: Classical research meets lab validation, clinical evaluation, and advanced analytical tools.",
      "Evidence-Driven Innovation: Research protocols rooted in observation, inference, literature, and global scientific standards.",
      "Personalized Focus: Every formulation considers prakriti, mind-body balance, and environmental context.",
      "Quality & Transparency: Stringent quality controls, bioactivity testing, and compliance from source to finished product.",
      "Continuous Learning: Ongoing scholarly review, clinical collaborations, and transparent knowledge sharing.",
    ],
  },
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img5_u4j081.png",
    title: "Top Notch Production Facilities",
    description:
      "Our GMP-certified facilities follow stringent national and international quality protocols to preserve potency and safety in every step.",
    points: [
      "World-Class Standards: Compliance with FSSAI, Indian Pharmacopoeia, ISO, WHO-GMP, and other global benchmarks.",
      "Stringent Quality Controls: Multi-stage checks from raw intake to packaging with advanced analytical testing.",
      "Advanced Technology: Modern extraction, processing, and packaging that protect phytochemical integrity.",
      "Full Traceability: Detailed documentation links every batch to its origin and process.",
      "Sustainability & Safety: Environmental responsibility and workplace safety are embedded into every operation.",
    ],
  },
  {
    img: "https://res.cloudinary.com/dlsv90kui/image/upload/v1755712329/img6_qa9zer.png",
    title: "Software & AI: Driving Innovation in Ayurveda and Nutraceuticals",
    description:
      "Cutting-edge software and AI streamline our operations, elevate quality, and accelerate product innovation across every touchpoint of Ayurveda and nutraceutical science.",
    points: [
      "Consumer Insights: Data analytics decode wellness needs for more precise product development.",
      "Practitioner Platforms: Custom software simplifies clinical workflows and enhances patient care.",
      "Wearable & Diagnostic Integrations: Collaborations with pioneering startups bring advanced monitoring into personalized Ayurveda.",
      "Smart Manufacturing: Data-driven systems safeguard consistency, safety, and rapid iteration, bringing the next frontier of nutra-science to life.",
    ],
  },
];

function OurStory() {
  return (
    <Box bg="white" py={{ base: 16, md: 20 }}>
      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
        <Stack spacing={4} textAlign="center" mb={14}>
          <Tag
            alignSelf="center"
            bg="brand.50"
            color="brand.700"
            px={4}
            py={2}
            rounded="full"
            textTransform="uppercase"
            letterSpacing="widest"
            fontSize="sm"
          >
            Our Story
          </Tag>
          <Heading fontSize={{ base: "2.2rem", md: "2.8rem" }} textAlign="center">
            Stay fit. Avoid disease. Treat the root, not just the symptoms.
          </Heading>
          <Text maxW="720px" mx="auto" color="neutral.600">
            We are passionate about innovating Ayurveda by blending its ancient wisdom with modern nutraceutical science.
            Our goal is to help people stay fit and prevent illness, while uncovering and addressing the root causes for
            those already unwell. This holistic, scientific approach empowers the body’s natural balance and delivers lasting wellness.
          </Text>
        </Stack>

        <Stack spacing={16}>
          {ourStoryContent.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <SimpleGrid
                key={item.title}
                columns={{ base: 1, md: 2 }}
                spacing={12}
                alignItems="center"
              >
                <Box order={{ base: 1, md: isEven ? 1 : 2 }}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    rounded="3xl"
                    w="full"
                    objectFit="cover"
                    boxShadow="2xl"
                  />
                </Box>
                <Stack
                  spacing={5}
                  order={{ base: 2, md: isEven ? 2 : 1 }}
                  bg="neutral.50"
                  px={{ base: 6, md: 8 }}
                  py={{ base: 8, md: 10 }}
                  rounded="3xl"
                  border="1px solid"
                  borderColor="neutral.100"
                  boxShadow="lg"
                >
                  <Heading size="lg">{item.title}</Heading>
                  <Text color="neutral.600">{item.description}</Text>
                  {item.points && item.points.length > 0 && (
                    <Stack spacing={3}>
                      {item.points.map((point) => (
                        <HStack key={point} align="center" spacing={3}>
                          <Icon as={IoCheckbox} color="accent.600" boxSize={5} />
                          <Text color="neutral.700">{point}</Text>
                        </HStack>
                      ))}
                    </Stack>
                  )}
                </Stack>
              </SimpleGrid>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}

export default OurStory;
