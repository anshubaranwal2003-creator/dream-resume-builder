import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'

import Layout from './components/layout/Layout'

import Dashboard from './components/dashboard/Dashboard'

import Editor from './components/editor/Editor'

import Preview from './components/preview/Preview'

import AtsAnalyzer from './components/ats/AtsAnalyzer'

import MyResumes from './components/resumes/MyResumes'

import Templates from './components/templates/Templates'

import Settings from './components/settings/Settings'

import Login from './components/auth/Login'

import Register from './components/auth/Register'

export default function App() {

  return (

    <Router>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* MAIN LAYOUT */}
        <Route
          path="/"
          element={<Layout />}
        >

          {/* DASHBOARD */}
          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          {/* EDITOR */}
          <Route
            path="editor/:id"
            element={<Editor />}
          />

          {/* PREVIEW */}
          <Route
            path="preview/:id"
            element={<Preview />}
          />

          {/* ATS */}
          <Route
            path="ats"
            element={<AtsAnalyzer />}
          />

          {/* MY RESUMES */}
          <Route
            path="my-resumes"
            element={<MyResumes />}
          />

          {/* TEMPLATES */}
          <Route
            path="templates"
            element={<Templates />}
          />

          {/* SETTINGS */}
          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>

      </Routes>

    </Router>

  )

}