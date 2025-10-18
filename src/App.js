import "./App.css";

export default function App() {
  const about =
    "Portafolio de Tareas, Clase: ASEGURAMIENTO DE LA CALIDAD DE SOFTWARE :D";

  // 👉 Lista completa de tareas con sus enlaces a Google Drive
  const tasks = [
    {
      id: 1,
      title: "Tarea 1.1 - Calculadora - Unit - Test",
      link: "", // no la entregre
    },
    {
      id: 2,
      title: "Tarea 1.2 - Mapa Conceptual e Investigacion",
      link: "", // no la entregre
    },
    {
      id: 3,
      title:
        "Tarea 2 - Analisis Critico del Aseguramiento de la calidad del Software",
      link: "", // no la entregre
    },
    {
      id: 4,
      title: "Tarea 3 - Guia OWASP",
      link: "", // no la entregre
    },
    {
      id: 5,
      title: "Tarea 4 - Tipos de Pruebas",
      link: "", // no la entregre
    },
    {
      id: 6,
      title: "Tarea 5 - Tecnicas de Prueba",
      link: "https://drive.google.com/file/d/1DSynjHmLARTNDVXoLCd34YYda5dwW1J4/view?usp=drive_link",
    },
    {
      id: 7,
      title: "Parcial 2",
      link: "https://github.com/DaniArevalo/Parcial2-ACS.git",
    },
    {
      id: 8,
      title: "Tarea 8 - Registro de Errores",
      link: "https://github.com/DaniArevalo/seguimiento-de-errores/issues/13", 
    },
  ];

  // 👉 Función para abrir enlaces
  const openTask = (url) => {
    if (url) {
      // pequeña animación antes de abrir
      const btn = document.activeElement;
      btn.classList.add("loading");
      setTimeout(() => {
        window.open(url, "_blank");
        btn.classList.remove("loading");
      }, 600);
    }
  };

  return (
    <div className="page">
      {/* ===== ENCABEZADO ===== */}
      <header className="hero">
        <img
          className="avatar"
          src="https://static.wikia.nocookie.net/nanatsu-no-taizai/images/e/e1/Escanor_con_Rhitta_de_dia.png/revision/latest?cb=20200307044617&path-prefix=es"
          alt="Avatar"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = "https://via.placeholder.com/180?text=Tu+Foto";
          }}
        />
        <h1 className="name">Ing. Dani</h1>
        <p className="about">{about}</p>
      </header>

      {/* ===== SECCIÓN DE TAREAS ===== */}
      <section className="cards-section">
        <h2 className="section-title">
          Tareas - ASEGURAMIENTO DE LA CALIDAD DE SOFTWARE
        </h2>

        <div className="cards">
          {tasks.map((t) => (
            <article key={t.id} className="card2" tabIndex={0}>
              <h3>{t.title}</h3>
              <p>Descripción breve de la tarea. Haz clic para ver más.</p>

              {t.link ? (
                <button
                  className="mini-btn"
                  onClick={() => openTask(t.link)}
                >
                  Ver detalle
                </button>
              ) : (
                <button className="mini-btn" disabled>
                  Sin enlace
                </button>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
