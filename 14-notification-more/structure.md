# Notification/More
Figma Node: 52:4890

## Component Tree
- Root Frame (375 x 812, bg: #141A1E)
  - Status Bar (375 x 44)
    - Time, signal, wifi, battery icons (white)
  - Header Bar (375 x ~56, top: 44px)
    - Back Arrow Button (40 x 40, bg: #262E33, border-radius: 70px)
      - Arrow Left Icon (24 x 24, color: #FFFFFF)
    - Title "Notification" (centered, Poppins SemiBold 16px, color: #FFFFFF)
    - Kebab Menu Button (40 x 40, bg: #262E33, border-radius: 70px, active state)
      - Three Dots Icon (24 x 24, color: #FFFFFF)
  - Notification List (319 x auto, centered, top: ~120px, gap: 12px)
    - Notification Card (unread) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Row: Timestamp "1 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF)
    - Notification Card (unread) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Row: Timestamp "5 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF)
    - Notification Card (read) (319 x auto, bg: transparent, padding: 16px 20px)
      - Timestamp "10 min ago" (12px #90A5B4)
      - Message Text (14px #90A5B4)
    - [Additional read cards...]
  - More Options Dropdown (width: ~180px, bg: #262E33, border-radius: 12px)
    - Position: anchored below kebab menu, right-aligned
    - Shadow: 0px 8px 24px rgba(0,0,0,0.3)
    - Option: "Select notification" (Poppins Medium 14px, color: #FFFFFF, padding: 12px 16px)
      - Checkbox/Select Icon (20 x 20, left of text)
    - Divider (height: 1px, bg: #465763)
    - Option: "Mark all as read" (Poppins Medium 14px, color: #FFFFFF, padding: 12px 16px)
      - Checkmark Icon (20 x 20, left of text)
    - Divider (height: 1px, bg: #465763)
    - Option: "Delete all" (Poppins Medium 14px, color: #FF3868, padding: 12px 16px)
      - Trash Icon (20 x 20, left of text, color: #FF3868)
  - Overlay Backdrop (375 x 812, bg: rgba(0,0,0,0.4))
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Same base layout as Notification screen (13) with kebab menu dropdown active
- Semi-transparent dark overlay covers the notification list behind the dropdown
- Dropdown menu appears anchored to top-right corner below the kebab button
- Three action options with divider lines between them
- "Delete all" uses danger color (#FF3868) to indicate destructive action
- Each menu option has an icon + text layout

## Interactions
- Back Arrow: Navigate back to previous screen
- Overlay (tap outside dropdown): Dismiss the dropdown menu
- "Select notification": Enter multi-select mode (transitions to screen 15)
- "Mark all as read": Marks all notifications as read (removes red dots, changes bg)
- "Delete all": Shows confirmation dialog before deleting (transitions to screen 16)
