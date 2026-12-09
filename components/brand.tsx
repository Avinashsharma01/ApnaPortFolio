import Link from "next/link";
export function Mark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      width="33"
      height="33"
    >
      <path d="M2 24 17 4h10L12 24z" fill="#7048f4" />
      <path d="m13 26 10-13 11 18H20z" fill="#4b2acb" />
      <path d="m2 29 10-1 5 4H2z" fill="#a28aff" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="ApnaPortFolio home">
      <Mark />
      ApnaPortFolio
    </Link>
  );
}
