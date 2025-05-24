
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MainHeader from '@/components/header/MainHeader';
import Footer from '@/components/Footer';
import Homepage from '@/pages/Homepage';
import About from '@/pages/About';
import Sources from '@/pages/Sources';
import Auth from '@/pages/Auth';
import Investments from '@/pages/Investments';
import InvestNow from '@/pages/InvestNow';
import Statistics from '@/pages/Statistics';
import Forum from '@/pages/Forum';
import ForumCategory from '@/pages/ForumCategory';
import ForumTopic from '@/pages/ForumTopic';
import NewTopic from '@/pages/NewTopic';
import Resources from '@/pages/Resources';
import Events from '@/pages/Events';
import InvestmentJourney from '@/pages/InvestmentJourney';
import StartInvestmentJourney from '@/pages/StartInvestmentJourney';
import ActionPlan from '@/pages/ActionPlan';
import InvestmentCalculator from '@/pages/InvestmentCalculator';
import Contribute from '@/pages/Contribute';
import SubmitProject from '@/pages/SubmitProject';
import Contact from '@/pages/Contact';
import ForumGuidelines from '@/pages/ForumGuidelines';
import Methodology from '@/pages/Methodology';
import Newsletter from '@/pages/Newsletter';
import NewsletterFullArchive from '@/pages/NewsletterFullArchive';
import TermsOfService from '@/pages/TermsOfService';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import ComprehensiveAnalytics from '@/pages/ComprehensiveAnalytics';
import Community from '@/pages/Community';
import Volunteer from '@/pages/Volunteer';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <MainHeader />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/newsletter/archive" element={<NewsletterFullArchive />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/comprehensive-analytics" element={<ComprehensiveAnalytics />} />
            <Route path="/community" element={<Community />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/invest-now" element={<InvestNow />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/category/:categoryId" element={<ForumCategory />} />
            <Route path="/forum/:topicId" element={<ForumTopic />} />
            <Route path="/forum/new" element={<NewTopic />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/events" element={<Events />} />
            <Route path="/investment-journey" element={<InvestmentJourney />} />
            <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
            <Route path="/action-plan" element={<ActionPlan />} />
            <Route path="/investment-calculator" element={<InvestmentCalculator />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/submit-project" element={<SubmitProject />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/forum-guidelines" element={<ForumGuidelines />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
