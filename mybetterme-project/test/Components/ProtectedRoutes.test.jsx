import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { vi } from "vitest";

const mockUseAuth = vi.fn();

vi.mock("../../src/components/useAuth", () => ({
  useAuth: () => mockUseAuth(),
}));

import ProtectedRoute from "../../src/components/ProtectedRoutes";

const DummyPage = () => <h1>Contenido protegido</h1>;

describe("ProtectedRoute", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("muestra los children si el usuario está autenticado", () => {
    mockUseAuth.mockReturnValue({ user: { id: "1", nombre: "Palita" }, loading: false });

    render(
      <MemoryRouter initialEntries={["/privado"]}>
        <Routes>
          <Route
            path="/privado"
            element={
              <ProtectedRoute>
                <DummyPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
  });

  it("redirige a / si el usuario no está autenticado", () => {
    mockUseAuth.mockReturnValue({ user: null, loading: false });

    render(
      <MemoryRouter initialEntries={["/privado"]}>
        <Routes>
          <Route
            path="/privado"
            element={
              <ProtectedRoute>
                <DummyPage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<h1>Página pública</h1>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Página pública")).toBeInTheDocument();
  });

  it("no muestra nada si todavía está cargando", () => {
    mockUseAuth.mockReturnValue({ user: null, loading: true });

    const { container } = render(
      <MemoryRouter>
        <ProtectedRoute>
          <DummyPage />
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(container).toBeEmptyDOMElement(); // porque retorna null
  });
});
