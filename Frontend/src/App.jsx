import { Navigate, Route, Routes } from "react-router-dom";
import BaseLayout from "./components/BaseLayout";
import AdminDashboard from "./pages/AdminDashboard";
import BudgetCalculator from "./pages/BudgetCalculator";
import ExploreDestinations from "./pages/ExploreDestinations";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";
import Restaurants from "./pages/Restaurants";
import RoutePlanner from "./pages/RoutePlanner";
import SavedTrips from "./pages/SavedTrips";
import TripPlanner from "./pages/TripPlanner";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore-destinations" element={<ExploreDestinations />} />
        <Route path="/route-planner" element={<RoutePlanner />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/trip-planner" element={<TripPlanner />} />
        <Route path="/budget-calculator" element={<BudgetCalculator />} />
        <Route path="/saved-trips" element={<SavedTrips />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
