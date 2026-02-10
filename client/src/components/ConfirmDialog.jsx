import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import '../styles/ConfirmDialog.css';

export const ConfirmDialog = ({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  isDangerous = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="confirm-dialog-overlay" onClick={onCancel}>
      <div className="confirm-dialog-content" onClick={(e) => e.stopPropagation()}>
        <div className={`confirm-dialog-header ${isDangerous ? 'dangerous' : ''}`}>
          <div className="confirm-dialog-icon">
            {isDangerous ? (
              <AlertTriangle size={24} />
            ) : (
              <AlertTriangle size={24} />
            )}
          </div>
          <h2 className="confirm-dialog-title">{title}</h2>
          <button className="confirm-dialog-close" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <div className="confirm-dialog-body">
          <p>{message}</p>
        </div>

        <div className="confirm-dialog-footer">
          <button 
            className="confirm-dialog-btn cancel-btn" 
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button 
            className={`confirm-dialog-btn confirm-btn ${isDangerous ? 'dangerous-btn' : ''}`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
