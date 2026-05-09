import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'status', standalone: true })
export class StatusPipe implements PipeTransform {
  transform(published: number): string {
    return published ? 'Publié' : 'Brouillon';
  }
}
