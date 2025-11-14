import React, { useState , useEffect } from "react";
import {
  Box,
  Flex,
  Heading,
  HStack,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Link,
  Button,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  FormErrorMessage,
} from "@chakra-ui/react";
import { EmailIcon, LockIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";

function Profile() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
  return (
    <Box p={12}>
      <Box textAlign="center">
        <Heading fontSize="2xl">User Profile</Heading>
      </Box>
      <VStack w="30%" mt={12} gap={12}>
        <FormControl>
          <FormLabel>Name </FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none"></InputLeftElement>
            <Input type="name" placeholder="Enter your name" />
          </InputGroup>
          <FormErrorMessage></FormErrorMessage>
        </FormControl>
        <FormControl>
          <FormLabel>Email Address</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none"></InputLeftElement>
            <Input type="email" placeholder="Enter your email" />
          </InputGroup>
          <FormErrorMessage></FormErrorMessage>
        </FormControl>
        <FormControl>
          <FormLabel>Phone Number</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none"></InputLeftElement>
            <Input type="tel" placeholder="Enter your phone number" />
          </InputGroup>
          <FormErrorMessage></FormErrorMessage>
        </FormControl>
        <FormControl>
          <FormLabel>Password</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
            </InputLeftElement>
            <Input type="password" placeholder="Enter your password" />
            <InputRightElement>
              <Button variant="ghost" size="sm" aria-label="password"></Button>
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage></FormErrorMessage>
        </FormControl>
        <Button bg="#1E7E1C" color="white" w="100%">Update</Button>
      </VStack>

    </Box>
  );
}

export default Profile;
