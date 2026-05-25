import { UnitFactory } from './UnitFactory';
import { FireWarrior, FireWizard, FireArcher } from '../units/FireUnits';

export class FireFactory extends UnitFactory {
    createWarrior() { return new FireWarrior(15, 10); }
    createWizard() { return new FireWizard(12, 15); }
    createArcher() { return new FireArcher(10, 8); }
}