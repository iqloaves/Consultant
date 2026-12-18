// The specialty files of distinct conditions: [ward system key, source].
import cardio from './cardio.js';
import resp from './resp.js';
import gi from './gi.js';
import renal from './renal.js';
import endo from './endo.js';
import neuro from './neuro.js';
import heme from './heme.js';
import infect from './infect.js';
import ortho from './ortho.js';
import rheum from './rheum.js';
import obgyn from './obgyn.js';
import peds from './peds.js';
import psych from './psych.js';
import skin from './skin.js';
import eyeent from './eyeent.js';
import tox from './tox.js';
import genetic from './genetic.js';
import onc2 from './onc2.js';
import infect2 from './infect2.js';
import adr from './adr.js';
import postop from './postop.js';
import trauma from './trauma.js';
import skin2 from './skin2.js';
import psych2 from './psych2.js';
import cardio2 from './cardio2.js';
import gi2 from './gi2.js';
import neuro2 from './neuro2.js';
import heme2 from './heme2.js';
import obs2 from './obs2.js';
import peds2 from './peds2.js';
import tox2 from './tox2.js';
import rare from './rare.js';
import ortho2 from './ortho2.js';
import onc3 from './onc3.js';
import fract from './fract.js';
import congen from './congen.js';
import eye2 from './eye2.js';
import skin3 from './skin3.js';
import infect3 from './infect3.js';
import med3 from './med3.js';
import med4 from './med4.js';
import psych3 from './psych3.js';
import immtox from './immtox.js';
import peds3 from './peds3.js';
import postop2 from './postop2.js';
import onc4 from './onc4.js';
import gen2 from './gen2.js';
import infect4 from './infect4.js';
import adr2 from './adr2.js';
import eye3 from './eye3.js';
import ortho3 from './ortho3.js';
import rare2 from './rare2.js';
import rare3 from './rare3.js';
import trauma2 from './trauma2.js';
import obs3 from './obs3.js';
import endo3 from './endo3.js';
import skin4 from './skin4.js';
import tox3 from './tox3.js';
import renheme from './renheme.js';
import peds4 from './peds4.js';
import cardio3 from './cardio3.js';
import postop3 from './postop3.js';
import onc5 from './onc5.js';
import neuro4 from './neuro4.js';
import postop4 from './postop4.js';
import postop5 from './postop5.js';
import postop6 from './postop6.js';
import postop7 from './postop7.js';
import postop8 from './postop8.js';
import postop9 from './postop9.js';

export const FILES = [
  ['cardio', cardio],
  ['resp', resp],
  ['gi', gi],
  ['renal', renal],
  ['endo', endo],
  ['neuro', neuro],
  ['heme', heme],
  ['infect', infect],
  ['msk', ortho],
  ['msk', rheum],
  ['repro', obgyn],
  ['resp', peds],
  ['psych', psych],
  ['skin', skin],
  ['skin', eyeent],
  ['immune', tox],
  ['immune', genetic],
  ['onc', onc2],
  ['infect', infect2],
  ['immune', adr],
  ['gi', postop],
  ['msk', trauma],
  ['skin', skin2],
  ['psych', psych2],
  ['cardio', cardio2],
  ['gi', gi2],
  ['neuro', neuro2],
  ['heme', heme2],
  ['repro', obs2],
  ['resp', peds2],
  ['immune', tox2],
  ['immune', rare],
  ['msk', ortho2],
  ['onc', onc3],
  ['msk', fract],
  ['immune', congen],
  ['skin', eye2],
  ['skin', skin3],
  ['infect', infect3],
  ['cardio', med3],
  ['renal', med4],
  ['psych', psych3],
  ['immune', immtox],
  ['resp', peds3],
  ['gi', postop2],
  ['onc', onc4],
  ['endo', gen2],
  ['infect', infect4],
  ['endo', adr2],
  ['neuro', eye3],
  ['msk', ortho3],
  ['renal', rare2],
  ['heme', rare3],
  ['msk', trauma2],
  ['repro', obs3],
  ['endo', endo3],
  ['skin', skin4],
  ['neuro', tox3],
  ['renal', renheme],
  ['infect', peds4],
  ['cardio', cardio3],
  ['gi', postop3],
  ['onc', onc5],
  ['neuro', neuro4],
  ['gi', postop4],
  ['msk', postop5],
  ['gi', postop6],
  ['msk', postop7],
  ['repro', postop8],
  ['skin', postop9],
];
