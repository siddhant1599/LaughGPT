import { Box, Button, Flex, VStack, Text, Heading, useBreakpointValue, Icon } from "@chakra-ui/react";
import { ChatCircle } from "phosphor-react";

interface SidebarProps {
  chatSessions: { id: string; name: string }[];
  currentChatSessionId: string | null;
  startNewChat: () => void;
  switchChatSession: (id: string) => void;
}

export const Sidebar = ({ chatSessions, currentChatSessionId, startNewChat, switchChatSession }: SidebarProps) => {
  const sidebarWidth = useBreakpointValue({ base: "full", md: "250px" });

  return (
    <Flex
      direction="column"
      w={sidebarWidth}
      bg="gray.800"
      color="white"
      p={4}
      borderRightWidth={{ base: "0", md: "1px" }}
      borderColor="gray.700"
      position={{ base: "relative", md: "sticky" }}
      top={{ base: "0", md: "0" }}
      h={{ base: "auto", md: "100vh" }}
      overflowY="auto"
      alignItems="flex-start"
      flexShrink={0}
    >
      <Button onClick={startNewChat} colorScheme="blue" mb={4} w="full">
        New Chat
      </Button>

      <VStack align="stretch" spacing={2} w="full">
        {chatSessions.map((session) => (
          <Button
            key={session.id}
            onClick={() => switchChatSession(session.id)}
            variant={session.id === currentChatSessionId ? "solid" : "ghost"}
            colorScheme={session.id === currentChatSessionId ? "blue" : "gray"}
            justifyContent="flex-start"
            w="full"
          >
            <Icon as={ChatCircle} mr={2} />
            <Text isTruncated>{session.name}</Text>
          </Button>
        ))}
      </VStack>
    </Flex>
  );
};
