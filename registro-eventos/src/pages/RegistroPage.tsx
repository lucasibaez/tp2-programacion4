import { useState } from "react";
import type { Participante } from "../models/Participante";

function RegistroPage() {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroModalidad, setFiltroModalidad] = useState("");
  const [filtroNivel, setFiltroNivel] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    edad: "",
    pais: "Argentina",
    modalidad: "",
    tecnologias: [] as string[],
    nivel: "Principiante",
    aceptaTerminos: false,
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "tecnologias") {
      let nuevasTecnologias = [...form.tecnologias];
      if (checked) {
        nuevasTecnologias.push(value);
      } else {
        nuevasTecnologias = nuevasTecnologias.filter((t) => t !== value);
      }
      setForm({ ...form, tecnologias: nuevasTecnologias });
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    // 🔥 VALIDACIONES
    if (!form.nombre.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    if (!form.email.trim()) {
      alert("El email es obligatorio");
      return;
    }

    if (!form.edad || Number(form.edad) <= 0) {
      alert("Ingresá una edad válida");
      return;
    }

    if (!form.modalidad) {
      alert("Seleccioná una modalidad");
      return;
    }

    if (form.tecnologias.length === 0) {
      alert("Seleccioná al menos una tecnología");
      return;
    }

    if (!form.aceptaTerminos) {
      alert("Debés aceptar los términos");
      return;
    }

    const nuevoParticipante: Participante = {
      id: Date.now(),
      nombre: form.nombre,
      email: form.email,
      edad: Number(form.edad),
      pais: form.pais,
      modalidad: form.modalidad,
      tecnologias: form.tecnologias,
      nivel: form.nivel,
      aceptaTerminos: form.aceptaTerminos,
    };

    setParticipantes([...participantes, nuevoParticipante]);

    // 🔹 RESET FORM
    setForm({
      nombre: "",
      email: "",
      edad: "",
      pais: "Argentina",
      modalidad: "",
      tecnologias: [],
      nivel: "Principiante",
      aceptaTerminos: false,
    });
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes(participantes.filter((p) => p.id !== id));
  };

  const participantesFiltrados = participantes.filter((p) => {
    return (
      p.nombre.toLowerCase().includes(filtroNombre.toLowerCase()) &&
      (filtroModalidad === "" || p.modalidad === filtroModalidad) &&
      (filtroNivel === "" || p.nivel === filtroNivel)
    );
  });

  const colorNivel = (nivel: string) => {
    if (nivel === "Principiante") return "bg-green-200";
    if (nivel === "Intermedio") return "bg-yellow-200";
    if (nivel === "Avanzado") return "bg-red-200";
    return "";
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Registro de Eventos Tecnológicos
      </h1>

      <p className="mb-4 font-semibold">
        Participantes registrados: {participantes.length}
      </p>

      {/* FORMULARIO */}
      <div className="bg-white shadow rounded p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Registro de Participantes
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre"
            className="border p-2 rounded"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2 rounded"
          />
          <input
            name="edad"
            type="number"
            value={form.edad}
            onChange={handleChange}
            placeholder="Edad"
            className="border p-2 rounded"
          />

          <select
            name="pais"
            value={form.pais}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option>Argentina</option>
            <option>Chile</option>
            <option>Uruguay</option>
            <option>México</option>
            <option>España</option>
          </select>

          {/* Radios de modalidad */}
          <div className="md:col-span-2 flex gap-4">
            {["Presencial", "Virtual", "Híbrido"].map((m) => (
              <label key={m}>
                <input
                  type="radio"
                  name="modalidad"
                  value={m}
                  checked={form.modalidad === m} // ✅ controlado
                  onChange={handleChange}
                />{" "}
                {m}
              </label>
            ))}
          </div>

          {/* Checkboxes de tecnologías */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3">
            {["React", "Angular", "Vue", "Node", "Python", "Java"].map((t) => (
              <label key={t}>
                <input
                  type="checkbox"
                  name="tecnologias"
                  value={t}
                  checked={form.tecnologias.includes(t)} // ✅ controlado
                  onChange={handleChange}
                />{" "}
                {t}
              </label>
            ))}
          </div>

          <select
            name="nivel"
            value={form.nivel}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option>Principiante</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>

          <label className="flex items-center">
            <input
              type="checkbox"
              name="aceptaTerminos"
              checked={form.aceptaTerminos}
              onChange={handleChange}
              className="mr-2"
            />
            Acepto términos
          </label>

          <button className="md:col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Registrar
          </button>
        </form>
      </div>

      {/* FILTROS */}
      <div className="bg-white shadow rounded p-6 mb-6 grid md:grid-cols-3 gap-4">
        <input
          placeholder="Buscar por nombre"
          onChange={(e) => setFiltroNombre(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          onChange={(e) => setFiltroModalidad(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todas las modalidades</option>
          <option>Presencial</option>
          <option>Virtual</option>
          <option>Híbrido</option>
        </select>

        <select
          onChange={(e) => setFiltroNivel(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todos los niveles</option>
          <option>Principiante</option>
          <option>Intermedio</option>
          <option>Avanzado</option>
        </select>
      </div>

      {/* LISTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {participantesFiltrados.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow rounded p-4 hover:shadow-lg transition"
          >
            <h3 className="font-bold">{p.nombre}</h3>
            <p>{p.email}</p>
            <p>{p.pais}</p>
            <p>{p.modalidad}</p>

            <p className="text-sm mt-2">
              Tecnologías: {p.tecnologias.join(", ")}
            </p>

            <span className={`px-2 py-1 rounded ${colorNivel(p.nivel)}`}>
              {p.nivel}
            </span>

            <button
              onClick={() => eliminarParticipante(p.id)}
              className="mt-2 bg-red-500 text-white px-2 py-1 rounded"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RegistroPage;