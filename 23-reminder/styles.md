# Reminder - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | top: 0px, left: 0px |
| size | 375 x 44 px |
| color | #FFFFFF (icons and text) |

## Page Title "Reminder"
| Property | Value |
|----------|-------|
| position | top: 64px, centered horizontally |
| font | Poppins SemiBold 20px/32px |
| color | #FFFFFF |
| letter-spacing | 0 |

## Reminder Card (Container)
| Property | Value |
|----------|-------|
| size | 319 x auto px |
| background | #262E33 |
| border-radius | 16px |
| padding | 20px |
| margin-bottom | 16px |
| position | centered horizontally (28px from each edge) |

## Card Time Text
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 16px/24px |
| color | #FFFFFF |
| letter-spacing | -0.16px |

## Sound/Vibrate Icon
| Property | Value |
|----------|-------|
| size | 32 x 32 px |
| color | #FFFFFF |
| position | top-right of card, inline with time |

## Accent Dot (Water)
| Property | Value |
|----------|-------|
| size | 8 x 8 px |
| background | #369FFF |
| border-radius | 50% |
| position | inline-start, vertically centered with description text |

## Accent Dot (Soup)
| Property | Value |
|----------|-------|
| size | 8 x 8 px |
| background | #FF7A00 |
| border-radius | 50% |
| position | inline-start, vertically centered with description text |

## Accent Dot (Drink)
| Property | Value |
|----------|-------|
| size | 8 x 8 px |
| background | #199E56 |
| border-radius | 50% |
| position | inline-start, vertically centered with description text |

## Card Description Text
| Property | Value |
|----------|-------|
| font | Poppins Medium 14px/20px |
| color | #90A5B4 |
| letter-spacing | -0.14px |
| margin-top | 4px |
| margin-left | 8px (after accent dot) |

## Dashed Divider (Soup Card)
| Property | Value |
|----------|-------|
| width | 100% |
| border-top | 1px dashed #465763 |
| margin-top | 12px |

## Note Text (Soup Card)
| Property | Value |
|----------|-------|
| font | Poppins Medium 14px/20px |
| color | #FFFFFF |
| letter-spacing | -0.14px |
| margin-top | 12px |

## Day Pill (Active - Water)
| Property | Value |
|----------|-------|
| height | 28px |
| width | auto (content-driven) |
| background | #369FFF |
| border-radius | 25px |
| padding | 4px 10px |

## Day Pill (Active - Drink)
| Property | Value |
|----------|-------|
| height | 28px |
| width | auto (content-driven) |
| background | #199E56 |
| border-radius | 25px |
| padding | 4px 10px |

## Day Pill Label Text
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px/16px |
| color | #FFFFFF |
| letter-spacing | -0.2px |

## Day Pills Row
| Property | Value |
|----------|-------|
| layout | flex, row, wrap |
| gap | 8px |
| margin-top | 12px |

## Floating Action Button (FAB)
| Property | Value |
|----------|-------|
| size | 56 x 56 px |
| background | #369FFF |
| border-radius | 50% (circle) |
| position | centered horizontally, bottom: ~160px |
| shadow | 0px 14px 16px 0px rgba(49, 144, 232, 0.30) |

## FAB Plus Icon
| Property | Value |
|----------|-------|
| size | 24 x 24 px |
| color | #FFFFFF |
| position | centered within FAB |

## Bottom NavBar
| Property | Value |
|----------|-------|
| size | 290 x 64 px |
| background | #FFFFFF |
| border-radius | 100px |
| position | centered horizontally, bottom: 50px |

## NavBar Inactive Tab
| Property | Value |
|----------|-------|
| icon-size | 24 x 24 px |
| icon-color | #141A1E |

## NavBar Active Tab (Reminder)
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 110px |
| padding | 8px 12px |
| icon-size | 24 x 24 px |
| icon-color | #FFFFFF |
| label-font | Poppins Medium 14px/20px |
| label-color | #FFFFFF |
| gap | 12px (icon to label) |

## Home Indicator
| Property | Value |
|----------|-------|
| position | bottom: 8px, centered |
| size | 134 x 5 px |
| background | #141A1E |
| border-radius | 100px |

---

## Design Tokens Reference

| Token | Value | Usage on This Screen |
|-------|-------|----------------------|
| neutral/1 | #141A1E | App background, home indicator |
| neutral/2 | #262E33 | Reminder card backgrounds |
| neutral/3 | #465763 | Dashed divider on soup card |
| neutral/4 | #90A5B4 | Description text (amount + type) |
| neutral/6 | #FFFFFF | Time text, note text, icons, nav bg |
| primary/3 | #369FFF | Water accent dot, water day pills, FAB bg, active nav tab |
| primary/shadow | #3190E8 | FAB glow shadow base |
| secondary/2 | #FF7A00 | Soup accent dot |
| secondary/4 | #199E56 | Drink accent dot, drink day pills |
| drinkTypes/water | #369FFF | Card 1 accent and pill color |
| drinkTypes/soup | #FF7A00 | Card 2 accent color |
| drinkTypes/drink | #199E56 | Card 3 accent and pill color |
| h1/20-semibold | 20px/32px 600 | Page title "Reminder" |
| h2/16-semibold | 16px/24px 600 | Card time text |
| body/14-medium | 14px/20px 500 | Description text, note text, nav label |
| caption/10-medium | 10px/16px 500 | Day pill labels |
| borderRadius/card | 16px | Reminder cards |
| borderRadius/pillSmall | 25px | Day pills |
| borderRadius/circle | 9999 / 50% | FAB, accent dots |
| borderRadius/navBar | 100px | Bottom NavBar |
| shadows/buttonGlow | 0px 14px 16px rgba(49,144,232,0.30) | FAB shadow |
| spacing/screenPaddingHorizontal | 28px | Content centering (375-319)/2 |
| layout/navBar | 290x64, bottom 50px | NavBar positioning |
| layout/contentWidth | 319px | Card widths |
