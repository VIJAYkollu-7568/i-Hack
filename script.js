function addTask() {
    let input = document.getElementById("taskInput").value;
    if (!input) return;

    let li = document.createElement("li");
    li.textContent = input;
    li.onclick = () => li.remove();

    document.getElementById("taskList").appendChild(li);
    document.getElementById("taskInput").value = "";
}
