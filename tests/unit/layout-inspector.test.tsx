import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LayoutInspector } from "@/components/inspector/LayoutInspector";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";

function makeObject(overrides: Partial<LayoutObject> = {}): LayoutObject {
  return {
    id: "table-1",
    kind: "table",
    sourceColor: "#CAB882",
    displayColor: "#bca15f",
    label: "Table",
    zoneLabel: "Table",
    metrics: [{ id: "metric-1", label: "People count", value: "12" }],
    points: [],
    bounds: {
      minX: 0,
      maxX: 2,
      minZ: 0,
      maxZ: 1,
      width: 2,
      depth: 1,
      center: { x: 1, z: 0.5 },
    },
    height: 0.7,
    elevation: 0,
    selectable: true,
    countable: true,
    showFloatingCard: true,
    heatmapEnabled: false,
    heatmapIntensity: 0.5,
    ...overrides,
  };
}

const layout: StoreLayout = {
  id: "layout",
  source: {
    fileName: "layout.svg",
    width: 100,
    height: 100,
    viewBox: [0, 0, 100, 100],
  },
  bounds: {
    minX: 0,
    maxX: 1,
    minZ: 0,
    maxZ: 1,
    width: 1,
    depth: 1,
    center: { x: 0.5, z: 0.5 },
  },
  objects: [],
};

describe("LayoutInspector", () => {
  it("edits countable zone metadata without showing generated dimensions", () => {
    const selectedObject = makeObject();
    const onUpdateObject = vi.fn();

    render(
      <LayoutInspector
        layout={layout}
        selectedObject={selectedObject}
        onUpdateObject={onUpdateObject}
      />,
    );

    fireEvent.change(screen.getByLabelText("Zone label"), {
      target: { value: "Entrance table" },
    });
    fireEvent.change(screen.getByLabelText("Display color picker"), {
      target: { value: "#123456" },
    });
    fireEvent.change(screen.getByLabelText("Metric label"), {
      target: { value: "Dwelling time" },
    });
    fireEvent.change(screen.getByLabelText("Metric value"), {
      target: { value: "8m" },
    });
    fireEvent.click(screen.getByLabelText("Show floating card"));
    fireEvent.click(screen.getByLabelText("Show heatmap"));
    fireEvent.change(screen.getByLabelText("Heatmap intensity"), {
      target: { value: "0.9" },
    });

    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { zoneLabel: "Entrance table" });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { displayColor: "#123456" });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", {
      metrics: [{ id: "metric-1", label: "Dwelling time", value: "12" }],
    });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", {
      metrics: [{ id: "metric-1", label: "People count", value: "8m" }],
    });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { showFloatingCard: false });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { heatmapEnabled: true });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { heatmapIntensity: 0.9 });
    expect(screen.queryByText("Width")).not.toBeInTheDocument();
    expect(screen.queryByText("Depth")).not.toBeInTheDocument();
    expect(screen.queryByText("Height")).not.toBeInTheDocument();
  });

  it("accepts valid manual hex display colors and ignores invalid values", () => {
    const selectedObject = makeObject();
    const onUpdateObject = vi.fn();

    render(
      <LayoutInspector
        layout={layout}
        selectedObject={selectedObject}
        onUpdateObject={onUpdateObject}
      />,
    );

    fireEvent.change(screen.getByLabelText("Display color hex"), {
      target: { value: "123456" },
    });
    fireEvent.change(screen.getByLabelText("Display color hex"), {
      target: { value: "#ABCDEF" },
    });
    fireEvent.change(screen.getByLabelText("Display color hex"), {
      target: { value: "blue" },
    });
    fireEvent.change(screen.getByLabelText("Display color hex"), {
      target: { value: "#12" },
    });

    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { displayColor: "#123456" });
    expect(onUpdateObject).toHaveBeenCalledWith("table-1", { displayColor: "#ABCDEF" });
    expect(onUpdateObject).not.toHaveBeenCalledWith("table-1", { displayColor: "blue" });
    expect(onUpdateObject).not.toHaveBeenCalledWith("table-1", { displayColor: "#12" });
  });

  it("keeps non-countable objects read-only", () => {
    render(
      <LayoutInspector
        layout={layout}
        selectedObject={makeObject({
          id: "wall-1",
          kind: "wall",
          label: "Wall",
          zoneLabel: "Wall",
          countable: false,
          showFloatingCard: false,
        })}
        onUpdateObject={vi.fn()}
      />,
    );

    expect(screen.getByText("wall")).toBeInTheDocument();
    expect(screen.queryByLabelText("Zone label")).not.toBeInTheDocument();
    expect(screen.queryByText("Width")).not.toBeInTheDocument();
  });
});
