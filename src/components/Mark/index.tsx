// The TaskFlow tick box: the logo, and the checkbox on every task.
type MarkProps = {
  checked?: boolean;
  /** light strokes, for use on the blue background */
  inverse?: boolean;
};

export default function Mark({ checked, inverse }: MarkProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="16"
        height="16"
        rx="3.5"
        className={inverse ? "stroke-white" : "stroke-muted"}
        strokeWidth="1.5"
      />
      {checked && (
        <path
          d="M7 12.5l4 4L21.5 4"
          className={inverse ? "stroke-highlight" : "stroke-pen"}
          strokeWidth="2.75"
        />
      )}
    </svg>
  );
}
