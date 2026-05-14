import { useNavigate } from 'react-router-dom'

import {
  Plus,
  FileText,
  Download,
  LayoutTemplate
} from 'lucide-react'

export default function Dashboard() {

  const navigate = useNavigate()

  const data = JSON.parse(
    localStorage.getItem('resumeData')
  )

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-5xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Manage and create your professional resumes
          </p>

        </div>

        {/* CREATE BUTTON */}
        <button

          onClick={() => navigate('/editor/1')}

          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            shadow-lg
            flex
            items-center
            gap-2
          "
        >

          <Plus size={20} />

          Create Resume

        </button>

      </div>

      {/* STATS */}
      <div className="
        grid
        grid-cols-1
        md:grid-cols-4
        gap-6
        mb-10
      ">

        {/* TOTAL RESUMES */}
        <div

          onClick={() => navigate('/my-resumes')}

          className="
            bg-white
            rounded-2xl
            p-6
            shadow
            cursor-pointer
            hover:shadow-lg
            transition
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Total Resumes
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {data ? 1 : 0}
              </h2>

            </div>

            <FileText
              className="text-blue-600"
              size={34}
            />

          </div>

        </div>

        {/* CREATED */}
        <div

          onClick={() => navigate('/editor/1')}

          className="
            bg-white
            rounded-2xl
            p-6
            shadow
            cursor-pointer
            hover:shadow-lg
            transition
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Resumes Created
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {data ? 1 : 0}
              </h2>

            </div>

            <Plus
              className="text-blue-600"
              size={34}
            />

          </div>

        </div>

        {/* DOWNLOADS */}
        <div

          onClick={() => navigate('/preview/1')}

          className="
            bg-white
            rounded-2xl
            p-6
            shadow
            cursor-pointer
            hover:shadow-lg
            transition
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Downloads
              </p>

              <h2 className="text-4xl font-bold mt-2">
                1
              </h2>

            </div>

            <Download
              className="text-blue-600"
              size={34}
            />

          </div>

        </div>

        {/* TEMPLATES */}
        <div

          onClick={() => navigate('/templates')}

          className="
            bg-white
            rounded-2xl
            p-6
            shadow
            cursor-pointer
            hover:shadow-lg
            transition
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Templates
              </p>

              <h2 className="text-4xl font-bold mt-2">
                6
              </h2>

            </div>

            <LayoutTemplate
              className="text-blue-600"
              size={34}
            />

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* RECENT RESUMES */}
        <div className="
          bg-white
          rounded-2xl
          shadow
          p-6
        ">

          <div className="
            flex
            justify-between
            items-center
            mb-6
          ">

            <h2 className="text-2xl font-bold">
              Recent Resumes
            </h2>

            <button

              onClick={() => navigate('/my-resumes')}

              className="text-blue-600 font-medium"
            >
              View All
            </button>

          </div>

          <div className="space-y-4">

            {data ? (

              <div className="
                border
                rounded-xl
                p-4
                flex
                justify-between
                items-center
              ">

                <div>

                  <h3 className="font-semibold">
                    {data?.fullName} Resume
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {data?.degree}
                  </p>

                </div>

                <button

                  onClick={() => navigate('/preview/1')}

                  className="
                    bg-blue-100
                    text-blue-700
                    px-4
                    py-2
                    rounded-lg
                    hover:bg-blue-200
                    transition
                  "
                >
                  View
                </button>

              </div>

            ) : (

              <p className="text-gray-500">
                No Resume Found
              </p>

            )}

          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="
          bg-white
          rounded-2xl
          shadow
          p-6
        ">

          <h2 className="text-2xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="space-y-4">

            {/* CREATE */}
            <div

              onClick={() => navigate('/editor/1')}

              className="
                border
                rounded-xl
                p-5
                hover:bg-gray-50
                cursor-pointer
                transition
              "
            >

              <h3 className="font-semibold">
                Create New Resume
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                Start building your resume
              </p>

            </div>

            {/* TEMPLATE */}
            <div

              onClick={() => navigate('/templates')}

              className="
                border
                rounded-xl
                p-5
                hover:bg-gray-50
                cursor-pointer
                transition
              "
            >

              <h3 className="font-semibold">
                Choose Template
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                Select professional template
              </p>

            </div>

            {/* ATS */}
            <div

              onClick={() => navigate('/ats')}

              className="
                border
                rounded-xl
                p-5
                hover:bg-gray-50
                cursor-pointer
                transition
              "
            >

              <h3 className="font-semibold">
                ATS Score Analyzer
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                Improve resume quality
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}