"use client"

export default function LeadForm() {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Lead captured successfully!")
  }

  return (
    <section id="lead-form" className="py-20 bg-gray-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        Request Enterprise Demo
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white p-8 shadow rounded-lg space-y-4"
      >

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="text"
          placeholder="Company Name"
          className="w-full border p-3 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Submit
        </button>

      </form>

    </section>
  )
}