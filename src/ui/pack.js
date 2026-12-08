// The one language pack the app uses for now: ASL (the user is learning ASL
// first). The ISL pack stays in src/packs/isl, tested, for later. Progress is
// stored per language, so switching back later keeps both.
export { asl as pack, signById } from '../packs/asl/index.js';
