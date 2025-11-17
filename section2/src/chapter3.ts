//object
//객체긴한데 어떤 속성이 있는지 모름
// let user : object = {
//   id : 1,
//   name : "김나영",
// };

//객체 리터럴 타입
//구조적 타입 시스템
let user : {
  id : number;
  name : string;
} = {
  id : 1,
  name : "김나영",
};

//속성이 추가되면 에러
let dog :{
  nome:string;
  color:string;
}={
  nome:"뽀삐",
  color:"갈색"
}

user.id;