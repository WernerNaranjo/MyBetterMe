import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LoginForm } from "../src/pages/Login";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate, 
  };
});

// Mock de Supabase
const mockSignInWithPassword = vi.hoisted(() => vi.fn());

vi.mock("../supabaseClient", () => ({
  supabase: {
    auth: {
      signInWithPassword: mockSignInWithPassword,
    },
  },
}));

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("muestra mensaje de error si el login falla", async () => {
    mockSignInWithPassword.mockResolvedValueOnce({
      error: { message: "Invalid credentials" },
    });

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
      target: { value: "andrea@email.com" },
    });

    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: "wrongpassword" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Iniciar sesión/i }));
    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
  });

  it("redirige al dashboard si el login es exitoso", async () => {
    mockSignInWithPassword.mockResolvedValueOnce({
      error: null,
    });

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
      target: { value: "andrea@email.com" },
    });

    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: "andreaSegura123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Iniciar sesión/i }));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith("/dashboard"));
  });

  it("muestra y oculta la contraseña al pasar el mouse sobre el ícono del ojo", () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const passwordInput = screen.getByPlaceholderText("********");
    const eyeIcon = screen.getByTestId("eye-icon");

    expect(passwordInput).toHaveAttribute("type", "password");

    fireEvent.mouseEnter(eyeIcon);
    expect(passwordInput).toHaveAttribute("type", "text");

    fireEvent.mouseLeave(eyeIcon);
    expect(passwordInput).toHaveAttribute("type", "password");
  });
});
