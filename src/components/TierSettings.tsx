import { useState } from "react";

import { tierColors } from "../features/templates/tierColors";

type TierSettingsProps = {
  mode: "create" | "edit";
  initialName: string;
  initialColor: string;
  onConfirm: (name: string, color: string) => void;
  onDelete?: () => void;
  canDelete: boolean;
  closeSettings: () => void;
};

export default function TierSettings({
  mode,
  initialName,
  initialColor,
  onConfirm,
  onDelete,
  canDelete,
  closeSettings,
}: TierSettingsProps) {
  const [newName, setNewName] = useState(initialName);
  const [newColor, setNewColor] = useState(initialColor);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  function handleConfirm() {
    const trimmedName = newName.trim();

    if (!trimmedName) return;

    onConfirm(newName, newColor);
    closeSettings();
  }

  function handleDelete() {
    if (!onDelete || !canDelete) return;

    onDelete();
    closeSettings();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tier-settings-title"
      onClick={closeSettings}
    >
      <div
        className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl border border-app-border bg-app-surface p-5 shadow-2xl shadow-black/50 sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {!isDeleteConfirmOpen ? (
          <>
            <div className="mb-6">
              <p className="app-label">Tier settings</p>

              <h2 id="tier-settings-title" className="app-title mt-2 text-2xl">
                {mode === "create" ? "Create tier" : `Edit "${initialName}"`}
              </h2>

              <p className="app-subtitle mt-2 text-sm">
                Changes will only be applied after confirmation.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-soft">
                  Tier name
                </span>

                <input
                  type="text"
                  value={newName}
                  className="app-field"
                  onChange={(event) => setNewName(event.target.value)}
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-soft">
                  Tier color
                </span>

                <select
                  value={newColor}
                  className="app-field"
                  onChange={(event) => setNewColor(event.target.value)}
                >
                  {tierColors.map((tierColor) => {
                    return (
                      <option key={tierColor.value} value={tierColor.value}>
                        {tierColor.label}
                      </option>
                    );
                  })}
                </select>
              </label>
            </div>

            <div className="mt-8 flex flex-col gap-5">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  className="app-button-secondary"
                  onClick={closeSettings}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="app-button-primary"
                  onClick={handleConfirm}
                  disabled={!newName.trim()}
                >
                  Confirm
                </button>
              </div>

              {mode === "edit" && (
                <div className="border-t border-app-border pt-4">
                  <button
                    type="button"
                    disabled={!canDelete}
                    onClick={() => setIsDeleteConfirmOpen(true)}
                    className="app-button-danger w-full"
                  >
                    Delete tier
                  </button>

                  {!canDelete && (
                    <p className="app-subtitle mt-2 text-center text-xs">
                      A ranking must have at least two tiers.
                    </p>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-medium text-red-400">Delete tier</p>

              <h2 id="tier-settings-title" className="app-title mt-2 text-2xl">
                Delete "{initialName}"?
              </h2>

              <p className="app-subtitle mt-3">
                Items currently in this tier will be moved back to Unranked.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                className="app-button-secondary"
                onClick={() => setIsDeleteConfirmOpen(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="app-button-danger border-red-600 bg-red-600 text-white hover:bg-red-500"
              >
                Delete tier
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
