type Props = {
  alt: string;
  className?: string;
  priority?: boolean;
};

export default function PracticeTeamImage({ alt, className, priority = false }: Props) {
  const base = `${import.meta.env.BASE_URL}images/practice/`;
  const wide640 = `${base}ortho3trio-team-wide-640.webp`;
  const wide1200 = `${base}ortho3trio-team-wide-1200.webp`;
  const portrait480 = `${base}ortho3trio-team-portrait-480.webp`;
  const portrait900 = `${base}ortho3trio-team-portrait-900.webp`;

  return (
    <picture className={className}>
      <source
        media="(max-width: 900px)"
        type="image/webp"
        srcSet={`${portrait480} 480w, ${portrait900} 900w`}
        sizes="100vw"
      />
      <img
        src={wide1200}
        srcSet={`${wide640} 640w, ${wide1200} 1200w`}
        sizes="(max-width: 900px) 100vw, 50vw"
        width="1200"
        height="900"
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...{ fetchpriority: priority ? 'high' : 'auto' }}
      />
    </picture>
  );
}
