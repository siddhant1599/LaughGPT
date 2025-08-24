import { useEffect, useState } from 'react';
import { Box, Button, Flex, Heading, Input, Text, VStack, Image } from '@chakra-ui/react';
import { callLLM } from './api';
import LaughGPTIcon from './assets/icon.png'; // Import the icon
import GeminiLogo from './assets/gemini.svg'; // Import Gemini logo
import DeepseekLogo from './assets/deepseek.svg'; // Import Deepseek logo
import ChatGPTLogo from './assets/chatgpt.png'; // Import ChatGPT logo
import { Footer } from '@components/Footer'; // Import the Footer component
import { Sidebar } from '@components/Sidebar'; // Import the Sidebar component

type ChatMessage = {
  type: 'prompt' | 'response';
  text: string;
};

type LLMChatHistory = {
  chatGPT: ChatMessage[];
  deepseek: ChatMessage[];
  gemini: ChatMessage[];
};

type ChatSession = {
  id: string;
  name: string;
  history: LLMChatHistory;
};

function App() {
  const [prompt, setPrompt] = useState('');
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentChatSessionId, setCurrentChatSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Initialize chat sessions from localStorage or create a new one
  useEffect(() => {
    const storedSessions = localStorage.getItem('chatSessions');
    if (storedSessions) {
      const parsedSessions: ChatSession[] = JSON.parse(storedSessions);
      setChatSessions(parsedSessions);
      if (parsedSessions.length > 0) {
        setCurrentChatSessionId(parsedSessions[0].id);
      }
    } else {
      startNewChat();
    }
  }, []);

  // Save chat sessions to localStorage whenever they change
  useEffect(() => {
    if (chatSessions.length > 0) {
      localStorage.setItem('chatSessions', JSON.stringify(chatSessions));
    }
  }, [chatSessions]);

  const startNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      name: `New Chat ${chatSessions.length + 1}`,
      history: {
        chatGPT: [],
        deepseek: [],
        gemini: [],
      },
    };
    setChatSessions((prevSessions) => [newSession, ...prevSessions]);
    setCurrentChatSessionId(newSession.id);
    setPrompt('');
  };

  const switchChatSession = (id: string) => {
    setCurrentChatSessionId(id);
    setPrompt('');
  };

  const currentSession = chatSessions.find((session) => session.id === currentChatSessionId);

  const handlePromptSubmit = async () => {
    if (!currentSession || !prompt) return;

    setLoading(true);
    const currentPrompt = prompt; // Capture prompt before clearing

    // Update history for the current session by adding the prompt
    const updatedChatSessions = chatSessions.map((session) =>
      session.id === currentChatSessionId
        ? {
            ...session,
            history: {
              chatGPT: [...session.history.chatGPT, { type: 'prompt', text: currentPrompt } as ChatMessage],
              deepseek: [...session.history.deepseek, { type: 'prompt', text: currentPrompt } as ChatMessage],
              gemini: [...session.history.gemini, { type: 'prompt', text: currentPrompt } as ChatMessage],
            },
          }
        : session
    );
    setChatSessions(updatedChatSessions);

    const [chatGPTResult, deepseekResult, geminiResult] = await Promise.all([
      callLLM('chatgpt', prompt),
      callLLM('deepseek', prompt),
      callLLM('gemini', prompt),
    ]);

    // Update history for the current session by adding the responses
    const updatedSessionsWithResponses = updatedChatSessions.map((session) => // Use updatedChatSessions here
      session.id === currentChatSessionId
        ? {
            ...session,
            history: {
              chatGPT: [...session.history.chatGPT, { type: 'response', text: chatGPTResult } as ChatMessage],
              deepseek: [...session.history.deepseek, { type: 'response', text: deepseekResult } as ChatMessage],
              gemini: [...session.history.gemini, { type: 'response', text: geminiResult } as ChatMessage],
            },
          }
        : session
    );
    setChatSessions(updatedSessionsWithResponses);

    setPrompt(''); // Clear the prompt input after submission
    setLoading(false);
  };

  return (
    <Flex direction="column" minH="100vh" bgGradient="linear(to-br, blue.100, purple.100)">
      <Flex direction="row" flexGrow={1}>
        <Sidebar
          chatSessions={chatSessions}
          currentChatSessionId={currentChatSessionId}
          startNewChat={startNewChat}
          switchChatSession={switchChatSession}
        />
        <VStack p={4} gap={4} align="stretch" flexGrow={1} maxW="6xl" mx="auto">
          <Flex justify="center" align="center" mb={8} direction="column">
            <Image src={LaughGPTIcon} alt="LaughGPT Icon" boxSize="80px" mb={4} />
            <Heading as="h1" size="2xl" color="blue.600" textAlign="center" letterSpacing="wide" textShadow="2px 2px 4px rgba(0,0,0,0.2)">
              LaughGPT
            </Heading>
          </Flex>

          <Flex as="form" onSubmit={(e) => { e.preventDefault(); handlePromptSubmit(); }} mb={8} justify="center">
              <Input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask us anything..."
                width={{ base: '80%', md: '60%' }}
                mr={2}
                bg="white"
                color="black"
                borderColor="gray.300"
              />
              <Button onClick={handlePromptSubmit} isLoading={loading} colorScheme="blue" px={8}>
                {loading ? 'Sending...' : 'Make me laugh'}
              </Button>
            </Flex>

            <Flex justify="space-around" wrap="wrap" gap={4}>
              {/* ChatGPT Box */}
              <Box flex={1} m={2} borderWidth="1px" borderRadius="lg" borderColor="blue.500" bg="blue.50" p={4} minW="300px">
                <Flex align="center" mb={4}>
                  <Image src={ChatGPTLogo} alt="ChatGPT Logo" boxSize="24px" mr={2} />
                  <Heading as="h2" size="md">ChatGPT 4</Heading>
                </Flex>
                <VStack align="stretch" gap={2}>
                  {currentSession?.history.chatGPT.map((message, idx) => (
                    <Text
                      key={`chatgpt-${idx}`}
                      color={message.type === 'prompt' ? 'gray.800' : 'gray.700'}
                      fontWeight={message.type === 'prompt' ? 'bold' : 'normal'}
                      bg={message.type === 'prompt' ? 'gray.100' : 'blue.100'}
                      p={2}
                      borderRadius="md"
                    >
                      {message.text}
                    </Text>
                  ))}
                  {loading && <Text fontStyle="italic" color="gray.500">Loading ChatGPT response...</Text>}
                </VStack>
              </Box>

              {/* Deepseek Box */}
              <Box flex={1} m={2} borderWidth="1px" borderRadius="lg" borderColor="blue.500" bg="blue.50" p={4} minW="300px">
                <Flex align="center" mb={4}>
                  <Image src={DeepseekLogo} alt="Deepseek Logo" boxSize="24px" mr={2} />
                  <Heading as="h2" size="md">Deepseek R1</Heading>
                </Flex>
                <VStack align="stretch" gap={2}>
                  {currentSession?.history.deepseek.map((message, idx) => (
                    <Text
                      key={`deepseek-${idx}`}
                      color={message.type === 'prompt' ? 'gray.800' : 'gray.700'}
                      fontWeight={message.type === 'prompt' ? 'bold' : 'normal'}
                      bg={message.type === 'prompt' ? 'gray.100' : 'blue.100'}
                      p={2}
                      borderRadius="md"
                    >
                      {message.text}
                    </Text>
                  ))}
                  {loading && <Text fontStyle="italic" color="gray.500">Loading Deepseek response...</Text>}
                </VStack>
              </Box>

              {/* Gemini Box */}
              <Box flex={1} m={2} borderWidth="1px" borderRadius="lg" borderColor="blue.500" bg="blue.50" p={4} minW="300px">
                <Flex align="center" mb={4}>
                  <Image src={GeminiLogo} alt="Gemini Logo" boxSize="24px" mr={2} />
                  <Heading as="h2" size="md">Gemini 2.5</Heading>
                </Flex>
                <VStack align="stretch" gap={2}>
                  {currentSession?.history.gemini.map((message, idx) => (
                    <Text
                      key={`gemini-${idx}`}
                      color={message.type === 'prompt' ? 'gray.800' : 'gray.700'}
                      fontWeight={message.type === 'prompt' ? 'bold' : 'normal'}
                      bg={message.type === 'prompt' ? 'gray.100' : 'blue.100'}
                      p={2}
                      borderRadius="md"
                    >
                      {message.text}
                    </Text>
                  ))}
                  {loading && <Text fontStyle="italic" color="gray.500">Loading Gemini response...</Text>}
                </VStack>
              </Box>
            </Flex>
        </VStack>
      </Flex>
      <Footer />
    </Flex>
  );
}

export default App;
