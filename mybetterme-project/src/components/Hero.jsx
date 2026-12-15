import banner from '../assets/banner.png';

const Hero = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-10">

        <div className="w-full md:w-1/2 flex justify-center md:justify-end lg:pl-16">
          <img
            src={banner}
            alt="Banner de hábitos"
            className="max-w-full h-auto object-contain rounded-xl shadow-md"
          />
        </div>

        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-2xl lg:text-4xl font-bold text-gray-900 leading-tight">
            TRANSFORMÁ TUS HÁBITOS, <br />
            <span className="text-paleta1">UN DÍA A LA VEZ</span>
          </h1>


          <p className="mt-4 text-base sm:text-lg text-gray-700">
            Una herramienta pensada para impulsar tu crecimiento diario.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a
              href="/aboutus"
              className="inline-block px-6 py-3 text-gray-800 border border-gray-300 hover:bg-gray-100 font-medium rounded shadow"
            >
              Saber más
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
