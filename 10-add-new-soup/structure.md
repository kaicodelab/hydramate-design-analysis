# Add New / Soup
Figma Node: 52:3425

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Orange Wave Background Layer 1 (375 x 200, top: 0, left: 0)
  - Orange Wave Background Layer 2 (375 x 180, top: 20, left: 0)
  - Close Button (24 x 24, top: 56, left: 20)
    - X Icon
  - Soup Bowl Illustration (60 x 80, top: 100, centered horizontally)
  - Type Selector (top: 200, centered, flex row, gap: 32, align: bottom)
    - Water Tab (inactive, flex column, gap: 4, align: center)
      - Water Glass Icon (48 x 48)
      - Label: "Water" (12px medium, #90A5B4)
    - Soup Tab (active, flex column, gap: 4, align: center)
      - Icon Container (48 x 48, border: 2px #FF7A00, rounded: 16px, p: 8)
        - Soup Bowl Icon
      - Label: "Soup" (12px medium, #FF7A00)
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
    - Glow Shadow (bg: #CC6200, blur: 16px, opacity: 30%, h: 48, top: 4)
    - Add Button (w: full, h: 48, bg: #FF7A00, rounded: 14px)
      - Text: "Add" (14px semibold, white)
  - Custom Numpad (bottom: 50, centered, w: 327, grid: 3 columns)
    - Row 1: Key 1, Key 2, Key 3 (each 56px tall)
    - Row 2: Key 4, Key 5, Key 6
    - Row 3: Key 7 (active, bg: #FF7A00, 48x48 rounded: 12px), Key 8, Key 9
    - Row 4: Key ".", Key 0, Delete Key (24 x 24 icon)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: white, rounded: 100px)

## Layout Notes
- Same layout structure as Add New / Water but with orange theme (#FF7A00)
- Orange wave backgrounds replace blue waves at top of screen
- The active tab (Soup) has an orange border (#FF7A00) instead of blue
- The Add button is orange (#FF7A00) with an orange glow shadow (#CC6200)
- Key "7" in the numpad has an active/pressed state with orange background
- The active key gets a visible rounded rectangle background (48x48, rounded: 12px)
- All other layout positions and component sizes are identical to the Water screen

## Interactions
- Close button (X): dismisses Add New screen
- Type selector tabs: switches between Water, Soup (current), Drink
  - Tapping Water navigates to screen 09
  - Tapping Drink navigates to screen 11
- Number input: displays current value, editable via numpad
- Unit dropdown: switch units (ml/oz)
- Add button: submits soup amount
- Numpad keys: input digits, decimal, delete
- Key "7" shows pressed/active state (orange highlight)
