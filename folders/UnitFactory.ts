import { Warrior, Wizard, Archer } from "./UnitTypes";

export abstract class UnitFactory {
    abstract createWarrior(): Warrior;
    abstract createWizard(): Wizard;
    abstract createArcher(): Archer;

    // Вспомогательный метод для случайного урона
    protected getRandomDamage(): number {
        return Math.floor(Math.random() * 15) + 5;
    }
}
