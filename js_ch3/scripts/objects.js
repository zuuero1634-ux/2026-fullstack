const menuName = ["炒飯", "湯麵", "薑母鴨", "奶茶", "咖啡"];
const menuPrice = [100, 90, 120, 300, 80];

let menu = [];

let n = menuName.length;
for (let i = 0; i < n; i++) {
    menu.push(
        {
            name: menuName[i],
            price: menuPrice[i]
        }
    );
}

for (item of menu) {
    console.log(item);
    console.log(`菜名:${item.name} ${item.price}`);
}

// Javascipt 的物件範例
const dish1 = {
    name: "雞腿飯",
    price: 120,
    available: true
}

const dish2 = {
    name: "豬排飯",
    price: 150,
    available: true
}

