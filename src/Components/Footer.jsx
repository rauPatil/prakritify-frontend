import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Input,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const footerLinks = [
  {
    title: "Company",
    items: [
      { label: "About", to: "/about" },
      { label: "Our Story", to: "/about#story" },
      { label: "Impact", to: "/about#impact" },
      { label: "Research & Stories", to: "/blog" },
    ],
  },
  {
    title: "Customer Care",
    items: [
      { label: "Conditions", to: "/conditions" },
      { label: "Herbal Kits", to: "/products" },
      { label: "Wellness Programs", to: "/wellness" },
      { label: "Contact Support", to: "/contact" },
      { label: "FAQ", to: "/contact#faq" },
    ],
  },
];

const socials = [
  { icon: <FaInstagram />, label: "Instagram", href: "#" },
  { icon: <FaFacebookF />, label: "Facebook", href: "#" },
  { icon: <FaYoutube />, label: "YouTube", href: "#" },
];

function Footer() {
  return (
    <Box as="footer" bg="deepGreen" color="white" mt={20} pt={16}>
      <Flex
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        direction="column"
        gap={12}
      >
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={12}>
          <Box>
            <Flex align="center" gap={3} mb={6}>
              <Box
                bg="brand.500"
                color="white"
                rounded="full"
                px={3}
                py={1}
                fontWeight="700"
                letterSpacing="widest"
                fontSize="sm"
              >
                PR
              </Box>
              <Heading size="md" color="white">
                Prakritify Ayurveda
              </Heading>
            </Flex>
            <Text color="whiteAlpha.800" mb={4}>
              Elevating ancient Ayurvedic wisdom with modern research to craft
              high-efficacy herbal solutions tailored for today&apos;s lifestyles.
            </Text>
            <Flex gap={3}>
              {socials.map((social) => (
                <Button
                  key={social.label}
                  as="a"
                  href={social.href}
                  aria-label={social.label}
                  size="sm"
                  rounded="full"
                  variant="ghost"
                  color="whiteAlpha.900"
                  _hover={{ bg: "whiteAlpha.200" }}
                >
                  {social.icon}
                </Button>
              ))}
            </Flex>
          </Box>

          {footerLinks.map((section) => (
            <Box key={section.title}>
              <Heading size="sm" textTransform="uppercase" mb={4} color="white">
                {section.title}
              </Heading>
              <Stack spacing={3}>
                {section.items.map((item) => (
                  <Link
                    key={item.label}
                    as={NavLink}
                    to={item.to}
                    color="whiteAlpha.800"
                    _hover={{ color: "accent.500" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </Stack>
            </Box>
          ))}

          <Box>
            <Heading size="sm" textTransform="uppercase" mb={4} color="white">
              Stay in the know
            </Heading>
            <Text color="whiteAlpha.800" mb={6}>
              Ayurvedic wellness tips, seasonal rituals, and limited product
              drops, delivered weekly.
            </Text>
            <Stack direction={{ base: "column", md: "column" }} spacing={4}>
              <Input
                placeholder="Enter your email"
                bg="white"
                color="neutral.700"
                _placeholder={{ color: "neutral.400" }}
                focusBorderColor="accent.500"
              />
              <Button bg="accent.600" _hover={{ bg: "accent.500" }}>
                Subscribe
              </Button>
            </Stack>
          </Box>
        </SimpleGrid>

        <Divider borderColor="whiteAlpha.200" />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          gap={4}
          pb={8}
          fontSize="sm"
          color="whiteAlpha.700"
        >
          <Text>© {new Date().getFullYear()} Prakritify Ayurveda. All rights reserved.</Text>
          <Stack direction={{ base: "column", md: "row" }} spacing={4}>
            <Link as={NavLink} to="/contact#privacy" _hover={{ color: "accent.500" }}>
              Privacy Policy
            </Link>
            <Link as={NavLink} to="/contact#terms" _hover={{ color: "accent.500" }}>
              Terms of Service
            </Link>
            <Link as={NavLink} to="/contact#faq" _hover={{ color: "accent.500" }}>
              FAQ
            </Link>
          </Stack>
        </Flex>
      </Flex>
    </Box>
  );
}

export default Footer;
