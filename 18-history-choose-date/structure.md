# History/Choose Date
Figma Node: 52:5589

## Component Tree
- Root Frame (375 x 812, bg: #141A1E)
  - Status Bar (375 x 44)
    - Time, signal, wifi, battery icons (white)
  - Header Bar (375 x ~56, top: 44px)
    - Back Arrow Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Arrow Left Icon (24 x 24, color: #FFFFFF)
    - Title "History" (centered, Poppins SemiBold 16px, color: #FFFFFF)
    - Calendar Icon Button (40 x 40, bg: #262E33, border-radius: 70px, active)
      - Calendar Icon (24 x 24, color: #369FFF)
  - Date Filter Bar (319 x 48, centered, top: ~116px, bg: #262E33, border-radius: 16px)
    - Calendar Icon (20 x 20, color: #90A5B4)
    - From Date Text "01 Jan 2024" (Poppins Medium 14px, color: #369FFF, active highlight)
    - Arrow Right Icon (16 x 16, color: #90A5B4)
    - To Date Text "31 Jan 2024" (Poppins Medium 14px, color: #FFFFFF)
  - Calendar Picker (319 x auto, centered, top: ~180px, bg: #262E33, border-radius: 16px)
    - Calendar Header (319 x 48, padding: 16px)
      - Left Arrow (24 x 24, color: #FFFFFF)
      - Month Year "January 2024" (Poppins SemiBold 16px, color: #FFFFFF, centered)
      - Right Arrow (24 x 24, color: #FFFFFF)
    - Weekday Row (319 x 32, padding: 0 16px)
      - "Mon" (10px #90A5B4)
      - "Tue" (10px #90A5B4)
      - "Wed" (10px #90A5B4)
      - "Thu" (10px #90A5B4)
      - "Fri" (10px #90A5B4)
      - "Sat" (10px #90A5B4)
      - "Sun" (10px #90A5B4)
    - Date Grid (319 x auto, padding: 0 16px, 7 columns x 5 rows)
      - Date Cell (default) (~40 x 40)
        - Date Number (14px #FFFFFF, centered)
      - Date Cell (selected start) (~40 x 40, bg: #369FFF, border-radius: 50%)
        - Date Number (14px #FFFFFF, centered)
      - Date Cell (in range) (~40 x 40, bg: rgba(54,159,255,0.15))
        - Date Number (14px #FFFFFF, centered)
      - Date Cell (selected end) (~40 x 40, bg: #369FFF, border-radius: 50%)
        - Date Number (14px #FFFFFF, centered)
      - Date Cell (other month) (~40 x 40)
        - Date Number (14px #465763, muted)
      - Date Cell (today) (~40 x 40, border: 1px #369FFF, border-radius: 50%)
        - Date Number (14px #369FFF, centered)
    - Calendar Footer (319 x 56, padding: 16px)
      - Cancel Button (flex: 1, height: 40px, bg: transparent, border: 1px #465763, border-radius: 12px)
        - Text "Cancel" (Poppins Medium 14px, color: #90A5B4)
      - Gap (12px)
      - Apply Button (flex: 1, height: 40px, bg: #369FFF, border-radius: 12px)
        - Text "Apply" (Poppins Medium 14px, color: #FFFFFF)
  - History List (dimmed/partially visible below calendar) (319 x auto, centered)
    - [History Item Cards - partially visible at bottom]
  - Bottom NavBar (290 x 64, centered, bottom: 40px, bg: #FFFFFF, border-radius: 100px)
    - Home Tab (icon 24x24, inactive)
    - Statistic Tab (icon 24x24, inactive)
    - Reminder Tab (icon 24x24, inactive)
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Calendar picker overlay appears inline below the date filter bar
- Calendar matches shared component #12 (319px, bg: #262E33, border-radius: 16px)
- Date range selection with start and end dates highlighted in blue (#369FFF)
- Dates between range have a subtle blue tint overlay (rgba(54,159,255,0.15))
- Previous/next month dates shown in muted color (#465763)
- Today's date optionally highlighted with blue border
- Footer contains Cancel and Apply action buttons side by side
- History list below calendar may be partially visible but pushed down
- 7-column grid for days of the week, each cell ~40x40px

## Interactions
- Back Arrow: Navigate back (dismiss calendar, return to History or Home)
- Calendar Header Left Arrow: Navigate to previous month
- Calendar Header Right Arrow: Navigate to next month
- Date Cell (tap): Select as start or end of date range
- "Cancel" button: Dismiss calendar, keep previous date range
- "Apply" button: Apply selected date range, filter history list
- Date Filter Bar: Indicates active date selection (from date highlighted in blue)
- Bottom NavBar tabs: Navigate to Home, Statistic, or Reminder screens
