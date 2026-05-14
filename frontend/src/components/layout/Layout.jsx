import {

  LayoutDashboard,
  FileText,
  Palette,
  ScanSearch,
  Settings,
  LogOut

} from 'lucide-react'

import {

  Link,
  Outlet,
  useNavigate

} from 'react-router-dom'

export default function Layout() {

  // NAVIGATE
  const navigate = useNavigate()

  // PROFILE DATA
  const profile =
    JSON.parse(
      localStorage.getItem(
        'profile'
      )
    )

  // LOGOUT FUNCTION
  const handleLogout = () => {

    localStorage.clear()

    navigate('/login')

  }

  return (

    <div className="
      flex
      min-h-screen
      bg-gray-100
    ">

      {/* SIDEBAR */}
      <div className="
        w-[260px]
        bg-gradient-to-b
        from-blue-700
        to-indigo-900
        text-white
        p-5
        flex
        flex-col
        justify-between
      ">

        {/* TOP */}
        <div>

          {/* LOGO */}
          <h1 className="
            text-4xl
            font-bold
            leading-tight
            mb-10
          ">

            Resume
            <br />
            Builder

          </h1>

          {/* MENU */}
          <div className="
            flex
            flex-col
            gap-4
          ">

            {/* DASHBOARD */}
            <Link
              to="/dashboard"

              className="
                flex
                items-center
                gap-3
                bg-blue-500
                hover:bg-blue-600
                px-5
                py-4
                rounded-xl
                text-lg
                font-medium
                transition-all
              "
            >

              <LayoutDashboard
                size={22}
              />

              Dashboard

            </Link>

            {/* MY RESUMES */}
            <Link
              to="/my-resumes"

              className="
                flex
                items-center
                gap-3
                hover:bg-white/10
                px-5
                py-4
                rounded-xl
                text-lg
                transition-all
              "
            >

              <FileText
                size={22}
              />

              My Resumes

            </Link>

            {/* TEMPLATES */}
            <Link
              to="/templates"

              className="
                flex
                items-center
                gap-3
                hover:bg-white/10
                px-5
                py-4
                rounded-xl
                text-lg
                transition-all
              "
            >

              <Palette
                size={22}
              />

              Templates

            </Link>

            {/* ATS */}
            <Link
              to="/ats"

              className="
                flex
                items-center
                gap-3
                hover:bg-white/10
                px-5
                py-4
                rounded-xl
                text-lg
                transition-all
              "
            >

              <ScanSearch
                size={22}
              />

              ATS Analyzer

            </Link>

            {/* SETTINGS */}
            <Link
              to="/settings"

              className="
                flex
                items-center
                gap-3
                hover:bg-white/10
                px-5
                py-4
                rounded-xl
                text-lg
                transition-all
              "
            >

              <Settings
                size={22}
              />

              Settings

            </Link>

          </div>

        </div>

        {/* BOTTOM */}
        <div>

          {/* PROFILE */}
          <div className="
            border-t
            border-white/30
            pt-5
            mb-5
          ">

            <p className="
              text-gray-300
              text-sm
            ">
              Logged in as
            </p>

            <h2 className="
              text-xl
              font-semibold
              mt-1
            ">

              {
                profile?.name ||
                'User'
              }

            </h2>

            <p className="
              text-gray-300
              text-sm
              mt-1
              break-all
            ">

              {
                profile?.email ||
                'user@gmail.com'
              }

            </p>

          </div>

          {/* LOGOUT */}
          <button

            onClick={handleLogout}

            className="
              w-full
              bg-red-500
              hover:bg-red-600
              text-white
              py-3
              rounded-xl
              flex
              items-center
              justify-center
              gap-2
              text-lg
              font-semibold
              transition-all
            "
          >

            <LogOut
              size={20}
            />

            Logout

          </button>

        </div>

      </div>

      {/* PAGE CONTENT */}
      <div className="
        flex-1
        p-8
      ">

        <Outlet />

      </div>

    </div>

  )

}