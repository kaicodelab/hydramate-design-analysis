# Add New / Drink
Figma Node: 52:3490

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Green Wave Background Layer 1 (375 x 200, top: 0, left: 0)
  - Green Wave Background Layer 2 (375 x 180, top: 20, left: 0)
  - Close Button (24 x 24, top: 56, left: 20)
    - X Icon
  - Drink Cup Illustration (60 x 80, top: 100, centered horizontally)
  - Type Selector (top: 200, centered, flex row, gap: 32, align: bottom)
    - Water Tab (inactive, flex column, gap: 4, align: center)
      - Water Glass Icon (48 x 48)
      - Label: "Water" (12px medium, #90A5B4)
    - Soup Tab (inactive, flex column, gap: 4, align: center)
      - Soup Bowl Icon (48 x 48)
      - Label: "Soup" (12px medium, #90A5B4)
    - Drink Tab (active, flex column, gap: 4, align: center)
      - Icon Container (48 x 48, border: 2px #199E56, rounded: 16px, p: 8)
        - Drink Cup Icon
      - Label: "Drink" (12px medium, #199E56)
  - Number Input Area (top: 290, centered, flex column, gap: 8, align: center)
    - Number Display (flex row, gap: 2, align: center)
      - Value: "300" (64px semibold, white)
      - Cursor Line (2 x 48)
    - Unit Dropdown (flex row, gap: 4, align: center)
      - Text: "Unit: ml" (14px medium, #90A5B4)
      - Arrow Down Icon (16 x 16)
  - Add Button Container (top: 410, centered, w: 327)
    - Glow Shadow (bg: #147D44, blur: 16px, opacity: 30%, h: 48, top: 4)
    - Add Button (w: full, h: 48, bg: #199E56, rounded: 14px)
      - Text: "Add" (14px semibold, white)
  - Custom Numpad (bottom: 50, centered, w: 327, grid: 3 columns)
    - Row 1: Key 1, Key 2, Key 3 (each 56px tall)
    - Row 2: Key 4, Key 5 (active, bg: #199E56, 48x48 rounded: 12px), Key 6
    - Row 3: Key 7, Key 8, Key 9
    - Row 4: Key ".", Key 0, Delete Key (24 x 24 icon)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: white, rounded: 100px)

## Layout Notes
- Same layout structure as Add New / Water and Soup but with green theme (#199E56)
- Green wave backgrounds replace blue/orange waves at top of screen
- The active tab (Drink) has a green border (#199E56) instead of blue/orange
- The Add button is green (#199E56) with a green glow shadow (#147D44)
- Key "5" in the numpad has an active/pressed state with green background
- The active key in row 2 (key "5") differs from Soup's row 3 (key "7"), showing different pressed states
- All other layout positions and component sizes are identical to Water and Soup screens

## Interactions
- Close button (X): dismisses Add New screen
- Type selector tabs: switches between Water, Soup, Drink (current)
  - Tapping Water navigates to screen 09
  - Tapping Soup navigates to screen 10
- Number input: displays current value, editable via numpad
- Unit dropdown: switch units (ml/oz)
- Add button: submits drink amount
- Numpad keys: input digits, decimal, delete
- Key "5" shows pressed/active state (green highlight)
