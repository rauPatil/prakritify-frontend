import {
  Box,
  Button,
  Heading,
  HStack,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  image,
}) {
  const renderAction = (action, defaultProps) => {
    if (!action) return null;
    const { label, ...buttonProps } = action;
    return (
      <Button size="lg" {...defaultProps} {...buttonProps}>
        {label}
      </Button>
    );
  };

  return (
    <Box bg="white" py={{ base: 16, md: 20 }}>
      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }}>
        <SimpleGrid
          columns={{ base: 1, md: image ? 2 : 1 }}
          spacing={{ base: 12, md: 16 }}
          alignItems="center"
        >
          <Stack spacing={6} maxW="640px">
            {eyebrow && (
              <Text
                textTransform="uppercase"
                fontSize="sm"
                letterSpacing="widest"
                color="brand.700"
              >
                {eyebrow}
              </Text>
            )}
            <Heading fontSize={{ base: "2.4rem", md: "3rem" }}>
              {title}
            </Heading>
            {description && (
              <Text fontSize={{ base: "md", md: "lg" }} color="neutral.600">
                {description}
              </Text>
            )}
            {(primaryAction || secondaryAction) && (
              <HStack spacing={4} flexWrap="wrap">
                {renderAction(primaryAction, {
                  colorScheme: primaryAction?.colorScheme || "brand",
                })}
                {renderAction(secondaryAction, {
                  variant: "outline",
                  colorScheme: secondaryAction?.colorScheme || "brand",
                })}
              </HStack>
            )}
          </Stack>
          {image && (
            <Box>
              <Image
                src={image}
                alt={title}
                rounded="3xl"
                w="full"
                objectFit="cover"
                boxShadow="2xl"
              />
            </Box>
          )}
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default PageHero;
