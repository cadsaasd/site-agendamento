import { useState } from "react";
import { useServices } from "../../../../hooks/useServices";
import CategoryTabs from "./components/CategoryTabs";
import ServiceCard from "./components/ServiceCard";
import "./Services.css";

function Services() {
  const { categories, isLoading, error, refetch } = useServices();
  const [selectedId, setSelectedId] = useState(null);

  const activeCategory =
    categories.find((category) => category.id === selectedId) ?? categories[0];

  return (
    <section
      aria-labelledby="services-title "
      className="services-section glass-style"
    >
      <h2 id="services-title" className="services-section__title heading-2">
        Nossos serviços
      </h2>

      {isLoading && <ServicesSkeleton />}

      {!isLoading && error && (
        <div className="services-section__error" role="alert">
          <p>Não foi possível carregar os serviços.</p>
          <button
            type="button"
            onClick={refetch}
            className="services-section__retry"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!isLoading && !error && !activeCategory && (
        <p className="services-section__empty">
          Nenhum serviço disponível no momento.
        </p>
      )}

      {!isLoading && !error && activeCategory && (
        <>
          <CategoryTabs
            categories={categories}
            activeId={activeCategory.id}
            onChange={setSelectedId}
          />

          <div
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
            tabIndex={0}
            className="services-section__panel"
          >
            {activeCategory.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function ServicesSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando serviços"
      className="services-section__skeleton"
    >
      <div className="services-section__skeleton-tabs" />

      <div className="services-section__skeleton-grid">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="services-section__skeleton-card" />
        ))}
      </div>
    </div>
  );
}

export default Services