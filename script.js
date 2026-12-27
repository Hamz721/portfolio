// ===== 1. Dark mode =====
const button = document.getElementById("btn");

button.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// ===== 2. Skills =====
let skills = ["HTML", "CSS", "JavaScript", "Git"];

const list = document.getElementById("skills-list");
const input = document.getElementById("skill-input");
const addBtn = document.getElementById("add-btn");

// ===== 3. Save to localStorage =====
function saveSkills() {
  const items = [];
  const allLi = list.querySelectorAll("li");

  for (let i = 0; i < allLi.length; i++) {
    items.push(allLi[i].firstChild.textContent.trim());
  }

  localStorage.setItem("mySkills", JSON.stringify(items));
}

// ===== 4. Add one skill to the page =====
function addSkill(text) {
  const li = document.createElement("li");
  li.textContent = text + " ";

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", function () {
    li.remove();
    saveSkills();
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

// ===== 5. Add button =====
addBtn.addEventListener("click", function () {
  const value = input.value.trim();

  if (value === "") {
    return;
  }

  addSkill(value);
  saveSkills();
  input.value = "";
});

// ===== 6. Page load: show saved skills =====
const saved = localStorage.getItem("mySkills");

if (saved) {
  const savedSkills = JSON.parse(saved);
  for (let i = 0; i < savedSkills.length; i++) {
    addSkill(savedSkills[i]);
  }
} else {
  for (let i = 0; i < skills.length; i++) {
    addSkill(skills[i]);
  }
}