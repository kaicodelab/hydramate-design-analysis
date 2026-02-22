# Set Goal (Modal / Input)
Figma Node: 52:3155

## Component Tree
- Root (375 x 812, bg: #369FFF, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Decorative Shape Top (375 x 200, top: 0, left: 0, opacity: 0.2)
  - Decorative Shape Bottom (375 x 180, bottom: 200, right: 0, opacity: 0.2)
  - Decorative Group (120 x 120, top: 80, left: 20)
  - Header (top: 56, left: 0, w: 375, h: 44, px: 20, flex row, align: center)
    - Back Button / Left Circle (24 x 24)
    - Title: "Setting Goal" (20px semibold, white, flex: 1, text-center)
    - Menu Button / Hicon Bold (24 x 24)
  - Input Area (top: 160, centered horizontally, flex column, gap: 8, align: center)
    - Number Input (flex row, gap: 2, align: center)
      - Value: "200" (64px semibold, white)
      - Cursor Line (2 x 48)
    - Unit Dropdown (flex row, gap: 4, align: center)
      - Text: "Unit: ml" (14px medium, white/70% opacity)
      - Arrow Down Icon (16 x 16)
  - Bottom Sheet - Template Goal (bottom: 0, left: 0, w: 375, bg: #141A1E, rounded-top: 24px)
    - Handle Bar (40 x 4, centered, top: 8, bg: #465763, rounded: full)
    - Sheet Header (px: 24, pt: 24)
      - Title: "Template Goal" (20px semibold, white)
    - Search Bar (mx: 24, mt: 16, bg: #262E33, rounded: 12px, px: 16, py: 12)
      - Search Icon (20 x 20)
      - Placeholder: "Search template" (14px medium, #90A5B4)
    - Template Cards Grid (2 x 2, px: 24, py: 16, pb: 40, gap: 12)
      - Card: Summer time (bg: #262E33, rounded: 16px, p: 16)
        - Label: "Summer time" (12px medium, #90A5B4)
        - Value: "2000ml" (24px semibold, white)
        - Emoji: palm tree (16px)
      - Card: Sporty (bg: #262E33, rounded: 16px, p: 16)
        - Label: "Sporty" (12px medium, #90A5B4)
        - Value: "2500ml" (24px semibold, white)
        - Emoji: basketball (16px)
      - Card: Snow day (bg: #262E33, rounded: 16px, p: 16)
        - Label: "Snow day" (12px medium, #90A5B4)
        - Value: "2200ml" (24px semibold, white)
        - Emoji: snowflake (16px)
      - Card: Child (bg: #262E33, rounded: 16px, p: 16)
        - Label: "Child" (12px medium, #90A5B4)
        - Value: "1500ml" (24px semibold, white)
        - Emoji: rainbow (16px)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: white, rounded: 100px)

## Layout Notes
- The entire screen has a blue (#369FFF) background, distinguishing it from the dark-themed home screens
- Two decorative shape overlays at top and bottom-center area with 20% opacity
- The header is a standard navigation bar with back, title, and menu
- The large number input "200" is prominently centered in the blue area
- The bottom sheet slides up from the bottom with rounded top corners (24px)
- The bottom sheet contains the Template Goal selection interface
- Template cards are in a 2x2 grid layout with emoji decorations
- The search bar is inactive (no focus border) in this state
- The sheet handle is a draggable indicator for pull-to-dismiss gesture

## Interactions
- Back button (Left Circle): navigates back to previous screen
- Menu button (Hicon Bold): opens additional options
- Number input "200": tappable to edit, shows cursor
- Unit dropdown: tappable to switch units (ml/oz)
- Search bar: tappable to activate keyboard (transitions to screen 08)
- Template cards: tappable to select a preset goal value
  - "Summer time" sets 2000ml
  - "Sporty" sets 2500ml
  - "Snow day" sets 2200ml
  - "Child" sets 1500ml
- Bottom sheet: draggable up/down via handle
