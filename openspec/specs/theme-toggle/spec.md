# theme-toggle Specification

## Purpose

Lets users choose between light and dark themes, persisting the choice and using the operating system preference as the initial default.

## Requirements

### Requirement: Manual theme switching

The system SHALL provide a control that switches the interface between light and dark themes. Activating the control SHALL immediately update the visible theme.

#### Scenario: Switch from light to dark

- **WHEN** the interface is in light theme and the user activates the theme control
- **THEN** the interface renders in dark theme

#### Scenario: Switch from dark to light

- **WHEN** the interface is in dark theme and the user activates the theme control
- **THEN** the interface renders in light theme

### Requirement: System preference as initial default

When no theme preference has been stored, the system SHALL use the operating system's `prefers-color-scheme` value as the initial theme.

#### Scenario: No stored preference, system prefers dark

- **WHEN** a user opens the app for the first time on a system set to dark
- **THEN** the interface renders in dark theme

#### Scenario: No stored preference, system prefers light

- **WHEN** a user opens the app for the first time on a system set to light
- **THEN** the interface renders in light theme

### Requirement: Theme preference persistence

The system SHALL persist the user's manually selected theme and restore it on subsequent visits.

#### Scenario: Stored preference overrides system

- **WHEN** the user has selected light theme and later reopens the app on a system set to dark
- **THEN** the interface renders in light theme

#### Scenario: Preference survives reload

- **WHEN** the user selects dark theme and reloads the page
- **THEN** the interface renders in dark theme

### Requirement: No flash of incorrect theme

The system SHALL apply the resolved theme before the first paint, so the page never displays the wrong theme while loading.

#### Scenario: Reload with stored dark theme

- **WHEN** the page loads with dark theme stored
- **THEN** the first rendered frame already uses dark theme

### Requirement: Browser color-scheme alignment

The system SHALL keep the document's `color-scheme` aligned with the active theme so native controls and scrollbars match.

#### Scenario: Dark theme active

- **WHEN** the dark theme is active
- **THEN** the document reports `color-scheme: dark`
