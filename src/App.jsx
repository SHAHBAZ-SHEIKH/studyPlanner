import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PlannerProvider } from './context/PlannerContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import StudyTimer from './pages/StudyTimer';
import Notes from './pages/Notes';

function App() {
  return (
    <PlannerProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/timer" element={<StudyTimer />} />
            <Route path="/notes" element={<Notes />} />
          </Routes>
        </Layout>
      </Router>
    </PlannerProvider>
  );
}

export default App;
