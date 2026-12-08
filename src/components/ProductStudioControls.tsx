import { useState } from "react";
import type { KeyboardEvent } from "react";
import { productStudio } from "./product-studio";

const tabs = ["Finish", "Accessory", "Camera"] as const;

type Props = {
  selections: [number, number, number];
  onSelect: (tab: number, option: number) => void;
  activeFeatureId: string;
};

export default function ProductStudioControls({
  selections,
  onSelect,
  activeFeatureId,
}: Props) {
  const [tab, setTab] = useState(0);
  const options = [
    productStudio.finishes,
    productStudio.accessories,
    productStudio.cameras,
  ][tab];
  const hotspot = productStudio.hotspots[activeFeatureId];

  function moveTab(event: KeyboardEvent<HTMLDivElement>) {
    const next = {
      ArrowLeft: (tab + tabs.length - 1) % tabs.length,
      ArrowRight: (tab + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(next);
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div className="studio-controls">
      <div
        className="studio-tabs"
        role="tablist"
        aria-label="Customize headphones"
        onKeyDown={moveTab}
      >
        {tabs.map((label, index) => (
          <button
            key={label}
            id={`studio-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={tab === index}
            aria-controls="studio-options"
            tabIndex={tab === index ? 0 : -1}
            onClick={() => setTab(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="studio-options"
        id="studio-options"
        role="tabpanel"
        aria-labelledby={`studio-tab-${tab}`}
      >
        {options.map((option, index) => (
          <button
            className="studio-preview"
            key={option.label}
            type="button"
            aria-label={option.label}
            aria-pressed={selections[tab] === index}
            onClick={() => onSelect(tab, index)}
          >
            {"color" in option ? (
              <span
                className="studio-finish-swatch"
                style={{ backgroundColor: option.color }}
                aria-hidden="true"
              />
            ) : (
              <span className="studio-preview-icon" aria-hidden="true">
                {option.preview}
              </span>
            )}
            <span className="studio-tooltip" aria-hidden="true">
              {option.label}
            </span>
          </button>
        ))}
        <span className="studio-option-label" aria-live="polite">
          {options[selections[tab]].label}
        </span>
      </div>
      {hotspot && (
        <p aria-live="polite">
          <strong>{hotspot.label}:</strong> {hotspot.description}
        </p>
      )}
    </div>
  );
}
