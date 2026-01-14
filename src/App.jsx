import { Toaster } from "sonner";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div>
      <Toaster position="top-right"/>
      <Dashboard/>
    </div>
  )
}
