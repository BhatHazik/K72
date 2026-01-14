import { Outlet } from "react-router-dom";
import Loading from "./components/Loading";
import { NavigationProvider } from "./contexts/NavigationContext";

function App() {
  return (
    <NavigationProvider>
      <Loading />
      <Outlet />
    </NavigationProvider>
  );
}

export default App;