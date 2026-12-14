// Central loader for project data — both the Projects list and the
// ProjectDetail page import from here so there's one source of truth.
// The order here is the order on the page: add new projects to this list.
import trustLens from "./project7";
import openUp from "./project8";
import cathLabCompanion from "./project9";
import pmKompass from "./project10";
import pathNet from "./project11";
import mend from "./project12";
import paperLens from "./project13";
import mri from "./project14";
import encryptic from "./project15";
import medLedger from "./project1";
import safari from "./project2";
import labyrinth from "./project3";
import radiologyRag from "./project4";
import rabin from "./project5";
import gnnPathPlanning from "./project6";

const projects = [
  trustLens,
  openUp,
  cathLabCompanion,
  pmKompass,
  pathNet,
  mend,
  paperLens,
  mri,
  medLedger,
  safari,
  labyrinth,
  radiologyRag,
  rabin,
  gnnPathPlanning,
  encryptic,
];

export default projects;
