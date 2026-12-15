import image from '../assets/faciluso.png';
import image2 from '../assets/personalizable.png';
import image3 from '../assets/paz.png';

const Card = () => {
  return (
    <div>
      <div className="text-center mb-4 mt-20 md:max-w-5xl mx-auto max-w-xl">
        <h1 className="text-4xl md:text-5xl text-paleta1 font-extrabold mb-4">
          ¿Por qué usar MyBetterMe?
        </h1>
        <p className="text-gray-500 text-xl font-normal md:mx-5">
          Formar nuevos hábitos no siempre es fácil, pero tener una herramienta que te apoye puede marcar la diferencia. MyBetterMe está pensada justo para eso.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mt-8 py-24 sm:py-8">
        {/* Tarjeta 1 */}
        <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-paleta3 dark:border-gray-200 w-full sm:w-auto">
          <img className="rounded-t-lg w-full h-[180px] object-contain" src={image} alt="Fácil de usar" />
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Fácil de usar</h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-white">Interfaz intuitiva y amigable, pensada para que crear y seguir tus hábitos sea cero estrés.</p>
          </div>
        </div>

        {/* Tarjeta 2 */}
        <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-paleta3 dark:border-gray-200 w-full sm:w-auto">
          <img className="rounded-t-lg w-full h-[180px] object-contain" src={image2} alt="Personalizable" />
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Personalizable</h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-white">Ajustá tus hábitos, horarios, recordatorios y objetivos como a vos te funcione mejor.</p>
          </div>
        </div>

        {/* Tarjeta 3 */}
        <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-paleta3 dark:border-gray-200 w-full sm:w-auto">
          <img className="rounded-t-lg w-full h-[180px] object-contain" src={image3} alt="Constancia" />
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Mantenerte constante</h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-white">MyBetterMe te motiva a seguir, celebrar tus avances y retomar cuando lo necesités, sin juzgar.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
