interface CategoryDetailSectionHeadingProps {
  marker: string;
  markerClasses: string;
  title: string;
}

export default function CategoryDetailSectionHeading({
  marker,
  markerClasses,
  title,
}: CategoryDetailSectionHeadingProps) {
  return (
    <div className="mb-4 flex items-center">
      <span
        className={`mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${markerClasses}`}>
        {marker}
      </span>

      <h2 className="text-base font-bold">{title}</h2>
    </div>
  );
}
