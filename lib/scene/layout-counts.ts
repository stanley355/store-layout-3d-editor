import type { StoreLayout } from "@/types/store-layout";

export type LayoutStats = {
  objects: number;
  chairs: number;
  tables: number;
  showcases: number;
};

export function getLayoutStats(layout: StoreLayout | null): LayoutStats {
  const objects = layout?.objects ?? [];
  const chairs = objects.filter((object) => object.kind === "chair" && object.countable).length;
  const tables = objects.filter((object) => object.kind === "table" && object.countable).length;
  const showcases = objects.filter((object) => object.kind === "showcase" && object.countable).length;

  return {
    objects: chairs + tables + showcases,
    chairs,
    tables,
    showcases,
  };
}
