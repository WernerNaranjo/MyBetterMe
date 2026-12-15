import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AuthContext } from "../src/components/AuthContext"; 
import ClientAccount from "../src/pages/ClientAccount";
import { MemoryRouter } from "react-router-dom";
import React from "react";
import { vi } from "vitest";

// Mocks de Supabase
vi.mock("../supabaseClient", () => ({
  supabase: {
    auth: {
      getSession: vi.fn(() =>
        Promise.resolve({
          data: {
            session: {
              user: { email: "palita@email.com" },
            },
          },
        })
      ),
      signInWithPassword: vi.fn(() =>
        Promise.resolve({
          error: null,
        })
      ),
      updateUser: vi.fn(() =>
        Promise.resolve({
          error: null,
        })
      ),
    },
  },
}));

const mockUser = {
  id: 1,
  nombre: "Palita",
  apellido1: "Camacho",
  apellido2: "Quesada",
  correo: "palita@email.com",
};

describe("ClientAccount component", () => {
  it("muestra loader si loading es true", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: null, loading: true }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );
    expect(screen.getByText(/Cargando/i)).toBeInTheDocument();
  });

  it("renderiza datos del usuario", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: mockUser, loading: false }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );
    expect(screen.getByText(/Mi Cuenta/i)).toBeInTheDocument();
    expect(screen.getByText("Palita")).toBeInTheDocument();
    expect(screen.getByText("Camacho")).toBeInTheDocument();
    expect(screen.getByText("Quesada")).toBeInTheDocument();
  });

  it("abre y cierra el modal de edición de perfil", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: mockUser, loading: false }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    const botones = screen.getAllByRole("button", { name: /Editar Perfil/i });
    fireEvent.click(botones[0]); // el botón de abrir modal

    expect(screen.getByRole("heading", { name: /Editar Perfil/i })).toBeInTheDocument(); // título del modal

    const cancelarBtn = screen.getByRole("button", { name: /Cancelar/i });
    fireEvent.click(cancelarBtn);

    await waitFor(() =>
      expect(screen.queryByRole("heading", { name: /Editar Perfil/i })).not.toBeInTheDocument()
    );
  });


  it("abre modal de cambiar contraseña y muestra error si no coinciden", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: mockUser, loading: false }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Cambiar Contraseña/i }));

    fireEvent.change(screen.getByLabelText("Contraseña Actual"), {
      target: { value: "1234567890" },
    });

    fireEvent.change(screen.getByLabelText("Nueva Contraseña"), {
      target: { value: "NuevaPass123!" },
    });

    fireEvent.change(screen.getByLabelText("Confirmar Nueva Contraseña"), {
      target: { value: "OtraPass123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Guardar Cambios/i }));

    await waitFor(() =>
      expect(screen.getByText(/Las contraseñas no coinciden/i)).toBeInTheDocument()
    );
  });

  it("envía formulario de cambio de contraseña si todo es válido", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: mockUser, loading: false }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Cambiar Contraseña/i }));

    fireEvent.change(screen.getByLabelText("Contraseña Actual"), {
      target: { value: "passAntigua123" },
    });

    fireEvent.change(screen.getByLabelText("Nueva Contraseña"), {
      target: { value: "NuevaPass123!" },
    });

    fireEvent.change(screen.getByLabelText("Confirmar Nueva Contraseña"), {
      target: { value: "NuevaPass123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Guardar Cambios/i }));
    expect(await screen.findByText(/La contraseña se actualizó correctamente/i)).toBeInTheDocument();
  });

  it("edita el perfil y dispara handleChange y handleSubmit", async () => {
    const mockFetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      })
    );
    global.fetch = mockFetch;

    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ userData: mockUser, loading: false }}>
          <ClientAccount />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    // Abre modal
    const editButtons = screen.getAllByRole("button", { name: /Editar Perfil/i });
    fireEvent.click(editButtons[0]);

    // Cambia campo de nombre
    const nombreInput = screen.getByDisplayValue("Palita");
    fireEvent.change(nombreInput, { target: { name: "nombre", value: "Andreax" } });

    // Click en guardar
    fireEvent.click(screen.getByRole("button", { name: /Guardar Cambios/i }));

    await waitFor(() =>
      expect(mockFetch).toHaveBeenCalledWith(
        "http://localhost:7117/api/Usuario/id/1",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: "Andreax",
            apellido1: "Camacho",
            apellido2: "Quesada",
            correo: "palita@email.com",
          }),
        }
      )
    );
  });


});
