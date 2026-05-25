import { UnitFactory } from './factories/UnitFactory';
import { FireFactory } from './factories/FireFactory';
import { FrostFactory } from './factories/FrostFactory';
import { PoisonFactory } from './factories/PoisonFactory';
import { Unit } from './units/Unit';

function main(): void {
    const factories: UnitFactory[] = [
        new FireFactory(),
        new FrostFactory(),
        new PoisonFactory()
    ];

    const unitTypes = ['warrior', 'wizard', 'archer'];
    
    console.log("Список 10 случайных человечков\n");

    for (let i = 0; i < 10; i++) {
        const factory = factories[Math.floor(Math.random() * factories.length)];
        
        const type = unitTypes[Math.floor(Math.random() * unitTypes.length)];

        let unit: Unit;
        if (type === 'warrior') unit = factory.createWarrior();
        else if (type === 'wizard') unit = factory.createWizard();
        else unit = factory.createArcher();

        console.log(`Человечек номер ${i + 1}: ${unit.getDescription()}`);
    }
}

main();