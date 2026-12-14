import { CrownOrnament } from './BrandMarks';

interface ScriptHeadingProps {
  eyebrow?: string;
  line1: string;
  line2Gold: string;
  size?: 'hero' | 'section';
  align?: 'left' | 'center';
  className?: string;
  heroTitleRef?: boolean;
}

export function ScriptHeading({
  eyebrow,
  line1,
  line2Gold,
  size = 'section',
  align = 'left',
  className = '',
  heroTitleRef = false,
}: ScriptHeadingProps) {
  const isHero = size === 'hero';
  const HeadingTag = isHero ? 'h1' : 'h2';
  const alignClasses = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#F3D3A6]/90 mb-4 md:mb-5">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={`font-display font-bold text-white [text-wrap:balance] ${
          isHero
            ? 'text-[clamp(44px,6.4vw,84px)] leading-[1.02] tracking-[-0.03em]'
            : 'text-[clamp(34px,4.5vw,56px)] leading-[1.06] tracking-[-0.025em]'
        }`}
      >
        <span className={`block ${heroTitleRef ? 'hero-line-1' : ''}`}>{line1}</span>
        <span
          className={`inline-flex items-center gap-3 md:gap-4 mt-1 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span
            className={`text-gold-gradient shimmer-gold pb-1 ${
              heroTitleRef ? 'hero-line-2' : ''
            }`}
          >
            {line2Gold}
          </span>
          <CrownOrnament
            className={`${
              isHero ? 'w-7 h-5 md:w-9 md:h-6' : 'w-6 h-4 md:w-7 md:h-5'
            } shrink-0 ${heroTitleRef ? 'hero-crown-ornament' : ''}`}
          />
        </span>
      </HeadingTag>
    </div>
  );
}
