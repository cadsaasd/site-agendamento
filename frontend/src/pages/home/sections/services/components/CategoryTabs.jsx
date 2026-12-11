import { useEffect, useRef } from "react";
import "./CategoryTabs.css";

const MAX_EQUAL_WIDTH_TABS = 4;

function CategoryTabs({ categories, activeId, onChange }) {
  const tabRefs = useRef({});
  const isScrollable = categories.length > MAX_EQUAL_WIDTH_TABS;

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    tabRefs.current[activeId]?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeId]);

  const handleKeyDown = (event, index) => {
    const last = categories.length - 1;

    const nextIndex = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (nextIndex === undefined) return;

    event.preventDefault();

    const next = categories[nextIndex];
    onChange(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Categorias de serviços"
      className={`category-tabs ${isScrollable ? "category-tabs--scrollable" : ""}`}
    >
      {categories.map((category, index) => {
        const isActive = category.id === activeId;

        return (
          <button
            key={category.id}
            ref={(el) => (tabRefs.current[category.id] = el)}
            type="button"
            role="tab"
            id={`tab-${category.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${category.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(category.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "category-tabs__item",
              isScrollable && "category-tabs__item--scrollable",
              isActive
                ? "category-tabs__item--active"
                : "category-tabs__item--inactive",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}


export default CategoryTabs