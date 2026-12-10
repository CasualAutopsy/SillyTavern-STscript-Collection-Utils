/**
 * @file Registration of the list command families.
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
