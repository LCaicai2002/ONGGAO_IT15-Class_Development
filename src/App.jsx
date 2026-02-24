import Dashboard from "./components/dashboard";
import ProgramList from "./components/ProgramList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Program & Subject Management System</h1>
      <Dashboard />
      <hr style={{ margin: "30px 0" }} />
      <ProgramList />
    </div>
  );
}

export default App;