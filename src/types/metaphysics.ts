export type ViewMode = "whole" | "modes";
export type AttributeMode = "extension" | "thought";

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