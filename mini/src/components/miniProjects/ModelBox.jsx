import React, { useState } from 'react'

const ModelBox = () => {
  const [pstatus, setPstatus] = useState(false)
  const [modalstatus, setModalstatus] = useState(false)

  return (
    <div>
      {/* Enquire Now Button */}
      <button
        onClick={() => setModalstatus(true)}
        className="fixed right-[-30px] top-[100px] rotate-90 bg-blue-500 text-white px-4 py-2 rounded shadow-md"
      >
        Enquire Now
      </button>

      {/* Modal Overlay */}
      {modalstatus && (
        <div
          onClick={() => setModalstatus(false)}
          className="fixed top-0 left-0 w-full h-full bg-black/50 transition-opacity duration-300"
        ></div>
      )}

      {/* Modal Box */}
      <div
        className={`fixed left-1/2 ${
          modalstatus ? 'top-1/2' : '-top-[500%]'
        } w-[320px] h-[320px] bg-white transition-all duration-300 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg p-6`}
      >
        <h3 className="text-xl font-semibold text-center mb-4">Inquiry Now</h3>

        <input
          type={pstatus ? 'text' : 'password'}
          placeholder="Enter password"
          className="border border-gray-300 px-3 py-2 w-full rounded-md mb-3"
        />
        <button
          onClick={() => setPstatus(!pstatus)}
          className="bg-gray-600 text-white px-4 py-2 rounded-md w-full mb-3"
        >
            {pstatus ? 'Hide Password' : 'Show Password'}
        </button>

        <div className="flex justify-between mt-4">
          <button className="bg-red-500 text-white px-4 py-2 rounded-md">
            Error
          </button>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-md">
            Demo
          </button>
        </div>

        <button
          onClick={() => setModalstatus(false)}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-lg"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default ModelBox
