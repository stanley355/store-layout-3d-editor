export function readSvgSource(svgText: string) {
  const parser = new DOMParser();
  const document = parser.parseFromString(svgText, "image/svg+xml");
  const parserError = document.querySelector("parsererror");
  const svgElement = document.querySelector("svg");

  if (parserError || !svgElement) {
    throw new Error("Upload a valid SVG file.");
  }

  const viewBox = readViewBox(svgElement);

  return {
    document,
    width: readLength(svgElement.getAttribute("width")) ?? viewBox[2],
    height: readLength(svgElement.getAttribute("height")) ?? viewBox[3],
    viewBox,
  };
}

function readViewBox(svgElement: SVGSVGElement): [number, number, number, number] {
  const viewBox = svgElement.getAttribute("viewBox");

  if (viewBox) {
    const values = viewBox
      .trim()
      .split(/[\s,]+/)
      .map((value) => Number(value));

    if (values.length === 4 && values.every(Number.isFinite) && values[2] > 0 && values[3] > 0) {
      return [values[0], values[1], values[2], values[3]];
    }
  }

  const width = readLength(svgElement.getAttribute("width"));
  const height = readLength(svgElement.getAttribute("height"));

  if (!width || !height) {
    throw new Error("SVG must include a viewBox or width and height.");
  }

  return [0, 0, width, height];
}

function readLength(value: string | null) {
  if (!value) {
    return null;
  }

  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : null;
}
