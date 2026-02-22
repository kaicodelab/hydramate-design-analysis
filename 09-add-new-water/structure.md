# Add New / Water
Figma Node: 52:3360

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Blue Wave Background Layer 1 (375 x 200, top: 0, left: 0)
  - Blue Wave Background Layer 2 (375 x 180, top: 20, left: 0)
  - Close Button (24 x 24, top: 56, left: 20)
    - X Icon
  - Water Glass Illustration (60 x 80, top: 100, centered horizontally)
  - Type Selector (top: 200, centered, flex row, gap: 32, align: bottom)
    - Water Tab (active, flex column, gap: 4, align: center)
      - Icon Container (48 x 48, border: 2px #369FFF, rounded: 16px, p: 8)
        - Water Glass Icon
      - Label: "Water" (12px medium, #369FFF)
    - Soup Tab (inactive, flex column, gap: 4, align: center)
      - Soup Bowl Icon (48 x 48)
      - Label: "Soup" (12px medium, #90A5B4)
    - Drink Tab (inactive, flex column, gap: 4, align: center)
      - Drink Cup Icon (48 x 48)
      - Label: "Drink" (12px medium, #90A5B4)
  - Number Input Area (top: 290, centered, flex column, gap: 8, align: center)
    - Number Display (flex row, gap: 2, align: center)
      - Value: "300" (64px semibold, white)
      - Cursor Line (2 x 48)
    - Unit Dropdown (flex row, gap: 4, align: center)
      - Text: "Unit: ml" (14px medium, #90A5B4)
      - Arrow Down Icon (16 x 16)
  - Add Button Container (top: 410, centered, w: 327)
    - Glow Shadow (bg: #3190E8, blur: 16px, opacity: 30%, h: 48, top: 4)
    - Add Button (w: full, h: 48, bg: #369FFF, rounded: 14px)
      - Text: "Add" (14px semibold, white)
  - Custom Numpad (bottom: 50, centered, w: 327, grid: 3 columns)
    - Row 1: Key 1, Key 2, Key 3 (each 56px tall)
    - Row 2: Key 4, Key 5, Key 6
    - Row 3: Key 7, Key 8, Key 9
    - Row 4: Key ".", Key 0, Delete Key (24 x 24 icon)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: white, rounded: 100px)

## Layout Notes
- Dark background (#141A1E) with blue wave decorations at the top
- The wave backgrounds create a gradient-like effect from blue to dark
- Blue theme (#369FFF) for water: wave bg, active tab border, active tab label, add button
- The type selector uses a border highlight on the active tab icon container
- Inactive tabs show no border, just the icon and gray label
- The custom numpad is a simplified numeric keyboard (no letter keys)
- The numpad uses a 3-column grid with equal-height rows (56px)
- All numpad keys are centered text, no visible key backgrounds (transparent)
- Content vertical flow: Close (56px) -> Glass Icon (100px) -> Type Selector (200px) -> Number Input (290px) -> Add Button (410px) -> ... -> Numpad (bottom: 50px)

## Interactions
- Close button (X): dismisses the Add New screen, returns to previous screen
- Type selector tabs: switches between Water (blue), Soup (orange), Drink (green)
  - Tapping Soup navigates to screen 10 (Add New / Soup)
  - Tapping Drink navigates to screen 11 (Add New / Drink)
- Number input: displays current value, editable via numpad
- Unit dropdown: tappable to switch units (ml/oz)
- Add button: submits the water amount and navigates back
- Numpad keys 0-9: input digits for the amount
- Numpad ".": decimal point input
- Numpad Delete: removes last digit (backspace)
