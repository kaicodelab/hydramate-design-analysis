# Shared Components Specification — Hydramate

## 1. Status Bar (iOS)
- **Size**: 375 x 44px
- **Position**: Fixed top (0, 0)
- **Content**: Time (left), signal/wifi/battery icons (right)
- **Font**: SF Pro Display/Text Semibold 14px, color matches theme
- **Used in**: All 24 screens

## 2. Home Indicator
- **Size**: 375 x 34px
- **Position**: Fixed bottom (0, bottom)
- **Bar**: 134 x 5px, centered, border-radius 100px
- **Color**: Matches background (#141A1E on dark screens)
- **Used in**: All 24 screens

## 3. Bottom NavBar
- **Size**: 290 x 64px
- **Position**: Fixed bottom, centered horizontally, 50px from screen bottom
- **Background**: #FFFFFF
- **Border Radius**: 100px (full pill shape)
- **Tabs**: 3 items
  | Tab | Icon | Icon Style |
  |-----|------|------------|
  | Home | Home 4 (Hicon Outline) | 24x24 |
  | Statistic | Graph (Hicon Linear) | 24x24 |
  | Reminder | Voice Circle (Hicon Linear) | 24x24 |
- **Active State**: bg #369FFF pill (rounded 110px), padding 8px 12px, white icon + label text (14px medium white, gap 12px)
- **Inactive**: Icon only (24x24), positioned at fixed offsets, color #141A1E
- **Used in**: Home (3 screens), Statistic (4 screens), Reminder (2 screens) = 9 screens total

## 4. Rounded Icon Button
- **Size**: 40 x 40px
- **Background**: #262E33
- **Border Radius**: 70px
- **Shadow**: 0px 4px 45px rgba(27, 169, 225, 0.08)
- **Padding**: 10px (icon centered)
- **Icon**: 24x24px (Hicon Bold variant)
- **Badge variant**: Red dot 10x10px at top-right (offset: left 29px, top 0)
- **Badge color**: #FF3868
- **Icons used**: Notification 3 (with badge), Setting, Arrow Left (back)
- **Used in**: Home screens (notification + settings), Notification screens (back), History (back)

## 5. Button Primary (CTA)
- **Height**: 48px
- **Width**: 194px (fixed) or full-width (319px)
- **Background**: #369FFF
- **Border Radius**: 14px
- **Padding**: 14px 12px
- **Text**: Poppins SemiBold 14px, white, centered
- **Shadow layer below**: bg #3190E8, blur 16px, opacity 30%, offset top +14px, rounded 16px, inset 12px from sides
- **Labels**: "Add", "Get Started!!", "Add Reminder", "Save", etc.
- **Used in**: Home, Onboarding/2, Add New, Set Goal, Reminder/Add

## 6. Button Small Pill
- **Height**: 24px
- **Width**: 76px (typical)
- **Background**: #369FFF
- **Border Radius**: 25px
- **Padding**: 4px 10px
- **Text**: Poppins Medium 10px, white
- **Shadow**: Small glow (same pattern as primary but scaled)
- **Labels**: "View all", "Add now"
- **Used in**: Home (History section), Home/Normal (Coming soon card)

## 7. Button Danger
- **Same dimensions as Primary**: 48px height
- **Background**: #FF3868
- **Shadow**: Red-tinted glow
- **Labels**: "Delete", "Delete all"
- **Used in**: Notification/Select, Notification/Confirmation

## 8. Circular Progress Ring
- **Outer size**: 156 x 156px
- **Border**: 8px solid #ADE5FC
- **Background**: #141A1E
- **Border Radius**: 171px (full circle)
- **Overflow**: clip (for wave animation)
- **Wave fill**: Two overlapping SVG wave shapes (gradient blues) - represents water level
- **Center text**: Amount in ml (Poppins SemiBold 20px, white)
- **Used in**: Home/Default, Home/Normal, Home/Coming soon, Statistic/4

## 9. Statistic Mini Card
- **Size**: 190 x 76px (large) or 118 x 76px (small)
- **Background**: #262E33
- **Border Radius**: 16px
- **Shadow**: s1 card shadow
- **Content (large)**: Timestamp (12px #90A5B4) + Value (14px semibold white) + Percentage (14px #90A5B4) + Drink type icon (24x24) + Category bar (44x4px, colored)
- **Content (small - Target)**: "Target" label (12px) + Value "2000ml" (16px semibold) + Edit icon
- **Used in**: Home screens (Water section)

## 10. History Item Card
- **Width**: 319px (full content width)
- **Height**: ~92px (content-driven)
- **Background**: #262E33
- **Border Radius**: 16px
- **Padding**: 12px
- **Layout**: Horizontal flex, 3 equal columns (flex-1), gap 12px
  | Column | Label | Value | Sub |
  |--------|-------|-------|-----|
  | Time | "Time" (10px) | "9:30 AM" (14px bold) | "Today" (10px) |
  | You got | "You got" (10px) | "200ml" (14px bold) | Progress bar (44x4px) |
  | Type | "Type" (10px) | Icon (24x24) | "Water" (10px) |
- **Progress bar**: Track #ADE5FC, fill = drink type color, height 4px, radius 6px
- **Used in**: Home/Default, History, Statistic/1, Statistic/2

## 11. Chart Card
- **Width**: 319px
- **Background**: #262E33
- **Border Radius**: 16px
- **Title**: Poppins SemiBold 16px white (top-left, padded 20px)
- **Variants**:
  - **Line chart (Today chart)**: Height 232px, X-axis hours (5:00-10:00), grid lines (dashed #465763), blue line with dots, tooltip card (white bg, 97x64px)
  - **Bar chart (This week)**: Grouped bars per day (Mon-Sun), color per drink type
  - **Donut chart (Today Water)**: Ring chart, percentage centered
  - **Average chart**: Horizontal stacked bars

## 12. Type Selector (Water/Soup/Drink)
- **Layout**: 3 items in horizontal row, gap ~8px
- **Each item**: Pill shape, contains icon (24x24) + label text
- **Active state**: Stronger border/background, color = drink type color
  - Water: #369FFF theme
  - Soup: #FF7A00 theme
  - Drink: #199E56 theme
- **Inactive**: Transparent with subtle border
- **Used in**: Add New (3 screens), Reminder/Add

## 13. Custom Numpad Keyboard
- **Layout**: 4 rows x 3 columns
- **Keys**: 1-9, empty, 0, backspace (⌫)
- **Sub-labels**: ABC, DEF, GHI, JKL, MNO, PQRS, TUV, WXYZ
- **Button style**: Large touch targets, white text on translucent bg
- **Background**: Colored gradient matching drink type
- **Used in**: Add New/Water (#369FFF), Add New/Soup (#FF7A00), Add New/Drink (#199E56)

## 14. Notification Card
- **Width**: Full content width (319px)
- **Background**: #262E33
- **Border Radius**: 16px
- **Padding**: 16px 20px
- **Content**: Timestamp (12px #90A5B4) + message body (14px white)
- **Unread indicator**: Red dot (small, top area)
- **Selectable variant**: Checkbox circle (24px) at top-right corner
- **Used in**: Notification, Notification/More, Notification/Select, Notification/confirmation

## 15. Coming Soon Reminder Card
- **Size**: 319 x 160px
- **Background**: #262E33 with wave SVG overlay (blue gradient)
- **Border Radius**: 16px
- **Shadow**: s1
- **Content**: Time "09:00 AM" (20px semibold), Amount "300ml water" (14px), glass illustration (68x116px)
- **Action**: "Add now" pill button (bottom-left)
- **Used in**: Home/Normal, Home/Coming soon

## 16. Date Filter Input
- **Width**: 319px
- **Height**: ~48px
- **Background**: #262E33
- **Border Radius**: 16px
- **Content**: Calendar icon + "From date" text + arrow icon + "To date" text
- **Used in**: History

## 17. Calendar/Date Picker
- **Width**: 319px
- **Background**: #262E33
- **Border Radius**: 16px
- **Header**: ← Month Year → (navigation arrows)
- **Grid**: 7 columns (Mon-Sun), 5-6 rows of dates
- **Selected**: Circle highlight
- **Range**: Row highlight with #369FFF opacity
- **Used in**: History/choose date

## 18. Bottom Sheet / Modal
- **Width**: 375px (full width)
- **Background**: #262E33
- **Top corners**: border-radius 24px
- **Handle**: 40 x 4px centered gray bar
- **Close**: X icon button at top-right
- **Overlay**: Semi-transparent dark backdrop (#000 at ~50%)
- **Used in**: Reminder/Add, Set Goal, Notification/More

## 19. Confirmation Pop-up
- **Width**: ~300px, centered on screen
- **Background**: #262E33
- **Border Radius**: 16px
- **Content**: Illustration + title + description + action button
- **Overlay**: Same dark backdrop
- **Used in**: Notification/confirmation

## 20. Header Bar (Sub-pages)
- **Width**: 375px
- **Height**: ~44px content area
- **Position**: Below status bar (top: 44px)
- **Content**: Back arrow button (left) + Title (center) + optional action icon (right)
- **Title**: Poppins SemiBold 16px white
- **Used in**: Notification, History, Set Goal, Profile

## 21. Profile Section
- **Avatar**: Circular image with edit overlay
- **Name**: Large text below
- **Stats grid**: Water/Soup/Drink intake summary cards
- **Options list**: Setting rows with icons + labels + chevrons
- **Action buttons**: Edit Profile (pill), Sign Out (danger variant)
- **Used in**: Profile screen
