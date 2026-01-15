import { Toaster } from "sonner";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="">
      <Toaster position="top-right" />
      <Dashboard />
    </div>
  );
}
