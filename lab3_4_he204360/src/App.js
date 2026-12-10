import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import { ContextProvider } from "./context/ContextProvider";
import Home from "./pages/Home";
import StudentDetail from "./pages/StudentDetail";
import Students from "./pages/Students";

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetail />} />
        </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}

export default App;