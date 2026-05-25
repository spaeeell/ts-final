import { Warrior } from './Warrior';
import { Wizard } from './Wizard';
import { Archer } from './Archer';

export class PoisonWarrior extends Warrior {
    constructor(baseDamage: number, public poisonDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Ядовитый воин, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}

export class PoisonWizard extends Wizard {
    constructor(baseDamage: number, public poisonDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Ядовитый маг, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}

export class PoisonArcher extends Archer {
    constructor(baseDamage: number, public poisonDamage: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Ядовитый лучник, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}