# Automatic Location Detection Implementation Plan

## Goal Description
Implement a feature to automatically detect the user's location and fill the "Location" field in the Advisory form. This will use the browser's Geolocation API.

## User Review Required
> [!NOTE]
> The backend currently does not use the location field for logic. The detected location (Latitude/Longitude) will be stored as a string in the form.

## Proposed Changes

### Client
#### [MODIFY] [Advisory.jsx](file:///c:/Users/DELL/Downloads/Savishkaar-main/Savishkaar-main/client/src/pages/Advisory.jsx)
- Add a "📍 Get Location" button next to the Location input field.
- Implement `handleGetLocation` function:
    - Calls `navigator.geolocation.getCurrentPosition`.
    - Updates `formData.location` with `Lat: ${lat}, Lon: ${lon}` on success.
    - Handles errors (permission denied, timeout) with alerts.
- Update `Advisory.css` if necessary for button styling (e.g., input group layout).

#### [MODIFY] [Advisory.css](file:///c:/Users/DELL/Downloads/Savishkaar-main/Savishkaar-main/client/src/pages/Advisory.css)
- Add styles to position the button next to the input field (e.g., using `display: flex` for the form group).

## Verification Plan

### Automated Tests
- None (Frontend UI interaction).

### Manual Verification
1.  Open the Advisory page (`http://localhost:5173/advisory`).
2.  Click the "📍 Get Location" button.
3.  Allow location access if prompted by the browser.
4.  Verify that the "Location" input field is populated with `Lat: ..., Lon: ...`.
5.  Submit the form and verify it still works.
