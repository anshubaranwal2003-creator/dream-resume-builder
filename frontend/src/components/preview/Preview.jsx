import React from 'react'
import html2pdf from 'html2pdf.js'

import ProfessionalTemplate
from '../templates/ProfessionalTemplate'

import CreativeTemplate
from '../templates/CreativeTemplate'

import ModernTemplate
from '../templates/ModernTemplate'

import MinimalTemplate
from '../templates/MinimalTemplate'

import ExecutiveTemplate
from '../templates/ExecutiveTemplate'

import ClassicTemplate
from '../templates/ClassicTemplate'

export default function Preview() {

  const data = JSON.parse(
    localStorage.getItem('resumeData')
  )

  const selectedTemplate =
    localStorage.getItem(
      'selectedTemplate'
    )

  // DOWNLOAD PDF
  const downloadResume = () => {

    const element =
      document.getElementById('resume')

    const options = {

      margin: 0,

      filename: 'resume.pdf',

      image: {
        type: 'jpeg',
        quality: 1,
      },

      html2canvas: {
        scale: 1,
        useCORS: true,
      },

      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },

      pagebreak: {
        mode: ['avoid-all']
      }

    }

    html2pdf()
      .set(options)
      .from(element)
      .save()

  }

  return (

    <div
      className="
        bg-gray-300
        min-h-screen
        py-5
      "
    >

      {/* DOWNLOAD BUTTON */}
      <div
        className="
          flex
          justify-end
          px-5
          mb-5
        "
      >

        <button
          onClick={downloadResume}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
          "
        >
          Download PDF
        </button>

      </div>

      {/* TEMPLATE */}
      <div
        className="
          flex
          justify-center
        "
      >

        {
          selectedTemplate ===
          'professional' && (

            <ProfessionalTemplate
              data={data}
            />

          )
        }

        {
          selectedTemplate ===
          'creative' && (

            <CreativeTemplate
              data={data}
            />

          )
        }

        {
          selectedTemplate ===
          'modern' && (

            <ModernTemplate
              data={data}
            />

          )
        }

        {
          selectedTemplate ===
          'minimal' && (

            <MinimalTemplate
              data={data}
            />

          )
        }

        {
          selectedTemplate ===
          'executive' && (

            <ExecutiveTemplate
              data={data}
            />

          )
        }

        {
          selectedTemplate ===
          'classic' && (

            <ClassicTemplate
              data={data}
            />

          )
        }

      </div>

    </div>

  )

}