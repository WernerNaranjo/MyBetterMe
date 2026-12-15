
import React from "react";
import image from "../assets/equipo.webp";
const About3 = () => {
  return (
    <div className="2xl:container mt-20 2xl:mx-auto lg:py-16 lg:px-20 md:py-12 md:px-6 py-9 px-4">
      <div className="flex lg:flex-row flex-col lg:gap-8 sm:gap-10 gap-12">
        <div className="w-full lg:w-6/12">
          <h2 className="w-full font-bold text-paleta1 lg:text-4xl text-3xl lg:leading-10 leading-9">Estamos aquí para recordarte que cada pequeño paso cuenta.
          </h2>
          <p className="font-normal text-base leading-6 text-gray-600 mt-6">Nosotros, como equipo, nos enfocamos en crear una herramienta que acompañe tu proceso con empatía, simplicidad y motivación real. En MyBetterMe, creemos que el cambio no tiene que ser abrumador: por eso diseñamos cada función pensando en ayudarte a formar hábitos sostenibles que se ajusten a vos, a tu rutina y a tu ritmo.</p>
        </div>
        <div className="w-full lg:w-6/12">
          <img className="lg:block hidden w-full" src={image} alt="people discussing on board" />
          <img className="lg:hidden sm:block hidden w-full" src={image} alt="people discussing on board" />
          <img className="sm:hidden block w-full" src={image} alt="people discussing on board" />
        </div>
      </div>

      <div className="sm:hidden block relative mt-8">
        <div className="grid sm:grid-cols-3 grid-cols-2 sm:gap-8 gap-4">
          <svg className="z-20" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="24" fill="#1F2937" />
            <path d="M21 23C23.2091 23 25 21.2091 25 19C25 16.7909 23.2091 15 21 15C18.7909 15 17 16.7909 17 19C17 21.2091 18.7909 23 21 23Z" stroke="white" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 33V31C15 29.9391 15.4214 28.9217 16.1716 28.1716C16.9217 27.4214 17.9391 27 19 27H23C24.0609 27 25.0783 27.4214 25.8284 28.1716C26.5786 28.9217 27 29.9391 27 31V33" stroke="white" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 15.1301C28.8604 15.3504 29.623 15.8508 30.1676 16.5524C30.7122 17.254 31.0078 18.117 31.0078 19.0051C31.0078 19.8933 30.7122 20.7562 30.1676 21.4578C29.623 22.1594 28.8604 22.6598 28 22.8801" stroke="white" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M33 33.0001V31.0001C32.9949 30.1173 32.6979 29.2609 32.1553 28.5645C31.6126 27.8682 30.8548 27.3708 30 27.1501" stroke="white" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <hr className="z-10 absolute top-2/4 w-full bg-gray-200" />
      </div>


      <div className="flex lg:flex-row flex-col md:gap-14 gap-16 justify-between lg:mt-20 mt-16">
        <div className="w-full lg:w-6/12">
          <h2 className="font-bold lg:text-4xl text-3xl  text-paleta1 lg:leading-9 leading-7 text-gray-800">Nuestra Misión</h2>
          <p className="font-normal text-base leading-6 text-gray-600 mt-6 w-full lg:w-10/12 xl:w-9/12"> En <span className='text-paleta3 font-bold'>MyBetterMe</span>, nuestra misión es ayudarte a construir hábitos positivos que impacten tu bienestar físico, mental y emocional. Queremos que cada persona tenga las herramientas necesarias para alcanzar sus metas personales, desarrollando rutinas sostenibles y conscientes. Creemos que el cambio empieza con pequeños pasos diarios, y estamos aquí para acompañarte en ese proceso.</p>
          <p className="font-normal text-base leading-6 text-gray-600 w-full lg:w-10/12 xl:w-9/12 mt-10">Creemos que cada persona merece una oportunidad real de transformar su vida. Por eso, diseñamos nuestra plataforma pensando en la diversidad de estilos de vida, necesidades y ritmos personales. Nuestra misión no es imponer hábitos, sino brindarte el acompañamiento y las herramientas necesarias para que vos misma construyas un camino de bienestar auténtico, a tu manera y a tu ritmo.</p>
        </div>
        <div className="w-full lg:w-6/12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:gap-12 gap-10">

            <div className="flex p-4 shadow-md">
              <div className="mr-6">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 15C20.4853 15 22.5 12.9853 22.5 10.5C22.5 8.01472 20.4853 6 18 6C15.5147 6 13.5 8.01472 13.5 10.5C13.5 12.9853 15.5147 15 18 15Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M25.5 28.5C27.9853 28.5 30 26.4853 30 24C30 21.5147 27.9853 19.5 25.5 19.5C23.0147 19.5 21 21.5147 21 24C21 26.4853 23.0147 28.5 25.5 28.5Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.5 28.5C12.9853 28.5 15 26.4853 15 24C15 21.5147 12.9853 19.5 10.5 19.5C8.01472 19.5 6 21.5147 6 24C6 26.4853 8.01472 28.5 10.5 28.5Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="">
                <p className="font-semibold lg:text-2xl text-xl lg:leading-6 leading-5 text-gray-800">Funcionalidades clave</p>
                <p className="mt-2 font-normal text-base leading-6 text-gray-600">Diseñamos herramientas intuitivas para ayudarte a crear, editar y mantener tus hábitos con facilidad y motivación constante.
                </p>
              </div>
            </div>

            <div className="flex p-4 shadow-md">
              <div className="mr-6">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.5 10.5C12.1569 10.5 13.5 9.15685 13.5 7.5C13.5 5.84315 12.1569 4.5 10.5 4.5C8.84315 4.5 7.5 5.84315 7.5 7.5C7.5 9.15685 8.84315 10.5 10.5 10.5Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 33V25.5L6 24V18C6 17.6022 6.15804 17.2206 6.43934 16.9393C6.72064 16.658 7.10218 16.5 7.5 16.5H13.5C13.8978 16.5 14.2794 16.658 14.5607 16.9393C14.842 17.2206 15 17.6022 15 18V24L13.5 25.5V33" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M25.5 10.5C27.1569 10.5 28.5 9.15685 28.5 7.5C28.5 5.84315 27.1569 4.5 25.5 4.5C23.8431 4.5 22.5 5.84315 22.5 7.5C22.5 9.15685 23.8431 10.5 25.5 10.5Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22.5 33V27H19.5L22.5 18C22.5 17.6022 22.658 17.2206 22.9393 16.9393C23.2206 16.658 23.6022 16.5 24 16.5H27C27.3978 16.5 27.7794 16.658 28.0607 16.9393C28.342 17.2206 28.5 17.6022 28.5 18L31.5 27H28.5V33" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="">
                <p className="font-semibold lg:text-2xl text-xl   lg:leading-6 leading-5 text-gray-800">Nuestra comunidad</p>
                <p className="mt-2 font-normal text-base leading-6 text-gray-600">Creemos en avanzar juntos. MyBetterMe es más que una app: es un espacio seguro donde cada pequeño paso se celebra sin juicios.
                </p>
              </div>
            </div>

            <div className="flex p-4 shadow-md">
              <div className="mr-6">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M28.5 7.5H7.5C5.84315 7.5 4.5 8.84315 4.5 10.5V25.5C4.5 27.1569 5.84315 28.5 7.5 28.5H28.5C30.1569 28.5 31.5 27.1569 31.5 25.5V10.5C31.5 8.84315 30.1569 7.5 28.5 7.5Z" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4.5 10.5L18 19.5L31.5 10.5" stroke="#1F2937" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="">
                <p className="font-semibold lg:text-2xl text-xl  lg:leading-6 leading-5 text-gray-800">Recordatorios y seguimiento</p>
                <p className="mt-2 font-normal text-base leading-6 text-gray-600">Te acompañamos día a día con notificaciones, seguimiento visual y estadísticas que celebran tu constancia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About3;