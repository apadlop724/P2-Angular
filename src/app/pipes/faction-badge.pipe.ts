import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personalizado para transformar el identificador del bando ('dragon' | 'robot')
 * en un emblema visual en mayúsculas con su emoji correspondiente.
 */
@Pipe({
  name: 'factionBadge',
  standalone: true,
})
export class FactionBadgePipe implements PipeTransform {
  /**
   * Transforma el valor recibido desde la plantilla.
   * @param faction Bando del combatiente.
   * @returns Cadena formateada con el emblema y el nombre en mayúsculas.
   */
  transform(faction: 'dragon' | 'robot' | string): string {
    if (faction === 'dragon') {
      return '🐉 DRAGÓN ALFA';
    }
    if (faction === 'robot') {
      return '🤖 ROBOT TITÁN';
    }
    return faction.toUpperCase();
  }

}
