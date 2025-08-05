import { createBrowserRouter } from "react-router-dom";
import ProposalDashboardLayout from "./Layout/ProposalDashboardLayout";
import ProposalDashboard from "./Pages/ProposalDashboard/ProposalDashboard";
// import DashboardPage from "./pages/DashboardPage/DashboardPage";
// import Clients from "./pages/Clients/Clients";
// import TeamMeMberProfile from "./pages/Teammemberprofile/TeamMeMberProfile";
// import ClientDashboard from "./pages/ClientDashboard/ClientDashboard";
// import ReportDashboard from "./pages/ReportDashboard/ReportDashboard";


const router = createBrowserRouter([
    {
        path:'/',
        element:<ProposalDashboardLayout />,
        children:[
            {
              element:<ProposalDashboard />,
              index:true
            },
            // {
            //     path:'clients',
            //     element:<Clients />
            // },
            //   {
            //   path:'proposals',
            //   element:<DashboardPage />
            // },
            // {
            //   path:'profile',
            //   element:<TeamMeMberProfile />
            // },
            // {
            //   path:'reportdashboard',
            //   element:<ReportDashboard />
            // }
        ]
    }
])

export default router;