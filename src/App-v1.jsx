import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import ReactLenis from "lenis/react";
import Navbar from "./Components/Navbar";
import LeftNavbar from "./Components/LeftNavbar";
import Home from "./Pages/Home";
import { useContext, useEffect, useState } from "react";
import Login from "./Pages/Login";
import LoginForm from "./Components/User Registration/LoginForm";
import RegistrationForm from "./Components/User Registration/RegistrationForm";
import ResetUsername from "./Components/User Registration/ResetUsername";
import ResetPassword from "./Components/User Registration/ResetPassword";
import TodoPage from "./Pages/TodoPage";
import DataContext, { ContextProvider } from "./Components/DataContext";
import FileUploadForm from "./Components/User Registration/FileUploadForm";

const SIDEBAR_OPEN = 224;
const SIDEBAR_CLOSED = 64;
const TOP_HEIGHT = 64;

function App() {
  const [sideMenuWidth, setSideMenuWidth] = useState(true);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return window.removeEventListener("resize", handleResize);
  }, []);

  const side_width = isSmallScreen ? 0 : sideMenuWidth ? SIDEBAR_OPEN : SIDEBAR_CLOSED;

  return (
    <>
      <ContextProvider>
        <ReactLenis
          root
          options={{
            duration: 1.2,
            smoothWheel: true,
          }}
        >
          <BrowserRouter>
            <Layout
              side_width={side_width}
              setSideMenuWidth={setSideMenuWidth}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          </BrowserRouter>
        </ReactLenis>
      </ContextProvider>
    </>
  );
}

export default App;

function Layout({ side_width, setSideMenuWidth, darkMode, setDarkMode }) {
  const currLocation = useLocation();
  const setLayout = currLocation.pathname.includes("/user-authentication");
  const { isLoading } = useContext(DataContext);

  if (isLoading) return <h1 className="text-7xl">Laoding..........</h1>;
  return (
    <>
      {!setLayout && (
        <>
          <LeftNavbar
            side_width={side_width}
            setSideMenuWidth={setSideMenuWidth}
            top_height={TOP_HEIGHT}
          />
          <Navbar side_width={side_width} top_height={TOP_HEIGHT} darkMode={darkMode} setDarkMode={setDarkMode} />
        </>
      )}
      <Routes>
        <Route
          path="/"
          element={<Home side_width={side_width} top_height={TOP_HEIGHT} darkMode={darkMode} />}
        />
        <Route
          path="/add-todo-item"
          element={<TodoPage side_width={side_width} top_height={TOP_HEIGHT} />}
        />
        <Route path="/user-authentication" element={<Login />}>
          <Route path="log-in" element={<LoginForm />} />
          <Route path="registration" element={<RegistrationForm />} />
          <Route path="reset-username" element={<ResetUsername />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>
        <Route path="/test" element={<FileUploadForm />} />
      </Routes>
    </>
  );
}
