import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";
import Index from "../../src/components/Navbar";

// Mock del hook useAuth
vi.mock("../../src/components/useAuth", () => ({
  useAuth: vi.fn(),
}));

// Mock de react-router-dom
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Importar el mock después de definirlo
import { useAuth } from "../../src/components/useAuth";

describe("Navbar component", () => {
  const mockLogout = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderNavbar = (userData = null) => {
    useAuth.mockReturnValue({
      userData,
      logout: mockLogout,
    });

    return render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    );
  };

  describe("Usuario no autenticado", () => {
    it("renderiza el logo", () => {
      renderNavbar();
      const logo = screen.getByAltText(/mybetterme logo/i);
      expect(logo).toBeInTheDocument();
    });

    it("muestra los enlaces principales en vista de escritorio", () => {
      renderNavbar();

      expect(screen.getAllByText(/inicio/i)[0]).toBeInTheDocument();
      expect(screen.getAllByText(/acerca de/i)[0]).toBeInTheDocument();
      const links = screen.getAllByText(/registrarse/i);
      expect(links.length).toBeGreaterThan(0);
      expect(links[0]).toBeInTheDocument();

      const sesiones = screen.getAllByText(/iniciar sesión/i);
      expect(sesiones.length).toBeGreaterThan(0);
      expect(sesiones[0]).toBeInTheDocument();
    });

    it("abre y cierra el menú móvil correctamente", () => {
      renderNavbar();

      // Abrir el menú
      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      const mobileMenuInicio = screen.getAllByText(/inicio/i)[1];
      const mobileMenuCerrar = screen.getByRole("button", { name: /cerrar menú/i });

      expect(mobileMenuInicio).toBeVisible();
      expect(mobileMenuCerrar).toBeInTheDocument();

      // Cerrar el menú
      fireEvent.click(mobileMenuCerrar);
    });

    it("los enlaces del menú móvil funcionan", () => {
      renderNavbar();

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      expect(screen.getAllByText(/inicio/i)[1]).toBeInTheDocument();
      expect(screen.getAllByText(/acerca de/i)[1]).toBeInTheDocument();
      expect(screen.getAllByText(/registrarse/i)[1]).toBeInTheDocument();
      expect(screen.getAllByText(/iniciar sesión/i)[1]).toBeInTheDocument();
    });
  });

  describe("Usuario autenticado", () => {
    const mockUserData = {
      nombre: "Juan Pérez",
      email: "juan@example.com",
    };

    it("muestra el menú de usuario cuando está autenticado", () => {
      renderNavbar(mockUserData);

      expect(screen.getByText("Juan Pérez")).toBeInTheDocument();

      expect(screen.queryByText(/registrarse/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/iniciar sesión/i)).not.toBeInTheDocument();
    });

    it("abre y cierra el menú desplegable del usuario", () => {
      renderNavbar(mockUserData);

      const userButton = screen.getByText("Juan Pérez");

      expect(screen.queryByText(/mis hábitos/i)).not.toBeInTheDocument();

      fireEvent.click(userButton);
      expect(screen.getByText(/mis hábitos/i)).toBeInTheDocument();
      expect(screen.getByText(/mi cuenta/i)).toBeInTheDocument();
      expect(screen.getByText(/cerrar sesión/i)).toBeInTheDocument();

      fireEvent.click(userButton);
      expect(screen.queryByText(/mis hábitos/i)).not.toBeInTheDocument();
    });

    it("navega a dashboard cuando hace click en 'Mis hábitos'", () => {
      renderNavbar(mockUserData);

      const userButton = screen.getByText("Juan Pérez");
      fireEvent.click(userButton);

      const habitosButton = screen.getByText(/mis hábitos/i);
      fireEvent.click(habitosButton);

      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
    });

    it("navega a mi cuenta cuando hace click en 'Mi cuenta'", () => {
      renderNavbar(mockUserData);

      const userButton = screen.getByText("Juan Pérez");
      fireEvent.click(userButton);

      const cuentaButton = screen.getByText(/mi cuenta/i);
      fireEvent.click(cuentaButton);

      expect(mockNavigate).toHaveBeenCalledWith("/myAccount");
    });

    it("ejecuta logout y navega al inicio cuando hace click en 'Cerrar sesión'", async () => {
      renderNavbar(mockUserData);

      const userButton = screen.getByText("Juan Pérez");
      fireEvent.click(userButton);

      const logoutButton = screen.getByText(/cerrar sesión/i);
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(mockLogout).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith("/");
      });
    });

    it("cierra el menú desplegable cuando pierde el foco", async () => {
      renderNavbar(mockUserData);

      const userButton = screen.getByText("Juan Pérez");
      fireEvent.click(userButton);

      expect(screen.getByText(/mis hábitos/i)).toBeInTheDocument();

      const userMenuContainer = userButton.closest('div');
      fireEvent.blur(userMenuContainer);

      await waitFor(() => {
        expect(screen.queryByText(/mis hábitos/i)).not.toBeInTheDocument();
      }, { timeout: 300 });
    });

    it("no muestra los enlaces de navegación principales cuando está autenticado", () => {
      renderNavbar(mockUserData);
      expect(screen.queryByText(/inicio/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/acerca de/i)).not.toBeInTheDocument();
    });
  });

  describe("Menú móvil con usuario autenticado", () => {
    const mockUserData = {
      nombre: "Juan Pérez",
      email: "juan@example.com",
    };

    it("muestra las opciones del usuario en el menú móvil", () => {
      renderNavbar(mockUserData);

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      const habitosButtons = screen.getAllByText(/mis hábitos/i);
      const cuentaButtons = screen.getAllByText(/mi cuenta/i);

      expect(habitosButtons).toHaveLength(1);
      expect(cuentaButtons).toHaveLength(1);
    });

    it("navega desde el menú móvil a dashboard", () => {
      renderNavbar(mockUserData);

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      const habitosButton = screen.getByText(/mis hábitos/i);
      fireEvent.click(habitosButton);

      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
    });

    it("navega desde el menú móvil a mi cuenta", () => {
      renderNavbar(mockUserData);

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      const cuentaButton = screen.getByText(/mi cuenta/i);
      fireEvent.click(cuentaButton);

      expect(mockNavigate).toHaveBeenCalledWith("/myAccount");
    });

    it("ejecuta logout desde el menú móvil", async () => {
      renderNavbar(mockUserData);

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);

      const logoutButtons = screen.getAllByText(/cerrar sesión/i);
      const mobileLogoutButton = logoutButtons[0]; // El del menú móvil
      fireEvent.click(mobileLogoutButton);

      await waitFor(() => {
        expect(mockLogout).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith("/");
      });
    });

    it("no muestra enlaces de registro/login en menú móvil cuando está autenticado", () => {
      renderNavbar(mockUserData);

      const openButton = screen.getByRole("button", { name: /abrir menú/i });
      fireEvent.click(openButton);
      expect(screen.queryByText(/registrarse/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/iniciar sesión/i)).not.toBeInTheDocument();
    });
  });

  describe("Funcionalidad del logo", () => {
    it("el logo funciona como enlace al inicio", () => {
      renderNavbar();

      const logoLink = screen.getByRole("link", { name: /mybetterme logo/i });
      expect(logoLink).toHaveAttribute("href", "/");
    });
  });
});