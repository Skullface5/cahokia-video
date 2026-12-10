import React from "react";
import { Composition } from "remotion";
import { CahokiaVideo } from "./videos/cahokia/Video";
import CH from "./videos/cahokia/chapters.json";
const DUR = (CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => (
  <Composition id="Cahokia" component={CahokiaVideo} width={1920} height={1080}
    fps={30} durationInFrames={Math.ceil(DUR * 30)} />
);
