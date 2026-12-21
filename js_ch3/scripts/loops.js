let menus = ["排骨", "雞排", "豬排"];
let prices = [100, 120, 150];

console.log(menus);
console.log(menus[0]);
console.log(menus.length);

console.log(prices);
console.log(prices[0]);
console.log(prices.length);

for (let i = 0; i < menus.length; i++) {
    let name = menus[i];
    console.log(name);
}



let x = 1;
for (let i = 1; i < 1000; i++) {
    let j = i + 1;
    x = x + j;
    console.log(x);
}

let menuA = [];
for (let i = 1; i <= 10; i++) {
    //let menuA = [];  //放這邊是錯的
    menuA.push(`物件 ${i}`);
    console.log(`for-loop : ${menuA}`);
    //console.log('for-loop');
}
//現在 log 出 menuA 會顯示甚麼
console.log(menuA);

let box = [];
let n = 10;
for (let i = 0; i <= n; i++) {
    box.push(`糖果編號: ${i}`);
    //每一次迴圈結束時的唱名 + 報所有內容物
    // console.log(‵這一圈盒子裡的糖果 ${box}`);
}
console.log(box);

box.forEach(function (item) {
    console.log(`for Each: ${item}`);
});

/** 
 * 以下三個迴圈寫法等價，前提 i++ (每次只位移一格)
 */

// 標準寫法
for (i = 0; i < n; i++) {
    console.log(`For Loop: ${box[i]}`);
}

// For Of: 每次回圈把陣列{$box} 的內容放進 item物件/變數中
for (const item of box) {
    console.log(`For Of: ${item}`);
}

// 陣列語法糖 forEach，裡面用 function 帶入參數 item
box.forEach(function (item) {
    console.log(`for Each: ${item}`);
});