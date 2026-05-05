import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import { ThemeProvider } from "./context/ThemeContext.jsx"
import LoadingSpinner from "./components/LoadingSpinner"
import ErrorBoundary from "./components/ErrorBoundary"

const Layout = lazy(() => import("./components/Layout"))
const HomePage = lazy(() => import("./pages/HomePage"))
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"))
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"))
const ProjectDetailsPage = lazy(() => import("./pages/ProjectDetailsPage"))
const ServiceDetailsPage = lazy(() => import("./pages/ServiceDetailsPage"))
const TermsPage = lazy(() => import("./pages/TermsPage"))

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                <Route path="/services/:slug" element={<ServiceDetailsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
