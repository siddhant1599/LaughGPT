import { Box, Flex, Text, Heading, Link as ChakraLink, Image } from "@chakra-ui/react";
import LaughGPTIcon from '../assets/icon.png'; // Import the icon

export const Footer = () => {
  return (
    <Flex
      bg="blue.50"
      mx="auto"
      w="full"
      flexDir="column"
      align="center"
      justify="center"
      rounded="xl"
      borderWidth="1px"
      p={4} // Reduced padding
    >
      <Flex align="center" gap={2}>
        <Flex flexDir="column" align="center">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            boxSize="6" // Reduced box size
            rounded="xl"
            bgGradient="linear(to-tr, blue.500, pink.500)"
            boxShadow="md"
          >
            <Image src={LaughGPTIcon} alt="LaughGPT Icon" boxSize="4" color="white" /> {/* Reduced icon size */}
          </Box>
          <Heading as="h1" mt={2} size="sm" fontWeight="semibold"> {/* Reduced margin-top and size */}
            LaughGPT
          </Heading>
          <Text fontSize="xs" color="gray.500"> {/* Reduced font size */}
            Copyright &copy; {new Date().getFullYear()}
          </Text>
        </Flex>
      </Flex>

      <Flex mt={3} flexWrap="wrap" align="center" justify="center" gap={3} fontSize="xs"> {/* Reduced margin-top, gap and font size */}
        <ChakraLink
          href="#"
          color="gray.600"
          _hover={{ color: "blue.500" }}
          transition="colors 0.2s"
        >
          About Us
        </ChakraLink>
        <Text color="gray.400">•</Text>
        <ChakraLink
          href="#"
          color="gray.600"
          _hover={{ color: "blue.500" }}
          transition="colors 0.2s"
        >
          Contact
        </ChakraLink>
        <Text color="gray.400">•</Text>
        <Text color="gray.400">•</Text>
        <ChakraLink
          href="#"
          color="gray.600"
          _hover={{ color: "blue.500" }}
          transition="colors 0.2s"
        >
          Terms
        </ChakraLink>
        <Text color="gray.400">•</Text>
        <ChakraLink
          href="#"
          color="gray.600"
          _hover={{ color: "blue.500" }}
          transition="colors 0.2s"
        >
          Refund Policy
        </ChakraLink>
      </Flex>
    </Flex>
  );
};
