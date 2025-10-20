import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import ProgressTracker from "./Components/ProgressTracker";

function App() {
  return(
    <div>
      <h1> Task Focusz</h1>
      <p>Our Friendly TaskManager</p>
      <TaskForm/>
      <TaskList/>
      <ProgressTracker/>
      <button>Clear all tasks</button>
    </div>
  )
}
export default App;