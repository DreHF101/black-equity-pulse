
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainHeader from "./components/MainHeader";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Statistics from "./pages/Statistics";
import About from "./pages/About";
import Community from "./pages/Community";
import Investments from "./pages/Investments";
import Forum from "./pages/Forum";
import ForumTopic from "./pages/ForumTopic";
import Reports from "./pages/Reports";
import Events from "./pages/Events";
import AllEvents from "./pages/AllEvents";
import EventRegistration from "./pages/EventRegistration";
import HostEvent from "./pages/HostEvent";
import Newsletter from "./pages/Newsletter";
import NewsletterDetail from "./pages/NewsletterDetail";
import NewsletterFullArchive from "./pages/NewsletterFullArchive";
import SubmitProject from "./pages/SubmitProject";
import AllProjects from "./pages/AllProjects";
import DataSources from "./pages/DataSources";
import Sources from "./pages/Sources";
import Methodology from "./pages/Methodology";
import Contribute from "./pages/Contribute";
import StartInvestmentJourney from "./pages/StartInvestmentJourney";
import ActionPlan from "./pages/ActionPlan";
import NotFound from "./pages/NotFound";
import InvestmentDetails from "./pages/InvestmentDetails";
import StartupDetails from "./pages/StartupDetails";
import DirectInvestment from "./pages/DirectInvestment";
import EquityCrowdfunding from "./pages/EquityCrowdfunding";
import CommunityFund from "./pages/CommunityFund";
import ExploreFunds from "./pages/ExploreFunds";
import AllInvestments from "./pages/AllInvestments";
import AllInvestmentOpportunities from "./pages/AllInvestmentOpportunities";
import InvestNow from "./pages/InvestNow";
import AllTools from "./pages/AllTools";
import AllVideos from "./pages/AllVideos";
import AllArticles from "./pages/AllArticles";
import EducationSponsorship from "./pages/EducationSponsorship";
import EnrollCourse from "./pages/EnrollCourse";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <MainHeader />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/about" element={<About />} />
                <Route path="/community" element={<Community />} />
                <Route path="/investments" element={<Investments />} />
                <Route path="/investments/startups" element={<EquityCrowdfunding />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/forum/:topicId" element={<ForumTopic />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/events" element={<Events />} />
                <Route path="/all-events" element={<AllEvents />} />
                <Route path="/event-registration" element={<EventRegistration />} />
                <Route path="/host-event" element={<HostEvent />} />
                <Route path="/newsletter" element={<Newsletter />} />
                <Route path="/newsletter/:id" element={<NewsletterDetail />} />
                <Route path="/newsletter-archive" element={<NewsletterFullArchive />} />
                <Route path="/submit-project" element={<SubmitProject />} />
                <Route path="/all-projects" element={<AllProjects />} />
                <Route path="/data-sources" element={<DataSources />} />
                <Route path="/sources" element={<Sources />} />
                <Route path="/methodology" element={<Methodology />} />
                <Route path="/contribute" element={<Contribute />} />
                <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
                <Route path="/action-plan" element={<ActionPlan />} />
                <Route path="/investment-details" element={<InvestmentDetails />} />
                <Route path="/startup/:id" element={<StartupDetails />} />
                <Route path="/direct-investment" element={<DirectInvestment />} />
                <Route path="/equity-crowdfunding" element={<EquityCrowdfunding />} />
                <Route path="/community-fund" element={<CommunityFund />} />
                <Route path="/explore-funds" element={<ExploreFunds />} />
                <Route path="/all-investments" element={<AllInvestments />} />
                <Route path="/all-opportunities" element={<AllInvestmentOpportunities />} />
                <Route path="/invest-now" element={<InvestNow />} />
                <Route path="/all-tools" element={<AllTools />} />
                <Route path="/all-videos" element={<AllVideos />} />
                <Route path="/all-articles" element={<AllArticles />} />
                <Route path="/education-sponsorship" element={<EducationSponsorship />} />
                <Route path="/enroll-course" element={<EnrollCourse />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
