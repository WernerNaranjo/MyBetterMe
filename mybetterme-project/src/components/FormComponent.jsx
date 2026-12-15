import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';

function FormComponent() {
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [firstLastName, setFirstLastName] = useState('');
  const [secondLastName, setSecondLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (confirmPassword !== password) {
      openDialog('Error', 'Las contraseñas no coinciden.');
      return;
    }
    if (!supabase) {
      openDialog('Error', 'Configura la conexión a Supabase para registrarte.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { nombre: name, apellido1: firstLastName, apellido2: secondLastName },
        },
      });
      if (error) {
        openDialog('Error', error.message || 'Error al registrarse.');
      } else if (data.session) {
        navigate('/dashboard');
      } else {
        openDialog('Registro recibido', 'Revisa tu correo para confirmar tu cuenta e iniciar sesión.');
      }
    } catch {
      openDialog('Error', 'No se pudo conectar con Supabase.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-violet-100 p-6 rounded-lg shadow-md border border-gray-00 w-full max-w-xl mx-auto flex flex-col items-center"
    >
      <h2 className="text-3xl font-semibold mb-6 text-center">Registro</h2>
      <div className='w-full max-w-md mb-4'>
        <label htmlFor="name">Nombre: <span className="text-red-500 font-bold">*</span></label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength="50"
          placeholder="Juan"
          pattern="[A-Za-zÀ-ÿ\s]+"
          title="Nombre sólo debe contener letras."
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
      </div>
      <div className='w-full max-w-md mb-4'>
        <label htmlFor="firstLastName">Primer Apellido: <span className="text-red-500 font-bold">*</span></label>
        <input
          id="firstLastName"
          type="text"
          value={firstLastName}
          onChange={(e) => setFirstLastName(e.target.value)}
          required
          maxLength="50"
          placeholder="Pérez"
          pattern="[A-Za-zÀ-ÿ\s]+"
          title="Apellido sólo debe contener letras."
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
      </div>
      <div className='w-full max-w-md mb-4'>
        <label htmlFor="secondLastName">Segundo Apellido (Opcional):</label>
        <input
          id="secondLastName"
          type="text"
          value={secondLastName}
          onChange={(e) => setSecondLastName(e.target.value)}
          maxLength="50"
          placeholder="González"
          pattern="[A-Za-zÀ-ÿ\s]+"
          title="Apellido sólo debe contener letras."
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
      </div>
      <div className='w-full max-w-md mb-4'>
        <label htmlFor="email">Correo Electrónico: <span className="text-red-500 font-bold">*</span></label>
        <input type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="juan.perez@xxxx.xxxx"
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
      </div>

      <div className="w-full max-w-md mb-4 relative">
        <label htmlFor="password">Contraseña: <span className="text-red-500 font-bold">*</span></label>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength="10"
          maxLength="20"
          placeholder="**********"
          pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[$!%&*?])[A-Za-z\d$!%&*?]+"
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
        <svg
          className="w-6 h-6 text-gray-800 absolute right-3 top-[43%] transform -translate-y-1/2 cursor-pointer" aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
          onMouseEnter={() => setShowPassword(true)}
          onMouseLeave={() => setShowPassword(false)}
        >
          <path
            fillRule="evenodd"
            d="M4.998 7.78C6.729 6.345 9.198 5 12 5c2.802 0 5.27 1.345 7.002 2.78a12.713 12.713 0 0 1 2.096 2.183c.253.344.465.682.618.997.14.286.284.658.284 1.04s-.145.754-.284 1.04a6.6 6.6 0 0 1-.618.997 12.712 12.712 0 0 1-2.096 2.183C17.271 17.655 14.802 19 12 19c-2.802 0-5.27-1.345-7.002-2.78a12.712 12.712 0 0 1-2.096-2.183 6.6 6.6 0 0 1-.618-.997C2.144 12.754 2 12.382 2 12s.145-.754.284-1.04c.153-.315.365-.653.618-.997A12.714 12.714 0 0 1 4.998 7.78ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            clipRule="evenodd"
          />
        </svg>
        <small className="block text-gray-500 mt-1">
          La contraseña debe contener al menos una letra, un número y un caracter especial ($, !, %, &, *, ?).
        </small>
      </div>

      <div className='w-full max-w-md mb-4 relative'>
        <label htmlFor="confirmPassword">Confirmar Contraseña: <span className="text-red-500 font-bold">*</span></label>
        <input
          id="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength="10"
          maxLength="20"
          placeholder="**********"
          pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[$!%&*?])[A-Za-z\d$!%&*?]+"
          className="border border-gray-300 p-2 rounded w-full pr-10"
        />
        <svg
          className="w-6 h-6 text-gray-800 absolute right-3 top-[70%] transform -translate-y-1/2 cursor-pointer" aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
          onMouseEnter={() => setShowConfirmPassword(true)}
          onMouseLeave={() => setShowConfirmPassword(false)}
        >
          <path
            fillRule="evenodd"
            d="M4.998 7.78C6.729 6.345 9.198 5 12 5c2.802 0 5.27 1.345 7.002 2.78a12.713 12.713 0 0 1 2.096 2.183c.253.344.465.682.618.997.14.286.284.658.284 1.04s-.145.754-.284 1.04a6.6 6.6 0 0 1-.618.997 12.712 12.712 0 0 1-2.096 2.183C17.271 17.655 14.802 19 12 19c-2.802 0-5.27-1.345-7.002-2.78a12.712 12.712 0 0 1-2.096-2.183 6.6 6.6 0 0 1-.618-.997C2.144 12.754 2 12.382 2 12s.145-.754.284-1.04c.153-.315.365-.653.618-.997A12.714 12.714 0 0 1 4.998 7.78ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <div className="flex justify-center mt-5">
        <button type="submit" disabled={submitting} className="bg-paleta1 font-semibold text-white py-2 px-4 rounded-full hover:bg-paleta2">
          Registrarme
        </button>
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
                type="button"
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

export default FormComponent;
