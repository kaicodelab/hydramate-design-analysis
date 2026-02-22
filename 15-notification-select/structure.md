# Notification/Select
Figma Node: 52:4395

## Component Tree
- Root Frame (375 x 812, bg: #141A1E)
  - Status Bar (375 x 44)
    - Time, signal, wifi, battery icons (white)
  - Header Bar (375 x ~56, top: 44px)
    - Back Arrow Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Arrow Left Icon (24 x 24, color: #FFFFFF)
    - Title "Notification" (centered, Poppins SemiBold 16px, color: #FFFFFF)
    - Kebab Menu Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Three Dots Icon (24 x 24, color: #FFFFFF)
  - Selection Info Bar (319 x ~32, centered, top: ~108px)
    - Selected Count Text "2 selected" (Poppins Medium 14px, color: #90A5B4)
    - Select All Link "Select all" (Poppins Medium 14px, color: #369FFF)
  - Notification List (319 x auto, centered, top: ~148px, gap: 12px)
    - Notification Card (selected) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Checkbox Circle (24 x 24, bg: #369FFF, border-radius: 50%, top-right)
        - Checkmark Icon (12 x 12, color: #FFFFFF, centered)
      - Row: Timestamp "1 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF)
    - Notification Card (selected) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Checkbox Circle (24 x 24, bg: #369FFF, border-radius: 50%, top-right)
        - Checkmark Icon (12 x 12, color: #FFFFFF, centered)
      - Row: Timestamp "5 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF)
    - Notification Card (unselected/read) (319 x auto, bg: transparent, padding: 16px 20px)
      - Checkbox Circle (24 x 24, border: 2px #465763, border-radius: 50%, top-right)
      - Timestamp "10 min ago" (12px #90A5B4)
      - Message Text (14px #90A5B4)
    - Notification Card (unselected/read) (319 x auto, bg: transparent, padding: 16px 20px)
      - Checkbox Circle (24 x 24, border: 2px #465763, border-radius: 50%, top-right)
      - Timestamp "1 hour ago" (12px #90A5B4)
      - Message Text (14px #90A5B4)
    - Notification Card (unselected/read) (319 x auto, bg: transparent, padding: 16px 20px)
      - Checkbox Circle (24 x 24, border: 2px #465763, border-radius: 50%, top-right)
      - Timestamp "2 hours ago" (12px #90A5B4)
      - Message Text (14px #90A5B4)
  - Delete Button (319 x 48, bg: #FF3868, border-radius: 14px, bottom: ~50px, centered)
    - Button Text "Delete" (Poppins SemiBold 14px, color: #FFFFFF, centered)
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Multi-select mode activated from the "More" dropdown menu
- Selection info bar shows count of selected items + "Select all" action
- Each notification card gains a checkbox circle at the top-right corner
- Selected cards show blue filled checkbox with checkmark; unselected show empty circle with border
- Delete button (danger style) appears fixed at the bottom when items are selected
- Delete button uses #FF3868 (danger red) matching the Button Danger component spec
- Content area scrolls independently from fixed header and bottom button

## Interactions
- Back Arrow: Exit select mode, return to notification list
- Kebab Menu: Re-open more options dropdown
- Checkbox (tap): Toggle selection state on individual notifications
- "Select all" (tap): Select all notifications in the list
- "Delete" button (tap): Opens confirmation modal (screen 16)
- Swipe: Disabled in select mode
