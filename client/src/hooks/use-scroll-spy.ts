import { useState, useEffect } from 'react';

export function useScrollSpy(sectionIds: string[], offset: number = 100) {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    function updateActiveSection() {
      const sections = sectionIds.map(id => ({
        id,
        element: document.getElementById(id),
      })).filter(section => section.element);

      let current = '';
      
      for (const section of sections) {
        if (section.element) {
          const sectionTop = section.element.offsetTop - offset;
          if (window.scrollY >= sectionTop) {
            current = section.id;
          }
        }
      }
      
      setActiveSection(current);
    }

    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection(); // Initialize on mount
    
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [sectionIds, offset]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 70; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return { activeSection, scrollToSection };
}
