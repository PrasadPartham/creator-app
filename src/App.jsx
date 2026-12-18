
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AuthModal from "./components/AuthModal";
import DashboardLayout from "./components/DashboardLayout";

function AppContent() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              onOpenAuth={() => setIsAuthOpen(true)}
              onPreviewDashboard={() => navigate("/dashboard")}
            />
          }
        />

        <Route
          path="/dashboard"
          element={<DashboardLayout />}
        />

        <Route
          path="/dashboard/availability"
          element={<DashboardLayout />}
        />
      </Routes>


      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onComplete={() => {
          setIsAuthOpen(false);
          navigate("/dashboard");
        }}
      />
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



// import { useState } from "react";
// import LandingPage from "./pages/LandingPage";
// import AuthModal from "./components/AuthModal";
// import DashboardLayout from "./components/DashboardLayout";

// function App() {
//   const [isAuthOpen, setIsAuthOpen] = useState(false);
//   const [showDashboard, setShowDashboard] = useState(false);

//   return (
//     <>
//       {showDashboard ? (
//         <DashboardLayout />
//       ) : (
//         <LandingPage
//           onOpenAuth={() => setIsAuthOpen(true)}
//           onPreviewDashboard={() => setShowDashboard(true)}
//         />
//       )}

//       <AuthModal
//         isOpen={isAuthOpen}
//         onClose={() => setIsAuthOpen(false)}
//         onComplete={() => {
//           setIsAuthOpen(false);
//           setShowDashboard(true);
//         }}
//       />
//     </>
//   );
// }

// export default App;
