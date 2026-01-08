interface HoverOverlayProps {
  readonly label: string;
}

const HoverOverlay = ({ label }: HoverOverlayProps) => {
  return (
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
      <span className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity font-medium">
        {label}
      </span>
    </div>
  );
};

export { HoverOverlay };
