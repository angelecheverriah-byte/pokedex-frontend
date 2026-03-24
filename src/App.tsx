import { TeamProvider } from "./context/TeamContext";
import { AppRoutes } from "./routes/AppRoutes";

function App() {
  return (
    <TeamProvider>
      <AppRoutes />
    </TeamProvider>
  );
}

export default App;
