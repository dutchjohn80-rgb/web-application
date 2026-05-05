import { useEffect, useState, useMemo } from "react"

/**
 * Custom hook for scroll spy functionality.
 * Highlights navigation links based on the currently visible section in the viewport.
 * @param {Array<Object>} links - An array of link objects, each with an 'id' property corresponding to a section's ID.
 * @param {number} offset - The offset from the top of the viewport to consider an element "active".
 * @returns {string} The ID of the currently active section.
 */
function useScrollSpy(links, offset = 140) {
  const [activeSection, setActiveSection] = useState(links[0]?.id || "")

  const sectionIds = useMemo(() => links.map((item) => item.id), [links])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPoint = window.scrollY + offset

      for (let index = sectionIds.length - 1; index >= 0; index -= 1) {
        const element = document.getElementById(sectionIds[index])
        if (element && scrollPoint >= element.offsetTop) {
          setActiveSection(sectionIds[index])
          return
        }
      }
      setActiveSection(links[0]?.id || "")
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [links, offset, sectionIds])

  return activeSection
}

export default useScrollSpy