export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">

      <h2 className="text-3xl font-bold text-center mb-12">
        What Our Clients Say
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 px-6">

        <div className="p-6 shadow rounded-lg">
          <p className="text-gray-600">
            "Accredian helped our employees upskill in data science."
          </p>
          <p className="font-semibold mt-4">
            HR Manager
          </p>
        </div>

        <div className="p-6 shadow rounded-lg">
          <p className="text-gray-600">
            "Excellent training programs for our engineering team."
          </p>
          <p className="font-semibold mt-4">
            CTO
          </p>
        </div>

      </div>

    </section>
  )
}