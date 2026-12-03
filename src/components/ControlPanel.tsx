import type { AttributeMode, ViewMode } from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    setViewMode: (value: ViewMode) => void;
    attributeMode: AttributeMode;
    setAttributeMode: (value: AttributeMode) => void;
    showLabels: boolean;
    setShowLabels: (value: boolean) => void;
};

export function ControlPanel({
    viewMode,
    setViewMode,
    attributeMode,
    setAttributeMode,
    showLabels,
    setShowLabels
}: Props) {
    return (
        <div className="panel control-panel" >
            <h2>Spinoza Prototype </h2>

            < div className="control-group" >
                <label>View </label>
                < div className="button-row" >
                    {(["whole", "modes", "both"] as ViewMode[]).map((mode) => (
                        <button
                            key={mode}
                            className={viewMode === mode ? "active" : ""}
                            onClick={() => setViewMode(mode)}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            < div className="control-group" >
                <label>Attribute </label>
                < div className="button-row" >
                    {(["extension", "thought", "both"] as AttributeMode[]).map((mode) => (
                        <button
                            key={mode}
                            className={attributeMode === mode ? "active" : ""}
                            onClick={() => setAttributeMode(mode)}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            < div className="control-group" >
                <label className="checkbox-row" >
                    <input
                        type="checkbox"
                        checked={showLabels}
                        onChange={(e) => setShowLabels(e.target.checked)}
                    />
                    Show labels
                </label>
            </div>
        </div>
    );
}