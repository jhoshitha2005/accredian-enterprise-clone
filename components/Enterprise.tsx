export default function Enterprise() {
  return (
    <section id="enterprise" className="py-20 bg-gray-50">

      <h2 className="text-3xl font-bold text-center mb-12">
        Why Enterprises Choose Us
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 px-6">

        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-semibold text-xl mb-2">
            Custom Training
          </h3>
          <p className="text-gray-600">
            Programs tailored for enterprise workforce development.
          </p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-semibold text-xl mb-2">
            Real Projects
          </h3>
          <p className="text-gray-600">
            Hands-on learning with real world case studies.
          </p>
        </div>

      </div>

    </section>
  )
}