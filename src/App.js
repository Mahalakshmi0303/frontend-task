import "./App.css";
import { Login } from "./login/Login";
import { Signup } from "./signup/Signup";
import { Dashboard } from "./dashboard/Dashboard";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Signup /> },
    { path: "/login", element: <Login /> },
    { path: "/dashboard", element: <Dashboard /> },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
