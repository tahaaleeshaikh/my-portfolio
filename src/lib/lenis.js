// Shared handle so the modal and footer can control the smooth scroller.
let instance = null;
export const getLenis = () => instance;
export const setLenis = (value) => { instance = value; };
