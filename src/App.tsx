import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import MainContent from "./components/pages/MainContent";
import UsersPage from "./components/pages/Users/UsersPage";
import UserDetails from "./components/pages/Users/UserDetails";
import BillingPage from "./components/pages/Account-Pages/Billing";
import TeamPage from "./components/pages/Account-Pages/Team";
import SubscriptionPage from "./components/pages/Account-Pages/Subscription";
import InboxPage from "./components/pages/Inbox/InboxPage";
import CalendarPage from "./components/pages/Calendar/CalendarPage";
import SettingsPage from "./components/pages/Settings/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Layout */}
        <Route path="/" element={<Layout />}>
          {/* Main Content */}
          <Route index element={<MainContent />} />
          {/* User Routes */}
          <Route path="users">
            <Route index element={<UsersPage />} />
            <Route path=":userId" element={<UserDetails />} />
          </Route>

          {/* Account Pages */}
          <Route path="billing" element={<BillingPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="subscription" element={<SubscriptionPage />} />

          {/* Other Pages */}
          <Route path="inbox" element={<InboxPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
