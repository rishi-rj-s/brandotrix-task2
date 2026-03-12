"use client";

import React, { useEffect, useRef } from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "warning";
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onCancel();
    }
  };

  if (!isOpen) return null;

  const confirmColors =
    variant === "danger"
      ? "bg-[#4F98CA] hover:bg-[#4F98CA]/80 shadow-[#4F98CA]/25 hover:shadow-[#4F98CA]/40"
      : "bg-[#4F98CA]/60 hover:bg-[#4F98CA]/80 shadow-[#4F98CA]/25 hover:shadow-[#4F98CA]/40";

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] m-auto w-full max-w-sm rounded-2xl border border-[#EFFFFB]/10 bg-[#272727] p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        {/* Icon */}
        <div
          className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
            variant === "danger" ? "bg-[#4F98CA]/10" : "bg-[#4F98CA]/5"
          }`}
        >
          <svg
            className={`h-6 w-6 ${
              variant === "danger" ? "text-[#4F98CA]" : "text-[#4F98CA]/80"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
        </div>

        <h3 className="text-center text-lg font-semibold text-[#EFFFFB] mb-2">
          {title}
        </h3>
        <p className="text-center text-sm text-[#EFFFFB]/60 leading-relaxed">
          {message}
        </p>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/5 py-2.5 text-sm font-medium text-[#EFFFFB]/60 transition-all hover:bg-[#EFFFFB]/10 cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 rounded-xl py-2.5 text-sm font-semibold text-white shadow-lg transition-all cursor-pointer ${confirmColors}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
