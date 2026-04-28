import { useState, useRef, useEffect } from 'react';
import EaAdjudicateAi from '../../imports/EaAdjudicateAi';

/**
 * Wrapper component that makes all accordions and checkboxes in the EA design interactive
 * Uses event delegation and DOM manipulation for functionality
 */
export function InteractiveEAWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // State for Background Screen accordions
  const [accordions, setAccordions] = useState<{ [key: string]: boolean }>({
    section0: true, // First background screen section (expanded by default)
    section1: false,
    section2: false,
  });

  // State for table row accordions (Search Types table)
  const [tableRows, setTableRows] = useState<{ [key: string]: boolean }>({
    row0: false, // Criminal: Federal
    row1: false, // Education
    row2: true,  // Employment - EXPANDED by default to match screenshot
    row3: false, // Criminal: County
  });

  // State for checkboxes
  const [checkedBoxes, setCheckedBoxes] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Handle Background Screen accordions
    const checkHeadings = container.querySelectorAll('[data-name="Check Heading"]');
    
    checkHeadings.forEach((heading, index) => {
      const parent = heading.parentElement;
      if (!parent) return;

      // Find the progress/content section
      const contentSection = parent.querySelector('[data-name="MONICA - Progress"]')?.closest('[class*="relative"][class*="shrink-0"][class*="w-full"]');
      
      if (contentSection) {
        // Apply state
        const isExpanded = accordions[`section${index}`];
        (contentSection as HTMLElement).style.display = isExpanded ? '' : 'none';
        
        // Update arrow direction
        const arrowUp = heading.querySelector('[data-name="keyboard_arrow_up"]');
        if (arrowUp) {
          (arrowUp as HTMLElement).style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
          (arrowUp as HTMLElement).style.transition = 'transform 0.3s ease';
        }
      }
    });

    // Handle table row accordions - find rows with keyboard_arrow_down
    const tableRowArrows = container.querySelectorAll('[data-name="Complinace Req Table Row"]');
    
    tableRowArrows.forEach((rowContainer, index) => {
      const arrowElement = rowContainer.querySelector('[data-name="keyboard_arrow_down"]');
      if (!arrowElement) return;

      const isExpanded = tableRows[`row${index}`];
      
      // Rotate arrow
      (arrowElement as HTMLElement).style.transform = isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
      (arrowElement as HTMLElement).style.transition = 'transform 0.3s ease';
      
      // Find and toggle the Documents section (which is a sibling of Row within the ComplinaceReqTableRow)
      const documentsSection = rowContainer.querySelector('[data-name="Documents"]');
      if (documentsSection) {
        (documentsSection as HTMLElement).style.display = isExpanded ? 'block' : 'none';
        (documentsSection as HTMLElement).style.transition = 'all 0.3s ease';
      }
    });

    // Handle checkboxes - update visual state
    Object.keys(checkedBoxes).forEach((boxId) => {
      const checkbox = container.querySelector(`[data-checkbox-id="${boxId}"]`);
      if (checkbox) {
        const box = checkbox.querySelector('[data-name="box"]');
        if (box && checkedBoxes[boxId]) {
          // Add checkmark visual
          (box as HTMLElement).style.backgroundColor = 'var(--primary, #0071ce)';
          (box as HTMLElement).style.borderColor = 'var(--primary, #0071ce)';
        } else if (box) {
          (box as HTMLElement).style.backgroundColor = 'white';
          (box as HTMLElement).style.borderColor = '#929090';
        }
      }
    });

  }, [accordions, tableRows, checkedBoxes]);

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    
    // Check if click was on a Background Screen heading
    const checkHeading = target.closest('[data-name="Check Heading"]');
    
    if (checkHeading && containerRef.current) {
      const checkHeadings = Array.from(containerRef.current.querySelectorAll('[data-name="Check Heading"]'));
      const index = checkHeadings.indexOf(checkHeading);
      
      if (index !== -1) {
        const key = `section${index}`;
        setAccordions(prev => ({
          ...prev,
          [key]: !prev[key]
        }));
      }
      return;
    }

    // Check if click was on table row (expand/collapse on entire row click)
    // But first check if we clicked on a checkbox - don't toggle row if clicking checkbox
    const clickedCheckbox = target.closest('[data-name="Checkbox"]');
    if (clickedCheckbox) {
      // Handle checkbox click separately below
      const checkboxId = Math.random().toString(36).substring(7);
      setCheckedBoxes(prev => ({
        ...prev,
        [checkboxId]: !prev[checkboxId]
      }));
      return;
    }

    // Check if click was on table row with an arrow (has expandable content)
    const rowElement = target.closest('[data-name="Row"]');
    if (rowElement) {
      const rowContainer = rowElement.closest('[data-name="Complinace Req Table Row"]');
      if (rowContainer && containerRef.current) {
        // Check if this row has an arrow (expandable)
        const hasArrow = rowContainer.querySelector('[data-name="keyboard_arrow_down"]');
        if (hasArrow) {
          const allRows = Array.from(containerRef.current.querySelectorAll('[data-name="Complinace Req Table Row"]'));
          const index = allRows.indexOf(rowContainer);
          
          if (index !== -1) {
            const key = `row${index}`;
            setTableRows(prev => ({
              ...prev,
              [key]: !prev[key]
            }));
          }
        }
      }
      return;
    }
  };

  return (
    <div ref={containerRef} onClick={handleClick} className="min-h-screen w-full min-w-0">
      <style>
        {`
          [data-name="Check Heading"] {
            cursor: pointer !important;
            user-select: none;
            transition: opacity 0.2s ease;
          }
          
          [data-name="Check Heading"]:hover {
            opacity: 0.85;
          }
          
          [data-name="Check Heading"]:active {
            opacity: 0.7;
          }
          
          [data-name="keyboard_arrow_up"],
          [data-name="keyboard_arrow_down"] {
            transition: transform 0.3s ease !important;
            cursor: pointer;
          }

          [data-name="keyboard_arrow_down"]:hover {
            opacity: 0.7;
          }

          /* Make table rows with arrows clickable and hoverable */
          [data-name="Complinace Req Table Row"]:has([data-name="keyboard_arrow_down"]) [data-name="Row"] {
            cursor: pointer !important;
            user-select: none;
            transition: background-color 0.2s ease;
          }

          [data-name="Complinace Req Table Row"]:has([data-name="keyboard_arrow_down"]) [data-name="Row"]:hover {
            background-color: rgba(0, 0, 0, 0.02) !important;
          }

          [data-name="Checkbox"] {
            cursor: pointer !important;
            user-select: none;
          }

          [data-name="Checkbox"]:hover {
            opacity: 0.8;
          }
          
          [data-name="box"] {
            transition: background-color 0.2s ease, border-color 0.2s ease;
          }
        `}
      </style>
      <EaAdjudicateAi />
    </div>
  );
}