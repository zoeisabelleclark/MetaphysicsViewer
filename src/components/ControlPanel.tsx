
import type {
    AttributeMode,
    ViewMode,
} from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    setViewMode: (value: ViewMode) => void;
    attributeMode: AttributeMode;
    setAttributeMode: (value: AttributeMode) => void;
};

export function ControlPanel({
    viewMode,
    setViewMode,
    attributeMode,
    setAttributeMode,
}: Props) {
    return (
        <div className="panel control-panel">
            <div className="control-group">
                <label>View</label>

                <div className="button-row">
                    {(["whole", "modes"] as const).map((mode) => (
                        <button
                            key={mode}
                            className={viewMode === mode ? "active" : ""}
                            aria-pressed={viewMode === mode}
                            onClick={() => setViewMode(mode)}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            <div className="control-group">
                <label>Attribute</label>

                <div className="button-row">
                    {(["extension", "thought"] as const).map((mode) => (
                        <button
                            key={mode}
                            className={attributeMode === mode ? "active" : ""}
                            aria-pressed={attributeMode === mode}
                            onClick={() => setAttributeMode(mode)}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
