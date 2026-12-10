import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
import { DyatlovVideo } from "./videos/dyatlov-pass/Video";
import CHAPTERS from "./videos/dyatlov-pass/chapters.json";
import { GlockVideo } from "./videos/glock/Video";
import { GastonGlockVideo } from "./videos/gaston-glock/Video";
import GLOCK_CH from "./videos/glock/chapters.json";
import GG_CH from "./videos/gaston-glock/chapters.json";
import { SteyrAugVideo } from "./videos/steyr-aug/Video";
import SA_CH from "./videos/steyr-aug/chapters.json";
import { BerettaBm59Video } from "./videos/beretta-bm59/Video";
import BM_CH from "./videos/beretta-bm59/chapters.json";
import { BerettaM12Video } from "./videos/beretta-m12/Video";
import M12_CH from "./videos/beretta-m12/chapters.json";
import { M16Video } from "./videos/m16/Video";
import M16_CH from "./videos/m16/chapters.json";
import { M4Video } from "./videos/m4/Video";
import { SmithWessonVideo } from "./videos/smith-wesson/Video";
import { AK47Video } from "./videos/ak-47/Video";
import AK_CH from "./videos/ak-47/chapters.json";
import { ThompsonVideo } from "./videos/thompson/Video";
import TH_CH from "./videos/thompson/chapters.json";
import { M1GarandVideo } from "./videos/m1-garand/Video";
import M1G_CH from "./videos/m1-garand/chapters.json";
import { LeeEnfieldVideo } from "./videos/lee-enfield/Video";
import LE_CH from "./videos/lee-enfield/chapters.json";
import { MG42Video } from "./videos/mg42/Video";
import MG_CH from "./videos/mg42/chapters.json";
import { CarcanoVideo } from "./videos/carcano/Video";
import CA_CH from "./videos/carcano/chapters.json";
import SW_CH from "./videos/smith-wesson/chapters.json";
import M4_CH from "./videos/m4/chapters.json";
import { AbleArcherVideo } from "./videos/able-archer-83/Video";
import AA_CH from "./videos/able-archer-83/chapters.json";
import { GoldsboroVideo } from "./videos/goldsboro-1961/Video";
import GB_CH from "./videos/goldsboro-1961/chapters.json";
import { CahokiaVideo } from "./videos/cahokia/Video";
import CK_CH from "./videos/cahokia/chapters.json";
import { SeaPeoplesVideo } from "./videos/sea-peoples/Video";
import SEAPE_CH from "./videos/sea-peoples/chapters.json";
import { GreatPyramidVideo } from "./videos/great-pyramid/Video";
import GREAT_CH from "./videos/great-pyramid/chapters.json";
import { GobekliTepeVideo } from "./videos/gobekli-tepe/Video";
import GOBEK_CH from "./videos/gobekli-tepe/chapters.json";
import { FallOfRomeVideo } from "./videos/fall-of-rome/Video";
import FALLO_CH from "./videos/fall-of-rome/chapters.json";
// VIDEO-REGISTRY: add one <Composition> per video below (id = slug in PascalCase, duration from timeline.json).
const DUR = (CHAPTERS as unknown as { duration: number }).duration;
const GDUR = (GLOCK_CH as unknown as { duration: number }).duration;
const GGDUR = (GG_CH as unknown as { duration: number }).duration;
const SADUR = (SA_CH as unknown as { duration: number }).duration;
const BMDUR = (BM_CH as unknown as { duration: number }).duration;
const M12DUR = (M12_CH as unknown as { duration: number }).duration;
const M16DUR = (M16_CH as unknown as { duration: number }).duration;
const M4DUR = (M4_CH as unknown as { duration: number }).duration;
const SWDUR = (SW_CH as unknown as { duration: number }).duration;
const AKDUR = (AK_CH as unknown as { duration: number }).duration;
const THDUR = (TH_CH as unknown as { duration: number }).duration;
const M1GDUR = (M1G_CH as unknown as { duration: number }).duration;
const LEDUR = (LE_CH as unknown as { duration: number }).duration;
const MGDUR = (MG_CH as unknown as { duration: number }).duration;
const CADUR = (CA_CH as unknown as { duration: number }).duration;
const AADUR = (AA_CH as unknown as { duration: number }).duration;
const GBDUR = (GB_CH as unknown as { duration: number }).duration;
const CKDUR = (CK_CH as unknown as { duration: number }).duration;
const SEAPEDUR = (SEAPE_CH as unknown as { duration: number }).duration;
const GREATDUR = (GREAT_CH as unknown as { duration: number }).duration;
const GOBEKDUR = (GOBEK_CH as unknown as { duration: number }).duration;
const FALLODUR = (FALLO_CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="DyatlovPass" component={DyatlovVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(DUR * 30)} />
  <Composition id="Glock" component={GlockVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(GDUR * 30)} />
  <Composition id="GastonGlock" component={GastonGlockVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(GGDUR * 30)} />
  <Composition id="SteyrAug" component={SteyrAugVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(SADUR * 30)} />
  <Composition id="BerettaBm59" component={BerettaBm59Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(BMDUR * 30)} />
  <Composition id="AK47" component={AK47Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(AKDUR * 30)} />
  <Composition id="Thompson" component={ThompsonVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(THDUR * 30)} />
  <Composition id="M1Garand" component={M1GarandVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(M1GDUR * 30)} />
  <Composition id="LeeEnfield" component={LeeEnfieldVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(LEDUR * 30)} />
  <Composition id="MG42" component={MG42Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(MGDUR * 30)} />
  <Composition id="Carcano" component={CarcanoVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(CADUR * 30)} />
  <Composition id="SmithWesson" component={SmithWessonVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(SWDUR * 30)} />
  <Composition id="M4" component={M4Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(M4DUR * 30)} />
  <Composition id="M16" component={M16Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(M16DUR * 30)} />
  <Composition id="BerettaM12" component={BerettaM12Video} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(M12DUR * 30)} />
  <Composition id="AbleArcher83" component={AbleArcherVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(AADUR * 30)} />
  <Composition id="Goldsboro61" component={GoldsboroVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GBDUR * 30)} />
  <Composition id="Cahokia" component={CahokiaVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CKDUR * 30)} />
  <Composition id="SeaPeoples" component={SeaPeoplesVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(SEAPEDUR * 30)} />
  <Composition id="GreatPyramid" component={GreatPyramidVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GREATDUR * 30)} />
  <Composition id="GobekliTepe" component={GobekliTepeVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(GOBEKDUR * 30)} />
  <Composition id="FallOfRome" component={FallOfRomeVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(FALLODUR * 30)} />
</>;