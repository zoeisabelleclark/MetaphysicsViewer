export type ViewMode = "whole" | "modes" | "both";
export type AttributeMode = "extension" | "thought" | "both";

export type ModeDatum = {
    id: string;
    theta: number;
    phi: number;
    length: number;
};

export type SpinozaTheoryInfo = {
    title: string;
    answers: {
        fundamentalReality: string;
        numberOfFundamentals: string;
        mindMatterRelation: string;
    };
};