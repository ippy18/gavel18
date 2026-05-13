import { Routes, Route } from 'react-router-dom';
import PublicLayout from '@/components/PublicLayout';
import AppLayout from '@/components/AppLayout';

import Landing from '@/pages/Landing';
import About from '@/pages/About';
import Features from '@/pages/Features';
import Ethics from '@/pages/Ethics';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';

import Dashboard from '@/pages/app/Dashboard';
import SpeechAnalyzer from '@/tools/SpeechAnalyzer';
import IntelBrief from '@/tools/IntelBrief';
import BlocStrategy from '@/tools/BlocStrategy';
import ChairVision from '@/tools/ChairVision';
import ResolutionCoach from '@/tools/ResolutionCoach';
import CrisisDirective from '@/tools/CrisisDirective';
import ResearchOrganizer from '@/tools/ResearchOrganizer';
import ConferenceDebrief from '@/tools/ConferenceDebrief';
import GlobalContext from '@/tools/GlobalContext';
import MotionAdvisor from '@/tools/MotionAdvisor';
import POITrainer from '@/tools/POITrainer';
import AwardTracker from '@/tools/AwardTracker';
import ConferenceMode from '@/pages/app/ConferenceMode';
import ComingSoon from '@/pages/app/ComingSoon';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/ethics" element={<Ethics />} />
        <Route path="/login" element={<Login />} />
      </Route>

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="speech" element={<SpeechAnalyzer />} />
        <Route path="intel" element={<IntelBrief />} />
        <Route path="bloc" element={<BlocStrategy />} />
        <Route path="chair" element={<ChairVision />} />
        <Route path="resolution" element={<ResolutionCoach />} />
        <Route path="crisis" element={<CrisisDirective />} />
        <Route path="research" element={<ResearchOrganizer />} />
        <Route path="debrief" element={<ConferenceDebrief />} />
        <Route path="context" element={<GlobalContext />} />
        <Route path="motion" element={<MotionAdvisor />} />
        <Route path="poi" element={<POITrainer />} />
        <Route path="awards" element={<AwardTracker />} />
        <Route path="team" element={<ComingSoon name="Delegation Mode" />} />
        <Route path="conference" element={<ConferenceMode />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
