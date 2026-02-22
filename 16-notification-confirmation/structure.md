# Notification/Confirmation
Figma Node: 52:5000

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
  - Notification List (dimmed, behind overlay) (319 x auto, centered)
    - [Same notification cards as screen 15, visible but dimmed]
  - Dark Overlay (375 x 812, bg: rgba(0,0,0,0.5))
  - Confirmation Modal (~300 x auto, centered both axes, bg: #262E33, border-radius: 16px)
    - Close Button (24 x 24, position: absolute, top: 16px, right: 16px)
      - X Icon (16 x 16, color: #90A5B4)
    - Illustration (centered, ~120 x 120px, top: 32px)
      - Trash/Delete illustration graphic (decorative)
    - Title "Delete notification?" (Poppins SemiBold 20px, color: #FFFFFF, centered)
    - Description "Are you sure you want to delete 2 selected notifications?" (Poppins Medium 14px, color: #90A5B4, centered, max-width: 240px)
    - Delete Button (full-width with padding, 48px height, bg: #FF3868, border-radius: 14px)
      - Button Text "Delete" (Poppins SemiBold 14px, color: #FFFFFF)
    - Cancel Button (full-width with padding, 48px height, bg: transparent, border: 1px #465763, border-radius: 14px)
      - Button Text "Cancel" (Poppins SemiBold 14px, color: #90A5B4)
  - Home Indicator (375 x 34, bottom: 0)
    - Indicator Bar (134 x 5, bg: #FFFFFF, border-radius: 100px, centered)

## Layout Notes
- Modal dialog overlaid on the notification select screen
- Semi-transparent dark overlay blocks interaction with background
- Confirmation Modal matches the shared Confirmation Modal component spec (#14)
- Modal is centered both horizontally and vertically
- Two action buttons stacked vertically: Delete (danger) + Cancel (outline)
- Illustration at top provides visual context for the destructive action
- Close button (X) in top-right corner of modal for dismiss
- Content padding inside modal: ~24px horizontal, 32px top, 24px bottom

## Interactions
- Close Button (X): Dismiss modal, return to select mode (screen 15)
- Overlay (tap): Dismiss modal, return to select mode (screen 15)
- "Delete" button: Confirm deletion, remove selected notifications, return to notification list
- "Cancel" button: Dismiss modal, return to select mode (screen 15)
