<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo App</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Todo App</h1>
        <div class="input-section">
            <input type="text" id="todo-input" placeholder="Add a new todo...">
            <button id="addbtn">Add</button>
        </div>
        <ul id="todo-list"></ul>
        <div id="single-view" class="hidden">
            <h2>View Single Todo Details:</h2>
            <p id="todo-detail"></p>
            <button id="close-detail">Close</button>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
