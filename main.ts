import { Unit } from "./Unit";
import { UnitFactory } from "./UnitFactory";
import { FireFactory, FrostFactory, PoisonFactory } from "./ConcreteFactories";

function bootstrap() {
    const units: Unit[] = [];
    const factories: UnitFactory[] = [
        new FireFactory(),
        new FrostFactory(),
        new PoisonFactory()
    ];

    for (let i = 0; i < 10; i++) {
        // Выбираем случайную фабрику
        const factory = factories[Math.floor(Math.random() * factories.length)];
        
        // Выбираем случайный метод создания юнита
        const unitTypeIndex = Math.floor(Math.random() * 3);
        let unit: Unit;

        switch (unitTypeIndex) {
            case 0: unit = factory.createWarrior(); break;
            case 1: unit = factory.createWizard(); break;
            default: unit = factory.createArcher(); break;
        }

        units.push(unit);
    }

    console.log("--- Список сгенерированных юнитов ---");
    units.forEach(unit => {
        console.log(unit.getDescription());
    });
}

bootstrap();