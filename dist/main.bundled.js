/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/set anonymous default export name */
/******/ 	// set .name for anonymous default exports per ES spec
/******/ 	// skipped when the property is non-configurable (pre-ES2015 engines),
/******/ 	// where Object.defineProperty would throw
/******/ 	__webpack_require__.dn = (x) => {
/******/ 		var descriptor = Object.getOwnPropertyDescriptor(x, "name");
/******/ 		if (!descriptor || (!descriptor.writable && descriptor.configurable)) Object.defineProperty(x, "name", { value: "default", configurable: true });
/******/ 	};
/******/ 	
/************************************************************************/

;// ./src/utils/logging.js
const extLogger = {
  /**
   * Log a debug message.
   */
  debug: console.debug.bind(console, "[Coll-Utils] "),
  /**
   * Log an info message.
   */
  info: console.info.bind(console, "[Coll-Utils] "),
  /**
   * Log a message.
   */
  log: console.log.bind(console, "[Coll-Utils] "),
  /**
   * Log a warning message.
   */
  warn: console.warn.bind(console, "[Coll-Utils] "),
  /**
   * Log an error message.
   */
  error: console.error.bind(console, "[Coll-Utils] ")
};
const extNotify = {
  /**
   * Display an info message.
   */
  // @ts-expect-error - Core SillyTavern typing issue.
  info: toastr.info.bind(toastr, "[Coll-Utils] "),
  /**
   * Display a success message.
   */
  // @ts-expect-error - Core SillyTavern typing issue.
  success: toastr.success.bind(toastr, "[Coll-Utils] "),
  /**
   * Display a warning message.
   */
  // @ts-expect-error - Core SillyTavern typing issue.
  warning: toastr.warning.bind(toastr, "[Coll-Utils] "),
  /**
   * Display an error message.
   */
  // @ts-expect-error - Core SillyTavern typing issue.
  error: toastr.error.bind(toastr, "[Coll-Utils] ")
};
function extTagger(string) {
  return `[Coll-Utils] ${string}`;
}

;// ./src/core/cmds/lists/iter-handlers.js

const { STParse } = STPALib;
async function entriesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    extTagger("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    extTagger("The value must be an array.")
  );
  return JSON.stringify(parsed_list.entries());
}
async function keysHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    extTagger("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    extTagger("The value must be an array.")
  );
  return JSON.stringify(parsed_list.keys());
}
async function valuesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    extTagger("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    extTagger("The value must be an array.")
  );
  return JSON.stringify(parsed_list.values());
}

;// ./src/core/cmds/lists/iter-cmds.js

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandNamedArgument,
  SlashCommandArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
/* harmony default export */ const iter_cmds = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-entries",
    callback: entriesHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get entries from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "A tuple of a list's indices and values"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-keys",
    callback: keysHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get keys from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "A list of a list's indices"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-values",
    callback: valuesHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get values from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "A list of a list's values"
  }));
});
__webpack_require__.dn(iter_cmds);

;// ./src/core/cmds/lists/mut-handlers.js

const { STParse: mut_handlers_STParse } = STPALib;
async function pushHandler(args, vals) {
  if (Array.isArray(vals)) {
    STPALib.STAssert.isStringArray(
      vals,
      extTagger("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      extTagger("Expected at least 2 unnamed arguments.")
    );
  }
  let get_length;
  if (typeof args.getLength !== "undefined") {
    STPALib.STAssert.isString(
      args.getLength,
      extTagger("The 'getLength' argument can not be a closure.")
    );
    get_length = mut_handlers_STParse.toBoolean(args.getLength);
  } else {
    get_length = false;
  }
  const { get, set } = mut_handlers_STParse.mutParse(
    /** @type {string} */
    vals.shift(),
    args._scope
  );
  const list = get();
  STPALib.STAssert.isArray(list, extTagger("The first unnamed argument must be an array."));
  const sources = vals.map((item) => {
    return mut_handlers_STParse.varParse(item, args._scope);
  });
  const new_length = list.push(...sources);
  set(list);
  return get_length === true ? String(new_length) : JSON.stringify(list);
}
async function popHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    extTagger("The value can not be a closure.")
  );
  let pop_n;
  if (typeof args.n !== "undefined") {
    STPALib.STAssert.isString(
      args.n,
      extTagger("The 'n' argument can not be a closure.")
    );
    pop_n = mut_handlers_STParse.toNumber(args.n);
  } else {
    pop_n = 1;
  }
  const { get, set } = mut_handlers_STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(list, extTagger("The unnamed argument must be an array."));
  if (pop_n > 1) {
    if (pop_n > list.length) {
      pop_n = list.length;
    }
    const popped = [];
    for (let i = 0; i < pop_n; i++) {
      popped.unshift(list.pop());
    }
    set(list);
    return JSON.stringify(popped);
  } else {
    const popped = list.pop();
    set(list);
    return typeof popped === "string" ? popped : String(popped);
  }
}
async function unshiftHandler(args, vals) {
  if (Array.isArray(vals)) {
    STPALib.STAssert.isStringArray(
      vals,
      extTagger("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      extTagger("Expected at least 2 unnamed arguments.")
    );
  }
  let get_length;
  if (typeof args.getLength !== "undefined") {
    STPALib.STAssert.isString(
      args.getLength,
      extTagger("The 'getLength' argument can not be a closure.")
    );
    get_length = mut_handlers_STParse.toBoolean(args.getLength);
  } else {
    get_length = false;
  }
  const { get, set } = mut_handlers_STParse.mutParse(
    /** @type {string} */
    vals.shift(),
    args._scope
  );
  const list = get();
  STPALib.STAssert.isArray(
    list,
    extTagger("The first unnamed argument must be an array.")
  );
  const sources = vals.map((item) => {
    return mut_handlers_STParse.varParse(item, args._scope);
  });
  const new_length = list.unshift(...sources);
  set(list);
  return get_length === true ? String(new_length) : JSON.stringify(list);
}
async function shiftHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    extTagger("The value can not be a closure.")
  );
  let pop_n;
  if (typeof args.n !== "undefined") {
    STPALib.STAssert.isString(
      args.n,
      extTagger("The 'n' argument can not be a closure.")
    );
    pop_n = mut_handlers_STParse.toNumber(args.n);
  } else {
    pop_n = 1;
  }
  const { get, set } = mut_handlers_STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    extTagger("The unnamed argument must be an array.")
  );
  if (pop_n > 1) {
    if (pop_n > list.length) {
      pop_n = list.length;
    }
    const popped = [];
    for (let i = 0; i < pop_n; i++) {
      popped.unshift(list.shift());
    }
    set(list);
    return JSON.stringify(popped);
  } else {
    const popped = list.shift();
    set(list);
    return typeof popped === "string" ? popped : String(popped);
  }
}

