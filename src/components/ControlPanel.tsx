
import type { AttributeMode } from "../types/metaphysics";
import type { CSSProperties } from "react";

type Props = {
    differentiation: number;
    setDifferentiation: (value: number) => void;
    attributeMode: AttributeMode;
    setAttributeMode: (value: AttributeMode) => void;
};

export function ControlPanel({
    differentiation,
    setDifferentiation,
    attributeMode,
    setAttributeMode,
}: Props) {
    return (
        <div className="panel control-panel">
            <div className="control-group differentiation-control">
                <label htmlFor="differentiation">
                    Ontological view
                </label>

                <div className="slider-labels">
                    <span>Unity</span>
                    <span>Multiplicity</span>
                </div>

                <input
                    id="differentiation"
                    className="differentiation-slider"
                    type="range"
                    min={0}
                    max={1}
                    step={0.04}
                    value={differentiation}
                    onChange={(e) =>
                        setDifferentiation(Number(e.target.value))
                    }
                />
            </div>

            <div className="control-group attribute-control">
                <label>Attribute</label>

                <div className="button-row">
                    {(["extension", "thought"] as const).map(
                        (mode) => (
                            <button
                                key={mode}
                                className={
                                    attributeMode === mode ? "active" : ""
                                }
                                aria-pressed={attributeMode === mode}
                                onClick={() => setAttributeMode(mode)}
                            >
                                {mode}
                            </button>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}

