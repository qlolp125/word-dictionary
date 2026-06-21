// AI 활용 출처: ChatGPT 및 공식 문서를 참고하여 작성한 단어 목록 및 검색 페이지입니다.
import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { Box, Input, VStack, Text, Button, Flex, Heading } from "@chakra-ui/react";

function Home() {
  const [words, setWords] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Firebase에서 데이터 가져오기 (async/await 활용)
  const fetchWords = async () => {
    const querySnapshot = await getDocs(collection(db, "words"));
    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setWords(data);
  };

  useEffect(() => {
    fetchWords();
  }, []);

  // 단어 삭제 기능 (직접 DOM 조작 안 함, State 변경 방식)
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "words", id));
    setWords(words.filter(word => word.id !== id)); // === 원칙 및 filter 활용
  };

  // filter() 함수를 사용한 실시간 단어 검색 로직
  const filteredWords = words.filter(word =>
    word.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Input
        placeholder="찾고 싶은 단어를 검색하세요..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        mb={6}
      />

      {/* 삼항 연산자를 활용한 조건부 렌더링 */}
      {filteredWords.length === 0 ? (
        <Text textAlign="center" color="gray.500">등록된 단어가 없거나 검색 결과가 없습니다.</Text>
      ) : (
        <VStack spacing={4} align="stretch">
          {/* map() 함수를 활용한 배열 출력 (고유 key 값 부여) */}
          {filteredWords.map((word) => (
            <Box key={word.id} p={5} shadow="md" borderWidth="1px" borderRadius="md" bg="white">
              <Flex justify="space-between" align="center">
                <Box>
                  <Heading size="sm" color="teal.600">{word.title}</Heading>
                  <Text mt={2}>{word.meaning}</Text>
                </Box>
                <Button colorScheme="red" size="sm" onClick={() => handleDelete(word.id)}>
                  삭제
                </Button>
              </Flex>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}

export default Home;