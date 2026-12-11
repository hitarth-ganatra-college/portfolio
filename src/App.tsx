import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ThemeProvider } from "@/context/ThemeContext";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Experiences } from "@/pages/Experiences";
import { Home } from "@/pages/Home";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { Projects } from "@/pages/Projects";
import { Skillset } from "@/pages/Skillset";

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/skillset" element={<Skillset />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/badges" element={<Navigate to="/experiences" replace />} />
            <Route path="/about-me" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
