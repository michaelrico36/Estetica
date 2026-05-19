export default function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">

      {/* HERO */}
      <section className="py-24 px-6 bg-pink-50 text-center">

        <div className="max-w-4xl mx-auto">

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Medicina Estética Premium
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            Botox • Ácido Hialurónico • Rejuvenecimiento Facial
          </p>

          <button className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl">
            Agenda Tu Cita
          </button>

        </div>
      </section>

      {/* SERVICIOS */}
      <section className="py-20 px-6 bg-white">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-14">
            Nuestros Servicios
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* CARD 1 */}
            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300">

              <h3 className="text-2xl font-bold mb-4">
                Botox
              </h3>

              <p className="text-gray-600">
                Reduce líneas de expresión y rejuvenece tu rostro.
              </p>

            </div>

            {/* CARD 2 */}
            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300">

              <h3 className="text-2xl font-bold mb-4">
                Ácido Hialurónico
              </h3>

              <p className="text-gray-600">
                Armoniza y define tu rostro con resultados naturales.
              </p>

            </div>

            {/* CARD 3 */}
            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300">

              <h3 className="text-2xl font-bold mb-4">
                Rejuvenecimiento Facial
              </h3>

              <p className="text-gray-600">
                Tecnología moderna para revitalizar la piel.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* VIDEO YOUTUBE */}
      <section className="py-20 px-6 bg-black">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-10">
            Conoce Nuestra Clínica
          </h2>

          <div className="overflow-hidden rounded-3xl shadow-2xl">

            <iframe
              className="w-full h-[300px] md:h-[700px]"
              src="https://www.youtube.com/embed/5EDU4sTbbvM?autoplay=1&mute=1&loop=1&playlist=5EDU4sTbbvM"
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>

          </div>

        </div>
      </section>

      {/* FORMULARIO */}
      <section className="py-20 px-6 bg-gray-100">

        <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-2xl">

          <h2 className="text-4xl font-bold text-center mb-10">
            Agenda Tu Valoración
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Nombre completo"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500"
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500"
            />

            <input
              type="tel"
              placeholder="Número de teléfono"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500"
            />

            <textarea
              rows="5"
              placeholder="¿Qué tratamiento deseas realizarte?"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-lg"
            >
              Solicitar Información
            </button>

          </form>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pink-500 text-center px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Resalta Tu Belleza Natural
        </h2>

        <p className="text-white text-xl mb-8">
          Atención profesional y resultados premium.
        </p>

        <button className="bg-white text-pink-500 px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300">
          Contáctanos
        </button>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-8">

        <p className="text-lg">
          © 2026 Medicina Estética Premium
        </p>

      </footer>

      {/* BOTON WHATSAPP */}
      <a
        href="https://wa.me/573001112233"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="WhatsApp"
          className="w-9 h-9"
        />
      </a>

    </div>
  );
}
