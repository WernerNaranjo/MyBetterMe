import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Carousel from '../components/Carousel';
import Card from '../components/Card';
const Home = () => {
  return (
    <div>
      <div className="text-center my-6">
        <Hero />
        <Carousel />
        <Card />
        <div>
          <div className="text-center my-6">
            <Link to="/sign-up"><button className="bg-paleta1 text-white px-6 py-3 rounded-md shadow-md hover:bg-paleta3 hover:text-paleta2 border-2 hover:border-paleta5 mb-8">
              Probar ahora
            </button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
