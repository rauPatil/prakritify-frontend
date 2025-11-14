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
  Toast
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { EmailIcon, LockIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import axios from "axios"

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  // personal details
  const schema = yup.object({
    fullname : yup.string().required("Name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
    phoneNumber: yup
      .string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
  });

  const toast = useToast()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setError("");
    try {
      const response = await axios.post("http://localhost:8000/api/v1/user/register", data);
      toast({
        title: "Welcome!",
        description: "🌿 Wishing you wellness and vitality!",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };
  return (
    <Box
      border="1px solid #D1D1D1"
      m="100px auto"
      minH="550px"
      w={{ base: "93%", md: "30%" }}
      borderRadius="20px"
      p={12}
    >
      <Heading textAlign="center" fontSize="2xl">
        Create Account
      </Heading>
      <Stack spacing={4} textAlign="center" mt={12}>
        <FormControl id="name" isInvalid={errors.fullname}>
          <FormLabel>Name</FormLabel>
          <Input type="name" name="fullname" 
          {...register("fullname")}/>
          <FormErrorMessage>{errors.fullname?.message}</FormErrorMessage>
        </FormControl>
        <FormControl id="email" isInvalid={errors.email}>
          <FormLabel>Email address</FormLabel>
          <Input type="email" name="email" 
          {...register("email")}/>
          <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
        </FormControl>
        {/* Email Input */}
        <FormControl id="tel" isInvalid={errors.phoneNumber}>
          <FormLabel>Phone Number</FormLabel>
          <Input type="number" name="phoneNumber" 
          {...register("phoneNumber")}/>
          <FormErrorMessage>{errors.phoneNumber?.message}</FormErrorMessage>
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
                // aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <ViewOffIcon /> : <ViewIcon />}
              </Button>
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
        </FormControl>

        {/* Login button */}
        <Button
          bg={"#1E7E1C"} // button background color
          color={"white"} // text color
          _hover={{
            bg: "#176716", // hover color
          }}
          onClick={handleSubmit(onSubmit)}
        >
          Sign up
        </Button>

        <Text>
          Already have a account?{" "}
          <Link color="#1E7E1C" href="/login">
            login
          </Link>
        </Text>
      </Stack>
    </Box>
  );
}

export default Register;
