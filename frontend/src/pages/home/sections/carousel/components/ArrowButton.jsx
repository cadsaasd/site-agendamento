import "./ArrowButton.css";

const ArrowButton = ({ direction, disabled, onClick }) => {
  const isPrev = direction === "prev";
  const label = isPrev ? "Previous" : "Next";

  return (
    <button
      className={`arrow-button arrow-button--${direction}`}
      type="button"
      disabled={disabled}
      aria-disabled={disabled}
      aria-label={label}
      onClick={onClick}
    >
      <span aria-hidden="true">{isPrev ? "‹" : "›"}</span>
    </button>
  );
};

export default ArrowButton;
