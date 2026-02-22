# Onboarding/1 - Splash Screen - Styles

## Background
- color: #141A1E (dark, visible at top)
- overlay: Water splash vector provides #369FFF blue area across mid-to-lower portion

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

## Water Drop Vectors
| Element | Position | Size |
|---------|----------|------|
| Water splash background | inset: -8.5% -6.93% -8.5% -26.4% | full-bleed overlay |
| Water drop small | top: 128px (approx), right area | 22.63 x 35.56 px |
| Water drop medium | top: 68px (approx), left area | 30 x 46 px |
| Water drop accent 1 | top: 97.18px, left: 35.3px | 8.61 x 8.59 px |
| Water drop accent 2 | top: 133.07px, left: 114.2px | 12.82 x 12.85 px |

## Logo
| Property | Value |
|----------|-------|
| position | absolute, top: 304px, centered horizontally (left: calc(50% + 1.5px)) |
| size | 124 x 124 px |
| content | Circular logo with water wave icon |

### Logo - Wave Icon (inner)
| Property | Value |
|----------|-------|
| position | centered within logo |
| size | 104.923 x 104.923 px |
| content | Wave/water process icon (image asset) |

### Logo - Circle Border (outer)
| Property | Value |
|----------|-------|
| position | centered within logo |
| size | 124 x 124 px |
| content | Circular border ring (image asset) |

## Title - "Hydramate"
| Property | Value |
|----------|-------|
| position | absolute, top: 460px, centered (left: calc(50% - 71.5px)) |
| font | Poppins SemiBold 24px / 32px line-height |
| color | #FFFFFF |
| font-style | normal |

## Subtitle
| Property | Value |
|----------|-------|
| position | absolute, top: 504px, centered horizontally (left: calc(50% + 1.5px)) |
| size | width: 206px (auto height) |
| font | Poppins Medium 14px / 20px line-height |
| color | #141A1E |
| opacity | 0.70 (70%) |
| text-align | center |
| letter-spacing | -0.14px |
| content | "Stay hydrated and track your daily water intake" |

## Loading Dots
| Property | Value |
|----------|-------|
| position | absolute, top: 592px, left: 167px |
| size | 42 x 18 px (container) |

### Individual Dots
| Dot | Position | Size |
|-----|----------|------|
| Dot 1 | left: 0px, top: 12px | 6 x 6 px |
| Dot 2 | left: 12px, top: 8px | 6 x 6 px |
| Dot 3 | left: 24px, top: 0px | 6 x 6 px |
| Dot 4 | left: 36px, top: 9px | 6 x 6 px |

- Each dot uses the same image asset (imgDot)
- Staggered vertical positions create wave animation keyframes

## Leaf Decoration - Bottom Right
| Property | Value |
|----------|-------|
| position | absolute, bottom: 0px, right: 0px |
| size | 184 x 261 px |
| overflow | clip |
| transform | scale-y: -1, rotate: 180deg (flipped version of top-left leaf) |

## Home Indicator
| Property | Value |
|----------|-------|
| position | absolute, bottom: 0px, left: 0px |
| size | 375 x 34 px |

### Home Indicator - Color Bar
| Property | Value |
|----------|-------|
| position | centered horizontally, bottom: 9px |
| size | 134 x 5 px |
| background | #141A1E |
| border-radius | 100px |

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Primary/3 | #369FFF | Water splash blue area |
| Neutral/1 | #141A1E | Background, subtitle text base, home indicator |
| Neutral/6 | #FFFFFF | Title text |
| Background/3 | #141A1E | Root background |
| 24/Semibold | Poppins SemiBold 24px/32px | Title |
| 14/Medium | Poppins Medium 14px/20px, ls: -0.14px | Subtitle |
