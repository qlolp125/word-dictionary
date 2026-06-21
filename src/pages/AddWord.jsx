// AI 활용 출처: ChatGPT 도움을 받아 작성한 데이터 추가 로직입니다.
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Box, Button, Input, Textarea, VStack, useToast } from "@chakra-ui/react";

function AddWord() {
  // 컴포넌트 이름은 대문자, 변수/함수명은 소문자(camelCase) 준수
  const [wordTitle, setWordTitle] = useState("");
  const [wordMeaning, setWordMeaning] = useState("");
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (wordTitle === "" || wordMeaning === "") {
      toast({ title: "모든 칸을 입력해주세요.", status: "warning", duration: 2000 });
      return;
    }

    try {
      // Firebase Firestore에 데이터 저장
      await addDoc(collection(db, "words"), {
        title: wordTitle,
        meaning: wordMeaning,
        createdAt: new Date()
      });

      toast({ title: "단어가 성공적으로 추가되었습니다!", status: "success", duration: 2000 });
      navigate("/"); // 저장 후 메인 페이지로 이동
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <VStack spacing={4}>
        <Input
          placeholder="단어 (예: React)"
          value={wordTitle}
          onChange={(e) => setWordTitle(e.target.value)}
        />
        <Textarea
          placeholder="뜻/설명 (예: 사용자 인터페이스를 만들기 위한 자바스크립트 라이브러리)"
          value={wordMeaning}
          onChange={(e) => setWordMeaning(e.target.value)}
        />
        <Button colorScheme="blue" type="submit" width="full">
          저장하기
        </Button>
      </VStack>
    </Box>
  );
}

export default AddWord;