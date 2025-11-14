import { extendTheme } from "@chakra-ui/react";

const brandColors = {
  50: "#F5F8F3",
  100: "#E3EEDC",
  200: "#C6DDBB",
  300: "#A8CC99",
  400: "#8BBA7A",
  500: "#6DA95C",
  600: "#4F8442",
  700: "#3C6232",
  800: "#294321",
  900: "#172611",
};

const neutralPalette = {
  50: "#FBFAF8",
  100: "#F1EEEA",
  200: "#DCD4CA",
  300: "#C1B1A0",
  400: "#A98F7B",
  500: "#8F715B",
  600: "#745849",
  700: "#5A4237",
  800: "#3F2D24",
  900: "#221711",
};

const theme = extendTheme({
  fonts: {
    heading: `'Poppins', sans-serif`,
    body: `'Inter', sans-serif`,
  },
  colors: {
    brand: brandColors,
    neutral: neutralPalette,
    accent: {
      500: "#E2AA6F",
      600: "#C38A4C",
      700: "#9F6C32",
    },
    deepGreen: "#263D21",
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "600",
        rounded: "full",
        letterSpacing: "wide",
      },
      variants: {
        solid: (props) => {
          const isAccent = props.colorScheme === "accent";
          const bgColor = isAccent ? "accent.600" : "brand.600";
          const hoverBg = isAccent ? "accent.500" : "brand.500";
          const activeBg = isAccent ? "accent.700" : "brand.700";
          return {
            bg: bgColor,
            color: "white",
            _hover: { bg: hoverBg, transform: "translateY(-1px)" },
            _active: { bg: activeBg },
          };
        },
        outline: (props) => {
          const isWhite = props.colorScheme === "whiteAlpha";
          return {
            borderWidth: "2px",
            borderColor: isWhite ? "whiteAlpha.700" : "brand.600",
            color: isWhite ? "whiteAlpha.900" : "brand.600",
            _hover: {
              bg: isWhite ? "whiteAlpha.200" : "brand.50",
            },
          };
        },
        ghost: (props) => {
          const isWhite = props.colorScheme === "whiteAlpha";
          return {
            color: isWhite ? "whiteAlpha.900" : "brand.700",
            _hover: {
              bg: isWhite ? "whiteAlpha.200" : "brand.50",
            },
          };
        },
      },
      defaultProps: {
        variant: "solid",
      },
    },
    Heading: {
      baseStyle: {
        color: "deepGreen",
      },
    },
    Text: {
      baseStyle: {
        color: "neutral.700",
      },
    },
  },
  styles: {
    global: {
      body: {
        bg: "neutral.50",
        color: "neutral.700",
      },
      "*::selection": {
        background: "accent.600",
        color: "white",
      },
    },
  },
});

export default theme;
