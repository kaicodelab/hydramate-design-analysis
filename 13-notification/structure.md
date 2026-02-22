# Notification
Figma Node: 52:4385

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
  - Notification List (319 x auto, centered, top: ~120px, gap: 12px)
    - Notification Card (unread) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Row: Timestamp "1 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF, line-height: 20px)
    - Notification Card (unread) (319 x auto, bg: #262E33, border-radius: 16px, padding: 16px 20px)
      - Row: Timestamp "5 min ago" (12px #90A5B4) + Red Dot (10 x 10, bg: #FF3868)
      - Message Text (14px #FFFFFF, line-height: 20px)
    - Notification Card (read) (319 x auto, bg: transparent, border-radius: 16px, padding: 16px 20px)
      - Timestamp "10 min ago" (12px #90A5B4)
      - Message Text (14px #90A5B4, line-height: 20px)
    - Notification Card (read) (319 x auto, bg: transparent, border-radius: 16px, padding: 16px 20px)
      - Timestamp "1 hour ago" (12px #90A5B4)
      - Message Text (14px #90A5B4, line-height: 20px)
    - Notification Card (read) (319 x auto, bg: transparent, border-radius: 16px, padding: 16px 20px)
      - Timestamp "2 hours ago" (12px #90A5B4)
      - Message Text (14px #90A5B4, line-height: 20px)
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Full-screen notification list view with dark background
- Cards stack vertically with 12px gap
- Unread notifications have #262E33 background and red dot indicator
- Read notifications have transparent background and muted text color
- Content area is scrollable when notifications overflow
- Consistent 28px horizontal padding (centered 319px content within 375px frame)

## Interactions
- Back Arrow: Navigate back to previous screen (Home)
- Kebab Menu: Opens notification actions menu (more options)
- Notification Card (tap): Opens notification detail or navigates to related content
- Swipe gestures: Potential swipe-to-dismiss on individual cards
- Pull to refresh: Reload notification list
