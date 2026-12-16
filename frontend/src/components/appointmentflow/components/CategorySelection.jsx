import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

function CategorySelection({ categories, selectedCategorySlug, onSelect }) {
  if (!categories.length) {
    return (
      <p className="appointment-flow__message">
        Nenhuma categoria disponível no momento.
      </p>
    );
  }

  return (
    <div className="category-selection">
      {categories.map((category) => {
        const isSelected = selectedCategorySlug === category.id;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category.id)}
            className={[
              "category-selection__item",
              isSelected && "category-selection__item--selected",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="category-selection__content">
              <span className="category-selection__name">{category.name}</span>

              <span className="category-selection__description">
                {category.services.length}{" "}
                {category.services.length === 1
                  ? "serviço disponível"
                  : "serviços disponíveis"}
              </span>
            </div>

            {isSelected && (
              <FontAwesomeIcon
                icon={faCheck}
                className="category-selection__check"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default CategorySelection;
