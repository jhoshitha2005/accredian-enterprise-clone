export default function Navbar() {
  return (
    <nav className="w-full shadow-md bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-xl font-bold text-blue-600">
          Accredian
        </h1>

        <div className="flex items-center gap-6">

          <a href="#features" className="text-gray-700 hover:text-blue-600">
            Features
          </a>

          <a href="#enterprise" className="text-gray-700 hover:text-blue-600">
            Enterprise
          </a>

          <a href="#testimonials" className="text-gray-700 hover:text-blue-600">
            Testimonials
          </a>

          <a
            href="#lead-form"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Book Demo
          </a>

        </div>
      </div>
    </nav>
  )
}