import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import imagen1 from '../assets/crearhabito.png'; 
import imagen2 from '../assets/editar-habito.png'; 
import imagen3 from '../assets/notificaciones.png'; 
import imagen4 from '../assets/usuario-editar.png'; 
import imagen5 from '../assets/registar-habito.png'; 

import './Carousel.css';

const slides = [
  { texto: 'Crear hábito', imagen: imagen1 },
  { texto: 'Editar hábito', imagen: imagen2 },
  { texto: 'Recordatorio por correo', imagen: imagen3 },
  { texto: 'Personalizar perfil', imagen: imagen4 },
  { texto: 'Registrar hábito como completado', imagen: imagen5 },
];

const SwiperCarousel = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-4  md:max-w-5xl mx-auto max-w-xl">
        <h1 className="text-4xl md:text-5xl text-paleta1 font-extrabold mb-4">
          Funcionalidades
        </h1>
        <p className="text-gray-500 text-xl font-normal">
          Todas nuestras funcionalidades están pensadas para ayudarte a construir hábitos positivos que impacten tu bienestar físico, mental y emocional.
        </p>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          1024: { slidesPerView: 1 }, 
          1280: { slidesPerView: 3 }, 
        }}
        
        className="rounded-lg"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="h-72 flex flex-col justify-center items-center bg-gray-30 rounded-lg shadow-md p-6 border border-paleta3 hover:border-paleta1 hover:bg-gray-95 hover:shadow-lg transition duration-300">
              <img src={slide.imagen} alt={slide.texto} className="w-48 h-48 mb-4" />
              <span className="text-gray-800 text-center text-lg font-medium">
                {slide.texto}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperCarousel;
