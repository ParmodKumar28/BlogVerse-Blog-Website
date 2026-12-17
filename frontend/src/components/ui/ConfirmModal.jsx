import { useEffect, useRef } from "react";

const ConfirmModal = ({ title, message, confirmText, isBusy, onConfirm, onCancel }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        if (!isBusy) onCancel();
      }}
      className="w-[calc(100%-2rem)] max-w-md border border-ink bg-paper p-6 backdrop:bg-ink/60"
    >
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onCancel} disabled={isBusy} className="btn-secondary">
          Keep it
        </button>
        <button type="button" onClick={onConfirm} disabled={isBusy} className="btn-danger">
          {isBusy ? "Deleting…" : confirmText}
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmModal;
