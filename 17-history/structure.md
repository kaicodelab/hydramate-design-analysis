# History
Figma Node: 52:5135

## Component Tree
- Root Frame (375 x 812, bg: #141A1E)
  - Status Bar (375 x 44)
    - Time, signal, wifi, battery icons (white)
  - Header Bar (375 x ~56, top: 44px)
    - Back Arrow Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Arrow Left Icon (24 x 24, color: #FFFFFF)
    - Title "History" (centered, Poppins SemiBold 16px, color: #FFFFFF)
    - Calendar Icon Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Calendar Icon (24 x 24, color: #FFFFFF)
  - Date Filter Bar (319 x 48, centered, top: ~116px, bg: #262E33, border-radius: 16px)
    - Calendar Icon (20 x 20, color: #90A5B4, left: 16px)
    - From Date Text "01 Jan 2024" (Poppins Medium 14px, color: #FFFFFF)
    - Arrow Right Icon (16 x 16, color: #90A5B4, centered)
    - To Date Text "31 Jan 2024" (Poppins Medium 14px, color: #FFFFFF)
  - Summary Row (319 x ~40, centered, top: ~180px)
    - Summary Label "Total intake" (Poppins Medium 12px, color: #90A5B4)
    - Summary Value "2,400 ml" (Poppins SemiBold 14px, color: #FFFFFF)
  - History List (319 x auto, centered, top: ~228px, gap: 12px)
    - Date Section Header "Today" (Poppins SemiBold 14px, color: #FFFFFF, margin-bottom: 8px)
    - History Item Card (319 x 92, bg: #262E33, border-radius: 16px, padding: 12px)
      - Column 1 (Time)
        - Label "Time" (10px #90A5B4)
        - Value "9:30 AM" (14px semibold #FFFFFF)
        - Date "Today" (10px #90A5B4)
      - Column 2 (You got)
        - Label "You got" (10px #90A5B4)
        - Value "200ml" (14px semibold #FFFFFF)
        - Progress Bar (44 x 4, track: #ADE5FC, fill: #369FFF)
      - Column 3 (Type)
        - Label "Type" (10px #90A5B4)
        - Type Icon (24 x 24, water drop)
        - Type Name "Water" (10px #90A5B4)
    - History Item Card (319 x 92, bg: #262E33, border-radius: 16px)
      - [Same 3-column layout - Soup type, orange fill]
    - History Item Card (319 x 92, bg: #262E33, border-radius: 16px)
      - [Same 3-column layout - Water type, blue fill]
    - Date Section Header "Yesterday" (Poppins SemiBold 14px, color: #FFFFFF, margin-top: 16px)
    - History Item Card (319 x 92, bg: #262E33, border-radius: 16px)
      - [Same 3-column layout - Drink type, green fill]
    - History Item Card (319 x 92, bg: #262E33, border-radius: 16px)
      - [Same 3-column layout - Water type, blue fill]
  - Bottom NavBar (290 x 64, centered, bottom: 40px, bg: #FFFFFF, border-radius: 100px)
    - Home Tab (icon 24x24, inactive, color: #141A1E)
    - Statistic Tab (icon 24x24, inactive, color: #141A1E)
    - Reminder Tab (icon 24x24, inactive, color: #141A1E)
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Full history view with date filter and scrollable list
- Date Filter Bar matches shared component #11 (319x48, bg: #262E33, border-radius: 16px)
- History Item Cards match shared component #2 (319x92, 3-column layout)
- Items grouped by date with section headers ("Today", "Yesterday")
- Summary row shows total intake for the filtered period
- Bottom NavBar present (none of the tabs highlighted as active on this screen)
- Content area scrolls between header/filter and bottom nav
- Progress bar color varies by drink type: blue (#369FFF) for water, orange (#FF7A00) for soup, green (#199E56) for drink

## Interactions
- Back Arrow: Navigate back to Home screen
- Calendar Icon Button: Opens calendar date picker (screen 18)
- Date Filter Bar (tap): Opens calendar date picker (screen 18)
- History Item Card (tap): Could expand for details or navigate to edit
- Bottom NavBar tabs: Navigate to Home, Statistic, or Reminder screens
- Scroll: Vertical scroll through history items
- Pull to refresh: Reload history data
