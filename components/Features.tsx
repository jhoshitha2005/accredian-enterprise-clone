export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">

      <h2 className="text-3xl font-bold text-center mb-12">
        Our Features
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        <div className="p-6 shadow rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-2">
            Industry Programs
          </h3>
          <p className="text-gray-600">
            Courses designed with industry leaders.
          </p>
        </div>

        <div className="p-6 shadow rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-2">
            Expert Mentors
          </h3>
          <p className="text-gray-600">
            Learn from experienced professionals.
          </p>
        </div>

        <div className="p-6 shadow rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-2">
            Career Growth
          </h3>
          <p className="text-gray-600">
            Upskill employees for modern tech roles.
          </p>
        </div>

      </div>

    </section>
  )
}