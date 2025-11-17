//enum타입 / 열거형타입 
//여러가지 값들에 각각 이름을 부여해 열거해두고 사용하는 타입


//숫자형 enum
import { resolve } from "path";
enum Role {
  ADMIN = 0,
  USER = 1,
  GUEST = 2
}

enum Language {
  KOREAN = "ko",
  ENGLISH = "en",
  JAPANESE = "jp"
}

const user1 = {
  name: "Alice",
  rele : Role.ADMIN, //0 <- 관리자
  Language : Language.KOREAN // "ko" <- 한국어
}

const user2 = {
  name: "홍길동",
  rele : Role.USER, //0 <- 일반유저
}

const user3 = {
  name: "길동씨",
  rele : Role.GUEST, //2 <- 게스트
}

console.log(user1, user2, user3);