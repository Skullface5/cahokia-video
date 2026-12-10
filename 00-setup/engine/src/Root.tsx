import React from "react";
import {Composition} from "remotion";
import { RomeTestVideo } from "./videos/rome-test/Video";
import { CahokiaVideo } from "./videos/cahokia/Video";
import { SeaPeoplesVideo } from "./videos/sea-peoples/Video";
import { GreatPyramidVideo } from "./videos/great-pyramid/Video";
import { GobekliTepeVideo } from "./videos/gobekli-tepe/Video";
import { FallOfRomeVideo } from "./videos/fall-of-rome/Video";

const CahokiaDur = 375.76;
const SeaPeoplesDur = 350.56;
const GreatPyramidDur = 325.04;
const GobekliTepeDur = 350.56;
const FallOfRomeDur = 341.84;

export const Root: React.FC = () => {
  return (
    <>
  <Composition id="Cahokia" component={CahokiaVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CahokiaDur * 30)} />
  <Composition id="SeaPeoples" component={SeaPeoplesVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(SeaPeoplesDur * 30)} />
  <Composition id="GreatPyramid" component={GreatPyramidVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GreatPyramidDur * 30)} />
  <Composition id="GobekliTepe" component={GobekliTepeVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GobekliTepeDur * 30)} />
  <Composition id="FallOfRome" component={FallOfRomeVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(FallOfRomeDur * 30)} />
      <Composition id="RomeTest" component={RomeTestVideo} width={1920} height={1080} fps={30} durationInFrames={2340} />
</>
  );
};
