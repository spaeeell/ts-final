import { Warrior, Wizard, Archer } from "./UnitTypes";

export class FrostWarrior extends Warrior {
    slowdown: number = 30;
    getDescription(): string {
        return `Морозный воин, базовый урон ${this.baseDamage}, эффект замедления: ${this.slowdown}%`;
    }
}

export class FrostWizard extends Wizard {
    slowdown: number = 60;
    getDescription(): string {
        return `Морозный маг, базовый урон ${this.baseDamage}, эффект замедления: ${this.slowdown}%`;
    }
}

export class FrostArcher extends Archer {
    slowdown: number = 45;
    getDescription(): string {
        return `Морозный лучник, базовый урон ${this.baseDamage}, эффект замедления: ${this.slowdown}%`;
    }
}