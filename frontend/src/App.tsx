import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LearningProvider } from './context/LearningContext';
import { AssistantPage } from './pages/AssistantPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { MyLearningPage } from './pages/MyLearningPage';
import { PracticePage } from './pages/PracticePage';
import { ResourcesPage } from './pages/ResourcesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <LearningProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/my-learning" element={<MyLearningPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LearningProvider>
  );
}

export default App;
