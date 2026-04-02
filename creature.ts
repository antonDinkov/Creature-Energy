export type Creature = {
    name: string;
    energyLvs: number[];
    avgEnergy?: number;
};

export function calculateCreatureEnergy(creature: Creature) : Creature {
    const totalEnergy = creature.energyLvs.reduce((sum, energy) => sum + energy, 0);
    creature.avgEnergy = Number((totalEnergy / creature.energyLvs.length).toFixed(2));
    return creature;
}

export type BattleResult = {
    winner?: Creature;
    loser?: Creature;
    tie: boolean;
    details: string;
};

export function battleCreatures(a: Creature, b: Creature): BattleResult {
    calculateCreatureEnergy(a);
    calculateCreatureEnergy(b);

    const aPower = a.avgEnergy ?? 0;
    const bPower = b.avgEnergy ?? 0;

    const aRoll = aPower + Math.random() * 15;
    const bRoll = bPower + Math.random() * 15;

    if (Math.abs(aRoll - bRoll) < 3) {
        return {
            tie: true,
            details: `Tie! ${a.name} and ${b.name} are equally matched. (${aRoll.toFixed(2)} vs ${bRoll.toFixed(2)})`
        };
    }

    const winner = aRoll > bRoll ? a : b;
    const loser = winner === a ? b : a;

    return {
        winner,
        loser,
        tie: false,
        details: `${winner.name} wins! (${a.name}: ${aRoll.toFixed(2)}, ${b.name}: ${bRoll.toFixed(2)})`
    };
}

export type PodiumEntry = {
    creature: Creature;
    score: number;
    place: number;
};

export function battleCreaturePodium(creatures: Creature[]): { podium: PodiumEntry[]; details: string } {
    const scored = creatures.map((c) => {
        const calc = calculateCreatureEnergy({ ...c });
        const score = calc.avgEnergy ?? 0 + Math.random() * 15;
        return { creature: c, score };
    });

    scored.sort((a, b) => b.score - a.score);

    const podium = scored.slice(0, 3).map((entry, index) => ({
        creature: entry.creature,
        score: Number(entry.score.toFixed(2)),
        place: index + 1
    }));

    const details = podium.map((p) => `${p.place}. ${p.creature.name} (${p.score})`).join(' | ');

    return { podium, details };
}