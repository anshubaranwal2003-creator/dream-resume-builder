import { useState } from 'react'

export default function Settings() {

  const [profile, setProfile] =
    useState({

      name: '',
      email: '',
      phone: '',
      location: '',
      bio: '',

      image:
        localStorage.getItem(
          'profileImage'
        ) || ''

    })

  // INPUT CHANGE
  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]:
        e.target.value,

    })

  }

  // IMAGE CHANGE
  const handleImage = (e) => {

    const file =
      e.target.files[0]

    if (file) {

      const reader =
        new FileReader()

      reader.onloadend = () => {

        setProfile({

          ...profile,

          image: reader.result

        })

      }

      reader.readAsDataURL(file)

    }

  }

  // SUBMIT
  const handleSubmit = (e) => {

    e.preventDefault()

    localStorage.setItem(

      'profile',

      JSON.stringify(profile)

    )

    localStorage.setItem(
      'profileImage',
      profile.image
    )

    alert(
      'Profile Updated Successfully ✅'
    )

  }

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      to-indigo-200
      flex
      justify-center
      items-center
      p-10
    ">

      <div className="
        w-full
        max-w-5xl
        bg-white/80
        backdrop-blur-lg
        rounded-[40px]
        shadow-2xl
        overflow-hidden
        grid
        md:grid-cols-[320px_1fr]
      ">

        {/* LEFT PANEL */}
        <div className="
          bg-gradient-to-b
          from-blue-700
          to-indigo-800
          text-white
          p-10
          flex
          flex-col
          items-center
          justify-center
        ">

          {/* PROFILE IMAGE */}
          <div className="
            relative
            mb-6
          ">

            <img
              src={
                profile.image ||

                'https://i.pravatar.cc/300'
              }

              alt="profile"

              className="
                w-40
                h-40
                rounded-full
                object-cover
                border-4
                border-white
                shadow-xl
              "
            />

            {/* EDIT BUTTON */}
            <label
              className="
                absolute
                bottom-2
                right-2
                bg-yellow-400
                text-black
                px-3
                py-1
                rounded-full
                cursor-pointer
                text-xs
                font-bold
                shadow-md
              "
            >

              Edit

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImage}
              />

            </label>

          </div>

          {/* NAME */}
          <h2 className="
            text-3xl
            font-bold
            text-center
          ">

            {
              profile.name ||
              'Your Name'
            }

          </h2>

          {/* BIO */}
          <p className="
            mt-4
            text-blue-100
            text-center
            leading-7
          ">

            {
              profile.bio ||

              'Manage your profile and resume information here.'
            }

          </p>

        </div>

        {/* RIGHT PANEL */}
        <div className="p-10">

          <h1 className="
            text-5xl
            font-extrabold
            text-blue-700
            mb-10
          ">
            Edit Profile
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* FULL NAME */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={profile.name}
              onChange={handleChange}
              className="
                w-full
                bg-gray-100
                rounded-2xl
                px-5
                py-4
                outline-none
              "
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={profile.email}
              onChange={handleChange}
              className="
                w-full
                bg-gray-100
                rounded-2xl
                px-5
                py-4
                outline-none
              "
            />

            {/* PHONE */}
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={profile.phone}
              onChange={handleChange}
              className="
                w-full
                bg-gray-100
                rounded-2xl
                px-5
                py-4
                outline-none
              "
            />

            {/* LOCATION */}
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={profile.location}
              onChange={handleChange}
              className="
                w-full
                bg-gray-100
                rounded-2xl
                px-5
                py-4
                outline-none
              "
            />

            {/* BIO */}
            <textarea
              name="bio"
              rows="4"
              placeholder="Short Bio"
              value={profile.bio}
              onChange={handleChange}
              className="
                w-full
                bg-gray-100
                rounded-2xl
                px-5
                py-4
                outline-none
                resize-none
              "
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="
                w-full
                bg-gradient-to-r
                from-blue-600
                to-indigo-700
                text-white
                py-4
                rounded-2xl
                font-bold
                text-lg
                hover:scale-[1.02]
                transition-all
              "
            >

              Save Profile

            </button>

          </form>

        </div>

      </div>

    </div>

  )

}