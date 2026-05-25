import { Warrior } from './Warrior';
import { Wizard } from './Wizard';
import { Archer } from './Archer';

export class FrostWarrior extends Warrior {
    constructor(baseDamage: number, public slowdown: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Морозный воин, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}

export class FrostWizard extends Wizard {
    constructor(baseDamage: number, public slowdown: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Морозный маг, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}

export class FrostArcher extends Archer {
    constructor(baseDamage: number, public slowdown: number) {
        super(baseDamage);
    }
    getDescription(): string {
        return `Морозный лучник, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}