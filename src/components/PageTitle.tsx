import { useFitText } from '../lib/useFitText';

type PageTitleProps = {
  children: string;
  className?: string;
};

/** A page's h1, kept on one line and scaled down to fit when needed (see useFitText). */
export default function PageTitle({ children, className = '' }: PageTitleProps) {
  const { containerRef, textRef } = useFitText<HTMLDivElement, HTMLHeadingElement>(children);

  return (
    <div ref={containerRef} className={`[contain:inline-size] ${className}`}>
      <h1
        ref={textRef}
        className="w-max whitespace-nowrap text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold leading-[1.1] tracking-tight text-[#ead9ec] sm:text-5xl lg:text-6xl"
      >
        {children}
      </h1>
    </div>
  );
}
