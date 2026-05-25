import { UnitFactory } from './UnitFactory';
import { FrostWarrior, FrostWizard, FrostArcher } from '../units/FrostUnits';

export class FrostFactory extends UnitFactory {
    createWarrior() { return new FrostWarrior(14, 25); }
    createWizard() { return new FrostWizard(8, 40); }
    createArcher() { return new FrostArcher(11, 20); }
}