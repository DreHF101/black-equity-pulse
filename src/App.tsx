
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Index from "./pages/Index";
import Statistics from "./pages/Statistics";
import Methodology from "./pages/Methodology";
import Sources from "./pages/Sources";
import Reports from "./pages/Reports";
import Investments from "./pages/Investments";
import Community from "./pages/Community";
import Forum from "./pages/Forum";
import Events from "./pages/Events";
import AllEvents from "./pages/AllEvents";
import Newsletter from "./pages/Newsletter";
import About from "./pages/About";
import Contribute from "./pages/Contribute";
import Footer from "./components/Footer";
import InvestmentDetails from "./pages/InvestmentDetails";
import InvestNow from "./pages/InvestNow";
import SubmitProject from "./pages/SubmitProject";
import HostEvent from "./pages/HostEvent";
import EventRegistration from "./pages/EventRegistration";
import EnrollCourse from "./pages/EnrollCourse"; // Add import for EnrollCourse
import { Toaster } from "@/components/ui/toaster"
import MainHeader from "./components/MainHeader";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <MainHeader />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/community" element={<Community />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/events" element={<Events />} />
            <Route path="/all-events" element={<AllEvents />} />
            <Route path="/host-event" element={<HostEvent />} />
            <Route path="/event-registration/:eventId?" element={<EventRegistration />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/about" element={<About />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/investment/:id" element={<InvestmentDetails />} />
            <Route path="/invest-now" element={<InvestNow />} />
            <Route path="/submit-project" element={<SubmitProject />} />
            <Route path="/investments/enroll/:courseId" element={<EnrollCourse />} /> {/* Add route for EnrollCourse */}
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster />
    </Router>
  );
}

export default App;
