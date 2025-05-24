import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Statistics from "./pages/Statistics";
import About from "./pages/About";
import DataSources from "./pages/DataSources";
import Methodology from "./pages/Methodology";
import Investments from "./pages/Investments";
import Newsletter from "./pages/Newsletter";
import NewsletterFullArchive from "./pages/NewsletterFullArchive";
import Community from "./pages/Community";
import Forum from "./pages/Forum";
import Events from "./pages/Events";
import AllEvents from "./pages/AllEvents";
import DirectInvestment from "./pages/DirectInvestment";
import CommunityFund from "./pages/CommunityFund";
import EquityCrowdfunding from "./pages/EquityCrowdfunding";
import ExploreFunds from "./pages/ExploreFunds";
import EventRegistration from "./pages/EventRegistration";
import Contribute from "./pages/Contribute";
import EducationSponsorship from "./pages/EducationSponsorship";
import SubmitProject from "./pages/SubmitProject";
import Volunteer from "./pages/Volunteer";
import StartInvestmentJourney from "./pages/StartInvestmentJourney";
import InvestNow from "./pages/InvestNow";
import AllInvestments from "./pages/AllInvestments";
import StartupDetails from "./pages/StartupDetails";
import NotFound from "./pages/NotFound";
import HostEvent from "./pages/HostEvent";
import AllProjects from "./pages/AllProjects";
import ActionPlan from "./pages/ActionPlan";
import SubmitIdea from "./pages/SubmitIdea";
import InvestmentDetails from "./pages/InvestmentDetails";
import EnrollCourse from "./pages/EnrollCourse";
import Reports from "./pages/Reports";

// Import volunteer application pages
import DataRolesApplication from "./pages/volunteer/DataRolesApplication";
import EducationRolesApplication from "./pages/volunteer/EducationRolesApplication";
import OutreachRolesApplication from "./pages/volunteer/OutreachRolesApplication";
import TechRolesApplication from "./pages/volunteer/TechRolesApplication";

// Import new resource pages
import TermSheets from "./pages/resources/TermSheets";
import CrowdfundingGuide from "./pages/resources/CrowdfundingGuide";
import DueDiligence from "./pages/resources/DueDiligence";

// Import webinar pages
import GenerationalWealth from "./pages/webinars/GenerationalWealth";
import DiversificationStrategies from "./pages/webinars/DiversificationStrategies";
import StartupValuation from "./pages/webinars/StartupValuation";

import NewsletterDetail from "./pages/NewsletterDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/about" element={<About />} />
              <Route path="/sources" element={<DataSources />} />
              <Route path="/methodology" element={<Methodology />} />
              <Route path="/investments" element={<Investments />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/newsletter/archive" element={<NewsletterFullArchive />} />
              <Route path="/newsletter/:id" element={<NewsletterDetail />} />
              <Route path="/community" element={<Community />} />
              <Route path="/forum" element={<Forum />} />
              <Route path="/events" element={<Events />} />
              <Route path="/all-events" element={<AllEvents />} />
              <Route path="/host-event" element={<HostEvent />} />
              <Route path="/direct-investment" element={<DirectInvestment />} />
              <Route path="/community-fund" element={<CommunityFund />} />
              <Route path="/equity-crowdfunding" element={<EquityCrowdfunding />} />
              <Route path="/explore-funds" element={<ExploreFunds />} />
              <Route path="/event-registration" element={<EventRegistration />} />
              <Route path="/event-registration/:eventId" element={<EventRegistration />} />
              <Route path="/contribute" element={<Contribute />} />
              <Route path="/submit-idea" element={<SubmitIdea />} />
              <Route path="/education-sponsorship" element={<EducationSponsorship />} />
              <Route path="/submit-project" element={<SubmitProject />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/start-investment-journey" element={<StartInvestmentJourney />} />
              <Route path="/action-plan" element={<ActionPlan />} />
              <Route path="/investments/invest-now" element={<InvestNow />} />
              <Route path="/investments/all" element={<AllInvestments />} />
              <Route path="/investments/startups" element={<AllInvestments />} />
              <Route path="/investments/:id" element={<InvestmentDetails />} />
              <Route path="/investments/startup/:id" element={<StartupDetails />} />
              <Route path="/investments/projects" element={<AllProjects />} />
              <Route path="/investments/enroll/:courseId" element={<EnrollCourse />} />
              
              {/* Reports routes */}
              <Route path="/reports" element={<Reports />} />
              <Route path="/reports/:reportId" element={<Reports />} />
              
              {/* Volunteer application routes */}
              <Route path="/volunteer/apply/data-roles" element={<DataRolesApplication />} />
              <Route path="/volunteer/apply/education-roles" element={<EducationRolesApplication />} />
              <Route path="/volunteer/apply/outreach-roles" element={<OutreachRolesApplication />} />
              <Route path="/volunteer/apply/tech-roles" element={<TechRolesApplication />} />
              
              {/* Resource pages */}
              <Route path="/investments/resources/term-sheets" element={<TermSheets />} />
              <Route path="/investments/resources/crowdfunding-101" element={<CrowdfundingGuide />} />
              <Route path="/investments/resources/due-diligence" element={<DueDiligence />} />
              
              {/* Webinar pages */}
              <Route path="/investments/webinars/generational-wealth" element={<GenerationalWealth />} />
              <Route path="/investments/webinars/diversification" element={<DiversificationStrategies />} />
              <Route path="/investments/webinars/startup-valuation" element={<StartupValuation />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
