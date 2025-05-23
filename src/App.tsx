
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Index';
import About from './pages/About';
import Statistics from './pages/Statistics';
import Investments from './pages/Investments';
import Newsletter from './pages/Newsletter';
import Community from './pages/Community';
import Contribute from './pages/Contribute';
import FinancialEducation from './components/investments/FinancialEducation';
import InvestmentOpportunities from './components/investments/InvestmentOpportunities';
import CommunityFund from './pages/CommunityFund';
import EquityCrowdfunding from './pages/EquityCrowdfunding';
import DirectInvestment from './pages/DirectInvestment';
import ExploreFunds from './pages/ExploreFunds';
import Events from './pages/Events';
import Forum from './pages/Forum';
import SubmitProject from './pages/SubmitProject';
import Volunteer from './pages/Contribute';
import Startups from './pages/Investments';
import EducationSponsorship from './pages/EducationSponsorship';
import AllInvestmentOpportunities from './pages/AllInvestmentOpportunities';
import StartInvestmentJourney from './pages/StartInvestmentJourney';
import InvestNow from './pages/InvestNow';
import AllProjects from './pages/AllProjects';
import InvestmentDetails from './pages/InvestmentDetails';
import MainHeader from './components/MainHeader';
import Footer from './components/Footer';
import EnrollCourse from './pages/EnrollCourse';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <MainHeader />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/investments/all" element={<AllInvestmentOpportunities />} />
            <Route path="/investments/projects" element={<AllProjects />} />
            <Route path="/investments/:id" element={<InvestmentDetails />} />
            <Route path="/investments/enroll/:courseId" element={<EnrollCourse />} />
            <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
            <Route path="/investments/invest-now" element={<InvestNow />} />
            <Route path="/invest-now" element={<InvestNow />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/community" element={<Community />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/investments?tab=education" element={<FinancialEducation />} />
            <Route path="/investments?tab=funding" element={<InvestmentOpportunities />} />
            <Route path="/investments?tab=community-fund" element={<CommunityFund />} />
            <Route path="/investments?tab=equity-crowdfunding" element={<EquityCrowdfunding />} />
            <Route path="/direct-investment" element={<DirectInvestment />} />
            <Route path="/explore-funds" element={<ExploreFunds />} />
            <Route path="/events" element={<Events />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/submit-project" element={<SubmitProject />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/investments/startups" element={<Startups />} />
            <Route path="/education-sponsorship" element={<EducationSponsorship />} />
            <Route path="/assessment-results" element={<StartInvestmentJourney />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
