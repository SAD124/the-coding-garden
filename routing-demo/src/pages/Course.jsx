import React from 'react'
import Header from '../common/Header'

const Course = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="text-center mt-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">Course Page</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Welcome to our coursepage! Explore the content below to learn more about our platform and services.
        </p>
      </section>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto mt-10 px-6 leading-relaxed space-y-4">
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident repudiandae, perferendis odit dignissimos vero eius.</p>
      </section>

      {/* Footer */}
      <footer className="mt-16 py-6 bg-blue-900 text-white text-center">
        © {new Date().getFullYear()} Your Website Name — All Rights Reserved.
      </footer>
    </div>
  )
}

export default Course