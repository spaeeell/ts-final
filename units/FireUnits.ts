import { Warrior } from './Warrior';
import { Wizard } from './Wizard';
import { Archer } from './Archer';

export class FireWarrior extends Warrior {
    constructor(baseDamage: number, public fireDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Огненный воин, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireWizard extends Wizard {
    constructor(baseDamage: number, public fireDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Огненный маг, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireArcher extends Archer {
    constructor(baseDamage: number, public fireDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Огненный лучник, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}