import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Feedback from "../components/Feedback.jsx";
import HomePage from "../components/Homepage.jsx";
import Programe from "../components/Programs.jsx";
import Contact from "../components/Contact.jsx";
import About from "../components/About.jsx";
import Campus from "../components/Campus.jsx";

// Optional: Create a custom 404 component
const NotFound = () => (
  <h2 style={{ textAlign: "center" }}>404 - Page Not Found</h2>
);
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />, // 🔥 Show this if route not found
    children: [
      { path: "", element: <HomePage /> }, // default for "/"
      { path: "feedback", element: <Feedback /> },
      { path: "programe", element: <Programe /> },
      { path: "contact", element: <Contact /> },
      { path: "about", element: <About /> },
      { path: "campus", element: <Campus /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
