// App.tsx
import Dashboard from "./features/PacketAnalyzer/Dashboard";

function App() {
  return (
    <div className="flex h-screen">
      <Dashboard />  {/* Dashboard now includes sidebar itself */}
    </div>
  );
}

export default App;
