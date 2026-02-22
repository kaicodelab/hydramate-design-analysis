# Onboarding/2 - Get Started - Styles

## Background
- color: #141A1E (solid dark background throughout)

## Status Bar
| Property | Value |
|----------|-------|
| position | absolute, top: 0px, left: 0px |
| size | 375 x 44 px |
| background | transparent |

## Leaf Decoration - Top Left
| Property | Value |
|----------|-------|
| position | absolute, top: -16px, left: -31px |
| size | 104.04 x 121.75 px |
| content | Decorative leaf illustration (image asset) |
| overflow | visible (bleeds off-screen) |

## Water Drop Decorations
| Element | Position | Size |
|---------|----------|------|
| Water drop right | top: 128px, left: 335px | 22.63 x 35.56 px |
| Water drop left | top: 68px, left: 100px | 30 x 46 px |
| Water drop accent small | top: 97.18px, left: 35.3px | 8.61 x 8.59 px |
| Water drop accent medium | top: 133.07px, left: 114.2px | 12.82 x 12.85 px |

## Ellipse Decorations
| Element | Position | Size |
|---------|----------|------|
| Ellipse 64 | top: 200px, left: 20px | 80 x 80 px |
| Ellipse 65 | top: 160px, right: 30px | 60 x 60 px |

## Character Illustration
| Property | Value |
|----------|-------|
| position | absolute, top: 120px, centered horizontally (left: 50%, transform: translateX(-50%)) |
| size | 280 x 320 px |
| content | Woman holding phone with heart notification (image asset) |

### Character Ground Shadow
| Property | Value |
|----------|-------|
| position | absolute, bottom: 10px within character container, centered |
| size | 120 x 20 px |
| content | Soft shadow image asset |

## Title - "Hydramate"
| Property | Value |
|----------|-------|
| position | absolute, top: 480px, centered horizontally (left: 50%, transform: translateX(-50%)) |
| font | Poppins SemiBold 24px / 32px line-height |
| color | #369FFF |
| font-style | normal |

## Subtitle
| Property | Value |
|----------|-------|
| position | absolute, top: 520px, centered horizontally |
| size | width: 260px (auto height) |
| font | Poppins Medium 14px / 20px line-height |
| color | #FFFFFF |
| opacity | 0.70 (70%) |
| text-align | center |
| letter-spacing | -0.14px |
| content | "Stay hydrated and track your daily water intake effortlessly" |

## Pagination
| Property | Value |
|----------|-------|
| position | absolute, top: 572px, centered horizontally |
| layout | flex, row, gap: 8px, align-items: center |

### Pagination - Active Dot
| Property | Value |
|----------|-------|
| size | 20 x 6 px |
| background | #369FFF |
| border-radius | 9999px (full pill) |

### Pagination - Inactive Dot
| Property | Value |
|----------|-------|
| size | 6 x 6 px |
| background | #465763 |
| border-radius | 9999px (full circle) |

## Get Started Button
| Property | Value |
|----------|-------|
| position | absolute, top: 620px, centered horizontally (left: 50%, transform: translateX(-50%)) |
| size | 194 x 48 px |
| background | #369FFF |
| border-radius | 14px |
| font | Poppins SemiBold 14px / 20px line-height |
| color | #FFFFFF |
| text-align | center |
| display | flex, align-items: center, justify-content: center |

### Button Glow Shadow
| Property | Value |
|----------|-------|
| position | absolute behind button, offset top: 4px |
| size | 194 x 48 px (same as button) |
| background | #3190E8 |
| opacity | 0.30 |
| filter | blur(16px) |
| border-radius | 14px |

## Leaf Decoration - Bottom Right
| Property | Value |
|----------|-------|
| position | absolute, bottom: 0px, right: 0px |
| size | 184 x 261 px |
| content | Decorative leaf illustration (image asset) |

## Home Indicator
| Property | Value |
|----------|-------|
| position | absolute, bottom: 0px, left: 0px |
| size | 375 x 34 px |

### Home Indicator - Color Bar
| Property | Value |
|----------|-------|
| position | centered horizontally (left: calc(50% + 0.5px)), bottom: 9px |
| size | 134 x 5 px |
| background | #FFFFFF |
| border-radius | 100px |

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Primary/3 | #369FFF | Title text, active dot, button bg |
| Neutral/6 | #FFFFFF | Subtitle text (at 70% opacity), button label, home indicator |
| Neutral/3 | #465763 | Inactive pagination dots |
| Background/3 | #141A1E | Root background |
| Primary/Shadow | #3190E8 | Button glow (blur 16px, opacity 30%) |
| 24/Semibold | Poppins SemiBold 24px/32px | Title |
| 14/Medium | Poppins Medium 14px/20px, ls: -0.14px | Subtitle |
| 14/Semibold | Poppins SemiBold 14px/20px | Button label |
