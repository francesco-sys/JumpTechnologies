export function scrollToAnchor(href: string) {
  // Extract the id from the href (e.g., '#contact' -> 'contact' or '/#contact' -> 'contact')
  const id = href.replace(/^\/?#/, '')
  
  // Find the element
  const element = document.getElementById(id)
  
  if (element) {
    // Add a small delay to ensure the scroll happens after navigation
    setTimeout(() => {
      // Get header height - 96px (24px padding-top + 72px header height)
      const headerHeight = 96
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }, 300)
  }
}
