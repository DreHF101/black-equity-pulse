
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Statistics from "./pages/Statistics";
import Methodology from "./pages/Methodology";
import Reports from "./pages/Reports";
import About from "./pages/About";
import Investments from "./pages/Investments";
import InvestmentDetails from "./pages/InvestmentDetails";
import AllInvestments from "./pages/AllInvestments";
import AllProjects from "./pages/AllProjects";
import EnrollCourse from "./pages/EnrollCourse";
import AllArticles from "./pages/AllArticles";
import AllVideos from "./pages/AllVideos";
import AllTools from "./pages/AllTools";
import InvestNow from "./pages/InvestNow";
import SubmitProject from "./pages/SubmitProject";
import DataSources from "./pages/DataSources";
import Newsletter from "./pages/Newsletter";
import NewsletterDetail from "./pages/NewsletterDetail";
import NewsletterFullArchive from "./pages/NewsletterFullArchive";
import Contribute from "./pages/Contribute";
import Community from "./pages/Community";
import Events from "./pages/Events";
import Forum from "./pages/Forum";
import ForumTopic from "./pages/ForumTopic";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/about" element={<About />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/investments/all" element={<AllInvestments />} />
            <Route path="/investments/projects" element={<AllProjects />} />
            <Route path="/investments/:id" element={<InvestmentDetails />} />
            <Route path="/investments/enroll/:courseId" element={<EnrollCourse />} />
            <Route path="/investments/articles" element={<AllArticles />} />
            <Route path="/investments/videos" element={<AllVideos />} />
            <Route path="/investments/tools" element={<AllTools />} />
            <Route path="/investments/invest-now" element={<InvestNow />} />
            <Route path="/investments/submit-project" element={<SubmitProject />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/community" element={<Community />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/:topicId" element={<ForumTopic />} />
            <Route path="/events" element={<Events />} />
            <Route path="/reports/:reportId" element={<Reports />} />
            <Route path="/sources" element={<DataSources />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/newsletter/archive" element={<NewsletterFullArchive />} />
            <Route path="/newsletter/:id" element={<NewsletterDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
