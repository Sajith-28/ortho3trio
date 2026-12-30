/**
 * True while React replaces the pre-rendered HTML on first load. Content already on
 * screen must not be hidden and faded back in, so reveals in view skip their entrance.
 */
let replacingPrerendered = typeof document !== 'undefined' && document.getElementById('root')?.hasAttribute('data-prerendered') === true;

export const isReplacingPrerendered = () => replacingPrerendered;

export function finishInitialRender() {
  replacingPrerendered = false;
}
