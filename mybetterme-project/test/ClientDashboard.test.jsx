import { render, screen, waitFor } from "@testing-library/react";
import ClientDashboard from "../src/pages/ClientDashboard";
import { vi } from "vitest";

// MOCK de useAuth que usa Dashboard internamente
vi.mock("../src/components/useAuth", () => ({
  useAuth: () => ({
    userData: {
      id: 1,
      nombre: "andrea",
      correo: "andrea@email.com",
    }
  })
}));

// MOCK de fetch para que Dashboard no falle
beforeEach(() => {
  global.fetch = vi.fn((url) => {
    if (url.includes("/api/Habito/pendientes")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    }
    if (url.includes("/api/Categorias")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve({}),
    });
  });
});

describe("ClientDashboard page", () => {
  it("renderiza el componente Dashboard correctamente", async () => {
    render(<ClientDashboard />);
    await waitFor(() =>
      expect(screen.getByText(/Lista de hábitos del día/i)).toBeInTheDocument()
    );
  });
});
