import { UnitFactory } from './UnitFactory';
import { PoisonWarrior, PoisonWizard, PoisonArcher } from '../units/PoisonUnits';

export class PoisonFactory extends UnitFactory {
    createWarrior() { return new PoisonWarrior(13, 5); }
    createWizard() { return new PoisonWizard(11, 7); }
    createArcher() { return new PoisonArcher(12, 4); }
}