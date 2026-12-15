import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import Dashboard from "../../src/components/Dashboard";
import { AuthContext } from "../../src/components/AuthContext";
import React from "react";

// Mocks
const mockUserData = {
  id: 1,
  nombre: "andrea",
  correo: "andrea@email.com",
};

const mockHabitos = [
  {
    id: 1,
    nombre: "Beber agua",
    descripcion: "Tomar 8 vasos al día",
    completado: false,
    id_categoria: 1,
    frecuencia_tipo: "diaria",
    hora: "08:00:00",
    dias_semana: null,
    intervalo: null,
  },
  {
    id: 2,
    nombre: "Leer",
    descripcion: "Leer 10 páginas",
    completado: true,
    id_categoria: 1,
    frecuencia_tipo: "semanal",
    hora: "21:00:00",
    dias_semana: ["1", "3", "5"],
    intervalo: null,
  },
  {
    id: 3,
    nombre: "Ejercicio",
    descripcion: "30 minutos de ejercicio",
    completado: false,
    id_categoria: 1,
    frecuencia_tipo: "por_hora",
    hora: "10:00:00",
    dias_semana: null,
    intervalo: 2,
  },
  {
    id: 4,
    nombre: "Meditar",
    descripcion: "5 minutos de meditación",
    completado: false,
    id_categoria: 1,
    frecuencia_tipo: "diaria",
    hora: "07:00:00",
    dias_semana: null,
    intervalo: null,
  },
];

const mockCategorias = [
  { id: 1, nombre: "Salud", icono_url: "/icons/agua.png" },
];

beforeEach(() => {
  global.fetch = vi.fn((url, options) => {
    if (url.includes("/api/Habito/pendientes")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockHabitos),
      });
    }
    if (url.includes("/api/Categorias")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockCategorias),
      });
    }
    if (url.includes("/api/Habito") && options?.method === "POST") {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    }
    if (url.includes("/api/Habito") && options?.method === "PUT") {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    }
    if (url.includes("/api/Habito") && options?.method === "DELETE") {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    }
    if (url.includes("/api/RegistroHabito")) {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve([]) });
  });
});

