import React, { useState } from "react";
import TodoList from "./Components/TodoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
import { TodosContext } from "./contexts/todosContext";
import { v4 as uuidv4 } from "uuid";
import { ToastProvider } from "./contexts/ToastContext";
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#01579b",
    },
  },
});

function App() {
  const [todos, setTodos] = useState([
    {
      id: uuidv4(),
      title: "reading a book",
      details: "the atomic habits book",
      isCompleted: false,
    },
    {
      id: uuidv4(),
      title: "learning a language",
      details: "3-5 min learning freanch",
      isCompleted: false,
    },
    {
      id: uuidv4(),
      title: "hit the gym",
      details: "spend 1-1:30h in the gym",
      isCompleted: false,
    },
  ]);
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#191b1f",
          }}
        >
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
