import type { ModeDatum, SpinozaTheoryInfo } from "../types/metaphysics";

export const spinozaInfo: SpinozaTheoryInfo = {
    title: "Spinozist Substance Monism",
    answers: {
        fundamentalReality:
            "One infinite substance: God or Nature.",
        numberOfFundamentals:
            "Exactly one fundamental substance.",
        mindMatterRelation:
            "Mind and matter are not separate substances. They are attributes or aspects of the same underlying reality, and individual things are modes of that one substance."
    }
};

export const modeData: ModeDatum[] = Array.from({ length: 60 }, (_, i) => ({
    id: `mode-${i}`,
    theta: Math.random() * Math.PI * 2,
    phi: Math.random() * Math.PI,
    length: 0.2 + Math.random() * 0.55
}));