"use client";

import { FieldError, FieldLabel, useField } from "@payloadcms/ui";
import type { SelectFieldClientComponent } from "payload";
import { featureIconOptions, featureIcons } from "./feature-icons";

export const FeatureIconPicker: SelectFieldClientComponent = ({
  field,
  path,
}) => {
  const { disabled, path: fieldPath, setValue, showError, value } =
    useField<string>({ potentiallyStalePath: path });

  return (
    <fieldset
      style={{ border: 0, margin: 0, minWidth: 0, padding: 0 }}
      aria-describedby={`${fieldPath}-error`}
    >
      <legend style={{ marginBottom: "0.5rem" }}>
        <FieldLabel
          as="span"
          label={field.label}
          path={fieldPath}
          required={field.required}
        />
      </legend>
      <div
        style={{
          display: "grid",
          gap: "0.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
        }}
      >
        {featureIconOptions.map((option) => {
          const Icon = featureIcons[option.value];
          const selected = value === option.value;

          return (
            <label
              key={option.value}
              style={{
                alignItems: "center",
                background: selected
                  ? "var(--theme-elevation-100)"
                  : "transparent",
                border: `1px solid ${
                  selected
                    ? "var(--theme-elevation-500)"
                    : "var(--theme-elevation-200)"
                }`,
                borderRadius: "4px",
                cursor: disabled ? "not-allowed" : "pointer",
                display: "flex",
                gap: "0.5rem",
                minHeight: "2.75rem",
                opacity: disabled ? 0.6 : 1,
                padding: "0.5rem",
              }}
            >
              <input
                checked={selected}
                disabled={disabled}
                name={fieldPath}
                onChange={() => setValue(option.value)}
                type="radio"
                value={option.value}
              />
              <Icon aria-hidden="true" size={20} />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
      <div id={`${fieldPath}-error`}>
        <FieldError path={fieldPath} showError={showError} />
      </div>
    </fieldset>
  );
};
