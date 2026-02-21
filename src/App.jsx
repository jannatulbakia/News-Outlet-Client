

import { useState, useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "../routes/routes";

import "./App.css";
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("currentUser");
    if (stored) setCurrentUser(JSON.parse(stored));
  }, []);

  return <RouterProvider router={router({ currentUser, setCurrentUser })} />;
}

export default App;
