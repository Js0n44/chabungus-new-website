export type GameEntry = {
    id: number;
    type: "developed" | "invested";
    ownership?: number;
};

export const PORTFOLIO_GAMES: GameEntry[] = [
    { id: 125090186759686, type: "developed", ownership: 20 },
    { id: 111705974403823, type: "developed", ownership: 50 },
    { id: 13612031101, type: "developed", ownership: 50 },
    { id: 81013050593070, type: "developed", ownership: 50 },
    { id: 118172129127511, type: "developed", ownership: 50 },

    // Paint to Hide
    { id: 105281019603659, type: "developed", ownership: 100 },

    // Survive the Driver
    { id: 95602997805580, type: "developed", ownership: 50 },

    // +1 TNT Per Second
    { id: 117081969138178, type: "developed", ownership: 100 },

    // Play Dead or OOF
    { id: 91235001078797, type: "developed", ownership: 100 },

    // Folk Valley Hide and Seek
    { id: 106179034420754, type: "developed" },

    // Corn
    { id: 129228362217284, type: "developed", ownership: 100 },

    // Mech Evolution
    { id: 139818128153637, type: "developed" }
];

