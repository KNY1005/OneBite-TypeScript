//타입별칭
// type 키워드를 사용하여 새로운 타입을 정의할 수 있다.
// 주로 객체 타입을 정의할 때 유용하다.
// type user = {
//     id?: number;
//     name: string;
// }

// let user1: user = {
//     id: 1,
//     name: 'Alice'
// };                 


//인덱스 시그니처
type conutryCodes = {
  [key: string]: string;
};

let conutryCodes : conutryCodes = {
  korea: "ko",
  usa: "us",
  japan: "jp"
};

//숫자 인덱스 시그니처
type conutryNumverCodes = {
  [key: string]: number;
  korea: number; //특정 프로퍼티에 대한 타입 명시 가능
};

let conutryNumverCodes : conutryNumverCodes= {
  korea: 82,
  usa: 1,
  japan: 81
}