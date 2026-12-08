/**
 * @file Registration of the list command families.
 */
import enumCMDs from './enum-cmds.js';
import filterCMDs from './filter-cmds.js';
import mutCMDs from './mut-cmds.js';
import prediCMDs from './predi-cmds.js';
import searchCMDs from './search-cmds.js';
import transCMDs from './trans-cmds.js';

export default async ( ) => {
    enumCMDs( );
    filterCMDs( );
    mutCMDs( );
    prediCMDs( );
    searchCMDs( );
    transCMDs( );
};
