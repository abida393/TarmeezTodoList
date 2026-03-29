import * as React from "react";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "../contexts/todosContext";
import { useToast } from "../contexts/ToastContext";
import { useContext, useEffect, useState, useMemo,useReducer} from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TodoReducer from "../Reducers/TodoReducer";
export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const { showHideToast } = useToast();
  const [todos2,dispatch] = useReducer(TodoReducer,[]);
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const [dialogTodo, setDialogTodo] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);
  
  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  let todosToBeRenderd = todos;
  if (displayedTodosType === "completed") {
    todosToBeRenderd = completedTodos;
  } else if (displayedTodosType === "non-completed") {
    todosToBeRenderd = notCompletedTodos;
  }
  const changeDisplayedType = (e) => {
    setDisplayedTodosType(e.target.value);
  };
  const [newTodo, setNewTodo] = useState({
    id: "",
    title: "",
    details: "",
    isCompleted: false,
  });
  const handleClick = () => {
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setNewTodo({ ...newTodo, title: "" });
    showHideToast("your adittion is successful","success");
  };
  const handleChange = (e) => {
    setNewTodo({
      ...newTodo,
      title: e.target.value,
      details: "not added yet",
      id: uuidv4(),
    });
  };
  const openDeleteDialog = (todo) => {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  };
  const openUpdateDialog = (todo) => {
    setShowUpdateDialog(true);
    setDialogTodo(todo);
  }
  const todoInf = todosToBeRenderd.map((t) => (
    <Todo todo={t} key={t.id} showDialog={openDeleteDialog} updateDialog={openUpdateDialog} />
  ));
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

    const handleDeleteDialogClose = () => {
      setShowDeleteDialog(false);
  };
    const handleDeleteConfirm = () => {
      const updateTodos = todos.filter((t) => {
        return t.id !== dialogTodo.id;
      });
      setTodos(updateTodos);
      localStorage.setItem("todos", JSON.stringify(updateTodos));
      setShowDeleteDialog(false);
      showHideToast('delete done' ,"success");
  };
    const handleUpdateClose = () => {
      setShowUpdateDialog(false);
  };
    const handleUpdateConfirm = () => {
      const updatedTodos = todos.map((t) => {
        if (t.id === dialogTodo.id) {
          return {
            ...t,
            title: dialogTodo.title,
            details: dialogTodo.details,
          };
        } else {
          return t;
        }
      });
          setTodos(updatedTodos);
      setShowUpdateDialog(false);
      showHideToast('your edit done successfuly', "success");
    };
  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        onClose={handleDeleteDialogClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Are you sure you want to delete this Todo ?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            you can't get back if you clicked on Delete
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Close</Button>
          <Button autoFocus onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* Delete Dialog */}
      {/* Update Dialog */}
      <Dialog
        onClose={handleUpdateClose}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          are you sure you want to Update the todo ?
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="the title of the todo"
            fullWidth
            variant="standard"
            value={dialogTodo.title}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="the details"
            fullWidth
            variant="standard"
            value={dialogTodo.details}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>Close</Button>
          <Button autoFocus onClick={handleUpdateConfirm}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
      {/* Update Dialog */}
      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{
            textAlign: "center",
            maxHeight: "90vh",
            overflowY: "scroll",
          }}
          className="main-card"
        >
          <CardContent>
            <Typography variant="h2" style={{ fontWeight: "bold" }}>
              to do list
            </Typography>
            <Divider style={{ background: "black" }} />
            <ToggleButtonGroup
              color="primary"
              value={displayedTodosType}
              exclusive
              onChange={changeDisplayedType}
              aria-label="Platform"
              style={{ marginTop: "10px" }}
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="completed">Done</ToggleButton>
              <ToggleButton value="non-completed">Not Done</ToggleButton>
            </ToggleButtonGroup>
          </CardContent>
          {todoInf}
          <Grid
            container
            style={{
              minWidth: "275",
              maxWidth: "520",
              marginInline: "auto",
              marginBottom: "20px",
            }}
          >
            <Grid item xs={8} display="flex" alignItems="center">
              <TextField
                style={{ width: "100%", marginRight: "10px" }}
                id="outlined-basic"
                label="to do name"
                variant="outlined"
                onChange={handleChange}
                value={newTodo.title}
              />
            </Grid>
            <Grid item xs={4}>
              <Button
                variant="contained"
                style={{ height: "100%", width: "100%" }}
                onClick={handleClick}
                disabled={newTodo.title.length === 0 ? true : false}
              >
                ADD
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </>
  );
}
