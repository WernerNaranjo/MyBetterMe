import React, { useState, useEffect } from 'react';
import { useAuth } from '../components/useAuth';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { supabase } from '../../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

const ClientAccount = () => {
  const { userData, loading, accessToken } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    nombre: '',
    apellido1: '',
    apellido2: '',
    correo: '',
  });

  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');

  const labels = {
    nombre: 'Nombre',
    apellido1: 'Primer Apellido',
    apellido2: 'Segundo Apellido',
    correo: 'Correo Electrónico',
  };

  useEffect(() => {
    if (userData) {
      setFormValues({
        nombre: userData.nombre || '',
        apellido1: userData.apellido1 || '',
        apellido2: userData.apellido2 || '',
        correo: userData.correo || '',
      });
    }
  }, [userData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Cargando...</p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formValues };
    const res = await apiFetch(`/Usuario/id/${userData.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }, accessToken);
    const result = await res.json();
    if (res.ok) {
      setIsDialogOpen(false);
      window.location.reload();
    } else {
      console.error("Error:", result);
      alert(result.message || 'Error al actualizar');
    }
  };

  const openDialog = (title, message) => {
    setDialogTitle(title);
    setDialogMessage(message);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      openDialog('Error', 'Las contraseñas no coinciden.');
      setIsPasswordDialogOpen(true);
      return;
    }
    const session = await supabase?.auth.getSession();
    const userEmail = session?.data?.session?.user?.email;
    if (!userEmail) {
      openDialog('Error', 'Sesión no válida.');
      setIsPasswordDialogOpen(true);
      return;
    }
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: userEmail,
      password: currentPassword,
    });
    if (signInError) {
      openDialog('Error', 'La contraseña actual es incorrecta.');
      setIsPasswordDialogOpen(true);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      openDialog('Error', error.message || 'No se pudo cambiar la contraseña.');
      setIsPasswordDialogOpen(true);
    } else {
      openDialog('Éxito', 'La contraseña se actualizó correctamente.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIsPasswordDialogOpen(true);
    }
  };

  return (
    <div className="mt-40 mb-20">
      <div className="bg-violet-100 p-6 rounded-lg shadow-md border border-gray-200 w-full max-w-xl mx-auto flex flex-col items-start">
        <h1 className="text-4xl font-bold w-full text-center">Mi Cuenta</h1>
        {['nombre', 'apellido1', 'apellido2', 'correo'].map((field, i) => (
          <div key={i} className="flex flex-col mt-2 w-full">
            <p className="text-lg text-gray-600">{labels[field]}</p>
            <p className="text-3xl text-black">{userData?.[field]}</p>
          </div>
        ))}
        <div className="w-full flex justify-between mt-4">
          <button onClick={() => setIsDialogOpen(true)} className="bg-paleta1 font-semibold text-white py-2 px-4 rounded-full hover:bg-paleta2">
            Editar Perfil
          </button>
          <button onClick={() => setIsPasswordDialogOpen(true)} className="bg-paleta1 font-semibold text-white py-2 px-4 rounded-full hover:bg-paleta2">
            Cambiar Contraseña
          </button>
        </div>
      </div>

      <Dialog open={isPasswordDialogOpen} onClose={() => setIsPasswordDialogOpen(false)} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-40" />
          <DialogPanel className="max-w-lg w-full border bg-white p-0 rounded-lg shadow-lg z-10">
            <div className="rounded-t-lg px-6 py-4 bg-paleta1 flex items-center">
              <DialogTitle className="font-bold text-white text-lg">Cambiar Contraseña</DialogTitle>
            </div>
            <form onSubmit={handlePasswordChange} className="px-6 pt-4 pb-6 space-y-4">
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700">Contraseña Actual</label>
                <input type="password"
                  id="currentPassword"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-violet-500 focus:ring-violet-500"
                />
              </div>
              <div className="relative">
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">Nueva Contraseña</label>
                <input type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required minLength="10"
                  maxLength="20"
                  placeholder="**********"
                  pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[$!%&*?])[A-Za-z\d$!%&*?]+"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-violet-500 focus:ring-violet-500 pr-10"
                />
                <svg
                  onMouseEnter={() => setShowNewPassword(true)}
                  onMouseLeave={() => setShowNewPassword(false)}
                  className="w-5 h-5 text-gray-600 absolute right-3 top-7 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z" />
                </svg>
                <small className="block text-gray-500 mt-1">
                  La contraseña debe contener al menos una letra, un número y un caracter especial ($, !, %, &, *, ?).
                </small>
              </div>
              <div className="relative">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirmar Nueva Contraseña</label>
                <input type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength="10"
                  maxLength="20"
                  pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[$!%&*?])[A-Za-z\d$!%&*?]+"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-violet-500 focus:ring-violet-500 pr-10"
                />
                <svg
                  onMouseEnter={() => setShowConfirmPassword(true)}
                  onMouseLeave={() => setShowConfirmPassword(false)}
                  className="w-5 h-5 text-gray-600 absolute right-3 top-7 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" className="px-6 py-2 border rounded bg-gray-200 hover:bg-gray-300" onClick={() => setIsPasswordDialogOpen(false)}>Cancelar</button>
                <button type="submit" className="bg-violet-500 text-white px-6 py-2 rounded hover:bg-violet-600 transition-colors">Guardar Cambios</button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
      <Dialog open={!!dialogTitle} onClose={() => setDialogTitle('')} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-40" />
          <DialogPanel className="max-w-lg w-full border bg-white p-0 rounded-lg shadow-lg z-10">
            <div className="rounded-t-lg px-6 py-4 bg-paleta1 flex items-center">
              <DialogTitle className="font-bold text-white text-lg">{dialogTitle}</DialogTitle>
            </div>
            <div className="px-6 pt-4 pb-2">
              <p>{dialogMessage}</p>
            </div>
            <div className="px-6 pb-4 flex justify-end">
              <button className="px-6 py-2 border rounded bg-gray-200 hover:bg-gray-300" onClick={() => { setDialogTitle(''); navigate('/myAccount'); }}>
                Cerrar
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-40" />
          <DialogPanel className="max-w-lg w-full border bg-white p-0 rounded-lg shadow-lg z-10">
            <div className="rounded-t-lg px-6 py-4 bg-paleta1 flex items-center">
              <DialogTitle className="font-bold text-white text-lg">Editar Perfil</DialogTitle>
            </div>
            <form onSubmit={handleSubmit} className="px-6 pt-4 pb-6 space-y-4">
              {['nombre', 'apellido1', 'apellido2'].map((field, i) => (
                <div key={i}>
                  <label className="block text-sm font-medium text-gray-700">{labels[field]}</label>
                  <input
                    name={field}
                    value={formValues[field]}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-violet-500 focus:ring-violet-500"
                  />
                </div>
              ))}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="px-6 py-2 border rounded bg-gray-200 hover:bg-gray-300"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-violet-500 text-white px-6 py-2 rounded hover:bg-violet-600 transition-colors"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
};

export default ClientAccount;
