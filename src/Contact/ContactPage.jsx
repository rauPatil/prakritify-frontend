import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Heading,
  Input,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  HStack,
  Icon,
  Link,
} from "@chakra-ui/react";
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import PageHero from "../Components/PageHero";

const supportChannels = [
  {
    title: "Customer Care",
    description: "Monday to Saturday · 8 AM – 8 PM IST",
    contact: "+91 12334 56789",
    icon: FaPhoneAlt,
  },
  {
    title: "Email",
    description: "We reply within 12 working hours",
    contact: "care@prakritify.com",
    icon: FaEnvelope,
  },
  {
    title: "WhatsApp Care",
    description: "Get realtime updates & care guidance",
    contact: "+91 98765 43210",
    icon: FaWhatsapp,
  },
];

const faqs = [
  {
    question: "What is the shipping timeline?",
    answer:
      "Orders ship within 24 hours and are delivered in 2-5 business days across India. International orders take 7-10 days.",
    id: "shipping",
  },
  {
    question: "What is your return policy?",
    answer:
      "Unopened products can be returned or exchanged within 14 days. Books and digital program services are non-refundable.",
    id: "returns",
  },
  {
    question: "Do you offer privacy and data protection?",
    answer:
      "Absolutely—we are HIPAA and GDPR compliant. Your health records are encrypted and accessible only to your care team.",
    id: "privacy",
  },
];

function ContactPage() {
  return (
    <Box>
      <PageHero
        eyebrow="Let’s connect"
        title="We’re here to guide your wellness journey."
        description="Our care team can help you choose programs, understand labs, or design rituals tailored to your needs."
      />

      <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }} pb={{ base: 16, md: 20 }}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} mb={{ base: 12, md: 16 }}>
          {supportChannels.map((channel) => (
            <Card key={channel.title} rounded="2xl" boxShadow="lg">
              <CardHeader>
                <HStack spacing={4}>
                  <Icon as={channel.icon} boxSize={6} color="accent.600" />
                  <Heading size="md">{channel.title}</Heading>
                </HStack>
              </CardHeader>
              <CardBody pt={0}>
                <Text color="neutral.600" mb={3}>
                  {channel.description}
                </Text>
                <Text fontWeight="600">{channel.contact}</Text>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
          <Stack spacing={6}>
            <Heading size="lg">Write to us</Heading>
            <Text color="neutral.600">
              Share your health goals or questions and our Ayurvedic advisor will
              respond with tailored guidance within one business day.
            </Text>
            <Stack spacing={4}>
              <Input placeholder="Full name" />
              <Input placeholder="Email address" type="email" />
              <Input placeholder="Phone number" />
              <Textarea placeholder="Tell us about your goals" rows={5} />
              <Button colorScheme="accent">Submit</Button>
            </Stack>
          </Stack>
          <Stack spacing={6}>
            <Heading size="lg">Visit our experience studio</Heading>
            <Text color="neutral.600">
              Prakritify House, 48 Residency Road, Bengaluru · Open Mon-Sun 9 AM – 8 PM.
            </Text>
            <Box bg="brand.50" p={6} rounded="2xl" border="1px solid" borderColor="neutral.100">
              <Text fontWeight="600" mb={2}>
                Services available
              </Text>
              <Text color="neutral.600">
                Personal wellness planning, skin & pulse diagnostics, custom blend bar, and
                weekly workshops.
              </Text>
            </Box>
            <Link href="#" color="brand.700" fontWeight="600">
              Schedule in-person visit →
            </Link>
          </Stack>
        </SimpleGrid>

        <Divider borderColor="neutral.200" my={{ base: 12, md: 16 }} />

        <Stack spacing={6} id="faq">
          <Heading size="lg">FAQs</Heading>
          <Stack spacing={6}>
            {faqs.map((faq) => (
              <Box key={faq.question} id={faq.id}>
                <Text fontWeight="600" fontSize="lg" mb={2}>
                  {faq.question}
                </Text>
                <Text color="neutral.600">{faq.answer}</Text>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

export default ContactPage;
