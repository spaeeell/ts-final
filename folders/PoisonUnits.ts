import { Warrior, Wizard, Archer } from "./UnitTypes";

export class PoisonWarrior extends Warrior {
    poisonDamage: number = 5;
    getDescription(): string {
        return `Ядовитый воин, базовый урон ${this.baseDamage} с периодическим уроном яда ${this.poisonDamage}`;
    }
}

export class PoisonWizard extends Wizard {
    poisonDamage: number = 15;
    getDescription(): string {
        return `Ядовитый маг, базовый урон ${this.baseDamage} с периодическим уроном яда ${this.poisonDamage}`;
    }
}

export class PoisonArcher extends Archer {
    poisonDamage: number = 8;
    getDescription(): string {
        return `Ядовитый лучник, базовый урон ${this.baseDamage} с периодическим уроном яда ${this.poisonDamage}`;
    }
}