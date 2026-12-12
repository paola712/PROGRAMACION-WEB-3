// Contenedor visual común para login, registro y recuperación
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="auth-wrap d-flex align-items-center justify-content-center p-3">
      <div className="card auth-card w-100 shadow-lg">
        <div className="card-body p-4">
          <div className="text-center mb-3">
            <i className="bi bi-soundwave text-primary" style={{ fontSize: '2.5rem' }} />
            <h5 className="fw-bold text-primary mb-0">SIGAE</h5>
            <small className="text-muted">Gestión de Amplificación para Eventos</small>
          </div>
          <h4 className="fw-bold">{title}</h4>
          <p className="text-muted">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
