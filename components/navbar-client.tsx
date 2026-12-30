"use client"
import { usePathname, useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { scrollToSection } from "@/utils/scroll-to-section"

// This component uses useSearchParams and must be wrapped in Suspense
export function NavbarClient({
  navItems,
  isOpen,
  setIsOpen,
}: {
  navItems: any[]
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const router = useRouter()

  const handleNavigation = (href: string, e?: React.MouseEvent) => {
    // Always close the mobile menu straight away
    setIsOpen(false)
    if (!href.includes("#")) return // normal page link: let Next.js open it instantly

    e?.preventDefault()
    const [path, sectionId] = href.split("#")
    const targetPath = path || "/"
    if (pathname === targetPath) {
      window.history.replaceState(null, "", href)
      scrollToSection(sectionId)
    } else {
      // Open the page without a full reload, then jump to the section
      router.push(href, { scroll: false })
      scrollToSection(sectionId)
    }
  }

  return (
    <>
      {/* Navigation items */}
      <ul className="hidden md:flex space-x-8">
        {navItems.map((item, index) => (
          <li key={index}>
            {item.href ? (
              <Link
                href={item.href}
                className="text-navy-800 hover:text-gold-600 text-sm font-semibold tracking-wide"
                onClick={(e) => handleNavigation(item.href, e)}
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-700 font-medium cursor-pointer">{item.label}</span>
            )}
          </li>
        ))}
      </ul>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-0 h-[100dvh] overflow-y-auto bg-white z-50 ${isOpen ? "block" : "hidden"}`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col items-center space-y-6 p-4">
          {navItems.map((item, index) => (
            <li key={index}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-navy-900 hover:text-gold-600 font-display text-3xl"
                  onClick={(e) => handleNavigation(item.href, e)}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-700 font-medium text-lg cursor-pointer">{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
