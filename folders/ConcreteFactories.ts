import { UnitFactory } from "./UnitFactory";
import { Warrior, Wizard, Archer } from "./UnitTypes";
import { FireWarrior, FireWizard, FireArcher } from "./FireUnits";
import { FrostWarrior, FrostWizard, FrostArcher } from "./FrostUnits";
import { PoisonWarrior, PoisonWizard, PoisonArcher } from "./PoisonUnits";

export class FireFactory extends UnitFactory {
    createWarrior(): Warrior { return new FireWarrior(this.getRandomDamage()); }
    createWizard(): Wizard { return new FireWizard(this.getRandomDamage()); }
    createArcher(): Archer { return new FireArcher(this.getRandomDamage()); }
}

export class FrostFactory extends UnitFactory {
    createWarrior(): Warrior { return new FrostWarrior(this.getRandomDamage()); }
    createWizard(): Wizard { return new FrostWizard(this.getRandomDamage()); }
    createArcher(): Archer { return new FrostArcher(this.getRandomDamage()); }
}

export class PoisonFactory extends UnitFactory {
    createWarrior(): Warrior { return new PoisonWarrior(this.getRandomDamage()); }
    createWizard(): Wizard { return new PoisonWizard(this.getRandomDamage()); }
    createArcher(): Archer { return new PoisonArcher(this.getRandomDamage()); }
}