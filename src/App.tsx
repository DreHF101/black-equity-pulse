
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainHeader from './components/MainHeader';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import Community from './pages/Community';
import Events from './pages/Events';
import Resources from './pages/Resources';
import Statistics from './pages/Statistics';
import InvestmentJourney from './pages/InvestmentJourney';
import StartInvestmentJourney from './pages/StartInvestmentJourney';
import HostEvent from './pages/HostEvent';
import Forum from "@/pages/Forum";
import NewTopic from "@/pages/NewTopic";
import ScheduleConsultation from "@/pages/ScheduleConsultation";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/community" element={<Community />} />
            <Route path="/events" element={<Events />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/investment-journey" element={<InvestmentJourney />} />
            <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
            <Route path="/host-event" element={<HostEvent />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/new" element={<NewTopic />} />
            <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
