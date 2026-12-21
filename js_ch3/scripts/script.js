console.log("Date: 1221");

console.log(openTime(10));

//var time = 10;
//if(varifyTime(time)) {
//    console.log(openTime(time));
//}

let time = 30;
let varify = varifyTime(time);

if(varify) {
    console.log(openTime(time));
}

// 等價於 if-else 的三元運算子
// (條件式) ? (結果)
// (條件式) ? (結果為真 true) : (結果為假 false)
console.log(varify ? openTime(time) : "時間錯誤");

function openTime(opTime) {
    if( opTime >= 7 && opTime < 11) { 
        let time = 1;
        time+=1;
        // 早餐營業
        return "早餐營業中";
    }else if( opTime >= 21 && opTime < 24) { 
        // 消夜
        return "消夜營業中";
    }else{ 
        // 休息
        return "休息中";
    }

}

console.log(openTimeNotice(10));
function openTimeNotice(opTime) {
    let notice = `現在時間 ${opTime}`;

    console.log(">>>>>" + notice);

    let openStatus = "";

    if( opTime >= 7 && opTime < 11) { 
        let time = 1;
        time+=1;
        // 早餐營業
        //return notice + ":" + "早餐營業中";
        openStatus = "早餐營業中";
    }else if( opTime >= 21 && opTime < 24) { 
        // 消夜
        //return "消夜營業中";
        openStatus = "消夜營業中";
    }else{ 
        // 休息
        //return "休息中";
        openStatus = "休息中";
    }

    return `${notice}:${openStatus}`;
}

function varifyTime(time) {
    //Boolean: true/flase
    return time >= 0 && time < 24;
}