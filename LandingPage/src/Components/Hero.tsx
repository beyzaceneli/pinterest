import hero from '../assets/hero.png';

const Hero = () => {
  return (
    <section id="hero" className="bg-white-custom">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Image (Mobile üstte, desktop sağda) */}
        <div className="order-1 md:order-2 flex items-center justify-center p-6 md:p-10">
          <img src={hero} alt="Hero" className="max-w-full h-auto" />
        </div>

        {/* Text */}
        <div className="order-2 md:order-1 flex flex-col justify-center items-start md:items-start text-center md:text-left p-6 md:p-10">
          <h1 className="text-black-custom text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
            Launch Your Dream Startup Today
          </h1>
          <p className="text-h2-custom text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-gray-700">
            Customizable landing page templates to accelerate your business.
          </p>
          <button className="bg-green-300-custom w-full sm:w-40 font-semibold text-white text-sm px-5 py-3.5 rounded-lg">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
