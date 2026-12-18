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
];
