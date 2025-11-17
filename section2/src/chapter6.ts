//any
//특정 변수의 타입을 우리가 확실히 모를때

let anyVar : any= 10;

let num : number = anyVar; //에러 안남
//num = 'hello'; //에러남

//unknown
//특정 변수의 타입을 우리가 확실히 모를때
let unknownVar : unknown;

unknownVar = "";
unknownVar = 10;
unknownVar = () => {};

if(typeof unknownVar === 'number'){
  num = unknownVar; //에러 안남
}

