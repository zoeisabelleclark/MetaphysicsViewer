
import { SubstanceSphere } from "./SubstanceSphere";
import type {
    AttributeMode,
    ViewMode,
} from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    attributeMode: AttributeMode;
};

export function SpinozaScene({
    viewMode,
    attributeMode,
}: Props) {
    return (
        <SubstanceSphere
            viewMode={viewMode}
            attributeMode={attributeMode}
        />
    );
}
