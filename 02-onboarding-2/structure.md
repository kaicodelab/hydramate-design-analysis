# Onboarding/2 - Get Started
Figma Node: 52:1751

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Leaf Decoration Top-Left (104.04 x 121.75, top: -16, left: -31)
    - Leaf illustration (decorative, bleeds off-screen)
  - Water Drop Decorations
    - Vector: Water drop right (22.63 x 35.56, top: 128, left: 335)
    - Vector: Water drop left (30 x 46, top: 68, left: 100)
    - Vector: Water drop accent small (8.61 x 8.59, top: 97.18, left: 35.3)
    - Vector: Water drop accent medium (12.82 x 12.85, top: 133.07, left: 114.2)
  - Ellipse Decorations
    - Ellipse 64 (80 x 80, top: 200, left: 20)
    - Ellipse 65 (60 x 60, top: 160, right: 30)
  - Character Illustration (280 x 320, top: 120, centered horizontally)
    - Woman holding phone with heart notification (image asset)
    - Character Ground Shadow (120 x 20, bottom: 10, centered)
  - Title Text: "Hydramate" (top: 480, centered horizontally)
  - Subtitle Text: "Stay hydrated and track your daily water intake effortlessly" (top: 520, centered, width: 260)
  - Pagination Component (top: 572, centered horizontally)
    - Dot Active (20 x 6, bg: #369FFF, rounded-full)
    - Dot Inactive 1 (6 x 6, bg: #465763, rounded-full)
    - Dot Inactive 2 (6 x 6, bg: #465763, rounded-full)
  - Get Started Button Container (194 x auto, top: 620, centered horizontally)
    - Button Glow Shadow (194 x 48, offset top: 4, blur: 16px, bg: #3190E8, opacity: 0.30)
    - Button "Get Started!!" (194 x 48, bg: #369FFF, rounded: 14px)
      - Label: "Get Started!!" (Poppins SemiBold 14px, white)
  - Leaf Decoration Bottom-Right (184 x 261, bottom: 0, right: 0)
    - Leaf illustration (decorative)
  - Home Indicator (375 x 34, bottom: 0, left: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: #FFFFFF, rounded: 100px)

## Layout Notes
- Full-screen layout, 375x812 (iPhone frame)
- All elements use absolute positioning relative to the root
- Character illustration is the dominant visual, positioned in the upper-middle area (top: 120px)
- Content vertical flow: Status Bar -> Character (120px) -> Title (480px) -> Subtitle (520px) -> Pagination (572px) -> Button (620px) -> Home Indicator
- Leaf decorations bleed off-screen at top-left and bottom-right (same pattern as Onboarding/1)
- Water drop vectors scattered as decorative accents around the character area
- Ellipse decorations provide additional visual depth behind the character
- Home indicator bar color changes from #141A1E (screen 1) to #FFFFFF (screen 2) since the background is uniformly dark
- Pagination indicates this is screen 1 of 3 in the onboarding flow

## Interactions
- **"Get Started!!" Button**: Primary CTA - taps to navigate forward (likely to home screen or next onboarding step)
- **Pagination Dots**: Visual indicator only (not interactive), shows current position in onboarding flow (1 of 3)
- **Swipe Left/Right**: May support horizontal swipe between onboarding pages
- No back navigation to splash screen
