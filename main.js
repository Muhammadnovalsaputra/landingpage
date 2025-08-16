// Ambil elemen
const result = document.getElementById("result");
const addition = document.getElementById("addition");
const taskList = document.getElementById("task-action");

// Fungsi tambah task
addition.addEventListener("click", function () {
    const taskText = result.value.trim();

    if (taskText === "") {
        alert("Isi dulu task-nya!");
        return;
    }

    // Buat elemen li
    const li = document.createElement("li");
    li.textContent = taskText;

    // Buat tombol edit
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("ubah");
    editBtn.addEventListener("click", function () {
        const newTask = prompt("Edit task:", li.firstChild.textContent);
        if (newTask !== null && newTask.trim() !== "") {
            li.firstChild.textContent = newTask;
        }
    });

    // Buat tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("hapus");
    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
    });

    // Tambahkan tombol ke task
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    // Masukkan task ke list
    taskList.appendChild(li);

    // Kosongkan input
    result.value = "";
});
