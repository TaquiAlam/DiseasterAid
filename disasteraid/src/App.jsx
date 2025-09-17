import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Dashboard from "./components/Dashboard.jsx";
import MapSection from "./components/MapSection.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import SOS from "./components/SOS.jsx";
import Training from "./components/Training.jsx";
import Volunteers from "./components/Volunteers.jsx";
import Resources from "./components/Resources.jsx";
import AI from "./components/AI.jsx";
import Logistics from "./components/Logistics.jsx";
import Notifications from "./components/Notifications.jsx";
import Analytics from "./components/Analytics.jsx";
import Donations from "./components/Donations.jsx";
import Offline from "./components/Offline.jsx";
import MentalHealth from "./components/MentalHealth.jsx";
import AlertSection from "./components/AlertSection.jsx";
import Shelter from "./components/Shelter.jsx";
import Medical from "./components/Medical.jsx";
import DonationSuccess from "./components/DonationSuccess.jsx";
import Trainingform from"./components/Trainingform.jsx";
import SlotBooking from "./components/SlotBooking.jsx";
import TutorialNotes from "./components/TutorialNotes.jsx";


export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<><Hero /><Dashboard /><MapSection /></>} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/sos" element={<SOS />} />
        <Route path="/training" element={<Training />} />
        <Route path="/volunteers" element={<Volunteers />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/logistics" element={<Logistics />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/donation-success" element={<DonationSuccess />} />
        <Route path="/offline" element={<Offline />} />
        <Route path="/mental-health" element={<MentalHealth />} />
        <Route path="/alerts" element={<AlertSection />} />
        <Route path="/shelters" element={<Shelter />} />
        <Route path="/medical" element={<Medical />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/slot-booking" element={<SlotBooking />} />
        <Route path="/TutorialNotes" element={<TutorialNotes />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/volunteer-form" element={<Trainingform />} />


      </Routes>
      <Footer />
    </Router>
  );
}
