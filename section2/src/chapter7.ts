// void
// void -> 공허 -> 아무것도 없다.
// 함수에서 아무것도 리턴하지 않을 때 사용하는 타입
function fun1(): string {
  return "hello";
}

function fun2(): void {
  console.log("hello");
}

let a : void;
a = undefined;
//a = null; --strictNullChecks 켜져있으면 null 할당 불가
//a = 10; --에러남
//a = "hello"; --에러남
//a = {}; --에러남

// never
// never -> 존재하지 않는
// 불가능한 타입

function fun3(): void {
  while(true){
    //무한루프
  }
}

function fun4(): never {
  throw new Error("error");
}

//어떤값이라도 절때 저장 할 수 없는
let b : never;
//a = undefined; --에러남
//a = null; --에러남
//a = 10; --에러남
//a = "hello"; --에러남
//a = {}; --에러남

