# Onboarding/1 - Splash Screen
Figma Node: 52:1635

## Component Tree
- Root (375 x 812, bg: #141A1E, position: relative)
  - Status Bar (375 x 44, top: 0, left: 0)
  - Leaf Decoration Top-Left (104.04 x 121.75, top: -16, left: -31)
    - Leaf illustration (clipped, decorative)
  - Water Drop Overlay (covers full frame, inset percentages)
    - Vector: Water splash background (full-bleed, semi-transparent blue #369FFF area)
    - Vector: Water drop small (top-right area, ~22.63 x 35.56)
    - Vector: Water drop medium (top-left area, ~30 x 46)
    - Vector: Water drop accent 1 (top-left area, ~8.61 x 8.59)
    - Vector: Water drop accent 2 (top-center area, ~12.82 x 12.85)
  - Logo (124 x 124, top: 304, centered horizontally)
    - Process: Wave icon inner (104.923 x 104.923, centered)
    - Ellipse1: Circle border outer (124 x 124, centered)
  - Title Text: "Hydramate" (top: 460, centered horizontally)
  - Subtitle Text: "Stay hydrated and track your daily water intake" (top: 504, centered, width: 206)
  - Loading Dots (42 x 18, top: 592, left: 167)
    - Dot 1 (6 x 6, left: 0, top: 12)
    - Dot 2 (6 x 6, left: 12, top: 8)
    - Dot 3 (6 x 6, left: 24, top: 0)
    - Dot 4 (6 x 6, left: 36, top: 9)
  - Leaf Decoration Bottom-Right (184 x 261, bottom: 0, right: 0)
    - Leaf illustration (clipped, decorative, rotated/flipped from top-left version)
  - Home Indicator (375 x 34, bottom: 0, left: 0)
    - Color Bar (134 x 5, centered, bottom: 9, bg: #141A1E, rounded: 100px)

## Layout Notes
- Full-screen splash layout, 375x812 (iPhone frame)
- All elements use absolute positioning relative to the root
- Logo is vertically centered slightly above midpoint (top: 304px)
- Water drop vectors use percentage-based insets for responsive overlay
- Leaf decorations intentionally bleed off-screen (negative offsets)
- Loading dots are staggered vertically to create a wave animation effect
- The large water splash vector spans the entire frame behind the logo area, providing the blue gradient/shape background
- Dark background (#141A1E) visible at top portion, blue area (#369FFF) fills mid-to-bottom
- Content vertical flow: Status Bar -> Leaves/Drops -> Logo (304px) -> Title (460px) -> Subtitle (504px) -> Loading (592px) -> Home Indicator

## Interactions
- No tap targets on this screen (passive splash/loading screen)
- Loading dots animate (bouncing wave pattern) while app initializes
- Auto-navigates to Onboarding/2 after loading completes
- No back navigation available
