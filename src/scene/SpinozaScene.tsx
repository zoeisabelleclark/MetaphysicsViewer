import { SubstanceSphere } from "./SubstanceSphere";
import type { AttributeMode, ViewMode } from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    attributeMode: AttributeMode;
    showLabels: boolean;
};

export function SpinozaScene({ viewMode, attributeMode, showLabels }: Props) {
    return (
        <group>
            <SubstanceSphere
                viewMode={viewMode}
                attributeMode={attributeMode}
                showLabels={showLabels}
            />
        </group>
    );
}