;// ./src/core/cmds/lists/mut-cmds.js

const {
  SlashCommand: mut_cmds_SlashCommand,
  SlashCommandParser: mut_cmds_SlashCommandParser,
  SlashCommandArgument: mut_cmds_SlashCommandArgument,
  SlashCommandNamedArgument: mut_cmds_SlashCommandNamedArgument,
  ARGUMENT_TYPE: mut_cmds_ARGUMENT_TYPE
} = SillyTavern.getContext();
/* harmony default export */ const mut_cmds = (async () => {
  mut_cmds_SlashCommandParser.addCommandObject(mut_cmds_SlashCommand.fromProps({
    name: "list-push",
    callback: pushHandler,
    namedArgumentList: [
      mut_cmds_SlashCommandNamedArgument.fromProps({
        name: "getLength",
        description: "If set to true, the new length of the list is returned instead of the list.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The list to push to.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      }),
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The values to push.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.STRING,
          mut_cmds_ARGUMENT_TYPE.NUMBER,
          mut_cmds_ARGUMENT_TYPE.BOOLEAN,
          mut_cmds_ARGUMENT_TYPE.LIST,
          mut_cmds_ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The list's new length or the new list"
  }));
  mut_cmds_SlashCommandParser.addCommandObject(mut_cmds_SlashCommand.fromProps({
    name: "list-pop",
    callback: popHandler,
    namedArgumentList: [
      mut_cmds_SlashCommandNamedArgument.fromProps({
        name: "n",
        description: "The number of values to pop.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.NUMBER
        ]
      })
    ],
    unnamedArgumentList: [
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The list to pop from.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The popped value(s)"
  }));
  mut_cmds_SlashCommandParser.addCommandObject(mut_cmds_SlashCommand.fromProps({
    name: "list-unshift",
    callback: unshiftHandler,
    namedArgumentList: [
      mut_cmds_SlashCommandNamedArgument.fromProps({
        name: "getLength",
        description: "If set to true, the new length of the list is returned instead of the list.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The list to un-shift from.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      }),
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The values to un-shift.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.STRING,
          mut_cmds_ARGUMENT_TYPE.NUMBER,
          mut_cmds_ARGUMENT_TYPE.BOOLEAN,
          mut_cmds_ARGUMENT_TYPE.LIST,
          mut_cmds_ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The list's new length or the new list"
  }));
  mut_cmds_SlashCommandParser.addCommandObject(mut_cmds_SlashCommand.fromProps({
    name: "list-shift",
    callback: shiftHandler,
    namedArgumentList: [
      mut_cmds_SlashCommandNamedArgument.fromProps({
        name: "n",
        description: "The number of values to shift.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.NUMBER
        ]
      })
    ],
    unnamedArgumentList: [
      mut_cmds_SlashCommandArgument.fromProps({
        description: "The list to shift from.",
        typeList: [
          mut_cmds_ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The shifted value(s)"
  }));
});
__webpack_require__.dn(mut_cmds);

;// ./src/core/cmds/lists/index.js


/* harmony default export */ const lists = (async () => {
  iter_cmds();
  mut_cmds();
});
__webpack_require__.dn(lists);

;// ./src/core/cmds/index.js

/* harmony default export */ const cmds = (async () => {
  lists();
});
__webpack_require__.dn(cmds);

;// ./src/core/index.js

/* harmony default export */ const core = (async () => {
  cmds();
});
__webpack_require__.dn(core);

;// ./src/main.js

core();

/******/ })()
;