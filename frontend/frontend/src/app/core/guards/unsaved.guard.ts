// ===== Cours 7 - Routing : canDeactivate guard =====
// Empêche de quitter un formulaire avec des modifications non sauvegardées
import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (component.hasUnsavedChanges()) {
    return confirm('Vous avez des modifications non sauvegardées. Quitter quand même ?');
  }
  return true;
};
