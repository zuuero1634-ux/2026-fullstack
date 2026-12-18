// 單行註解：記錄這段程式在做什麼
console.log("早班報到"); // 印出：早班報到
console.log("準備開店"); // 印出：準備開店

/* 多行註解
   可以跨好幾行說明 */
console.log("今日特餐已上架"); // 印出：今日特餐已上架

//Console.log("大寫 C 會找不到"); // 錯誤：ReferenceError

// 下面兩種用了保留字，取消註解會出現 SyntaxError：
// let return = "今日特餐";
// let if = 120;

// 改成一般英文名稱就能正常執行（下一頁會正式學 let）
let dishName = '"今日特餐"';
let dishPrice = 120;
console.log(dishName, dishPrice); // 印出：今日特餐 120

const shopName = "'小虎食堂'";
let portions = 2;
console.log(shopName, portions); // 印出：小虎食堂 2

portions = portions + 1;
console.log(portions); // 印出：3

//shopName = "新店名"; // 錯誤：TypeError

console.log(typeof "特餐"); // 印出：string
console.log(typeof 120); // 印出：number
console.log(typeof true); // 印出：boolean
console.log(typeof undefined); // 印出：undefined
console.log(typeof null); // 印出：object

const name = "石小虎";
const shift = '晚班';
const greeting = `${name}，今天上${shift}`;

console.log(greeting); // 印出：石小虎，今天上晚班
console.log(name.length); // 印出：3
console.log(greeting.length); // 印出：9

const price = 120;
const taxRate = 0.05;
console.log(typeof price, typeof taxRate); // 印出：number number
console.log(price * 2 + 30); // 印出：270
console.log((price + 30) * 2); // 印出：300
console.log(0.1 + 0.2); // 印出：0.30000000000000004
console.log("特餐" * 2); // 印出：NaN
console.log(typeof NaN); // 印出：number

const isOpen = true;
const isSoldOut = false;
let nextShift;
let couponNote = null;

console.log(isOpen, isSoldOut); // 印出：true false
console.log(nextShift); // 印出：undefined
console.log(couponNote); // 印出：null
console.log(typeof "true"); // 印出：string

console.log(80 + 20); // 印出：100
console.log("80" + 20); // 印出：8020
console.log(20 + "80"); // 印出：2080
console.log(Number("80") + 20); // 印出：100
console.log(String(80) + "元"); // 印出：80元
console.log(Number("特餐")); // 印出：NaN

const orderCount = 2;
const inputText = "2";

console.log(orderCount === inputText); // 印出：false
console.log(orderCount == inputText); // 印出：true
console.log(orderCount !== inputText); // 印出：true
console.log(orderCount === Number(inputText)); // 印出：true
console.log(0 == ""); // 印出：true
console.log(0 === ""); // 印出：false

//const hour = 12;
//let status = "";

//if (hour >= 11 && hour < 21) {
//  status = "營業中";
//} else {
//  status = "休息中";
//}

//console.log(status); // 印出：營業中

//const hour = 13;
//let meal = "";
//if (hour < 6 || hour >= 21) {
//  meal = "休息中";
//} else if (hour < 11) {
//  meal = "早餐";
//} else if (hour < 15) {
//  meal = "午餐";
//} else {
//  meal = "晚餐";
//}
//console.log(meal); // 印出：午餐

const meal = "餐";
let notice = "";
switch (meal) {
  case "午餐":
    notice = "供應今日特餐";
    break;
  case "晚餐":
    notice = "供應主廚套餐";
    break;
  default:
    notice = "目前休息中";
}
console.log(notice); // 印出：供應今日特餐

console.log(Boolean(false)); // 印出：false
console.log(Boolean(0)); // 印出：false
console.log(Boolean("")); // 印出：false
console.log(Boolean(null)); // 印出：false
console.log(Boolean(undefined)); // 印出：false
console.log(Boolean(NaN)); // 印出：false

console.log(Boolean("0")); // 印出：true
console.log(Boolean("false")); // 印出：true

