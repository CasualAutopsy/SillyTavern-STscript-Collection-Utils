import filterCMDs from './filter-cmds.js';
import iterCMDs from './iter-cmds.js';
import mutCMDs from './mut-cmds.js';
import prediCMDs from './predi-cmds.js';
import searchCMDs from './search-cmds.js';

export default async ( ) => {
    filterCMDs( );
    iterCMDs( );
    mutCMDs( );
    prediCMDs( );
    searchCMDs( );
};
