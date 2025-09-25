let addbtn = document.getElementById('addbutton');
let tasklist = document.getElementById('tasklist');
let tasks = [];

// <------------------ Function to update white div visibility ------------------>
function updateTaskListVisibility() {
    if (tasklist.children.length > 0) {
        tasklist.style.display = 'block';
    } else {
        tasklist.style.display = 'none';
    }
}

// <------------------ Add Task ------------------>
addbtn.addEventListener('click', function () {
    let taskname = prompt('Write Task Name: ');

    if (taskname === null) return; // cancel

    taskname = taskname.trim();

    if (taskname === '') {  // wrote nothing
        alert('Must enter a task name :)');
        return;
    }

    if (tasks.includes(taskname.toLowerCase())) {
        alert('Task is already there!');
        return;
    }

    // Store in lowercase to prevent duplicates
    tasks.push(taskname.toLowerCase());

    // Create main checkbox
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'task' + Date.now();
    checkbox.classList.add('task_boxes');

    // Create label for the task
    let label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = taskname;
    label.classList.add('task_labels');

    // Create edit icon
    let editIcon = document.createElement('span');
    editIcon.textContent = ' ✏️'; // Pencil emoji
    editIcon.style.cursor = 'pointer';
    editIcon.style.marginLeft = '10px';

    // Edit
    editIcon.addEventListener('click', function () {
        let newName = prompt('Enter new task name:', label.textContent);
        if (newName === null) return;
        newName = newName.trim();

        if (newName === '') {
            alert('Task name cannot be empty!');
            return;
        }

        if (tasks.includes(newName.toLowerCase())) {
            alert('Task with this name already exists!');
            return;
        }

        // Update the tasks array
        tasks = tasks.filter(t => t !== label.textContent.trim().toLowerCase());
        tasks.push(newName.toLowerCase());

        // Update label text
        label.textContent = newName;
    });

    // Create container div for each task
    let div = document.createElement('div');
    div.style.position = 'relative';
    div.style.margin = '5px 0';

    // Append elements to the div
    div.appendChild(checkbox);
    div.appendChild(label);
    div.appendChild(editIcon);

    // Give the div a unique id
    div.id = 'div' + Date.now();

    // Add to the task list
    tasklist.appendChild(div);
    updateTaskListVisibility();
});

// <------------------ Buttons ------------------>
let donetasksbtn = document.getElementById('donetasksbtn'); // Remove Checked button
let checkallbtn = document.getElementById('checkallbtn');   // Check All button
let uncheckallbtn = document.getElementById('uncheckallbtn'); // Uncheck All button

// <------------------ Remove Checked Tasks ------------------>
donetasksbtn.addEventListener('click', function () {
    let taskBoxes = document.querySelectorAll('.task_boxes');
    taskBoxes.forEach(box => {
        if (box.checked) {
            let label = box.parentElement.querySelector('.task_labels');
            if (label) {
                // Remove from tasks array
                tasks = tasks.filter(t => t !== label.textContent.trim().toLowerCase());
            }
            // Remove the whole task div
            box.parentElement.remove();
        }
    });
    updateTaskListVisibility();
});

// <------------------ Check All ------------------>
checkallbtn.addEventListener('click', function () {
    let taskBoxes = document.querySelectorAll('.task_boxes');
    taskBoxes.forEach(box => {
        box.checked = true;
    });
});

// <------------------ Uncheck All ------------------>
uncheckallbtn.addEventListener('click', function () {
    let taskBoxes = document.querySelectorAll('.task_boxes');
    taskBoxes.forEach(box => {
        box.checked = false;
    });
});
