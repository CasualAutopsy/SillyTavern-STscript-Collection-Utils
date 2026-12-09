/**
 * @file Registration of the collection command families.
 */

import enumCMDs from './enum-cmds.js';
import searchCMDs from './search-cmds.js';
import transCMDs from './trans-cmds.js';

export default async ( ) => {
    enumCMDs( );
    searchCMDs( );
    transCMDs( );
};
