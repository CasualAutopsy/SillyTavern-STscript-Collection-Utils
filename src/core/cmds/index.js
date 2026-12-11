/**
 * @file Registration of all STscript command families.
 */

import collCMDs from './colls/index.js';
import dictCMDs from './dicts/index.js';
import listCMDs from './lists/index.js';

export default async ( ) => {
    collCMDs( );
    dictCMDs( );
    listCMDs( );
};
