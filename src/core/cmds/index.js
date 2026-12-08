/**
 * @file Registration of all STscript command families.
 */
import enumCMDs from './colls/index.js';
import dictCMDs from './dicts/index.js';
import listCMDs from './lists/index.js';

export default async ( ) => {
    enumCMDs( );
    dictCMDs( );
    listCMDs( );
};
