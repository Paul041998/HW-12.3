const list = document.getElementById("list");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addButton");
list.addEventListener("click", (event) => {
  event.target.tagName === "LI";
  if (event.target.tagName === "BUTTON") {
    event.target.parentElement.remove();
  }
});
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (input.value !== "") {
    const li = document.createElement("li");
    li.innerHTML = `${text} <button>Delete</button>`;
    list.appendChild(li);
    input.value = "";
  }
});
