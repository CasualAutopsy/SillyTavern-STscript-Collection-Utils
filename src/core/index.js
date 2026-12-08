/**
 * @file Core registration chain; invokes the command registrations.
 */
import slashCMDs from './cmds/index.js';

export default async ( ) => {
    slashCMDs( );
};
