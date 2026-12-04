import { scheduleStages, eventDays } from "../data/content";

// Fecha local en formato YYYY-MM-DD, comparable como texto con `start`/`end`.
function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function stageStatus(stage, today) {
  if (today > stage.end) return "done";
  if (today >= stage.start) return "current";
  return "upcoming";
}

function Agenda() {
  const today = todayISO();

  return (
    <section className="agenda" id="agenda">
      <div className="container">
        <div className="agenda__header">
          <h2 className="agenda__title">Cronograma</h2>
          <p className="agenda__subtitle">
            Desde el lanzamiento de la convocatoria hasta el cierre de resultados.
          </p>
        </div>

        <ol className="agenda__grid">
          {scheduleStages.map((stage, index) => {
            const status = stageStatus(stage, today);
            return (
              <li
                key={stage.title}
                className={`agenda-card agenda-card--${status}`}
              >
                <div className="agenda-card__top">
                  <span className="agenda-card__day">
                    Etapa {String(index + 1).padStart(2, "0")}
                  </span>
                  {status === "current" && (
                    <span className="agenda-card__status">En curso</span>
                  )}
                </div>
                <span className="agenda-card__date">{stage.date}</span>
                <h3 className="agenda-card__title">{stage.title}</h3>
                <p className="agenda-card__description">{stage.description}</p>
              </li>
            );
          })}
        </ol>

        <div className="agenda__week">
          <div className="agenda__week-header">
            <h3 className="agenda__week-title">Semana CTI 2026</h3>
            <span className="agenda__week-range">9 al 13 de noviembre</span>
          </div>

          <ol className="agenda__week-grid">
            {eventDays.map((day) => {
              const status = stageStatus({ start: day.day, end: day.day }, today);
              return (
                <li
                  key={day.date}
                  className={`agenda-card agenda-card--compact agenda-card--${status}`}
                >
                  <div className="agenda-card__top">
                    <span className="agenda-card__time">{day.date}</span>
                    {status === "current" && (
                      <span className="agenda-card__status">En curso</span>
                    )}
                  </div>
                  <h4 className="agenda-card__title">{day.title}</h4>
                  {day.description && (
                    <p className="agenda-card__description">{day.description}</p>
                  )}
                  {day.hours && (
                    <p className="agenda-card__hours">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {day.hours}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Agenda;
