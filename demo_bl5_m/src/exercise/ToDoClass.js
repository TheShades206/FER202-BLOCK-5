import { useState } from "react";
import { Button, Container, Form, ListGroup } from "react-bootstrap";

function ToDoClass() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Learn JSX", completed: true },
    { id: 3, text: "Learn State", completed: false },
  ]);
  const [input, setInput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input.trim(),
        completed: false,
      };

      setTodos([...todos, newTodo]);
      setInput("");
    }
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    window.confirm("Bạn có muốn xóa không?")
    setTodos(todos.filter((todo) => todo.id !== id));
    
  };

  return (
    <Container className="mt-4" style={{ maxWidth: 500, textAlign: "left" }}>
      <h1 className="mb-3">To Do List</h1>

      <Form onSubmit={handleAddTodo} className="d-flex gap-2 mb-3">
        <Form.Control
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Nhập công việc..."
        />
        <Button variant="primary" type="submit">
          Add
        </Button>
      </Form>

      <ListGroup>
        {todos.map((todo) => (
          <ListGroup.Item
            key={todo.id}
            className="d-flex justify-content-between align-items-center"
          >
            <Form.Check
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo.id)}
              label={
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "#6c757d" : "inherit",
                  }}
                >
                  {todo.text}
                </span>
              }
            />
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDeleteTodo(todo.id)}
            >
              Delete
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
}

export default ToDoClass;
