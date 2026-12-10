import Image from "next/image";

type IconProps = {
  name: string;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
};

/** Icons are exported from the Figma file as SVGs into /public/icons. */
export function Icon({ name, size = 24, width, height, className }: IconProps) {
  return (
    <Image
      src={`/icons/${name}.svg`}
      alt=""
      aria-hidden
      width={width ?? size}
      height={height ?? size}
      className={className}
    />
  );
}