describe("Dashboard component", () => {
  it("renders loading state", () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    expect(screen.getByText(/Cargando tus hábitos/i)).toBeInTheDocument();
  });

  it("renders greeting and habits", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() =>
      expect(screen.getByText(/¡Hola, andrea!/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/Beber agua/i)).toBeInTheDocument();
    expect(screen.getByText(/Tomar 8 vasos al día/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Leer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Ejercicio/i)[0]).toBeInTheDocument();
  });

  it("shows modal to create new habit", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() =>
      expect(screen.getByText(/Lista de hábitos del día/i)).toBeInTheDocument()
    );
    const button = screen.getByRole("button", { name: /crear nuevo hábito/i });
    fireEvent.click(button);
    expect(screen.getAllByText(/Nuevo Hábito/i).length).toBeGreaterThan(0);
    expect(screen.getByPlaceholderText(/Nombre del hábito/i)).toBeInTheDocument();
  });

  it("submits a new habit successfully", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData, accessToken: "test-token" }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() =>
      expect(screen.getByText(/Lista de hábitos del día/i)).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole("button", { name: /crear nuevo hábito/i }));
    fireEvent.change(screen.getByPlaceholderText(/Nombre del hábito/i), {
      target: { value: "Leer 10 páginas", name: "nombre" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Descripción/i), {
      target: { value: "Lectura diaria", name: "descripcion" },
    });
    const selects = screen.getAllByRole("combobox");
    fireEvent.change(selects[0], { target: { value: "1", name: "categoria" } });
    fireEvent.change(selects[1], { target: { value: "diaria", name: "frecuencia" } });
    const timeInput = screen.getByDisplayValue("");
    fireEvent.change(timeInput, { target: { value: "08:00", name: "hora" } });
    fireEvent.click(screen.getByRole("button", { name: /guardar hábito/i }));
    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/Habito"),
        expect.objectContaining({
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer test-token" },
          body: expect.stringContaining('"hora":"08:00:00"'),
        })
      )
    );
  });

  it("shows edit modal and submits changes", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() => screen.getByText(/Beber agua/i));
    const editButtons = screen.getAllByRole("button", { name: "" });
    fireEvent.click(editButtons[1]);
    await waitFor(() => screen.getByText(/Editar Hábito/i));
    fireEvent.change(screen.getByPlaceholderText(/Nombre del hábito/i), {
      target: { value: "Beber más agua", name: "nombre" },
    });
    fireEvent.click(screen.getByRole("button", { name: /guardar cambios/i }));
    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/Habito/1"),
        expect.objectContaining({ method: "PUT" })
      )
    );
  });

  it("shows delete modal and deletes habit", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() => screen.getByText(/Beber agua/i));
    const deleteButtons = screen.getAllByRole("button", { name: "" });
    fireEvent.click(deleteButtons[2]);
    await waitFor(() => screen.getByText(/¿Estás seguro de que deseas eliminar el hábito/i));
    fireEvent.click(screen.getByRole("button", { name: /^Si$/i }));
    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/Habito/1"),
        expect.objectContaining({ method: "DELETE" })
      )
    );
  });

  it("shows paginación si hay más de 3 hábitos", async () => {
    const { container } = render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() => screen.getByText(/Lista de hábitos del día/i));
    expect(container.textContent).toContain("Página 1 de");
    expect(screen.getByRole("button", { name: /Siguiente/i })).toBeInTheDocument();
  });

  it("permite registrar cumplimiento de hábito", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() => screen.getByText(/Beber agua/i));
    // El primer botón de cada hábito suele ser el de completar
    const completeButtons = screen.getAllByRole("button", { name: "" });
    fireEvent.click(completeButtons[0]);
    await waitFor(() => screen.getByText(/¿quieres confirmar que este hábito fue completado/i));
    fireEvent.click(screen.getByRole("button", { name: /^Sí$/i }));
    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/RegistroHabito"),
        expect.objectContaining({ method: "POST" })
      )
    );
  });

  it("muestra frecuencia, hora y días de la semana correctamente", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() => expect(screen.getAllByText(/Leer/i)[0]).toBeInTheDocument());    
    expect(screen.getByText(/Semanal/i)).toBeInTheDocument();
    expect(screen.getByText(/21:00/i)).toBeInTheDocument();
    expect(screen.getByText(/Lun, Mié, Vie/i)).toBeInTheDocument();
    expect(screen.getByText(/Diario/i)).toBeInTheDocument();
    expect(screen.getByText(/08:00/i)).toBeInTheDocument();
    expect(screen.getByText(/Por hora/i)).toBeInTheDocument();
    expect(screen.getByText(/10:00/i)).toBeInTheDocument();
  });

  it("muestra mensaje cuando no hay hábitos", async () => {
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
          json: () => Promise.resolve(mockCategorias),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve([]) });
    });
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() =>
      expect(screen.getByText(/Aún no tienes hábitos, ¡crea uno!/i)).toBeInTheDocument()
    );
  });

  it("permite seleccionar días de la semana y un intervalo al crear un hábito", async () => {
    render(
      <AuthContext.Provider value={{ userData: mockUserData }}>
        <Dashboard />
      </AuthContext.Provider>
    );
    await waitFor(() =>
      expect(screen.getByText(/Lista de hábitos del día/i)).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole("button", { name: /crear nuevo hábito/i }));

    const selects = screen.getAllByRole("combobox");
    fireEvent.change(selects[1], { target: { value: "semanal", name: "frecuencia" } });

    const lunesCheckbox = screen.getByLabelText("Lun");
    const miercolesCheckbox = screen.getByLabelText("Mié");
    fireEvent.click(lunesCheckbox);
    fireEvent.click(miercolesCheckbox);

    expect(lunesCheckbox.checked).toBe(true);
    expect(miercolesCheckbox.checked).toBe(true);

    fireEvent.change(selects[1], { target: { value: "por_hora", name: "frecuencia" } });
    const intervaloInput = screen.getByPlaceholderText(/Intervalo \(en horas\)/i);
    fireEvent.change(intervaloInput, { target: { value: "3", name: "intervalo" } });
    expect(intervaloInput.value).toBe("3");
  });

});
