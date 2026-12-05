import "./Dots.css";

const Dots = ({ count, active, onSelect }) => {
  return (
    <div className="dots" aria-label="Select slide position">
      {Array.from({ length: count }, (_, index) => (
        <button
          className={`dots__button${index === active ? " dots__button--active" : ""}`}
          type="button"
          key={index}
          onClick={() => onSelect(index)}
          aria-label={`Go to position ${index + 1}`}
          aria-current={index === active ? "true" : undefined}
        />
      ))}
    </div>
  );
};

export default Dots;
