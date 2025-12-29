
---

# 📝 To-Do List App

A simple React-based To-Do List application that helps users manage daily tasks efficiently using React Hooks.

---

## 🚀 Features

* ➕ **Add Tasks** – Users can add new tasks to the list.
* ❌ **Delete Tasks** – Users can remove tasks from the list.

---

## ⚛️ React Hooks Used

### `useState`

The `useState` hook is used to manage the application state.

It helps in:

* Storing the list of tasks
* Managing the input field value

```javascript
const [tasks, setTasks] = useState([]);
const [task, setTask] = useState("");
```

* `tasks` stores all the added tasks
* `setTasks` updates the task list
* `task` holds the current input value
* `setTask` updates the input value

---

## 🔄 Working Flow

1. Enter a task in the input field
2. Click the **Add** button to store the task
3. Click the **Delete** button to remove a task

---

## 🛠️ Tech Stack

* React JS
* JavaScript
* HTML
* CSS

---

## 📌 Conclusion

This project demonstrates the basic usage of React Hooks, especially `useState`, to perform CRUD-like operations in a simple user interface.


