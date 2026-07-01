import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SvgUploadPanel } from "@/components/upload/SvgUploadPanel";

describe("SvgUploadPanel", () => {
  it("reads an uploaded SVG and calls onSvgTextLoaded", async () => {
    const onSvgTextLoaded = vi.fn();
    const file = new File(["<svg viewBox=\"0 0 10 10\" />"], "store.svg", {
      type: "image/svg+xml",
    });

    render(<SvgUploadPanel error={null} onSvgTextLoaded={onSvgTextLoaded} />);

    fireEvent.change(screen.getByLabelText("Upload SVG layout"), {
      target: { files: [file] },
    });

    await waitFor(() => expect(onSvgTextLoaded).toHaveBeenCalledWith("<svg viewBox=\"0 0 10 10\" />", "store.svg"));
  });

  it("shows import errors", () => {
    render(<SvgUploadPanel error="Upload an .svg file." onSvgTextLoaded={vi.fn()} />);

    expect(screen.getByText("Upload an .svg file.")).toBeInTheDocument();
  });
});
