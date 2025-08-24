import { Button, Flex, Box, Heading, Link as ChakraLink, Icon } from "@chakra-ui/react";
import { ArrowUpRight, ChatCircle } from "phosphor-react"; // Correct import for phosphor-react
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <Flex
      position="fixed"
      top={scrolled ? "3" : "4"}
      left="50%"
      zIndex="40"
      w="full"
      transform="translateX(-50%)"
      px={4}
      transition="all 0.5s ease-in-out"
      maxW={scrolled ? "4xl" : "5xl"}
      pt={scrolled ? "0" : "4"}
      direction="column"
    >
      <Flex
        mx="auto"
        w="full"
        align="center"
        justify="space-between"
        rounded="2xl"
        p={2}
        transition="all 0.5s ease-in-out"
        bg={scrolled ? "blue.50" : "transparent"} // Using a light blue for scrolled background
        backdropFilter={scrolled ? "blur(8px)" : "none"}
      >
        <Flex align="center" gap={2}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            boxSize="8"
            rounded="xl"
            bgGradient="linear(to-tr, blue.500, pink.500)"
            boxShadow="md"
          >
            <Icon as={ChatCircle} weight="bold" boxSize="5" color="white" />
          </Box>
          <Heading as="h1" size="md" fontWeight="semibold">
            1AI
          </Heading>
        </Flex>
        <Flex align="center" gap={5} fontWeight="semibold">
          <ChakraLink href="#">Pricing</ChakraLink>
          <ChakraLink href="#">Testimonials</ChakraLink>
          <Button rounded="xl" colorScheme="blue" as="a" href="#">
            Chat with T3 <Icon as={ArrowUpRight} weight="bold" ml={1} />
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}
