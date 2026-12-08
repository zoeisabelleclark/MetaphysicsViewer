
import { SubstanceSphere } from "./SubstanceSphere";
import type { AttributeMode } from "../types/metaphysics";

type Props = {
    differentiation: number;
    attributeMode: AttributeMode;
};

export function SpinozaScene({
    differentiation,
    attributeMode,
}: Props) {
    return (
        <SubstanceSphere
            differentiation={differentiation}
            attributeMode={attributeMode}
        />
    );
}

