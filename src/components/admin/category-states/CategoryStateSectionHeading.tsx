interface CategoryStateSectionHeadingProps {
  marker: string;
  title: string;
}

export default function CategoryStateSectionHeading({
  marker,
  title,
}: CategoryStateSectionHeadingProps) {
  return (
    <div className="mb-4 flex items-center">
      <span className="mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4538d5] text-sm font-bold text-white">
        {marker}
      </span>

      <h2 className="text-lg font-bold">{title}</h2>
    </div>
  );
}
