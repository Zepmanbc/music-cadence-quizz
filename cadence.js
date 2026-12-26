import { playChord } from "./piano.js";

export const CADENCES = {
  "I ii iii IV": [
    ["C3", "E3", "G3", "B4"],
    ["D3", "F3", "A4", "C4"],
    ["E3", "G3", "B4", "D4"],
    ["F3", "A4", "C4", "E4"],
  ],
  "I iii IV V": [
    ["C3", "E3", "G3", "B4"],
    ["E3", "G3", "B4", "D4"],
    ["F3", "A4", "C4", "E4"],
    ["G2", "B3", "D3", "F3"],
  ],
  "I IV I V": [
    ["C3", "E3", "G3", "B4"],
    ["F3", "A4", "C4", "E4"],
    ["C3", "E3", "G3", "B4"],
    ["G2", "B3", "D3", "F3"],
  ],
  "I IV V": [
    ["C3", "E3", "G3", "B4"],
    ["F3", "A4", "C4", "E4"],
    ["G2", "B3", "D3", "F3"],
  ],
  "I IV vi V": [
    ["C3", "E3", "G3", "B4"],
    ["F3", "A4", "C4", "E4"],
    ["A3", "C3", "E3", "G3"],
    ["G2", "B3", "D3", "F3"],
  ],
  "I V vi IV": [
    ["C3", "E3", "G3", "B4"],
    ["G2", "B3", "D3", "F3"],
    ["A3", "C3", "E3", "G3"],
    ["F3", "A4", "C4", "E4"],
  ],
  "I V vi iii": [
    ["C3", "E3", "G3", "B4"],
    ["G2", "B3", "D3", "F3"],
    ["A3", "C3", "E3", "G3"],
    ["E3", "G3", "B4", "D4"],
  ],
  "I vi IV V": [
    ["C3", "E3", "G3", "B4"],
    ["A3", "C3", "E3", "G3"],
    ["F3", "A4", "C4", "E4"],
    ["G2", "B3", "D3", "F3"],
  ],
};
const notes = ["C", "G", "D", "A", "E", "B", "G♭", "D♭", "A♭", "E♭", "B♭", "F"];

const randomNote = notes[Math.floor(Math.random() * notes.length)];

export function playCadence(chords, interval = 1000) {
  chords.forEach((chord, index) => {
    setTimeout(() => {
      playChord(chord);
    }, index * interval);
  });
}
