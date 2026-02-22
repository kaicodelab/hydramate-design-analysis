# Set Goal (Keyboard)
Figma Node: 52:3194

## Component Tree
- Root (375 x 812, bg: #369FFF, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Decorative Shape Top (375 x 200, top: 0, left: 0, opacity: 0.2)
  - Decorative Shape Bottom (375 x 180, bottom: 400, right: 0, opacity: 0.2)
  - Decorative Group (120 x 120, top: 80, left: 20)
  - Header (top: 56, left: 0, w: 375, h: 44, px: 20, flex row, align: center)
    - Back Button / Left Circle (24 x 24)
    - Title: "Setting Goal" (20px semibold, white, flex: 1, text-center)
    - Menu Button / Hicon Bold (24 x 24)
  - Input Area (top: 140, centered horizontally, flex column, gap: 8, align: center)
    - Number Input (flex row, gap: 2, align: center)
      - Value: "200" (64px semibold, white)
      - Cursor Line (2 x 48)
    - Unit Dropdown (flex row, gap: 4, align: center)
      - Text: "Unit: ml" (14px medium, white/70% opacity)
      - Arrow Down Icon (16 x 16)
  - Bottom Sheet - Template Goal (bottom: 260, left: 0, w: 375, bg: #141A1E, rounded-top: 24px)
    - Handle Bar (40 x 4, centered, top: 8, bg: #465763, rounded: full)
    - Sheet Header (px: 24, pt: 24)
      - Title: "Template Goal" (20px semibold, white)
    - Search Bar Active (mx: 24, mt: 16, mb: 16, bg: #262E33, border: 1px #369FFF, rounded: 12px, px: 16, py: 12)
      - Search Icon (20 x 20)
      - Placeholder: "Search template" (14px medium, #90A5B4)
  - iOS Keyboard (bottom: 0, left: 0, w: 375, bg: #D1D5DB)
    - Row 1: Q W E R T Y U I O P (10 keys)
      - Key (32 x 42, bg: white, rounded: 5px, shadow)
        - Letter (SF Pro 22.5px, #141A1E)
    - Row 2: A S D F G H J K L (9 keys, px: 20)
      - Key (32 x 42, bg: white, rounded: 5px, shadow)
    - Row 3: Shift + Z X C V B N M + Delete
      - Shift Key (42 x 42, bg: white, rounded: 5px)
      - Letter Keys (32 x 42 each)
      - Delete Key (42 x 42, bg: #ADB5BD, rounded: 5px)
    - Row 4: 123 + Emoji + Space + Go
      - 123 Key (42 x 42, bg: #ADB5BD, rounded: 5px)
      - Emoji Key (36 x 42, no bg)
      - Space Bar (158 x 42, bg: white, rounded: 5px)
      - Go Key (84 x 42, bg: #ADB5BD, rounded: 5px)
    - Bottom Bar
      - Dictation Microphone (18 x 26, centered)
  - Home Indicator (375 x 34, bottom: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: #141A1E, rounded: 100px)

## Layout Notes
- Same blue background (#369FFF) as the Set Goal (Modal) screen
- The bottom sheet is truncated/pushed up by the keyboard, bottom is at 260px above the screen bottom
- The search bar has an active/focused state with a #369FFF border
- No template cards are visible because the keyboard pushes the sheet content off-screen
- The iOS keyboard is a full QWERTY layout with standard Apple keyboard styling
- Regular keys have white backgrounds; special keys (Shift, Delete, 123, Go) use #ADB5BD
- Key shadows create a slight 3D depth effect (0 1px 0 rgba(0,0,0,0.3))
- The input area moves up slightly (top: 140 vs 160 in modal state) to accommodate the reduced space
- The home indicator color changes to #141A1E to match the keyboard background

## Interactions
- Back button: navigates back
- Menu button: opens options
- Number input: editable, cursor visible
- Unit dropdown: switch units
- Search bar (focused): user can type to search templates, iOS keyboard is active
- Keyboard keys: type characters into the search bar
- Shift key: toggles uppercase/lowercase
- Delete key: removes last character
- 123 key: switches to number/symbol keyboard
- Emoji key: opens emoji picker
- Space bar: inserts space
- Go key: submits search / dismisses keyboard
- Dictation button: activates voice input
