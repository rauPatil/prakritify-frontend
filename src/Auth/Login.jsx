import React, { useState } from "react";
import {
  Flex,
  Box,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Link,
  Button,
  Heading,
  Text,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  FormErrorMessage,
  Toast,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { EmailIcon, LockIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import axios from "axios";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const toast = useToast();

  const schema = yup.object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:8000/api/v1/user/login",
        {
          email: data.email,
          password: data.password,
        }
      );

      console.log("Login success:", response.data);
      toast({
        title: "Welcome Back!",
        description: "🌿 Wishing you wellness and vitality!",
        status: "success",
        duration: 5000,
        isClosable: true,
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        setError(err.response.data.message || "Login failed");
      } else {
        setError("Login failed. Please try again.");
      }
    }
  };

  return (
    <Box
      border="1px solid #D1D1D1"
      m="100px auto"
      minH="550px"
      maxW="420px"
      borderRadius="20px"
      p={12}
      w={{ base: "93%" }}
    >
      <Heading textAlign="center" fontSize={{ base: "xl", md: "2xl" }}>
        Welcome Back
      </Heading>
      <Stack spacing={8} textAlign="center" mt={12}>
        {/* Email Input */}
        <FormControl isInvalid={errors.email}>
          <FormLabel>Email Address</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <EmailIcon color="green.400" />
            </InputLeftElement>
            <Input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
            />
          </InputGroup>
          <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
        </FormControl>

        {/* Password Input */}
        <FormControl isInvalid={errors.password}>
          <FormLabel>Password</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <LockIcon color="green.400" />
            </InputLeftElement>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password")}
            />
            <InputRightElement>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <ViewOffIcon /> : <ViewIcon />}
              </Button>
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
        </FormControl>

        {/* Show API error */}
        {error && <Text color="red.500">{error}</Text>}

        {/* Login button */}
        <Button
          bg={"#1E7E1C"}
          color={"white"}
          _hover={{ bg: "#176716" }}
          onClick={handleSubmit(onSubmit)}
          isLoading={isSubmitting}
        >
          Sign in
        </Button>

        <Text>
          Don’t have an account?{" "}
          <Link color="#1E7E1C" href="/register">
            Signup
          </Link>
        </Text>
      </Stack>
    </Box>
  );
}

export default Login;
