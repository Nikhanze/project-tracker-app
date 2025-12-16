import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1>Project Tracker App</h1>
        <p>Track projects, payments, and deadlines</p>
      </header>

      <main style={styles.main}>
        <Dashboard />
      </main>
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },
  header: {
    backgroundColor: "#1e293b",
    color: "#ffffff",
    padding: "20px",
    textAlign: "center",
  },
  main: {
    padding: "20px",
  },
};

export default App;
