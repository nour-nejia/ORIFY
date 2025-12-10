import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProblemSelector from './pages/ProblemSelector';
import ProductionSolver from './pages/ProductionSolver';
import EvacuationSolver from './pages/EvacuationSolver';
import ShiftScheduler from './pages/ShiftScheduler';
import NetworkRouter from './pages/NetworkRouter';
import JobScheduler from './pages/MissionScheduler';
import Documentation from './pages/Documentation';
import APIReference from './pages/APIReference';
import CaseStudies from './pages/CaseStudies';
import Support from './pages/Support';
import About from './pages/About';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="problems" element={<ProblemSelector />} />
          <Route path="solver/production" element={<ProductionSolver />} />
          <Route path="solver/evacuation" element={<EvacuationSolver />} />
          <Route path="solver/shift-scheduling" element={<ShiftScheduler />} />
          <Route path="solver/network-routing" element={<NetworkRouter />} />
          <Route path="solver/mission-scheduling" element={<JobScheduler />} />
          <Route path="documentation" element={<Documentation />} />
          <Route path="api-reference" element={<APIReference />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="support" element={<Support />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </>
  );
}
