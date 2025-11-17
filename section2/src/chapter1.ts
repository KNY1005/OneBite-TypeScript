//number
let num1 : number = 123; //:number 타입주석 or 타입어노테이션
let num2 : number = 123;
let num3 : number = 0.123;
let num4 : number = -0.123;
let num5 : number = NaN; //Not a Number
let num6 : number = Infinity;
let num7 : number = -Infinity;

//string
let str1 : string = "hello";
let str2 : string = 'hello';
let str3 : string = `hello ${num1}`; //템플릿 리터럴
let str4 : string = `hello`;


//boolean
let bool1 : boolean = true;
let bool2 : boolean = false;

//undefined
let undef1 : undefined = undefined;
let undef2 : void = undefined; //void는 undefined만 가질 수 있음

//null
let null1 : null = null;
let null2 : any = null; //any 타입은 모든 타입을 허용
let null3 : unknown = null; //unknown 타입은 모든 타입을 허용 하지만 사용하기 전에는 타입을 명확히 해야함

//리터럴 타입(값으로 타입정의)
let lit1 : 123 = 123; //숫자 리터럴 타입
let lit2 : "hello" = "hello";
let lit3 : true = true; //불리언 리터럴 타입
let lit4 : null = null; //null 리터럴 타입
let lit5 : undefined = undefined; //undefined 리터럴 타입
