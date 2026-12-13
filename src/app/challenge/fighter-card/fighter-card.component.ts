import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Fighter } from '../../models/fighter.model';
// Importamos el pipe personalizado para poder usarlo en el HTML de este componente
import { FactionBadgePipe } from '../../pipes/faction-badge.pipe';


/**
 * Componente Presentacional (Dumb Component).
 *
 * Sigue el principio de flujo unidireccional de datos:
 * 1. DATOS HACIA ABAJO (@Input): Recibe los datos a renderizar desde el padre.
 * 2. EVENTOS HACIA ARRIBA (@Output): Notifica acciones del usuario hacia el padre sin mutar estado global.
 */
@Component({
  selector: 'app-fighter-card',
  standalone: true,
  // CommonModule aporta pipes nativos (como 'percent') y FactionBadgePipe el nuestro
  imports: [CommonModule, FactionBadgePipe],
  templateUrl: './fighter-card.component.html',
  styleUrl: './fighter-card.component.css'
})
export class FighterCardComponent {
  /** //////////////////////////////////////////////////////////////////////////////////////////////////////////
   * Entrada de datos obligatoria
   * FighterCardComponent recibe al combatiente con @Input (A cada tarjeta le da la ficha completa de su combatiente)
   * y avisa o Emite eventos al padre con @Output: atacar, curar y retirar. avisa soy el 3 con su id. El padre
   * busca al 3 y actualiza la lista
   * /////////////////////////////////////////////////////////////////////////////////////////////////////////// */
  @Input({ required: true }) fighter!: Fighter;

  /** Emisión de eventos al interactuar */
  @Output() attack = new EventEmitter<number>();
  @Output() heal = new EventEmitter<number>();
  @Output() dismiss = new EventEmitter<number>();

  /**
   * metodos para botones para atacar, curar y retirada
   */
  onAttack(): void {
    this.attack.emit(this.fighter.id);
  }

  onHeal(): void {
    this.heal.emit(this.fighter.id);
  }

  onDismiss(): void {
    this.dismiss.emit(this.fighter.id);
  }
}
