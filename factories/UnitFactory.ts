import { Warrior } from '../units/Warrior';
import { Wizard } from '../units/Wizard';
import { Archer } from '../units/Archer';

export abstract class UnitFactory {
    abstract createWarrior(): Warrior;
    abstract createWizard(): Wizard;
    abstract createArcher(): Archer;
}