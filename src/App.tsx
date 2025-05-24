import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient } from 'react-query';
import MainHeader from '@/components/header/MainHeader';
import Footer from '@/components/footer/Footer';
import Homepage from '@/pages/Homepage';
import Investments from '@/pages/Investments';
import InvestNow from '@/pages/InvestNow';
import Statistics from '@/pages/Statistics';
import Forum from '@/pages/Forum';
import Resources from '@/pages/Resources';
import Events from '@/pages/Events';
import InvestmentJourney from '@/pages/InvestmentJourney';
import InvestmentCalculator from '@/pages/InvestmentCalculator';

function App() {
  return (
    <QueryClient>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <MainHeader />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/invest-now" element={<InvestNow />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/events" element={<Events />} />
            <Route path="/investment-journey" element={<InvestmentJourney />} />
            <Route path="/investment-calculator" element={<InvestmentCalculator />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </QueryClient>
  );
}

export default App;
