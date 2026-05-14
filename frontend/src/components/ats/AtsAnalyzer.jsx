import {

  ScanSearch,
  ShieldCheck,
  AlertTriangle,
  Sparkles

} from 'lucide-react'

export default function AtsAnalyzer() {

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-slate-100
      to-blue-100
      p-8
    ">

      {/* MAIN */}
      <div className="
        max-w-5xl
        mx-auto
        bg-white
        rounded-[30px]
        shadow-xl
        overflow-hidden
      ">

        {/* TOP */}
        <div className="
          bg-gradient-to-r
          from-indigo-700
          via-blue-600
          to-cyan-500
          p-8
          text-white
          relative
        ">

          <div className="
            flex
            justify-between
            items-center
            flex-wrap
            gap-6
          ">

            {/* LEFT */}
            <div className="
              flex
              items-center
              gap-5
            ">

              <div className="
                w-20
                h-20
                rounded-3xl
                bg-white/20
                backdrop-blur-lg
                flex
                items-center
                justify-center
                border
                border-white/30
              ">

                <ScanSearch size={40} />

              </div>

              <div>

                <h1 className="
                  text-5xl
                  font-extrabold
                ">
                  ATS Analyzer
                </h1>

                <p className="
                  mt-2
                  text-blue-100
                  text-lg
                ">
                  Smart AI Resume Checking System
                </p>

              </div>

            </div>

            {/* SCORE CIRCLE */}
            <div className="
              w-32
              h-32
              rounded-full
              border-[10px]
              border-white/30
              flex
              items-center
              justify-center
              bg-white/10
              backdrop-blur-lg
              shadow-lg
            ">

              <div className="text-center">

                <h2 className="
                  text-4xl
                  font-bold
                ">
                  85%
                </h2>

                <p className="
                  text-sm
                ">
                  Score
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* BODY */}
        <div className="p-8">

          {/* STATUS CARDS */}
          <div className="
            grid
            md:grid-cols-3
            gap-5
            mb-8
          ">

            {/* CARD */}
            <div className="
              bg-green-50
              border
              border-green-100
              rounded-3xl
              p-6
              hover:scale-105
              transition
            ">

              <ShieldCheck
                className="
                  text-green-500
                  mb-4
                "
                size={40}
              />

              <h3 className="
                text-xl
                font-bold
              ">
                ATS Friendly
              </h3>

              <p className="
                text-gray-600
                mt-2
              ">
                Resume structure is good for ATS systems
              </p>

            </div>

            {/* CARD */}
            <div className="
              bg-yellow-50
              border
              border-yellow-100
              rounded-3xl
              p-6
              hover:scale-105
              transition
            ">

              <Sparkles
                className="
                  text-yellow-500
                  mb-4
                "
                size={40}
              />

              <h3 className="
                text-xl
                font-bold
              ">
                Keyword Match
              </h3>

              <p className="
                text-gray-600
                mt-2
              ">
                Add more job-related keywords for better ranking
              </p>

            </div>

            {/* CARD */}
            <div className="
              bg-red-50
              border
              border-red-100
              rounded-3xl
              p-6
              hover:scale-105
              transition
            ">

              <AlertTriangle
                className="
                  text-red-500
                  mb-4
                "
                size={40}
              />

              <h3 className="
                text-xl
                font-bold
              ">
                Need Improvement
              </h3>

              <p className="
                text-gray-600
                mt-2
              ">
                Add achievements and leadership experience
              </p>

            </div>

          </div>

          {/* PROGRESS */}
          <div className="
            bg-gray-100
            rounded-3xl
            p-6
          ">

            <div className="
              flex
              justify-between
              mb-3
            ">

              <p className="
                text-lg
                font-semibold
              ">
                Resume Performance
              </p>

              <p className="
                text-blue-700
                font-bold
              ">
                85%
              </p>

            </div>

            <div className="
              w-full
              h-6
              bg-white
              rounded-full
              overflow-hidden
            ">

              <div className="
                h-6
                rounded-full
                bg-gradient-to-r
                from-blue-600
                to-cyan-400
                w-[85%]
              ">

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}