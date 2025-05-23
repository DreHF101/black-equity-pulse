import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Statistics from './pages/Statistics';
import Investments from './pages/Investments';
import Newsletter from './pages/Newsletter';
import Community from './pages/Community';
import Contribute from './pages/Contribute';
import FinancialEducation from './components/investments/FinancialEducation';
import InvestmentOpportunities from './components/investments/InvestmentOpportunities';
import CommunityFund from './components/investments/CommunityFund';
import EquityCrowdfunding from './components/investments/EquityCrowdfunding';
import DirectInvestment from './components/investments/DirectInvestment';
import ExploreFunds from './components/investments/ExploreFunds';
import Events from './pages/Events';
import Forum from './pages/Forum';
import SubmitProject from './pages/SubmitProject';
import Volunteer from './pages/Volunteer';
import Startups from './pages/Startups';
import EducationSponsorship from './pages/EducationSponsorship';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/investments" element={<Investments />} />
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
