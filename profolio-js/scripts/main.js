// 選擇了 HTML 李 class 為 ‵theme`
const theme = document.querySelector(".theme");
function changeTheme() {
  document.body.classList.toggle("dark");
}
theme.addEventListener("click", changeTheme);

const cards = document.querySelectorAll(".work");
for (const card of cards) {
  console.log(card.querySelector("h3").textContent,
              card.classList.contains("schedule"));
}

const filter = document.querySelector(".filter");
let filtered = false;
function buttonText(active) {
  if (active) {
    return "顯示全部";
  }
  return "只看排班";
}
function updateWorks() {
  for (const card of document.querySelectorAll(".work")) { 
    card.hidden = filtered && !card.classList.contains("schedule");
  }
  filter.textContent =buttonText(filtered);
}

filter.addEventListener("click", function() {
  filtered = !filtered;
  updateWorks();
});