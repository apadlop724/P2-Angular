import {Component, computed, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Fighter } from '../models/fighter.model';
import {FighterCardComponent} from './fighter-card/fighter-card.component';


/**
 * Pantalla del Entregable 02: Arena de Escuadrones (Dragones vs Robots).
 *
 * Punto de partida para el reto práctico evaluable.
 * Aquí el estudiante construirá la arena aplicando:
 * - Writable Signals para la lista de combatientes.
 * - Computed Signals para la fuerza de cada bando.
 * - Control Flow (@for + @empty) para el renderizado del cuadrilátero.
 * - Componente hijo para cada combatiente (@Input / @Output).
 * - Pipe personalizado para el bando o rango.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [CommonModule, RouterLink, FighterCardComponent],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos semilla de ejemplo listos para ser consumidos en un Signal
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];

  /**
   * /////////////////////////////////////////////////////////////////////////////
   * La lista de combatientes en un signal. Pasa los datos de partida a un signal,
   * y en el .html recórrelos con @for Colección reactiva de habilidades
   * //////////////////////////////////////////////////////////////////////////////// */
  readonly fighters = signal<Fighter[]>(this.initialFighters);


  /**  ////////////////////////////////////////////////////////////////////////////
   * Con computed: la vida de cada bando y qué bando domina
   * Señales computadas derivadas
   * ///////////////////////////////////////////////////////////////////////////// */
  readonly totalCount = computed(() => this.fighters().length);

  // 1. Vida total del bando Robot
  readonly robotHealth = computed(() => {
    const robots = this.fighters().filter((f) => f.faction === 'robot');
    let total = 0;
    for (const r of robots) {
      total += r.health;
    }
    return total;
  });

// 2. Vida total del bando Dragón
  readonly dragonHealth = computed(() => {
    const dragons = this.fighters().filter((f) => f.faction === 'dragon');
    let total = 0;
    for (const d of dragons) {
      total += d.health;
    }
    return total;
  });

// 3. Qué bando domina (depende directamente de los dos computed anteriores)
  readonly dominatingFaction = computed(() => {
    const robots = this.robotHealth();
    const dragons = this.dragonHealth();

    if (robots > dragons) return 'Robots';
    if (dragons > robots) return 'Dragones';
    return '¡Empate épico!';
  });

  // //////////////////////////////////
  // botón para reiniciar la batalla
  // ///////////////////////////////////
  resetBatalla(): void {
    this.fighters.set(this.initialFighters);
  }

  // //////////////////////////////////////////////////////////
  // metodos para actualizar el signal al atacar, curar o retirar
  // /////////////////////////////////////////////////////////
  // attack: reduce los puntos de vida del combatiente (-15 HP, sin bajar de 0). Su estado pasa a herido;
  // si la salud llega a 0, a derrotado.
  onAttackFighter(id: number): void {
    this.fighters.update((list) =>
      list.map((f) => {
        if (f.id !== id) return f;

        // Math.max(0, ...) asegura que nunca baje de 0,
        const newHealth = Math.max(0, f.health - 15);
        const newStatus = newHealth === 0 ? 'derrotado' : 'herido';
        const newattackPower= f.attackPower + 1;
        // Sobrescribe las propiedades con los nuevos valores calculados health: newHealth, status: newStatus, attackPower: newattackPower
        return { ...f, health: newHealth, status: newStatus, attackPower: newattackPower };
      })
    );
  }

  // heal: recupera puntos de vida (+10 HP, sin superar la salud máxima).
  // Si llega a la salud máxima, su estado vuelve a listo; si no, queda herido.
  // Un combatiente derrotado también se puede curar: vuelve al combate como herido.
  onHealFighter(id: number): void {
    this.fighters.update((list) =>
      list.map((f) => {
        if (f.id !== id) return f;

        // Math.min(f.maxHealth, ...) asegura que nunca supere su salud máxima
        const newHealth = Math.min(f.maxHealth, f.health + 10);
        const newStatus = newHealth === f.maxHealth ? 'listo' : 'herido';

        // { ... }: Crea un objeto nuevo desde cero.
        // ...f: Copia todas las propiedades actuales del luchador f (id, name, faction, maxHealth, attackPower,
        // victories, registeredAt) dentro de ese objeto nuevo
        // Sobrescribe únicamente etas dos propiedades con los nuevos valores calculados health: newHealth, status: newStatus
        return { ...f, health: newHealth, status: newStatus };
      })
    );
  }

  // dismiss: retira al combatiente de la arena eliminándolo del array.
  // Recorre la lista y si f.id = id buscado, lo elimina del array
  onDismissFighter(id: number): void {
    this.fighters.update((list) => list.filter((f) => f.id !== id));
  }

}
