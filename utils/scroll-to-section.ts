"use client"

// Jump instantly to a section. If the section isn't on screen yet (we just
// navigated to another page), keep trying for a short moment until it appears.
export function scrollToSection(sectionId: string, attempt = 0): void {
  const element = document.getElementById(sectionId)
  if (element) {
    const headerOffset = 80
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top: offsetPosition, behavior: "instant" as ScrollBehavior })
    return
  }
  if (attempt < 30) {
    requestAnimationFrame(() => scrollToSection(sectionId, attempt + 1))
  }
}
