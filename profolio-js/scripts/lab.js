const groups = ["排班", "菜單", "排班"];
//let count = 0;
//for (const group of groups) {
//   if (group === "排班") {
//        count = count + 1;
//    }
//}
//console.log(count); // 印出：2

function nextAction(category, active) {
    if (active) {
        return "顯示全部 ";
    }
    return "只看 " + category;
}

//console.log(nextAction(val, true)); // 印出：顯示全部
console.log(nextAction("排班", false)); // 印出：只看排班
console.log(nextAction("菜單", true)); // 印出：顯示全部

const names = ["班表產生器", "今日特餐", "交接備註"];
const list = document.createElement("ul");
for (const name of names) {
  const item = document.createElement("li");
  item.textContent = name;
  list.append(item);
}
document.body.append(list);

function addCard(project) {
  const card = document.createElement("section");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const info = document.createElement("p");
  info.textContent = project.category;
  card.append(title, info);
  document.body.append(card);
}
addCard({ title: "班表產生器", category: "排班" });
addCard({ title: "今日特餐", category: "菜單" });

let count = 0;
const add = document.createElement("button");
const reset = document.createElement("button");
add.textContent = "累加";
reset.textContent = "歸零";
const result = document.createElement("p");
function update(value) {
  count = value;
  result.textContent = "目前次數：" + count;
}
//add.addEventListener("click", function () { update(count + 1); });
add.addEventListener("click", function () { update(count + 1); });

reset.addEventListener("click", function () { update(0); });
document.body.append(add, reset, result);
update(0);