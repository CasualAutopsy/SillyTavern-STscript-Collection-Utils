/**
 * @file Dicts command family registrar — invokes each family registrar.
 *
 * @see {@link ./roadmap.md} - The phase plan for this command family.
 */

import mutCMDs from './mut-cmds.js';
import prediCMDs from './predi-cmds.js';
import searchCMDs from './search-cmds.js';
import transCMDs from './trans-cmds.js';

export default async ( ) => {
    mutCMDs( );
    prediCMDs( );
    searchCMDs( );
    transCMDs( );
};
