/**
 * Build-time stand-in for bpl-tools `Components/IconLibrary/IconLibrary`.
 *
 * The bpl-tools Components barrel exports IconControl, which uses the icon library. The library loads three large
 * icon sets with import(), so webpack emitted them as build/bpl-icons-{fontawesome,bootstrap,lucid}.js. This plugin
 * never renders IconControl or the icon library, so webpack.config.js swaps the module for this empty component
 * and those files are no longer built.
 */
const IconLibrary = () => null;

export default IconLibrary;
