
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
import Contribute from "@/pages/Contribute";
import Volunteer from "@/pages/Volunteer";
import Donate from "@/pages/Donate";
import SubmitProject from "@/pages/SubmitProject";
import SubmitIdea from "@/pages/SubmitIdea";
import EducationSponsorship from "@/pages/EducationSponsorship";
import Sources from "@/pages/Sources";
import Newsletter from "@/pages/Newsletter";
import About from "@/pages/About";
import Investments from "@/pages/Investments";
import AllInvestmentOpportunities from "@/pages/AllInvestmentOpportunities";
import DirectInvestment from "@/pages/DirectInvestment";
import EquityCrowdfunding from "@/pages/EquityCrowdfunding";
import InvestmentDetails from "@/pages/InvestmentDetails";
import InvestNow from "@/pages/InvestNow";
import StartupDetails from "@/pages/StartupDetails";
import ComprehensiveAnalytics from "@/pages/ComprehensiveAnalytics";
import Auth from "@/pages/Auth";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/community" element={<Community />} />
            <Route path="/events" element={<Events />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/comprehensive-analytics" element={<ComprehensiveAnalytics />} />
            <Route path="/investment-journey" element={<InvestmentJourney />} />
            <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
            <Route path="/host-event" element={<HostEvent />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/new" element={<NewTopic />} />
            <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/submit-project" element={<SubmitProject />} />
            <Route path="/submit-idea" element={<SubmitIdea />} />
            <Route path="/education-sponsorship" element={<EducationSponsorship />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/data-sources" element={<Sources />} />
            <Route path="/newsletter" element={<Newsletter />} />
            
            {/* Investment Routes */}
            <Route path="/investments" element={<Investments />} />
            <Route path="/investments/all" element={<AllInvestmentOpportunities />} />
            <Route path="/investments/:id" element={<InvestmentDetails />} />
            <Route path="/investments/startups" element={<EquityCrowdfunding />} />
            <Route path="/investments/startups/:id" element={<StartupDetails />} />
            <Route path="/direct-investment" element={<DirectInvestment />} />
            <Route path="/equity-crowdfunding" element={<EquityCrowdfunding />} />
            <Route path="/invest-now" element={<InvestNow />} />
            
            {/* Missing Investment Pages */}
            <Route path="/community-fund" element={<Investments />} />
            <Route path="/explore-funds" element={<Investments />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
