
import { useState } from "react";
import "./App.css";
import { SceneCanvas } from "./scene/SceneCanvas";
import { ControlPanel } from "./components/ControlPanel";
import { InfoPanel } from "./components/InfoPanel";
import type { AttributeMode } from "./types/metaphysics";

export default function App() {
  const [differentiation, setDifferentiation] = useState(0);

  const [attributeMode, setAttributeMode] =
    useState<AttributeMode>("extension");

  return (
    <div className="app-shell">
      <ControlPanel
        differentiation={differentiation}
        setDifferentiation={setDifferentiation}
        attributeMode={attributeMode}
        setAttributeMode={setAttributeMode}
      />

      <InfoPanel />

      <SceneCanvas
        differentiation={differentiation}
        attributeMode={attributeMode}
      />
    </div>
  );
}
