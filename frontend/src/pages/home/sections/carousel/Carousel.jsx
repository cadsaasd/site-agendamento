import { useCallback, useEffect, useRef, useState } from "react";
import { useLandingImages } from "../../../../hooks/useLandingImages";
import { useVisibleSlides } from "../../../../hooks/useVisibleSlides";
import Slide from "./components/Slide";
import ArrowButton from "./components/ArrowButton";
import Dots from "./components/Dots";
import "./Carousel.css";

export const SWIPE_THRESHOLD = 50;

const Carousel = () => {
  const { data, loading, error, reload } = useLandingImages("carousel");
  const visibleCount = useVisibleSlides();

  const [activeIndex, setActiveIndex] = useState(visibleCount);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const swipeStartX = useRef(null);

  const maxIndex = Math.max(data.length - visibleCount, 0);
  const dotsCount = maxIndex + 1;

  const loopAvailable = data.length > visibleCount;
  const endIndex = data.length + visibleCount;

  // Repositions the track after passing through cloned slides.
  const finishLoop = useCallback(
    (currentIndex) => {
      const targetIndex = currentIndex === 0 ? data.length : visibleCount;

      setTransitionEnabled(false);
      setActiveIndex(targetIndex);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    },
    [data.length, visibleCount],
  );

  // Resets position when the number of visible slides changes.
  useEffect(() => {
    let resetFrameId;
    let transitionFrameId;

    resetFrameId = window.requestAnimationFrame(() => {
      setTransitionEnabled(false);
      setActiveIndex(loopAvailable ? visibleCount : 0);

      transitionFrameId = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(resetFrameId);
      window.cancelAnimationFrame(transitionFrameId);
    };
  }, [data.length, visibleCount, loopAvailable]);

  // Fallback for reduced motion devices.
  useEffect(() => {
    if (!loopAvailable || (activeIndex !== 0 && activeIndex !== endIndex)) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      finishLoop(activeIndex);
    }, 450);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, endIndex, loopAvailable, finishLoop]);

  // Autoplay.
  useEffect(() => {
    if (!loopAvailable || dotsCount <= 1) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) =>
        currentIndex >= data.length ? endIndex : currentIndex + 1,
      );
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [data.length, endIndex, loopAvailable, dotsCount]);

  const prev = () => {
    if (!loopAvailable) return;

    setActiveIndex((currentIndex) =>
      currentIndex <= visibleCount ? 0 : currentIndex - 1,
    );
  };

  const next = () => {
    if (!loopAvailable) return;

    setActiveIndex((currentIndex) =>
      currentIndex >= data.length ? endIndex : currentIndex + 1,
    );
  };

  const handleTransitionEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    if (activeIndex === 0 || activeIndex === endIndex) {
      finishLoop(activeIndex);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") {
      swipeStartX.current = event.clientX;
    }
  };

  const handlePointerUp = (event) => {
    if (swipeStartX.current === null) return;

    if (event.pointerType !== "touch" && event.pointerType !== "pen") {
      swipeStartX.current = null;
      return;
    }

    const distance = swipeStartX.current - event.clientX;

    if (Math.abs(distance) >= SWIPE_THRESHOLD) {
      distance > 0 ? next() : prev();
    }

    swipeStartX.current = null;
  };

  if (loading) {
    return (
      <section className="carousel-section" id="work-gallery">
        <div className="carousel-section__content">
          <header className="carousel-section__header">
            <span className="eyebrow">Nosso portfólio</span>
            <h2 className="heading-2" id="work-gallery-title">
              Trabalhos realizados
            </h2>
          </header>

          <section className="carousel" aria-label="Trabalhos realizados">
            <div
              className="carousel__skeleton-track"
              style={{ "--v": visibleCount }}
            >
              {Array.from({ length: visibleCount }, (_, index) => (
                <div className="carousel__skeleton" key={index} />
              ))}
            </div>
          </section>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="carousel-section" id="work-gallery">
        <div className="carousel-section__content">
          <p>Não foi possível carregar os trabalhos.</p>
          <button type="button" onClick={reload}>
            Tentar de novo
          </button>
        </div>
      </section>
    );
  }

  if (data.length === 0) {
    return (
      <section className="carousel-section" id="work-gallery">
        <div className="carousel-section__content">
          <p>Nenhum trabalho disponível.</p>
        </div>
      </section>
    );
  }

  // Creates boundary clones to allow seamless visual looping.
  const slides = loopAvailable
    ? [
        ...data.slice(-visibleCount).map((item, index) => ({
          item,
          position: data.length - visibleCount + index + 1,
          decorative: true,
          key: `clone-start-${item.id}`,
        })),

        ...data.map((item, index) => ({
          item,
          position: index + 1,
          decorative: false,
          key: `real-${item.id}`,
        })),

        ...data.slice(0, visibleCount).map((item, index) => ({
          item,
          position: index + 1,
          decorative: true,
          key: `clone-end-${item.id}`,
        })),
      ]
    : data.map((item, index) => ({
        item,
        position: index + 1,
        decorative: false,
        key: `real-${item.id}`,
      }));

  const activeDotIndex =
    activeIndex === 0
      ? maxIndex
      : activeIndex >= endIndex
        ? 0
        : activeIndex - visibleCount;

  return (
    <section
      className="carousel-section"
      id="work-gallery"
      aria-labelledby="work-gallery-title"
    >
      <div className="carousel-section__content">
        <header className="carousel-section__header">
          <span className="eyebrow">Nosso portfólio</span>
          <h2 className="heading-2" id="work-gallery-title">
            Trabalhos realizados
          </h2>
        </header>

        <section
          className="carousel"
          aria-label="Trabalhos realizados"
          aria-roledescription="carousel"
          tabIndex="0"
          onKeyDown={handleKeyDown}
        >
          {visibleCount === 2 && (
            <ArrowButton direction="prev" disabled={false} onClick={prev} />
          )}

          <div
            className="carousel__viewport"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              swipeStartX.current = null;
            }}
          >
            <div
              className={`carousel__track${
                transitionEnabled ? "" : " carousel__track--no-transition"
              }`}
              style={{ "--v": visibleCount, "--i": activeIndex }}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((slide, index) => {
                const inView =
                  index >= activeIndex && index < activeIndex + visibleCount;

                return (
                  <Slide
                    key={slide.key}
                    item={slide.item}
                    position={slide.position}
                    total={data.length}
                    inView={inView}
                    decorative={slide.decorative}
                  />
                );
              })}
            </div>
          </div>

          {visibleCount === 2 && (
            <ArrowButton direction="next" disabled={false} onClick={next} />
          )}

          <Dots
            count={dotsCount}
            active={activeDotIndex}
            onSelect={(index) => {
              setActiveIndex(visibleCount + index);
            }}
          />
        </section>
      </div>
    </section>
  );
};

export default Carousel;
