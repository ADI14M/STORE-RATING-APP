export default function RatingStars({ value }: { value: number }) {
  return <span>{'★'.repeat(Math.round(value))}{'☆'.repeat(5 - Math.round(value))} ({value.toFixed ? value.toFixed(2) : value})</span>;
}