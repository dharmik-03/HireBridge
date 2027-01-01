
import { lazy,Suspense } from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Loading from "./UI/Loading"
import MainLayout from "./layouts/MainLayout"
import ProtectedRoute from "./components/ProtectedRoute"
import PublicRoute from "./components/PublicRoute"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


const Home = lazy(() => import("./pages/home"))
const Login = lazy(() => import("./pages/Login"))
const Register = lazy(() => import("./pages/Register"))
const Jobs = lazy(() => import("./pages/Jobs"))

const CandidateDashboard = lazy(() => import("./pages/candidate/CandidateDashboard"))
const RecruiterDashboard = lazy(() => import("./pages/recruiter/RecruiterDashboard"))
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"))


const NotFound = lazy(() => import("./pages/NotFound"))
const JobDetails = lazy(() => import("./pages/JobDetails"))

const CandidateProfile = lazy(() => import("./pages/candidate/candidateProfile"))
const CandidateApplications = lazy(() => import("./pages/candidate/MyApplications"))
const CompanyProfile = lazy(() => import("./pages/recruiter/CompanyProfile"))

const JobForm = lazy(() => import("./pages/recruiter/JobForm"))
const MyJobs = lazy(() => import("./pages/recruiter/MyJobs"))
const ReceivedApplications = lazy(() => import("./pages/recruiter/ReceivedApplication"))


const ManageUsers = lazy(() => import("./pages/admin/ManageUsers"))
const ManageJobs = lazy(() => import("./pages/admin/ManageJobs"))

const Unauthorized=lazy(()=>import("./pages/Unauthorized"))


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/login",
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        )
      },
      {
        path: "/register",
        element: (
          <PublicRoute>
            <Register />
          </PublicRoute>
        )
      },
      {
        path: "/jobs",
        element: <Jobs />
      },
      {
        path: "/candidate/dashboard",
        element: (
          <ProtectedRoute role="candidate">
            <CandidateDashboard />
          </ProtectedRoute>
        )
      },
      {
        path: "/recruiter/dashboard",
        element: (
          <ProtectedRoute role="recruiter">
            <RecruiterDashboard />
          </ProtectedRoute>
        )
      },
      {
        path: "/admin/dashboard",
        element: (
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        )
      },
      {

        path: "/jobs/:id",
        element: <JobDetails />
      },
      {
        path: "/candidate/profile",
        element:
          <ProtectedRoute role="candidate">
            <CandidateProfile />
          </ProtectedRoute>
      },
      {
        path: "/candidate/applications",
        element:
          <ProtectedRoute role="candidate">
            <CandidateApplications />
          </ProtectedRoute>
      }
      ,
      {
        path: "recruiter/profile",
        element:
          <ProtectedRoute role="recruiter">
            <CompanyProfile />
          </ProtectedRoute>
      },
      {
        path: "recruiter/create-job",
        element:

          <ProtectedRoute role="recruiter">
            <JobForm key="create" />
          </ProtectedRoute>
      },
      {
        path: "recruiter/edit-job/:id",
        element: <ProtectedRoute role="recruiter">
          <JobForm key="edit" />
        </ProtectedRoute>
      },
      {
        path: "recruiter/my-jobs",
        element: <ProtectedRoute role="recruiter">
          <MyJobs />
        </ProtectedRoute>
      },

      {
        path: "recruiter/applications",
        element: <ProtectedRoute role="recruiter">
          <ReceivedApplications />
        </ProtectedRoute>
      },
      {
        path: "admin/users",
        element: <ProtectedRoute role="admin">
          <ManageUsers />
        </ProtectedRoute>
      },
      {
        path:"admin/jobs",
        element:(
          <ProtectedRoute role="admin">
            <ManageJobs/>
          </ProtectedRoute>
        )
      },
      {
        path:"unauthorized",
        element:<Unauthorized/>
      },
      {
        path: "*",
        element: <NotFound />

      }

    ]
  }
])


const App = () => {
  return (
    <Suspense fallback={<Loading />}>


      <RouterProvider router={router} />

      <ToastContainer position="top-right" autoClose={3000}/>

    </Suspense>
  )
}

export default App