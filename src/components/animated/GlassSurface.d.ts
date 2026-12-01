import type { CSSProperties, ReactNode } from "react";

interface GlassSurfaceProps {
  children?: ReactNode;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  borderWidth?: number;
  brightness?: number;
  opacity?: number;
  blur?: number;
  displace?: number;
  backgroundOpacity?: number;
  saturation?: number;
  distortionScale?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  xChannel?: "R" | "G" | "B" | "A";
  yChannel?: "R" | "G" | "B" | "A";
  mixBlendMode?: string;
  refraction?: boolean;
  renderer?: "auto" | "webgl";
  backdrop?:
    | HTMLImageElement
    | HTMLVideoElement
    | HTMLCanvasElement
    | React.RefObject<
        HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | null
      >
    | null;
  shape?: string | null;
  className?: string;
  style?: CSSProperties;
}

export default function GlassSurface(props: GlassSurfaceProps): ReactNode;
