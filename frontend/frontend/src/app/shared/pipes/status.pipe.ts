// ===== Cours 3 - Pipes personnalisés : transformer une valeur dans le template =====
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'status', standalone: true })
export class StatusPipe implements PipeTransform {
  transform(published: number): string {
    return published ? 'Publié' : 'Brouillon';
  }
}
