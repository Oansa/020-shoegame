// Lightweight local replacements for Framer Studio canvas-only APIs
// so components fetched from framer.com run purely locally with zero
// runtime requests to framer.com and zero Framer editor bundle overhead.

export function useIsStaticRenderer() {
  return false;
}

export function addPropertyControls() {
  // No-op outside the Framer editor canvas
}

export const ControlType = {
  Array: "array",
  Boolean: "boolean",
  Color: "color",
  ComponentInstance: "componentinstance",
  Enum: "enum",
  EventHandler: "eventhandler",
  File: "file",
  Font: "font",
  Image: "image",
  Link: "link",
  Number: "number",
  Object: "object",
  Padding: "padding",
  Gap: "gap",
  BorderRadius: "borderradius",
  ResponsiveImage: "responsiveimage",
  String: "string",
  Transition: "transition",
};

export const RenderTarget = {
  canvas: "CANVAS",
  export: "EXPORT",
  thumbnail: "THUMBNAIL",
  preview: "PREVIEW",
  current() {
    return "PREVIEW";
  },
};
