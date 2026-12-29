import React from "react";
import { Composition } from "remotion";
import { EditComposition } from "./EditComposition";
import type { EditCompositionProps } from "./EditComposition";
import editDataJson from "./editData.json";
import type { EditData } from "./types";

const DATA = editDataJson as EditData;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RagDollEdit"
      component={EditComposition}
      durationInFrames={DATA.durationInFrames}
      fps={DATA.fps}
      width={DATA.width}
      height={DATA.height}
      defaultProps={{ theme: "gold", motion: "classic" } as EditCompositionProps}
    />
  );
};
