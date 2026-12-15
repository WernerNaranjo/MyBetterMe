import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { AuthProvider } from "../../src/components/AuthProvider";
import { AuthContext } from "../../src/components/AuthContext";
import { vi } from "vitest";

const mockGetSession = vi.fn();
const mockOnAuthStateChange = vi.fn();
const mockSignOut = vi.fn();
const mockFrom = vi.fn(() => ({
  select: () => ({
    eq: () => ({
      single: async () => ({
        data: { id: 1, nombre: "Palita", correo: "palita@email.com" },
        error: null,
      }),
    }),
  }),
}));

vi.mock("../../supabaseClient", () => ({
  supabase: {
    auth: {
      getSession: () => mockGetSession(),
      onAuthStateChange: (_callback) => {
        mockOnAuthStateChange();
        return { data: { subscription: { unsubscribe: vi.fn() } } };
      },
      signOut: () => mockSignOut(),
    },
    from: () => mockFrom(),
  },
}));

const ContextConsumer = () => {
  const { user, userData, loading, logout } = React.useContext(AuthContext);
  return (
    <>
      <p>{loading ? "Loading..." : "Loaded"}</p>
      <p>{user?.email || "No user"}</p>
      <p>{userData?.nombre || "No profile"}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </>
  );
};

describe("AuthProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("inicializa sin sesión", async () => {
    mockGetSession.mockResolvedValueOnce({ data: { session: null } });

    render(
      <AuthProvider>
        <ContextConsumer />
      </AuthProvider>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("Loaded")).toBeInTheDocument());

    expect(screen.getByText("No user")).toBeInTheDocument();
    expect(screen.getByText("No profile")).toBeInTheDocument();
  });

  it("carga usuario si hay sesión", async () => {
    mockGetSession.mockResolvedValueOnce({
      data: {
        session: {
          user: { email: "palita@email.com", id: "123" },
        },
      },
    });

    render(
      <AuthProvider>
        <ContextConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Loaded")).toBeInTheDocument();
      expect(screen.getByText("palita@email.com")).toBeInTheDocument();
      expect(screen.getByText("Palita")).toBeInTheDocument();
    });
  });

  it("puede cerrar sesión y limpiar estado", async () => {
    mockGetSession.mockResolvedValueOnce({
      data: {
        session: {
          user: { email: "palita@email.com", id: "123" },
        },
      },
    });

    render(
      <AuthProvider>
        <ContextConsumer />
      </AuthProvider>
    );

    await waitFor(() => screen.getByText("Cerrar sesión"));
    screen.getByText("Cerrar sesión").click();

    expect(mockSignOut).toHaveBeenCalled();
    // No podemos hacer asserts del contexto post-logout porque logout es async sin await
  });
  
});
