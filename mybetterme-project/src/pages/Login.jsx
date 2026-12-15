import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/LogoM.png';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');
  const navigate = useNavigate();


  const openDialog = (title, message) => {
    setDialogTitle(title);
    setDialogMessage(message);
    setIsOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!supabase) {
      openDialog('Error', 'Configura la conexión a Supabase para iniciar sesión.');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      openDialog('Error', error.message || 'No se pudo iniciar sesión.');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-violet-100 p-6 rounded-lg shadow-md border border-gray-200 w-full max-w-xl mx-auto flex flex-col items-center"
    >
      <h2 className="text-3xl font-semibold mb-6 text-center">Iniciar Sesión</h2>
      <div className='w-full max-w-md mb-4'>
        <label htmlFor="email">Correo Electrónico: <span className="text-red-500 font-bold">*</span></label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="juan.perez@xxxx.xxxx"
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
      </div>
      <div className='w-full max-w-md mb-4 relative'>
        <label htmlFor="password">Contraseña: <span className="text-red-500 font-bold">*</span></label>
        <input
          type={showPassword ? 'text' : 'password'}
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="********"
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
        <svg
          className="w-6 h-6 text-gray-800 absolute right-3 top-[67%] transform -translate-y-1/2 cursor-pointer" aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
          data-testid="eye-icon"
          onMouseEnter={() => setShowPassword(true)}
          onMouseLeave={() => setShowPassword(false)}
        >
          <path
            fillRule="evenodd"
            d="M4.998 7.78C6.729 6.345 9.198 5 12 5c2.802 0 5.27 1.345 7.002 2.78a12.713 12.713 0 0 1 2.096 2.183c.253.344.465.682.618.997.14.286.284.658.284 1.04s-.145.754-.284 1.04a6.6 6.6 0 0 1-.618.997 12.712 12.712 0 0 1-2.096 2.183C17.271 17.655 14.802 19 12 19c-2.802 0-5.27-1.345-7.002-2.78a12.712 12.712 0 0 1-2.096-2.183 6.6 6.6 0 0 1-.618-.997C2.144 12.754 2 12.382 2 12s.145-.754.284-1.04c.153-.315.365-.653.618-.997A12.714 12.714 0 0 1 4.998 7.78ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            clipRule="evenodd"
          />
        </svg>

      </div>
      <div className="flex justify-center mt-5">
        <button type="submit" className="bg-paleta1 font-semibold text-white py-2 px-4 rounded-full hover:bg-paleta2">
          Iniciar Sesión
        </button>
      </div>

      <div className='mt-4 text-center'>
        <a href="/sign-up" className="text-black underline hover:text-paleta2">
          Registrarme
        </a>
      </div>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-40"></div>
          <DialogPanel className="max-w-lg w-full border bg-white p-0 rounded-lg shadow-lg z-10">
            <div className="rounded-t-lg px-6 py-4 bg-paleta1 flex items-center">
              <DialogTitle className="font-bold text-white text-lg">
                {dialogTitle}
              </DialogTitle>
            </div>
            <div className="px-6 pt-4 pb-2">
              <p>{dialogMessage}</p>
            </div>
            <div className="px-6 pb-4 flex justify-end">
              <button
                className="px-6 py-2 border rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setIsOpen(false)}
              >
                Cerrar
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

    </form>
  );
}

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start gap-4 p-4">
      <img className="h-48 w-96 object-scale-down" src={logo} alt="Logo" />
      <LoginForm />
    </div>
  );
};

export default Login;
export { LoginForm };

