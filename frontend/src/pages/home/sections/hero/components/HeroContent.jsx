import "./HeroContent.css";

const HeroContent = () => {
  return (
    <div className="hero-content__grid">
      <div className="hero-content__card">
        <div className="hero-content__header">
          <span className="eyebrow">Beauty & Care</span>

          <h1 className="hero-title">Sua beleza, em cada detalhe.</h1>
        </div>

        <div className="hero-content__body">
          <p className="text-body">
            Realce sua essência com cuidados especiais, técnicas profissionais e
            um toque de carinho. Descubra nossos serviços e reserve um momento
            só para você.
          </p>

          <div
            className="hero-content__quick-info"
            aria-label="Informações rápidas"
          >
            <span>Atendimento com hora marcada</span>
            <span aria-hidden="true">•</span>
            <span>Materiais esterilizados</span>
          </div>

          <div className="hero-content__actions">
            <button
              className="hero-content__button button-primary"
              type="button"
            >
              Agendar horário
            </button>

            <button
              className="hero-content__button hero-content__button--outline"
              type="button"
            >
              Ver serviços
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
