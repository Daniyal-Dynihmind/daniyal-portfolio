// Shared hover and tap animations for cards.
// Phones have no hover, so cards also grow when tapped.
export const lift = {
  whileHover: { scale: 1.04, y: -6, transition: { duration: 0.25 } },
  whileTap: { scale: 1.03, transition: { duration: 0.15 } },
}

// Softer version for wide cards
export const liftSoft = {
  whileHover: { scale: 1.02, y: -4, transition: { duration: 0.25 } },
  whileTap: { scale: 1.015, transition: { duration: 0.15 } },
}