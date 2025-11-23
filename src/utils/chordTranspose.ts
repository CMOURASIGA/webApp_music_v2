const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const getNoteIndex = (note: string): number => {
  const sharpIndex = NOTES_SHARP.indexOf(note);
  if (sharpIndex !== -1) return sharpIndex;
  return NOTES_FLAT.indexOf(note);
};

export const indexToNote = (index: number, useFlat: boolean = false): string => {
  const normalizedIndex = (index + 1200) % 12; // Ensure positive modulo
  return useFlat ? NOTES_FLAT[normalizedIndex] : NOTES_SHARP[normalizedIndex];
};

export const transposeChord = (chord: string, steps: number): string => {
  // Regex to split chord into Root + Suffix + Bass
  // Matches: (Note)(Everything else)(/BassNote)?
  const regex = /^([A-G](?:#|b)?)(.*?)(\/[A-G](?:#|b)?)?$/;
  const match = chord.match(regex);

  if (!match) return chord;

  const [, root, suffix, bassPart] = match;

  const rootIndex = getNoteIndex(root);
  if (rootIndex === -1) return chord; // Unknown note

  const newRoot = indexToNote(rootIndex + steps);
  
  let newBass = '';
  if (bassPart) {
    const bassNote = bassPart.substring(1); // Remove '/'
    const bassIndex = getNoteIndex(bassNote);
    if (bassIndex !== -1) {
      newBass = '/' + indexToNote(bassIndex + steps);
    } else {
      newBass = bassPart;
    }
  }

  return newRoot + suffix + newBass;
};

// Heuristic to detect if a line is a chord line
// 1. Has chords
// 2. High ratio of spaces to characters OR mostly chord patterns
export const isChordLine = (line: string): boolean => {
  const trimmed = line.trim();
  if (!trimmed) return false;
  
  // Tokens that look like chords
  const chordTokenRegex = /^[A-G](?:#|b)?(?:m|maj|dim|aug|sus|add|7|9|11|13|6|°|\/|[0-9])*$/;
  const tokens = trimmed.split(/\s+/);
  
  const validChords = tokens.filter(t => chordTokenRegex.test(t));
  
  // If more than 60% of tokens are chords, treat as chord line
  if (validChords.length > 0 && (validChords.length / tokens.length) > 0.5) return true;
  
  // Special case: widely spaced chords
  // "G          D" -> 2 tokens, 100% valid.
  
  return false;
};

export const processLine = (line: string, steps: number): string => {
  if (steps === 0) return line;
  if (!isChordLine(line)) return line;

  // Split keeping delimiters to preserve spacing
  return line.replace(/[A-G](?:#|b)?(?:m|maj|dim|aug|sus|add|7|9|11|13|6|°|\/|[0-9])*/g, (match) => {
    return transposeChord(match, steps);
  });
};
