/** The package pngjs ships no types; this is the small part that ux-compare.ts uses (S17.5, decision D1: no third package). */
declare module 'pngjs' {
  export class PNG {
    constructor(options?: { width: number; height: number });
    width: number;
    height: number;
    data: Buffer;
    static sync: { read(buffer: Buffer): PNG; write(png: PNG): Buffer };
  }
}
