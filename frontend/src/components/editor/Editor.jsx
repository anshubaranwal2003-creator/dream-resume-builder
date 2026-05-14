import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Editor() {

  const navigate = useNavigate()

  const [saved, setSaved] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    skills: '',
    university: '',
    degree: '',
    experience: '',
    projects: '',
    certifications: '',
    linkedin: '',
    github: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = () => {

    localStorage.setItem(
      'resumeData',
      JSON.stringify(formData)
    )

    setSaved(true)

    alert('Resume Saved Successfully ✅')
  }

  const handlePreview = () => {

    localStorage.setItem(
      'resumeData',
      JSON.stringify(formData)
    )

    navigate('/preview/1')
  }

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <div className="bg-white rounded-2xl shadow p-10">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-blue-700 mb-10">
          Resume Builder
        </h1>

        {/* Personal Info */}
        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

        </div>

        {/* Summary */}
        <textarea
          name="summary"
          placeholder="Professional Summary"
          className="border p-4 rounded-xl w-full mt-6 h-40"
          onChange={handleChange}
        />

        {/* Skills */}
        <input
          type="text"
          name="skills"
          placeholder="Skills (React, Java, SQL)"
          className="border p-4 rounded-xl w-full mt-6"
          onChange={handleChange}
        />

        {/* Education */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <input
            type="text"
            name="university"
            placeholder="College / University"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="degree"
            placeholder="Degree"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

        </div>

        {/* Experience */}
        <textarea
          name="experience"
          placeholder="Work Experience"
          className="border p-4 rounded-xl w-full mt-6 h-40"
          onChange={handleChange}
        />

        {/* Projects */}
        <textarea
          name="projects"
          placeholder="Projects"
          className="border p-4 rounded-xl w-full mt-6 h-40"
          onChange={handleChange}
        />

        {/* Certifications */}
        <textarea
          name="certifications"
          placeholder="Certifications"
          className="border p-4 rounded-xl w-full mt-6 h-28"
          onChange={handleChange}
        />

        {/* Profiles */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn Profile"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="github"
            placeholder="GitHub Profile"
            className="border p-4 rounded-xl"
            onChange={handleChange}
          />

        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            {saved ? 'Saved ✅' : 'Save Resume'}
          </button>

          <button
            onClick={handlePreview}
            className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-xl"
          >
            Preview Resume
          </button>

        </div>

      </div>

    </div>
  )
}