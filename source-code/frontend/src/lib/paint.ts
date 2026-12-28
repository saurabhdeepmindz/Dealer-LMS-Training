/**
 * @file    paint.ts
 * @module  Frontend library
 *
 * @description
 * DEF-CUS-018. In plain words: the content security policy refuses a style attribute written by the server, so a value that is only
 * known when the screen runs (a position, a width, a colour of the tenant) is set on the element through the CSS object model.
 */

/** A ref that sets the values on the element it is given. A name that starts with -- is a CSS variable. */
export const paint = (values: object) => (element: HTMLElement | SVGElement | null): void => {
  if (!element) return;
  for (const [name, value] of Object.entries(values)) {
    element.style.setProperty(name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), String(value));
  }
};
