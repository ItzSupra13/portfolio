import { Ascii, type MountOptions, type Piece, type PieceName } from "ascii.rest/react";

export function AsciiBackdrop({
  piece,
  options,
}: {
  piece: Piece | PieceName;
  options?: MountOptions;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-[900px] max-w-[calc(100vw-48px)] -translate-x-1/2 overflow-hidden opacity-30 [container-type:size]"
      style={{
        maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 [&>*]:!h-full [&>*]:!w-full"
        style={{
          aspectRatio: "2 / 1",
          width: "max(100cqw, 200cqh)",
        }}
      >
        <Ascii piece={piece} options={options} />
      </div>
    </div>
  );
}
