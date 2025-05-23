
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import About from '@/pages/About';
import Statistics from '@/pages/Statistics';
import Methodology from '@/pages/Methodology';
import Newsletter from '@/pages/Newsletter';
import NewsletterDetail from '@/pages/NewsletterDetail';
import NewsletterFullArchive from '@/pages/NewsletterFullArchive';
import DataSources from '@/pages/DataSources';
import Sources from '@/pages/Sources';
import Forum from '@/pages/Forum';
import ForumTopic from '@/pages/ForumTopic';
import Community from '@/pages/Community';
import Events from '@/pages/Events';
import AllEvents from '@/pages/AllEvents';
import AllArticles from '@/pages/AllArticles';
import AllVideos from '@/pages/AllVideos';
import AllTools from '@/pages/AllTools';
import EventRegistration from '@/pages/EventRegistration';
import HostEvent from '@/pages/HostEvent';
import MainHeader from '@/components/header/MainHeader';
import Footer from '@/components/Footer';
import Investments from '@/pages/Investments';
import InvestmentDetails from '@/pages/InvestmentDetails';
import AllInvestments from '@/pages/AllInvestments';
import DirectInvestment from '@/pages/DirectInvestment';
import CommunityFund from '@/pages/CommunityFund';
import ExploreFunds from '@/pages/ExploreFunds';
import InvestNow from '@/pages/InvestNow';
import AllProjects from '@/pages/AllProjects';
import SubmitProject from '@/pages/SubmitProject';
import EnrollCourse from '@/pages/EnrollCourse';
import Reports from '@/pages/Reports';
import Contribute from '@/pages/Contribute';
import NotFound from '@/pages/NotFound';
import { Toaster } from '@/components/ui/toaster';
import EquityCrowdfunding from '@/pages/EquityCrowdfunding';
import StartupDetails from '@/pages/StartupDetails';

function App() {
  return (
    <BrowserRouter>
      <MainHeader />
      <main className="min-h-screen mt-16">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/newsletter/:id" element={<NewsletterDetail />} />
          <Route path="/newsletter/archive" element={<NewsletterFullArchive />} />
          <Route path="/data-sources" element={<DataSources />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/topic/:id" element={<ForumTopic />} />
          <Route path="/community" element={<Community />} />
          <Route path="/events" element={<Events />} />
          <Route path="/all-events" element={<AllEvents />} />
          <Route path="/all-articles" element={<AllArticles />} />
          <Route path="/all-videos" element={<AllVideos />} />
          <Route path="/all-tools" element={<AllTools />} />
          <Route path="/event-registration/:id" element={<EventRegistration />} />
          <Route path="/host-event" element={<HostEvent />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/investments/:id" element={<InvestmentDetails />} />
          <Route path="/all-investments" element={<AllInvestments />} />
          <Route path="/direct-investment" element={<DirectInvestment />} />
          <Route path="/community-fund" element={<CommunityFund />} />
          <Route path="/explore-funds" element={<ExploreFunds />} />
          <Route path="/invest-now" element={<InvestNow />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/submit-project" element={<SubmitProject />} />
          <Route path="/enroll-course" element={<EnrollCourse />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="/equity-crowdfunding" element={<EquityCrowdfunding />} />
          <Route path="/investments/startups" element={<EquityCrowdfunding />} />
          <Route path="/investments/startups/:id" element={<StartupDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
