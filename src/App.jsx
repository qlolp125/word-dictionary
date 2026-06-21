import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ChakraProvider, Box, Flex, Heading } from "@chakra-ui/react";
import Home from "./pages/Home";
import AddWord from "./pages/AddWord";

function App() {
  return (
    <ChakraProvider>
      <BrowserRouter>
        <Box p={5} maxW="600px" mx="auto">
          {/* 상단 네비게이션 바 */}
          <Flex as="nav" justify="space-between" align="center" mb={10} p={4} bg="gray.100" borderRadius="md">
            <Heading size="md">
              <Link to="/">📚 나의 단어장</Link>
            </Heading>
            <Link to="/add" style={{ fontWeight: "bold", color: "#3182ce" }}>+ 단어 추가</Link>
          </Flex>

          {/* 페이지 경로 설정 */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddWord />} />
          </Routes>
        </Box>
      </BrowserRouter>
    </ChakraProvider>
  );
}

export default App;