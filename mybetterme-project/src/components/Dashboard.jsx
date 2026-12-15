import { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaEdit, FaTrashAlt, FaSquare, FaCheckSquare } from 'react-icons/fa';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import imagen from '../assets/LogoM.png';
import { useAuth } from './useAuth';
import { apiFetch } from '../api';
import { supabaseUrl } from '../../supabaseClient';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const formatApiTime = (time) => time.length === 5 ? `${time}:00` : time || null;

const Dashboard = () => {
  const { userData, accessToken } = useAuth();
  const [habits, setHabits] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [iconosCargados, setIconosCargados] = useState({});
  const [nuevoHabito, setNuevoHabito] = useState({
    nombre: '',
    descripcion: '',
    categoria: '',
    frecuencia: '',
    hora: '',
    dias_semana: [],
    intervalo: '',
  });
  const [showEditModal, setShowEditModal] = useState(false);
  const [habitoAEditar, setHabitoAEditar] = useState(null);
  const [habitoAEliminar, setHabitoAEliminar] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [paginaActual, setPaginaActual] = useState(1);
  const habitosPorPagina = 3;
  const indiceUltimo = paginaActual * habitosPorPagina;
  const indicePrimero = indiceUltimo - habitosPorPagina;
  const habitosPaginados = habits.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(habits.length / habitosPorPagina);
  const [habitoSeleccionado, setHabitoSeleccionado] = useState(null);


  const handleInputChange = (e) => {
    setNuevoHabito({
      ...nuevoHabito,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const habitoData = {
      nombre: nuevoHabito.nombre,
      descripcion: nuevoHabito.descripcion,
      usuario_id: userData.id,
      id_categoria: nuevoHabito.categoria || null,
      frecuencia_tipo: nuevoHabito.frecuencia,
      hora: formatApiTime(nuevoHabito.hora),
      dias_semana: nuevoHabito.dias_semana.length > 0 ? nuevoHabito.dias_semana : null,
      intervalo: nuevoHabito.intervalo ? parseInt(nuevoHabito.intervalo) : null,
    };

    try {
      const res = await apiFetch('/Habito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(habitoData),
      }, accessToken);

      if (!res.ok) throw new Error('Error al crear el hábito');

      toast.success('¡Hábito creado con éxito!', { position: 'top-right' });
      setShowModal(false);
      setNuevoHabito({
        nombre: '',
        descripcion: '',
        categoria: '',
        frecuencia: '',
        hora: '',
        dias_semana: [],
        intervalo: '',
      });
      fetchHabitos();
    } catch (err) {
      toast.error('Error al crear el hábito', { position: 'top-right' });
      console.error(err);
    }
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'dias_semana') {
      // Manejo de checkboxes para días de la semana
      setHabitoAEditar((prev) => ({
        ...prev,
        dias_semana: checked
          ? [...prev.dias_semana, value]
          : prev.dias_semana.filter((d) => d !== value),
      }));
    } else {
      setHabitoAEditar({
        ...habitoAEditar,
        [name]: type === 'number' ? parseInt(value) : value,
      });
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    // Validación
    if (habitoAEditar.frecuencia === 'semanal' && (!habitoAEditar.dias_semana || habitoAEditar.dias_semana.length === 0)) {
      toast.error('Seleccioná al menos un día de la semana para frecuencia semanal');
      return;
    }
    if (habitoAEditar.frecuencia === 'por_hora' && (!habitoAEditar.intervalo || habitoAEditar.intervalo <= 0)) {
      toast.error('Ingresá un intervalo válido para frecuencia por hora');
      return;
    }
    const habitoEditado = {
      id: habitoAEditar.id,
      nombre: habitoAEditar.nombre,
      descripcion: habitoAEditar.descripcion,
      usuario_id: userData.id,
      id_categoria: habitoAEditar.categoria || null,
      frecuencia_tipo: habitoAEditar.frecuencia,
      hora: formatApiTime(habitoAEditar.hora),
      dias_semana: habitoAEditar.dias_semana.length > 0 ? habitoAEditar.dias_semana : null,
      intervalo: habitoAEditar.intervalo ? parseInt(habitoAEditar.intervalo) : null,
    };
    try {
      const res = await apiFetch(`/Habito/${habitoAEditar.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(habitoEditado),
      }, accessToken);
      if (!res.ok) throw new Error('Error al editar el hábito');
      toast.success('¡Hábito editado con éxito!', { position: 'top-right' });
      setShowEditModal(false);
      setHabitoAEditar(null);
      fetchHabitos();
    } catch (err) {
      toast.error('Error al editar el hábito', { position: 'top-right' });
      console.error(err);
    }
  };

  const obtenerIconoPorCategoria = (categoriaId) => {
    const categoria = categorias.find(c => c.id === categoriaId);
    if (!categoria?.icono_url || !supabaseUrl) return imagen;
    return `${supabaseUrl}/storage/v1/object/public${categoria.icono_url}`;
  };

  const registrarCumplimiento = async (habitoId) => {
    try {
      const res = await apiFetch('/RegistroHabito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habito_id: habitoId })
      }, accessToken);
      if (!res.ok) throw new Error('Error al registrar el hábito');
      fetchHabitos();
      toast.success('¡Hábito registrado con éxito!', { position: 'top-right' });
    } catch (error) {
      console.error('Error al registrar cumplimiento:', error);
      toast.error('Error al registrar el hábito', { position: 'top-right' });
    } finally {
      setHabitoSeleccionado(null);
    }
  };

  const abrirModalEdicion = (habito) => {
    const diasSemana = (habito.dias_semana || []).map((d) => d.toString());

    let horaFormateada = '';
    if (typeof habito.hora === 'string' && habito.hora.length >= 4) {
      horaFormateada = habito.hora;
    }

    setHabitoAEditar({
      id: habito.id,
      nombre: habito.nombre,
      descripcion: habito.descripcion || '',
      categoria: habito.id_categoria || habito.categoria || '',
      frecuencia: habito.frecuencia_tipo || habito.frecuencia || '',
      hora: horaFormateada,
      dias_semana: diasSemana,
      intervalo: habito.intervalo || '',
    });
    setTimeout(() => setShowEditModal(true), 0);
  };

  const eliminarHabito = async (habitoId) => {
    try {
      const res = await apiFetch(`/Habito/${habitoId}`, {
        method: 'DELETE',
      }, accessToken);
      if (!res.ok) throw new Error('Error al eliminar el hábito');
      toast.success('¡Hábito eliminado!', { position: 'top-right' });
      fetchHabitos();
    } catch (err) {
      toast.error('Error al eliminar el hábito', { position: 'top-right' });
      console.error(err);
    }
  };

  const fetchHabitos = useCallback(async () => {
    if (!userData?.id) return;
    try {
      const res = await apiFetch(`/Habito/pendientes/${userData.id}`, undefined, accessToken);
      if (!res.ok) throw new Error('Error al cargar hábitos');
      const data = await res.json();
      setHabits(data);
    } catch (err) {
      console.error("Error al cargar hábitos:", err);
      toast.error('Error al cargar hábitos');
    } finally {
      setLoading(false);
    }
  }, [userData?.id, accessToken]);

  const fetchCategorias = async () => {
    try {
      const res = await apiFetch('/Categorias');
      if (!res.ok) throw new Error('Error al cargar categorías');
      const data = await res.json();
      setCategorias(data);
    } catch (err) {
      console.error("Error al cargar categorías:", err);
      toast.error('Error al cargar categorías');
    }
  };

  const obtenerTextoFrecuencia = (tipo) => {
    switch (tipo) {
      case 'diaria':
        return 'Diario';
      case 'semanal':
        return 'Semanal';
      case 'por_hora':
        return 'Por hora';
      default:
        return '';
    }
  };

  useEffect(() => {
    fetchHabitos();
    fetchCategorias();
  }, [fetchHabitos]);


  const completados = habits.filter(h => h.completado).length;
  const porcentaje = habits.length ? Math.round((completados / habits.length) * 100) : 0;

  if (!userData) {
    return <p className="text-center mt-32">No se pudo cargar tu perfil.</p>;
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-3 text-paleta1">
        <p className="text-lg font-semibold">Cargando tus hábitos</p>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-paleta1 rounded-full animate-bounce [animation-delay:0ms]"></div>
          <div className="w-2 h-2 bg-paleta1 rounded-full animate-bounce [animation-delay:150ms]"></div>
          <div className="w-2 h-2 bg-paleta1 rounded-full animate-bounce [animation-delay:300ms]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F3F4F6] min-h-screen px-4 py-10">
      <div className="max-w-full md:max-w-3xl lg:max-w-4xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-1 text-paleta1">
              ¡Hola, {userData?.nombre}! Hoy es un gran día para mejorar tus hábitos.
            </h1>
            <p className="text-gray-600">Cada pequeño paso cuenta.</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16">
              <CircularProgressbar
                value={porcentaje}
                styles={buildStyles({ pathColor: '#7D3C98', trailColor: '#e0e0e0' })}
              />
            </div>
            <p className="text-lg font-bold text-black">{porcentaje}%</p>
            <p className="text-sm text-gray-700 text-center">de tus hábitos completados hoy</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Lista de hábitos del día</h2>
            <button
              className="bg-paleta1 text-white px-4 py-2 rounded hover:bg-gray-800 transition flex items-center justify-center gap-2"
              onClick={() => setShowModal(true)}
            >
              <FaPlus className="text-sm" />
              <span className="hidden sm:inline">Crear nuevo hábito</span>
            </button>
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
                <h3 className="text-lg font-bold mb-4">Nuevo Hábito</h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre del hábito"
                    value={nuevoHabito.nombre}
                    onChange={handleInputChange}
                    className="border rounded px-3 py-2"
                    required
                  />
                  <textarea
                    name="descripcion"
                    placeholder="Descripción"
                    value={nuevoHabito.descripcion}
                    onChange={handleInputChange}
                    className="border rounded px-3 py-2"
                    required
                  />
                  <select
                    name="categoria"
                    value={nuevoHabito.categoria}
                    onChange={handleInputChange}
                    className="border rounded px-3 py-2"
                    required
                  >
                    <option value="">Seleccione una categoría</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>
                  <select
                    name="frecuencia"
                    value={nuevoHabito.frecuencia}
                    onChange={handleInputChange}
                    className="border rounded px-3 py-2"
                    required
                  >
                    <option value="">Seleccione una frecuencia</option>
                    <option value="diaria">Diaria</option>
                    <option value="semanal">Semanal</option>
                    <option value="por_hora">Por hora</option>
                  </select>

                  {(nuevoHabito.frecuencia === 'diaria' || nuevoHabito.frecuencia === 'por_hora') && (
                    <input
                      type="time"
                      name="hora"
                      value={nuevoHabito.hora}
                      onChange={handleInputChange}
                      className="border rounded px-3 py-2"
                      required
                    />
                  )}

                  {nuevoHabito.frecuencia === 'por_hora' && (
                    <input
                      type="number"
                      name="intervalo"
                      value={nuevoHabito.intervalo}
                      onChange={handleInputChange}
                      className="border rounded px-3 py-2"
                      placeholder="Intervalo (en horas)"
                      min={1}
                      required
                    />
                  )}

                  {nuevoHabito.frecuencia === 'semanal' && (
                    <div className="flex flex-wrap gap-2">
                      {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((dia, i) => (
                        <label key={dia} className="flex items-center gap-1">
                          <input
                            type="checkbox"
                            value={i}
                            checked={nuevoHabito.dias_semana.includes(i.toString())}
                            onChange={(e) => {
                              const { checked, value } = e.target;
                              setNuevoHabito((prev) => ({
                                ...prev,
                                dias_semana: checked
                                  ? [...prev.dias_semana, value]
                                  : prev.dias_semana.filter((d) => d !== value),
                              }));
                            }}
                          />
                          {dia}
                        </label>
                      ))}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="bg-paleta1 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
                  >
                    Guardar hábito
                  </button>
                </form>
              </div>
            </div>
          )}
          {showEditModal && habitoAEditar && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowEditModal(false)}
                >
                  ×
                </button>
                <h3 className="text-lg font-bold mb-4">Editar Hábito</h3>
                <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre del hábito"
                    value={habitoAEditar.nombre}
                    onChange={handleEditChange}
                    className="border rounded px-3 py-2"
                    required
                  />
                  <textarea
                    name="descripcion"
                    placeholder="Descripción"
                    value={habitoAEditar.descripcion}
                    onChange={handleEditChange}
                    className="border rounded px-3 py-2"
                    required
                  />
                  <select
                    name="categoria"
                    value={habitoAEditar.categoria}
                    onChange={handleEditChange}
                    className="border rounded px-3 py-2"
                    required
                  >
                    <option value="">Seleccione una categoría</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>
                  <select
                    name="frecuencia"
                    value={habitoAEditar.frecuencia}
                    onChange={handleEditChange}
                    className="border rounded px-3 py-2"
                    required
                  >
                    <option value="">Seleccione una frecuencia</option>
                    <option value="diaria">Diaria</option>
                    <option value="semanal">Semanal</option>
                    <option value="por_hora">Por hora</option>
                  </select>
                  {(habitoAEditar.frecuencia === 'diaria' || habitoAEditar.frecuencia === 'por_hora') && (
                    <input
                      type="time"
                      name="hora"
                      value={habitoAEditar.hora}
                      onChange={handleEditChange}
                      className="border rounded px-3 py-2"
                      required
                    />
                  )}

                  {habitoAEditar.frecuencia === 'por_hora' && (
                    <input
                      type="number"
                      name="intervalo"
                      value={habitoAEditar.intervalo}
                      onChange={handleEditChange}
                      className="border rounded px-3 py-2"
                      placeholder="Intervalo (en horas)"
                      min={1}
                      required
                    />
                  )}
                  {habitoAEditar.frecuencia === 'semanal' && (
                    <div className="flex flex-wrap gap-2">
                      {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((dia, i) => (
                        <label key={dia} className="flex items-center gap-1">
                          <input
                            type="checkbox"
                            value={i}
                            checked={Array.isArray(habitoAEditar.dias_semana) && habitoAEditar.dias_semana.includes(i.toString())}
                            onChange={(e) => {
                              const { checked, value } = e.target;
                              setHabitoAEditar((prev) => ({
                                ...prev,
                                dias_semana: checked
                                  ? [...prev.dias_semana, value]
                                  : prev.dias_semana.filter((d) => d !== value),
                              }));
                            }}
                          />
                          {dia}
                        </label>
                      ))}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="bg-paleta1 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
                  >
                    Guardar cambios
                  </button>
                </form>
              </div>
            </div>
          )}
          {showDeleteModal && habitoAEliminar && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg text-center">
                <p className="mb-4 text-lg font-semibold text-gray-800">
                  ¿Estás seguro de que deseas eliminar el hábito <span className="font-bold">{habitoAEliminar.nombre}</span>?
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    onClick={async () => {
                      await eliminarHabito(habitoAEliminar.id);
                      setShowDeleteModal(false);
                      setHabitoAEliminar(null);
                    }}
                  >
                    Si
                  </button>
                  <button
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => {
                      setShowDeleteModal(false);
                      setHabitoAEliminar(null);
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
          {habitoSeleccionado && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg text-center">
                <p className="mb-4 text-lg font-semibold text-gray-800">
                  {userData?.nombre}, ¿quieres confirmar que este hábito fue completado?</p>
                <div className="flex justify-center gap-4">
                  <button
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    onClick={() => registrarCumplimiento(habitoSeleccionado)}
                  >
                    Sí
                  </button>
                  <button
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => setHabitoSeleccionado(null)}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          )}


          {habitosPaginados.length === 0 ? (
            <p className="text-center text-gray-600 italic">Aún no tienes hábitos, ¡crea uno!</p>
          ) : (
            <ul className="space-y-4">
              {habitosPaginados.map((habito) => (
                <li
                  key={habito.id}
                  className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center relative">
                      {!iconosCargados[habito.id_categoria] && (
                        <span className="text-xs text-gray-400 absolute">Cargando icono...</span>
                      )}
                      <img
                        src={obtenerIconoPorCategoria(habito.id_categoria)}
                        alt="Icono categoría"
                        className="w-12 h-12 object-contain"
                        onLoad={() => setIconosCargados(prev => ({ ...prev, [habito.id_categoria]: true }))}
                        onError={(e) => {
                          e.currentTarget.src = imagen;
                          setIconosCargados(prev => ({ ...prev, [habito.id_categoria]: true }));
                        }}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {habito.nombre}
                      </p>
                      <p className="text-xs text-gray-500 italic">
                        {obtenerTextoFrecuencia(habito.frecuencia_tipo)}

                        {typeof habito.hora === 'string' && habito.hora.length >= 5 && (
                          <span> • {habito.hora.slice(0, 5)}</span>
                        )}

                        {habito.frecuencia_tipo === 'semanal' &&
                          Array.isArray(habito.dias_semana) &&
                          habito.dias_semana.length > 0 && (
                            <span>
                              {'  '}
                              {habito.dias_semana
                                .map((d) => {
                                  const i = parseInt(d, 10);
                                  return ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][i];
                                })
                                .join(', ')}
                            </span>
                          )}
                      </p>
                      <p className="text-gray-500 text-sm">{habito.descripcion}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-black">
                    <button
                      className="w-6 h-6 flex items-center justify-center"
                      onClick={() => {
                        if (!habito.completado) {
                          setHabitoSeleccionado(habito.id);
                        }
                      }}
                    >
                      {habito.completado ? <FaCheckSquare size={18} /> : <FaSquare size={18} />}
                    </button>

                    <button className="w-6 h-6 flex items-center justify-center"
                      onClick={() => abrirModalEdicion(habito)}
                    >
                      <FaEdit size={20} />
                    </button>
                    <button className="w-6 h-6 flex items-center justify-center"
                      onClick={() => {
                        setHabitoAEliminar(habito);
                        setShowDeleteModal(true);
                      }}
                    >
                      <FaTrashAlt size={17} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {totalPaginas > 1 && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={() => setPaginaActual((prev) => Math.max(prev - 1, 1))}
                disabled={paginaActual === 1}
                className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="self-center text-sm text-gray-700">
                Página {paginaActual} de {totalPaginas}
              </span>
              <button
                onClick={() => setPaginaActual((prev) => Math.min(prev + 1, totalPaginas))}
                disabled={paginaActual === totalPaginas}
                className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />

    </div>

  );
};

export default Dashboard;
