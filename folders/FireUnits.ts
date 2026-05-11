import { Warrior, Wizard, Archer } from "./UnitTypes";

export class FireWarrior extends Warrior {
    fireDamage: number = 10;
    getDescription(): string {
        return `Огненный воин, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireWizard extends Wizard {
    fireDamage: number = 20;
    getDescription(): string {
        return `Огненный маг, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireArcher extends Archer {
    fireDamage: number = 12;
    getDescription(): string {
        return `Огненный лучник, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}