import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateTicketPage from "./pages/CreateTicketPage";
import RequesterDashboard from "./pages/RequesterDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-ticket" element={<CreateTicketPage />} />
        <Route path="/requester" element={<RequesterDashboard />} />
        <Route path="/employee/:level" element={<EmployeeDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;