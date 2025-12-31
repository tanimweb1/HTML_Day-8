const days = [
  "Sunday","Monday","Tuesday",
  "Wednesday","Thursday","Friday","Saturday"
];

const tableBody = document.getElementById("tableBody");


days.forEach((day, dIndex) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td class="day">${day}</td>`;

  for (let i = 0; i < 5; i++) {
    let td = document.createElement("td");
    for (let j = 0; j < 3; j++) {
      td.innerHTML += `<input class="task-input" 
        data-day="${dIndex}" data-sub="${i}" data-task="${j}">`;
    }
    tr.appendChild(td);
  }
  tableBody.appendChild(tr);
});


window.onload = () => {
  const saved = JSON.parse(localStorage.getItem("routine"));
  if (!saved) return;

  document.querySelectorAll(".subject").forEach((el, i) => {
    el.value = saved.subjects[i] || "";
  });

  document.querySelectorAll(".task-input").forEach(input => {
    const { day, sub, task } = input.dataset;
    input.value = saved.tasks?.[day]?.[sub]?.[task] || "";
  });
};


function saveData() {
  const subjects = [...document.querySelectorAll(".subject")]
    .map(i => i.value);

  let tasks = {};
  document.querySelectorAll(".task-input").forEach(input => {
    const { day, sub, task } = input.dataset;
    tasks[day] ??= {};
    tasks[day][sub] ??= {};
    tasks[day][sub][task] = input.value;
  });

  localStorage.setItem("routine", JSON.stringify({ subjects, tasks }));
  alert("Weekly routine saved!");
}


function resetData() {
  if (!confirm("Reset entire week?")) return;
  localStorage.removeItem("routine");
  location.reload();
}
