// The scan is shown straight from Stanford Libraries' public IIIF image server; no copy is kept here.
// Each piece is 8192 px of the full-size roll, scaled to a quarter.
ROLL.tiles = Array.from({ length: 15 }, (_, i) => `https://stacks.stanford.edu/image/iiif/zb497jz4405%2Fzb497jz4405_0001/0,${i * 8192},4096,${Math.min(8192, 115680 - i * 8192)}/1024,/0/default.jpg`);
