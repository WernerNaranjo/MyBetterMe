import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TestRoutes from "./TestRoutes";
import { AuthContext } from "../src/components/AuthContext"; 

// Usuario falso contexto de autenticación
const mockUser = {
  nombre: "Andrea",
  apellido1: "Camacho",
  apellido2: "Quesada",
  correo: "andrea@email.com",
};

describe("App routing", () => {
  it("renderiza la página Home en '/'", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <TestRoutes />
      </MemoryRouter>
    );
    expect(screen.getAllByText(/Funcionalidades/i).length).toBeGreaterThan(0);
  });

  it("renderiza la página de login en '/sign-in'", () => {
    render(
      <MemoryRouter initialEntries={["/sign-in"]}>
        <TestRoutes />
      </MemoryRouter>
    );
    expect(screen.getAllByText(/Iniciar sesión/i).length).toBeGreaterThan(0);
  });

  it("renderiza la página de registro en '/sign-up'", () => {
    render(
      <MemoryRouter initialEntries={["/sign-up"]}>
        <TestRoutes />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: /Registro/i })).toBeInTheDocument();
  });

  it("renderiza la página de privacidad en '/privacy'", () => {
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <TestRoutes />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: /Política de Privacidad/i })).toBeInTheDocument();
  });

  it("renderiza la página de about us en '/aboutus'", () => {
    render(
      <MemoryRouter initialEntries={["/aboutus"]}>
        <TestRoutes />
      </MemoryRouter>
    );
    expect(screen.getByText(/cada pequeño paso cuenta/i)).toBeInTheDocument();
  });

  it("renderiza la página de cuenta en '/myAccount'", () => {
    render(
      <AuthContext.Provider value={{ userData: mockUser }}>
        <MemoryRouter initialEntries={["/myAccount"]}>
          <TestRoutes />
        </MemoryRouter>
      </AuthContext.Provider>
    );
    expect(screen.getByRole("heading", { name: /Mi Cuenta/i })).toBeInTheDocument();
  });

  
});
