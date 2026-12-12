export default function ConfirmModal({ show, title, message, onConfirm, onCancel }) {
  if (!show) return null;
  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3">
      <div className="card shadow" style={{ maxWidth: 420 }}>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="text-muted">{message}</p>
          <div className="d-flex justify-content-end gap-2">
            <button className="btn btn-light" onClick={onCancel}>Cancelar</button>
            <button className="btn btn-danger" onClick={onConfirm}>Sí, eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
