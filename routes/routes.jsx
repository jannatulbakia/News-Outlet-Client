import { createBrowserRouter } from "react-router-dom";
import Layout from "../src/Layout/Layout";
import Home from "../src/Components/Home/Home";
import NewsDetail from "../src/Components/Pages/NewsDetail";
import Register from "../src/Components/Auth/Registration";
import Login from "../src/Components/Auth/Login";


export const router = ({ currentUser, setCurrentUser }) =>
  createBrowserRouter([
    {
      path: "/",
      element: <Layout currentUser={currentUser} setCurrentUser={setCurrentUser} />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/news/:id", element: <NewsDetail /> },
        { path: "/signup", element: <Register setCurrentUser={setCurrentUser} /> },
        { path: "/login", element: <Login setCurrentUser={setCurrentUser} /> },
      ],
    },
  ]);