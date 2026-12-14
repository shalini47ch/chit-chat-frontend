import {
  Box,
  Text,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Container,
  Heading,
  SimpleGrid,
  VStack,
  HStack,
  Circle,
} from "@chakra-ui/react";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";
import { useEffect } from "react";
import { useHistory } from "react-router-dom";

const HomePage = () => {
  //here also write a logic if the user is there then useHistory() and push it to the chats page
  
  const history = useHistory();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) {
      history.push("/chat"); // Redirect to '/chat' if user is logged in
    }
  }, [history]);


  return (
    <Box className="auth-page">
      <Container maxW="1180px" h="100%" centerContent>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 8, lg: 16 }} alignItems="center" w="100%" px={{ base: 4, lg: 0 }}>
          <VStack align="start" spacing={5} className="auth-hero">
            <HStack spacing={3}>
              <Circle size="46px" bg="brand.500" color="white" fontWeight="800" fontSize="xl">C</Circle>
              <Heading size="lg" letterSpacing="-0.04em">ChitChat</Heading>
            </HStack>
            <Heading as="h1" size={{ base: "xl", lg: "2xl" }} lineHeight="1.08" maxW="520px" letterSpacing="-0.045em">
              Conversations that feel close, wherever you are.
            </Heading>
            <Text color="#667085" fontSize={{ base: "md", lg: "lg" }} maxW="500px">
              A fast, focused place for private chats and group conversations.
            </Text>
            <HStack spacing={3} className="hero-status">
              <HStack spacing="-2">
                {["#ef8a72", "#7e7ae8", "#55b7a3"].map((color, i) => (
                  <Circle key={color} size="36px" bg={color} border="3px solid white" zIndex={3-i}>
                    <Text color="white" fontSize="xs" fontWeight="700">{["A","M","J"][i]}</Text>
                  </Circle>
                ))}
              </HStack>
              <Text color="#667085" fontSize="sm">Simple. Private. Instant.</Text>
            </HStack>
          </VStack>

          <Box className="auth-card" w="100%" maxW="440px" justifySelf={{ lg: "end" }}>
            <Tabs isFitted variant="unstyled">
              <TabList className="auth-tabs">
                <Tab _selected={{ color: "brand.600", bg: "white", boxShadow: "sm" }}>Log in</Tab>
                <Tab _selected={{ color: "brand.600", bg: "white", boxShadow: "sm" }}>Create account</Tab>
              </TabList>
              <TabPanels>
                <TabPanel px={0} pt={6}><Login /></TabPanel>
                <TabPanel px={0} pt={6}><Signup /></TabPanel>
              </TabPanels>
            </Tabs>
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
};
export default HomePage;
