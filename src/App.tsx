
import { useState } from "react";
import "./App.css";
import { SceneCanvas } from "./scene/SceneCanvas";
import { ControlPanel } from "./components/ControlPanel";
import { InfoPanel } from "./components/InfoPanel";
import type {
  AttributeMode,
  ViewMode,
} from "./types/metaphysics";

export default function App() {
  const [viewMode, setViewMode] =
    useState<ViewMode>("whole");

  const [attributeMode, setAttributeMode] =
    useState<AttributeMode>("extension");

  return (
    <div className="app-shell">
      <ControlPanel
        viewMode={viewMode}
        setViewMode={setViewMode}
        attributeMode={attributeMode}
        setAttributeMode={setAttributeMode}
      />

      <InfoPanel />

      <SceneCanvas
        viewMode={viewMode}
        attributeMode={attributeMode}
      />
    </div>
  );
}
