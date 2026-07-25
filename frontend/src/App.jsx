import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthPage } from "./pages/authPage";
import { HomePage } from "./pages/homepage";
import { DashboardPage } from "./pages/dashboard";
import { GoalPage } from "./pages/goalpage";
import { TimerPage } from "./pages/timerpage";
import { MoodBoard } from "./pages/moodboard";
import { FeatureStudio } from "./pages/FeatureStudio";


function AppContent() {
    const location = useLocation();

    return (
        <>
            {location.pathname !== "/" && <Navbar />}

            <Routes>
                <Route path="/" element={<AuthPage />} />
                <Route path="/homepage" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/goalboard" element={<GoalPage />} />
                <Route path="/timerpage" element={<TimerPage />} />
                <Route path="/moodboard" element={<MoodBoard />} />
                <Route path="/feature-studio" element={<FeatureStudio/>}/>
            </Routes>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;