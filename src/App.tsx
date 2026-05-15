import { Routes, Route } from "react-router-dom";
import { ProjectHub } from "./components/ProjectHub";
import { NotFound } from "./components/NotFound";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProjectHub />} />
      <Route path="/projects/:projectId" element={<ProjectHub />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
