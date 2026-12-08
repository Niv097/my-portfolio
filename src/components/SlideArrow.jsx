import { ArrowRight } from 'lucide-react';

export default function SlideArrow({ size = 16 }) {
  return (
    <span className="ar-slide" aria-hidden="true">
      <ArrowRight size={size} strokeWidth={2} />
      <ArrowRight size={size} strokeWidth={2} />
    </span>
  );
}
