import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import FormComponent from '../../src/components/FormComponent';
import { supabase } from '../../supabaseClient';

vi.mock('../../supabaseClient', () => ({
  supabase: { auth: { signUp: vi.fn() } },
}));

const renderForm = () => render(
  <MemoryRouter>
    <Routes>
      <Route path="/" element={<FormComponent />} />
      <Route path="/dashboard" element={<p>Panel de hábitos</p>} />
    </Routes>
  </MemoryRouter>,
);

function submitForm(confirmPassword = 'Password123!') {
  fireEvent.change(screen.getByLabelText(/Nombre/i), { target: { value: 'Juan' } });
  fireEvent.change(screen.getByLabelText(/Primer Apellido/i), { target: { value: 'Pérez' } });
  fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), { target: { value: 'juan@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Contraseña/i), { target: { value: 'Password123!' } });
  fireEvent.change(screen.getByLabelText(/Confirmar Contraseña/i), { target: { value: confirmPassword } });
  fireEvent.click(screen.getByRole('button', { name: /Registrarme/i }));
}

describe('FormComponent', () => {
  beforeEach(() => vi.resetAllMocks());

  it('renderiza todos los campos requeridos', () => {
    renderForm();
    expect(screen.getByLabelText(/Nombre/i)).toBeRequired();
    expect(screen.getByLabelText(/Primer Apellido/i)).toBeRequired();
    expect(screen.getByLabelText(/Correo Electrónico/i)).toBeRequired();
    expect(screen.getByLabelText(/^Contraseña/i)).toBeRequired();
    expect(screen.getByLabelText(/Confirmar Contraseña/i)).toBeRequired();
  });

  it('muestra error si las contraseñas no coinciden', async () => {
    renderForm();
    submitForm('Password123?');
    expect(await screen.findByText('Las contraseñas no coinciden.')).toBeInTheDocument();
    expect(supabase.auth.signUp).not.toHaveBeenCalled();
  });

  it('envía el perfil con el registro y abre el panel si hay sesión', async () => {
    supabase.auth.signUp.mockResolvedValue({ data: { session: { access_token: 'test-token' } }, error: null });
    renderForm();
    submitForm();

    await waitFor(() => expect(supabase.auth.signUp).toHaveBeenCalledWith({
      email: 'juan@example.com',
      password: 'Password123!',
      options: { data: { nombre: 'Juan', apellido1: 'Pérez', apellido2: '' } },
    }));
    expect(await screen.findByText('Panel de hábitos')).toBeInTheDocument();
  });

  it('pide confirmar el correo si Supabase todavía no crea una sesión', async () => {
    supabase.auth.signUp.mockResolvedValue({ data: { session: null }, error: null });
    renderForm();
    submitForm();
    expect(await screen.findByText(/Revisa tu correo/i)).toBeInTheDocument();
  });
});
