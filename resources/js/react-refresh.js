// React Refresh preamble for dev-mode HMR.
// plugin-react only auto-injects this into Vite-served index.html files.
// This app's HTML is rendered by Blade, so we inject it manually.
// Must be imported before any other module in app.jsx, and must stay
// synchronous (no top-level await) so window.$RefreshReg$ exists before
// any component module evaluates.
import RefreshRuntime from '/@react-refresh';

if (import.meta.env.DEV) {
    RefreshRuntime.injectIntoGlobalHook(window);
    window.$RefreshReg$ = () => {};
    window.$RefreshSig$ = () => (type) => type;
}
