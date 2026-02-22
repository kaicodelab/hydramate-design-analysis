# Set Goal / Notification
Figma Node: 52:3998

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Header (top: 56, left: 0, w: 375, h: 44, px: 20, flex row, align: center)
    - Title: "Home" (20px semibold, white, flex: 1)
    - Header Actions (flex row, gap: 12, align: center)
      - Notification Icon (24 x 24)
      - Settings Icon (24 x 24)
  - Glass Illustration (top: 140, centered, 160 x 200)
    - Glass Outline Vector (full size)
    - Water Fill (120 x 160, offset: 20px inset)
    - Water Wave (80 x 40, positioned mid-glass)
  - Glass Detail Vectors
    - Vector5 (20 x 30, top: 180, left: 170)
    - Vector6 (15 x 25, top: 200, left: 190)
    - Vector7 (12 x 20, top: 220, left: 160)
    - Vector8 (10 x 18, top: 240, left: 200)
    - Vector9 (14 x 22, top: 260, left: 180)
  - Ellipse Decorations
    - Ellipse 1 (80 x 80, top: 160, left: 280)
    - Ellipse 2 (40 x 40, top: 200, left: 40)
  - Group1 Illustration (60 x 60, top: 280, left: 100)
  - Water Intake Info (top: 360, centered, flex column, gap: 4, align: center)
    - Time: "07:00" (20px semibold, white)
    - Clock Icon (24 x 24)
  - Graph (top: 420, left: 24, 327 x 120)
    - Intake graph visualization image
  - Drink Types Row (top: 560, centered, flex row, gap: 16, align: center)
    - Water (flex column, gap: 4, align: center)
      - Water Glass Icon (48 x 48)
      - Label: "Water" (12px, #90A5B4)
    - Soup (flex column, gap: 4, align: center)
      - Soup Component
        - Bowl Vector (48 x 48)
        - Steam Vector (32 x 12)
      - Label: "Soup" (12px, #90A5B4)
  - Bottom Nav Bar (bottom: 34, left: 0, w: 375, h: 64, bg: #1E272C)
    - Home Tab (flex column, gap: 4, align: center)
      - Home Icon (24 x 24)
      - Label: "Home" (10px, #369FFF)
    - Add Tab
      - FAB Circle (48 x 48, bg: #369FFF, rounded: full)
        - Plus/Edit Icon (24 x 24)
    - History Tab (flex column, gap: 4, align: center)
      - Voice/History Icon (24 x 24)
      - Label: "History" (10px, #90A5B4)
  - Notification Overlay (top: 56, left: 20, w: 335)
    - Triangle Pointer (20 x 12, top: -12, right: 40)
    - Notification Card (bg: #262E33, rounded: 16px, p: 16, shadow)
      - Header Row (flex, space-between)
        - App Name: "Hydramate" (14px semibold, white)
        - Time Row (flex row, gap: 8, align: center)
          - Time: "now" (12px, #90A5B4)
          - Red Dot (8 x 8, bg: #FF3B30)
      - Message: "You set the goal successfully. Drink 2000ml water today!" (14px medium, #90A5B4, mt: 8)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: white, rounded: 100px)

## Layout Notes
- This is an alternate home screen variant shown after the user sets a goal
- The notification card overlays the header area with a triangle pointer anchored to the notification icon
- The background is a dark theme (#141A1E) throughout
- The glass illustration is a large centered visual showing water level
- The nav bar is a different variant from the pill NavBar on other home screens: edge-to-edge with bg #1E272C and a floating blue FAB for "Add"
- Content vertical flow: Header (56px) -> Glass (140px) -> Intake Info (360px) -> Graph (420px) -> Drink Types (560px) -> Nav Bar
- The notification card has a drop shadow (0 8px 24px rgba(0,0,0,0.3)) for elevation
- Decorative ellipses and detail vectors are scattered around the glass illustration

## Interactions
- Notification icon: opens Notifications screen (currently showing overlay)
- Settings icon: navigates to Settings
- Notification card: tappable to open full notification detail or dismissible
- FAB (Add button): navigates to Add New screen
- Home tab: current active state
- History tab: navigates to History
- Water/Soup icons: may be tappable to filter or navigate to specific type
- Graph area: may be tappable for expanded statistics
