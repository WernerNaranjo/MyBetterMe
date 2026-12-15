import { Typography } from "@material-tailwind/react";

const SimpleFooter = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-6">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 gap-y-4 text-center md:text-left">
        <Typography className="text-gray-700 text-sm">
          &copy; 2025 <span className="font-semibold text-paleta1">MyBetterMe</span>. Todos los derechos reservados.
        </Typography>

        <ul className="flex flex-wrap items-center gap-6 text-sm">
          <li>
            <a
              href="/aboutus"
              className="text-gray-700 hover:text-paleta1 transition-colors"
            >
              Acerca de
            </a>
          </li>
          <li>
            <a
              href="/privacy"
              className="text-gray-700 hover:text-paleta1 transition-colors"
            >
              Política de privacidad
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default SimpleFooter;
