import { useState } from "react";
import "./App.css";
import { SceneCanvas } from "./scene/SceneCanvas";
import { ControlPanel } from "./components/ControlPanel";
import { InfoPanel } from "./components/InfoPanel";
import type { AttributeMode, ViewMode } from "./types/metaphysics";

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("both");
  const [attributeMode, setAttributeMode] = useState<AttributeMode>("both");
  const [showLabels, setShowLabels] = useState(false);

  return (
    <div className="app-shell">
      <ControlPanel
        viewMode={viewMode}
        setViewMode={setViewMode}
        attributeMode={attributeMode}
        setAttributeMode={setAttributeMode}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
      />
      <InfoPanel />
      <SceneCanvas
        viewMode={viewMode}
        attributeMode={attributeMode}
        showLabels={showLabels}
      />
    </div>
  );
}