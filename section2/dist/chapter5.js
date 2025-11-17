"use strict";
//enum타입 / 열거형타입 
//여러가지 값들에 각각 이름을 부여해 열거해두고 사용하는 타입
Object.defineProperty(exports, "__esModule", { value: true });
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["USER"] = 1] = "USER";
    Role[Role["GUEST"] = 2] = "GUEST";
})(Role || (Role = {}));
var Language;
(function (Language) {
    Language["KOREAN"] = "ko";
    Language["ENGLISH"] = "en";
    Language["JAPANESE"] = "jp";
})(Language || (Language = {}));
var user1 = {
    name: "Alice",
    rele: Role.ADMIN, //0 <- 관리자
    Language: Language.KOREAN // "ko" <- 한국어
};
var user2 = {
    name: "홍길동",
    rele: Role.USER, //0 <- 일반유저
};
var user3 = {
    name: "길동씨",
    rele: Role.GUEST, //2 <- 게스트
};
console.log(user1, user2, user3);
