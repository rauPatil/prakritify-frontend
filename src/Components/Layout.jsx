import {
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
  VStack,
  useDisclosure,
  useMediaQuery,
  Image
} from "@chakra-ui/react";
import { Outlet, NavLink } from "react-router-dom";
import {
  FaBars,
  FaPhoneAlt,
  FaShoppingBag,
  FaUserAlt,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { TbClockHour4 } from "react-icons/tb";
import Footer from "./Footer";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Conditions", to: "/conditions" },
  { label: "Herbal Kits", to: "/products" },
  { label: "Wellness Programs", to: "/wellness" },
  { label: "Research & Stories", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const socialLinks = [
  { icon: <FaInstagram />, label: "Instagram", href: "#" },
  { icon: <FaFacebookF />, label: "Facebook", href: "#" },
];

const activeLinkStyles = {
  color: "brand.600",
  fontWeight: "600",
};

function Layout() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isDesktop] = useMediaQuery("(min-width: 992px)");

  return (
    <Flex minH="100vh" direction="column" bg="neutral.50">
      <Box bg="deepGreen" color="white" py={2}>
        <Flex
          maxW="1200px"
          mx="auto"
          px={{ base: 4, md: 8 }}
          align="center"
          justify="space-between"
          gap={4}
          fontSize={{ base: "xs", md: "sm" }}
        >
          <HStack spacing={4}>
            <HStack spacing={2}>
              <FaPhoneAlt />
              <Text color="whiteAlpha.900">+91 12334 56789</Text>
            </HStack>
            <HStack spacing={2} display={{ base: "none", md: "flex" }}>
              <TbClockHour4 />
              <Text color="whiteAlpha.900">Mon - Sat · 8 AM - 8 PM</Text>
            </HStack>
          </HStack>
          <HStack spacing={4}>
            <HStack spacing={3} display={{ base: "none", md: "flex" }}>
              {socialLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  color="whiteAlpha.800"
                  _hover={{ color: "accent.600" }}
                >
                  {item.icon}
                </Link>
              ))}
            </HStack>
            <Button size="sm" variant="outline" colorScheme="whiteAlpha">
              Track Order
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Box
        as="header"
        bg="white"
        boxShadow="sm"
        position="sticky"
        top="0"
        zIndex="sticky"
      >
        <Flex
          maxW="1200px"
          mx="auto"
          px={{ base: 4, md: 8 }}
          py={4}
          align="center"
          justify="space-between"
        >
          <HStack spacing={2}>
            <Image
              src="/Nature.png"
              alt="Prakritify logo"
              w={{ base: "44px", md: "56px" }}
              objectFit="contain"
            />
            {/* <Box>
              <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="600">
                Prakritify
              </Text>
              <Text fontSize={{ base: "sm", md: "sm" }} fontWeight="300">
                Healthy Naturally
              </Text>
            </Box> */}
          </HStack>

          {isDesktop ? (
            <HStack spacing={6} align="center">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  as={NavLink}
                  to={item.to}
                  fontSize="sm"
                  _hover={{ color: "brand.600" }}
                  style={({ isActive }) =>
                    isActive ? activeLinkStyles : undefined
                  }
                >
                  {item.label}
                </Link>
              ))}
            </HStack>
          ) : (
            <IconButton
              aria-label="Open menu"
              icon={<FaBars />}
              variant="ghost"
              onClick={onOpen}
            />
          )}

          <HStack spacing={3} display={{ base: "none", md: "flex" }}>
            <Button leftIcon={<FaShoppingBag />} size="sm" as={NavLink} to="/products">
              Shop Kits
            </Button>
            <Button
              leftIcon={<FaUserAlt />}
              size="sm"
              variant="ghost"
              as={NavLink}
              to="/login"
            >
              Sign In
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="neutral.50">
          <DrawerCloseButton />
          <DrawerBody mt={10} px={6}>
            <VStack align="start" spacing={6}>
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  as={NavLink}
                  to={item.to}
                  fontSize="lg"
                  fontWeight="500"
                  onClick={onClose}
                  style={({ isActive }) =>
                    isActive ? activeLinkStyles : undefined
                  }
                >
                  {item.label}
                </Link>
              ))}
              <Divider />
              <Stack spacing={3} w="full">
                <Button
                  leftIcon={<FaShoppingBag />}
                  w="full"
                  as={NavLink}
                  to="/products"
                  onClick={onClose}
                >
                  Shop Kits
                </Button>
                <Button
                  leftIcon={<FaUserAlt />}
                  variant="outline"
                  w="full"
                  as={NavLink}
                  to="/login"
                  onClick={onClose}
                >
                  Sign In
                </Button>
              </Stack>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Box as="main" flex="1" mt={{ base: 0, md: 0 }}>
        <Outlet />
      </Box>

      <Footer />
    </Flex>
  );
}

export default Layout;
