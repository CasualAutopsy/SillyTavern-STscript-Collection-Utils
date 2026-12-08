/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 935
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ enum_cmds)
});

// EXTERNAL MODULE: ./src/utils/logging.js
var logging = __webpack_require__(974);
;// ./src/core/cmds/dicts/enum-handlers.js

const { STParse } = STPALib;
async function entriesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  const parsed_dict = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isObject(
    parsed_dict,
    (0,logging/* extTagger */.Ob)("The value must be an object.")
  );
  return JSON.stringify(Object.entries(parsed_dict));
}
async function keysHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  const parsed_dict = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isObject(
    parsed_dict,
    (0,logging/* extTagger */.Ob)("The value must be an object.")
  );
  return JSON.stringify(Object.keys(parsed_dict));
}
async function valuesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  const parsed_dict = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isObject(
    parsed_dict,
    (0,logging/* extTagger */.Ob)("The value must be an object.")
  );
  return JSON.stringify(Object.values(parsed_dict));
}

;// ./src/core/cmds/dicts/enum-cmds.js

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  ARGUMENT_TYPE,
  t
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum("all", "dictionary");
/* harmony default export */ const enum_cmds = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-entries",
    callback: entriesHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to get entries from",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: t`Enumerates a dict as a JSON array of <code>[key, value]</code> pairs. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
    returns: "A tuple of a dict's keys and values"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-keys",
    callback: keysHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to get keys from",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: t`Enumerates a dict as a JSON array of its keys. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
    returns: "A list of a dict's keys"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-values",
    callback: valuesHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to get values from",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: t`Enumerates a dict as a JSON array of its values. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
    returns: "A list of a dict's values"
  }));
});
__webpack_require__.dn(enum_cmds);


/***/ },

/***/ 933
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(935);
/* harmony import */ var _mut_cmds_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(812);
/* harmony import */ var _predi_cmds_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(733);
/* harmony import */ var _search_cmds_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(531);
/* harmony import */ var _trans_cmds_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(45);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_predi_cmds_js__WEBPACK_IMPORTED_MODULE_2__, _search_cmds_js__WEBPACK_IMPORTED_MODULE_3__, _trans_cmds_js__WEBPACK_IMPORTED_MODULE_4__]);
([_predi_cmds_js__WEBPACK_IMPORTED_MODULE_2__, _search_cmds_js__WEBPACK_IMPORTED_MODULE_3__, _trans_cmds_js__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  (0,_enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)();
  (0,_mut_cmds_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)();
  (0,_predi_cmds_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)();
  (0,_search_cmds_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)();
  (0,_trans_cmds_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)();
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 812
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ mut_cmds)
});

// EXTERNAL MODULE: ./src/utils/logging.js
var logging = __webpack_require__(974);
;// ./src/core/cmds/dicts/mut-handlers.js

const { STParse } = STPALib;
const SHORTHAND = /^[@.$][-_a-zA-Z]+$/;
async function assignHandler(args, vals) {
  if (Array.isArray(vals)) {
    STPALib.STAssert.isStringArray(
      vals,
      (0,logging/* extTagger */.Ob)("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("Expected at least 2 unnamed arguments.")
    );
  }
  const target = (
    /** @type {string} */
    vals.shift()
  );
  if (!SHORTHAND.test(target)) {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("The first unnamed argument must be a variable shorthand.")
    );
  }
  const { get, set } = STParse.mutParse(target, args._scope);
  const dict = get();
  STPALib.STAssert.isObject(
    dict,
    (0,logging/* extTagger */.Ob)("The first unnamed argument must be an object.")
  );
  const sources = vals.map((item) => {
    return STParse.varParse(item, args._scope);
  });
  sources.forEach((source) => {
    STPALib.STAssert.isObject(
      source,
      (0,logging/* extTagger */.Ob)("The source arguments must be objects.")
    );
  });
  Object.assign(dict, ...sources);
  set(dict);
  return JSON.stringify(dict);
}
async function setHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.key,
    (0,logging/* extTagger */.Ob)("The 'key' argument can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.value,
    (0,logging/* extTagger */.Ob)("The 'value' argument can not be a closure.")
  );
  if (!SHORTHAND.test(val)) {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("The unnamed argument must be a variable shorthand.")
    );
  }
  const key = (
    /** @type {string | number} */
    STParse.parse(args.key)
  );
  const value = STParse.varParse(args.value, args._scope);
  const { get, set } = STParse.mutParse(val, args._scope);
  const dict = (
    /** @type {Record<string, unknown>} */
    get()
  );
  STPALib.STAssert.isObject(
    dict,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an object.")
  );
  dict[key] = value;
  set(dict);
  return JSON.stringify(dict);
}
async function deleteHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.key,
    (0,logging/* extTagger */.Ob)("The 'key' argument can not be a closure.")
  );
  if (!SHORTHAND.test(val)) {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("The unnamed argument must be a variable shorthand.")
    );
  }
  const key = (
    /** @type {string | number} */
    STParse.parse(args.key)
  );
  const { get, set } = STParse.mutParse(val, args._scope);
  const dict = (
    /** @type {Record<string, unknown>} */
    get()
  );
  STPALib.STAssert.isObject(
    dict,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an object.")
  );
  const removed = dict[key];
  delete dict[key];
  set(dict);
  return typeof removed === "string" ? removed : String(removed);
}
async function clearHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  if (!SHORTHAND.test(val)) {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("The unnamed argument must be a variable shorthand.")
    );
  }
  const { get, set } = STParse.mutParse(val, args._scope);
  const dict = (
    /** @type {Record<string, unknown>} */
    get()
  );
  STPALib.STAssert.isObject(
    dict,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an object.")
  );
  for (const key of Object.keys(dict)) {
    delete dict[key];
  }
  set(dict);
  return JSON.stringify(dict);
}

;// ./src/core/cmds/dicts/mut-cmds.js

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum("all", "dictionary");
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum("all", "all");
/* harmony default export */ const mut_cmds = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-assign",
    callback: assignHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to assign into.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The source dicts to assign.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The mutated dict"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-set",
    callback: setHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "key",
        description: "The key to write.",
        typeList: [
          ARGUMENT_TYPE.STRING
        ],
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "value",
        description: "The value to write.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to set the key in.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The mutated dict"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-delete",
    callback: deleteHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "key",
        description: "The key to remove.",
        typeList: [
          ARGUMENT_TYPE.STRING
        ],
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to delete the key from.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The removed value"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-clear",
    callback: clearHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to clear.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The emptied dict"
  }));
});
__webpack_require__.dn(mut_cmds);


/***/ },

/***/ 733
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(153);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum("all", "dictionary");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-every",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .everyHandler */ .mQ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "dict",
        description: "The dict to test every value of.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each value with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether every value passed the closure."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-some",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .someHandler */ .f,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "dict",
        description: "The dict to test the values of.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each value with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether at least one value passed the closure."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-includes",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .includesHandler */ .uQ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "includes",
        description: "The value to search for in the dict.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN
        ],
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to search in.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether the value is in the dict."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-has",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .hasHandler */ .d6,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "key",
        description: "The key to search for in the dict.",
        typeList: [
          ARGUMENT_TYPE.STRING
        ],
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The dict to search in.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether the dict has the key."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-isDict",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .isDictHandler */ .ld,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The value to check.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether the value is a dict."
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 153
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   d6: () => (/* binding */ hasHandler),
/* harmony export */   f: () => (/* binding */ someHandler),
/* harmony export */   ld: () => (/* binding */ isDictHandler),
/* harmony export */   mQ: () => (/* binding */ everyHandler),
/* harmony export */   uQ: () => (/* binding */ includesHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function everyHandler(args, val) {
  STPALib.STAssert.isString(
    args.dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const dict = STParse.varParse(args.dict, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument must be a dictionary.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "value";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "key";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "dict";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = Object.entries(dict);
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(dict);
  }
  let is_every = true;
  for (const [key, value] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof value === "string" ? value : JSON.stringify(value);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = key;
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const value_passed = STParse.toBoolean(result.pipe);
    if (!value_passed) {
      is_every = false;
      break;
    }
  }
  return is_every.toString();
}
async function someHandler(args, val) {
  STPALib.STAssert.isString(
    args.dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const dict = STParse.varParse(args.dict, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument must be a dictionary.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "value";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "key";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "dict";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = Object.entries(dict);
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(dict);
  }
  let is_some = false;
  for (const [key, value] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof value === "string" ? value : JSON.stringify(value);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = key;
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const value_passed = STParse.toBoolean(result.pipe);
    if (value_passed) {
      is_some = true;
      break;
    }
  }
  return is_some.toString();
}
async function includesHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.includes,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'includes' argument can not be a closure.")
  );
  const includes = STParse.parse(args.includes);
  const dict = STParse.varParse(val, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed arg must be a dictionary.")
  );
  return Object.values(dict).includes(includes).toString();
}
async function hasHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.key,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'key' argument can not be a closure.")
  );
  const key = STParse.parse(args.key);
  const dict = STParse.varParse(val, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed arg must be a dictionary.")
  );
  return Object.hasOwn(dict, key).toString();
}
async function isDictHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const parsed_dict = STParse.varParse(val, scope._scope);
  const is_dict = typeof parsed_dict === "object" && parsed_dict !== null && !Array.isArray(parsed_dict);
  return is_dict.toString();
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 531
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(851);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_search_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_search_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum("all", "dictionary");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-find",
    callback: _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .findHandler */ .k,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "dict",
        description: "The dict to find a matching value in.",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "last",
        description: "If set to true, the last matching value is returned instead of the first.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each value with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The first matching value."
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 851
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: () => (/* binding */ findHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function findHandler(args, val) {
  STPALib.STAssert.isString(
    args.dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  let find_last = false;
  if (args.last !== void 0) {
    STPALib.STAssert.isString(
      args.last,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'last' argument can not be a closure.")
    );
    find_last = STParse.toBoolean(args.last);
  }
  const dict = STParse.varParse(args.dict, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument must be a dictionary.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "value";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "key";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "dict";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = find_last ? Object.entries(dict).reverse() : Object.entries(dict);
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(dict);
  }
  for (const [key, value] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof value === "string" ? value : JSON.stringify(value);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = key;
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const value_passed = STParse.toBoolean(result.pipe);
    if (value_passed) {
      return typeof value === "string" ? value : JSON.stringify(value);
    }
  }
  return "";
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 45
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(289);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum("all", "dictionary");
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum("all", "all");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-map",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .mapHandler */ .ND,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "dict",
        description: "The dict to map",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to map with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The mapped list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-reduce",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .reduceHandler */ .HZ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "dict",
        description: "The dict to reduce",
        typeList: [
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandDictProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "initial",
        description: "The initial value of the accumulator",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to reduce with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The reduced value"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-fromEntries",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .fromEntriesHandler */ .jr,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The [key, value] pairs to build the dict from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The new dict"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "dict-groupBy",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .groupByHandler */ .lJ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list of items to group",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to compute the group keys with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The grouped dict"
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 289
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HZ: () => (/* binding */ reduceHandler),
/* harmony export */   ND: () => (/* binding */ mapHandler),
/* harmony export */   jr: () => (/* binding */ fromEntriesHandler),
/* harmony export */   lJ: () => (/* binding */ groupByHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function mapHandler(args, val) {
  STPALib.STAssert.isString(
    args.dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const dict = STParse.varParse(args.dict, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument must be a dictionary.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "value";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "key";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "dict";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = Object.entries(dict);
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(dict);
  }
  let closure_break = false;
  const mapped_list = [];
  for (const [key, value] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof value === "string" ? value : JSON.stringify(value);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = key;
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    const mapped_item = STParse.parse(result.pipe);
    mapped_list.push(mapped_item);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return JSON.stringify(mapped_list);
}
async function reduceHandler(args, val) {
  STPALib.STAssert.isString(
    args.dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const dict = STParse.varParse(args.dict, args._scope);
  STPALib.STAssert.isObject(
    dict,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'dict' argument must be a dictionary.")
  );
  const iter = Object.entries(dict);
  let acc;
  let start_index = 0;
  if (args.initial !== void 0) {
    STPALib.STAssert.isString(
      args.initial,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'initial' argument can not be a closure.")
    );
    acc = STParse.parse(args.initial);
  } else {
    if (iter.length === 0) {
      throw new Error((0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Can not reduce an empty dict without an initial value."));
    }
    acc = iter[0][1];
    start_index = 1;
  }
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "acc";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "value";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "key";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 3) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "dict";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  if (closure.argumentList.length > 3) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[3].name;
    closure.providedArgumentList[3] = ass;
  }
  if (closure.argumentList.length > 3) {
    closure.providedArgumentList[3].value = JSON.stringify(dict);
  }
  let closure_break = false;
  for (let index = start_index; index < iter.length; index++) {
    const [key, value] = iter[index];
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof acc === "string" ? acc : JSON.stringify(acc);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = typeof value === "string" ? value : JSON.stringify(value);
    }
    if (closure.argumentList.length > 2) {
      closure.providedArgumentList[2].value = key;
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    acc = STParse.parse(result.pipe);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return typeof acc === "string" ? acc : JSON.stringify(acc);
}
async function fromEntriesHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const pairs = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    pairs,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  pairs.forEach((entry) => {
    STPALib.STAssert.isArray(
      entry,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Each entry must be a [key, value] pair.")
    );
    if (entry.length !== 2) {
      throw new TypeError(
        (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Each entry must be a [key, value] pair.")
      );
    }
  });
  const dict = Object.fromEntries(pairs);
  return JSON.stringify(dict);
}
async function groupByHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const items = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    items,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(items);
  }
  let closure_break = false;
  const grouped = {};
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = String(i);
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    const group_key = String(STParse.parse(result.pipe));
    if (!Object.hasOwn(grouped, group_key)) {
      grouped[group_key] = [];
    }
    grouped[group_key].push(item);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return JSON.stringify(grouped);
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 695
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _dicts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(933);
/* harmony import */ var _lists_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(309);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_dicts_index_js__WEBPACK_IMPORTED_MODULE_0__, _lists_index_js__WEBPACK_IMPORTED_MODULE_1__]);
([_dicts_index_js__WEBPACK_IMPORTED_MODULE_0__, _lists_index_js__WEBPACK_IMPORTED_MODULE_1__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  (0,_dicts_index_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)();
  (0,_lists_index_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)();
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 260
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(540);
/* harmony import */ var _utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(827);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];


const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandNamedArgument,
  SlashCommandArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-entries",
    callback: _enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .entriesHandler */ .D7,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get entries from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: (0,_utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__/* .simpleHelp */ .Q)([
      "Enumerates a list as a JSON array of <code>[index, value]</code> pairs.",
      "The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array."
    ]),
    returns: "A tuple of a list's indices and values"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-keys",
    callback: _enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .keysHandler */ .F7,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get keys from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: (0,_utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__/* .simpleHelp */ .Q)([
      "Enumerates a list as a JSON array of its indices.",
      "The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array."
    ]),
    returns: "A list of a list's indices"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-values",
    callback: _enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .valuesHandler */ .pe,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get values from",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: (0,_utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__/* .simpleHelp */ .Q)([
      "Enumerates a list as a JSON array of its values.",
      "The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array."
    ]),
    returns: "A list of a list's values"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-forEach",
    callback: _enum_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .forEachHandler */ .rs,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to iterate over",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to execute for each item",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: (0,_utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__/* .complexHelp */ .q)(
      [
        [
          "Executes a closure for each item in a list.",
          "The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array."
        ],
        [
          "The closure receives the current item, its index and the full list, in that order.",
          "Inside the closure, they are available as !%{{var::item}}/%, !%{{var::index}}/% and !%{{var::list}}/%;",
          "the names can be changed via the closure's own argument list (!%{: it= i= :}/%)."
        ],
        "The closure's return value is ignored. Use !%/break/% to stop the iteration early."
      ],
      [
        [
          `
/list-forEach list=["a","b","c"] {:
    /echo {{var::index}}: {{var::item}} |
    /echo {{var::list}} |
:}|
                    `.trim(),
          "Echos the current item and it's index along with the list the command is iterating over."
        ],
        [
          `
/let num_list [1,2,3] |
/let new_list [] |

/list-forEach list=@num_list {:
    /list-push @new_list {{var::item}} |
:}|

/echo {{var::new_list}} |
                    `.trim(),
          'Pushes each value from "num_list" to "new_list", then echos the new list.'
        ]
      ]
    ),
    returns: "void"
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 540
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   D7: () => (/* binding */ entriesHandler),
/* harmony export */   F7: () => (/* binding */ keysHandler),
/* harmony export */   pe: () => (/* binding */ valuesHandler),
/* harmony export */   rs: () => (/* binding */ forEachHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function entriesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(parsed_list.entries().toArray());
}
async function keysHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(parsed_list.keys().toArray());
}
async function valuesHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  STPALib.STAssert.isArray(
    parsed_list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(parsed_list.values().toArray());
}
async function forEachHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) break;
  }
  return args._scope.pipe;
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 314
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _filter_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(273);
/* harmony import */ var _utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(827);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_filter_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_filter_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];


const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandNamedArgument,
  SlashCommandArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-filter",
    callback: _filter_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .filterHandler */ .T,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to filter",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to filter with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: (0,_utils_help_strings_js__WEBPACK_IMPORTED_MODULE_1__/* .complexHelp */ .q)(
      [
        [
          "Filters a list down to the items for which a closure returns a truthy value.",
          "The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array."
        ],
        [
          "The closure receives the current item, its index and the full list, in that order.",
          "Inside the closure, they are available as !%{{var::item}}/%, !%{{var::index}}/% and !%{{var::list}}/%;",
          "the names can be changed via the closure's own argument list (!%{: it= i= :}/%)."
        ],
        "The closure's return value is interpreted as a boolean: items for which it returns a truthy value (!%true%/, !%on%/) are kept, the rest are removed.",
        "Use !%/break/% inside the closure to stop the filtering early; the previous pipe value is returned instead of the filtered list."
      ],
      [
        [
          `
/list-filter list=["apple","banana","cherry"] {:
    /list-includes ["apple","cherry"] includes={{var::item}}
:}
                    `.trim(),
          'Keeps only the items that are also present in the "apple"/"cherry" list.'
        ]
      ]
    ),
    returns: "The filtered list"
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 273
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   T: () => (/* binding */ filterHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function filterHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let closure_break = false;
  const filtered_list = [];
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    const keep_item = STParse.toBoolean(result.pipe);
    if (keep_item) {
      filtered_list.push(item);
    }
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return JSON.stringify(filtered_list);
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 309
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(260);
/* harmony import */ var _filter_cmds_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _mut_cmds_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(36);
/* harmony import */ var _predi_cmds_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(133);
/* harmony import */ var _search_cmds_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(859);
/* harmony import */ var _trans_cmds_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(725);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__, _filter_cmds_js__WEBPACK_IMPORTED_MODULE_1__, _predi_cmds_js__WEBPACK_IMPORTED_MODULE_3__, _search_cmds_js__WEBPACK_IMPORTED_MODULE_4__, _trans_cmds_js__WEBPACK_IMPORTED_MODULE_5__]);
([_enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__, _filter_cmds_js__WEBPACK_IMPORTED_MODULE_1__, _predi_cmds_js__WEBPACK_IMPORTED_MODULE_3__, _search_cmds_js__WEBPACK_IMPORTED_MODULE_4__, _trans_cmds_js__WEBPACK_IMPORTED_MODULE_5__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  (0,_enum_cmds_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)();
  (0,_filter_cmds_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)();
  (0,_mut_cmds_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)();
  (0,_predi_cmds_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)();
  (0,_search_cmds_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)();
  (0,_trans_cmds_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)();
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 36
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ mut_cmds)
});

// EXTERNAL MODULE: ./src/utils/logging.js
var logging = __webpack_require__(974);
;// ./src/core/cmds/lists/mut-handlers.js

const { STParse } = STPALib;
async function pushHandler(args, vals) {
  if (Array.isArray(vals)) {
    STPALib.STAssert.isStringArray(
      vals,
      (0,logging/* extTagger */.Ob)("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("Expected at least 2 unnamed arguments.")
    );
  }
  let get_length;
  if (typeof args.getLength !== "undefined") {
    STPALib.STAssert.isString(
      args.getLength,
      (0,logging/* extTagger */.Ob)("The 'getLength' argument can not be a closure.")
    );
    get_length = STParse.toBoolean(args.getLength);
  } else {
    get_length = false;
  }
  const { get, set } = STParse.mutParse(
    /** @type {string} */
    vals.shift(),
    args._scope
  );
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The first unnamed argument must be an array.")
  );
  const sources = vals.map((item) => {
    return STParse.varParse(item, args._scope);
  });
  const new_length = list.push(...sources);
  set(list);
  return get_length === true ? String(new_length) : JSON.stringify(list);
}
async function popHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  let pop_n;
  if (typeof args.n !== "undefined") {
    STPALib.STAssert.isString(
      args.n,
      (0,logging/* extTagger */.Ob)("The 'n' argument can not be a closure.")
    );
    pop_n = STParse.toNumber(args.n);
  } else {
    pop_n = 1;
  }
  const { get, set } = STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an array.")
  );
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
      (0,logging/* extTagger */.Ob)("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      (0,logging/* extTagger */.Ob)("Expected at least 2 unnamed arguments.")
    );
  }
  let get_length;
  if (typeof args.getLength !== "undefined") {
    STPALib.STAssert.isString(
      args.getLength,
      (0,logging/* extTagger */.Ob)("The 'getLength' argument can not be a closure.")
    );
    get_length = STParse.toBoolean(args.getLength);
  } else {
    get_length = false;
  }
  const { get, set } = STParse.mutParse(
    /** @type {string} */
    vals.shift(),
    args._scope
  );
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The first unnamed argument must be an array.")
  );
  const sources = vals.map((item) => {
    return STParse.varParse(item, args._scope);
  });
  const new_length = list.unshift(...sources);
  set(list);
  return get_length === true ? String(new_length) : JSON.stringify(list);
}
async function shiftHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  let shift_n;
  if (typeof args.n !== "undefined") {
    STPALib.STAssert.isString(
      args.n,
      (0,logging/* extTagger */.Ob)("The 'n' argument can not be a closure.")
    );
    shift_n = STParse.toNumber(args.n);
  } else {
    shift_n = 1;
  }
  const { get, set } = STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an array.")
  );
  if (shift_n > 1) {
    if (shift_n > list.length) {
      shift_n = list.length;
    }
    const shifted = [];
    for (let i = 0; i < shift_n; i++) {
      shifted.push(list.shift());
    }
    set(list);
    return JSON.stringify(shifted);
  } else {
    const popped = list.shift();
    set(list);
    return typeof popped === "string" ? popped : String(popped);
  }
}
async function spliceHandler(args, val) {
  const is_arr = Array.isArray(val);
  if (is_arr) {
    STPALib.STAssert.isStringArray(
      val,
      (0,logging/* extTagger */.Ob)("None of the unnamed args can be closures.")
    );
  } else {
    STPALib.STAssert.isString(
      val,
      (0,logging/* extTagger */.Ob)("The value can not be a closure.")
    );
  }
  STPALib.STAssert.isString(
    args.start,
    (0,logging/* extTagger */.Ob)("The 'start' argument can not be a closure.")
  );
  let delete_count;
  if (args.del === void 0) {
    delete_count = 0;
  } else {
    STPALib.STAssert.isString(
      args.del,
      (0,logging/* extTagger */.Ob)("The 'del' argument can not be a closure.")
    );
    delete_count = STParse.toInteger(args.del);
  }
  let get_del;
  if (args.getDel === void 0) {
    get_del = true;
  } else {
    STPALib.STAssert.isString(
      args.getDel,
      (0,logging/* extTagger */.Ob)("The 'getDel' argument can not be a closure.")
    );
    get_del = STParse.toBoolean(args.getDel);
  }
  const start = STParse.toInteger(args.start);
  let mutable;
  if (is_arr) {
    mutable = STParse.mutParse(
      /** @type {string} */
      val.shift(),
      args._scope
    );
  } else {
    mutable = STParse.mutParse(val, args._scope);
  }
  const list = mutable.get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The first unnamed argument must be an array.")
  );
  const sources = [];
  if (is_arr) {
    val.forEach((item) => {
      sources.push(STParse.varParse(item, args._scope));
    });
  }
  const removed = list.splice(start, delete_count, ...sources);
  mutable.set(list);
  return get_del ? JSON.stringify(removed) : JSON.stringify(list);
}
async function copyWithinHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.target,
    (0,logging/* extTagger */.Ob)("The 'target' argument can not be a closure.")
  );
  let start;
  if (typeof args.start !== "undefined") {
    STPALib.STAssert.isString(
      args.start,
      (0,logging/* extTagger */.Ob)("The 'start' argument can not be a closure.")
    );
    start = STParse.toInteger(args.start);
  } else {
    throw new Error("The 'start' argument is required.");
  }
  let end;
  if (typeof args.end !== "undefined") {
    STPALib.STAssert.isString(
      args.end,
      (0,logging/* extTagger */.Ob)("The 'end' argument can not be a closure.")
    );
    end = STParse.toInteger(args.end);
  }
  const target = STParse.toInteger(args.target);
  const { get, set } = STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an array.")
  );
  list.copyWithin(target, start, end);
  set(list);
  return JSON.stringify(list);
}
async function fillHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.value,
    (0,logging/* extTagger */.Ob)("The 'value' argument can not be a closure.")
  );
  let start;
  if (typeof args.start !== "undefined") {
    STPALib.STAssert.isString(
      args.start,
      (0,logging/* extTagger */.Ob)("The 'start' argument can not be a closure.")
    );
    start = STParse.toInteger(args.start);
  }
  let end;
  if (typeof args.end !== "undefined") {
    STPALib.STAssert.isString(
      args.end,
      (0,logging/* extTagger */.Ob)("The 'end' argument can not be a closure.")
    );
    end = STParse.toInteger(args.end);
  }
  const value = STParse.varParse(args.value, args._scope);
  const { get, set } = STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an array.")
  );
  list.fill(value, start, end);
  set(list);
  return JSON.stringify(list);
}
async function reverseHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,logging/* extTagger */.Ob)("The value can not be a closure.")
  );
  const { get, set } = STParse.mutParse(val, args._scope);
  const list = get();
  STPALib.STAssert.isArray(
    list,
    (0,logging/* extTagger */.Ob)("The unnamed argument must be an array.")
  );
  list.reverse();
  set(list);
  return JSON.stringify(list);
}

;// ./src/core/cmds/lists/mut-cmds.js

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const numProv = EnumProviders.typeEnum("number");
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum("all", "all");
/* harmony default export */ const mut_cmds = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-push",
    callback: pushHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "getLength",
        description: "If set to true, the new length of the list is returned instead of the list.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to push to.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The values to push.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The list's new length or the new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-pop",
    callback: popHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "n",
        description: "The number of values to pop.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to pop from.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The popped value(s)"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-unshift",
    callback: unshiftHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "getLength",
        description: "If set to true, the new length of the list is returned instead of the list.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to un-shift from.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The values to un-shift.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The list's new length or the new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-shift",
    callback: shiftHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "n",
        description: "The number of values to shift.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to shift from.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The shifted value(s)"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-splice",
    callback: spliceHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "start",
        description: "The index to start splicing at.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "del",
        description: "The number of values to remove.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "getDel",
        description: "If set to true, the removed values are returned instead of the list.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to splice.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The values to replace with.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The removed value(s) or the mutated list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-copyWithin",
    callback: copyWithinHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "target",
        description: "The index to copy to.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "start",
        description: "The index to start copying from.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "end",
        description: "The index to end copying at.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to copy within.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-fill",
    callback: fillHandler,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "value",
        description: "The value to fill with.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "start",
        description: "The index to start filling at.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "end",
        description: "The index to end filling at.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to fill.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The filled list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-reverse",
    callback: reverseHandler,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to reverse.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    helpString: "",
    returns: "The reversed list"
  }));
});
__webpack_require__.dn(mut_cmds);


/***/ },

/***/ 133
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(225);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-includes",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .includesHandler */ .uQ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "includes",
        description: "The item to search for in the list.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN
        ],
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to search in.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether the item is in the list."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-isList",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .isArrayHandler */ .gA,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The value to check.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether the value is a list."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-every",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .everyHandler */ .mQ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to test every item of.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each item with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether every item passed the closure."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-some",
    callback: _predi_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .someHandler */ .f,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to test the items of.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each item with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "Whether at least one item passed the closure."
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 225
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   f: () => (/* binding */ someHandler),
/* harmony export */   gA: () => (/* binding */ isArrayHandler),
/* harmony export */   mQ: () => (/* binding */ everyHandler),
/* harmony export */   uQ: () => (/* binding */ includesHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function includesHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.includes,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'includes' argument can not be a closure.")
  );
  const includes = STParse.parse(args.includes);
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed arg must be an array.")
  );
  return list.includes(includes).toString();
}
async function isArrayHandler(scope, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const parsed_list = STParse.varParse(val, scope._scope);
  return Array.isArray(parsed_list).toString();
}
async function everyHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let is_every = true;
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const item_passed = STParse.toBoolean(result.pipe);
    if (!item_passed) {
      is_every = false;
      break;
    }
  }
  return is_every.toString();
}
async function someHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let is_some = false;
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const item_passed = STParse.toBoolean(result.pipe);
    if (item_passed) {
      is_some = true;
      break;
    }
  }
  return is_some.toString();
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 859
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(75);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_search_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_search_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandArgument,
  SlashCommandNamedArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const numProv = EnumProviders.typeEnum("number");
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-at",
    callback: _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .atHandler */ .my,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "index",
        description: "The index of the item to get.",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to get the item from.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The item at the given index."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-indexOf",
    callback: _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .indexOfHandler */ .ki,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "search",
        description: "The item to search for.",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN
        ],
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "last",
        description: "If set to true, the last occurrence of the an item's index is returned.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to search in.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The index of the item."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-find",
    callback: _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .findHandler */ .kc,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to find a matching item in.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "last",
        description: "If set to true, the last matching item is returned instead of the first.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each item with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The first matching item."
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-findIndex",
    callback: _search_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .findIndexHandler */ .Y0,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to find a matching item in.",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "last",
        description: "If set to true, the index of the last matching item is returned instead of the first.",
        typeList: [
          ARGUMENT_TYPE.BOOLEAN
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to test each item with.",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The index of the first matching item."
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 75
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Y0: () => (/* binding */ findIndexHandler),
/* harmony export */   kc: () => (/* binding */ findHandler),
/* harmony export */   ki: () => (/* binding */ indexOfHandler),
/* harmony export */   my: () => (/* binding */ atHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function atHandler(args, val) {
  STPALib.STAssert.isString(
    args.index,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'index' argument can not be a closure.")
  );
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const index = STParse.toInteger(args.index);
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  if (index >= list.length) {
    throw new Error((0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Index is out of bounds."));
  }
  const item = list.at(index);
  return typeof item === "string" ? item : JSON.stringify(item);
}
async function indexOfHandler(args, val) {
  STPALib.STAssert.isString(
    args.search,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'search' argument can not be a closure.")
  );
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  let find_last = false;
  if (args.last !== void 0) {
    STPALib.STAssert.isString(
      args.last,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'last' argument can not be a closure.")
    );
    find_last = STParse.toBoolean(args.last);
  }
  const search = STParse.parse(args.search);
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  const index = find_last ? list.lastIndexOf(search) : list.indexOf(search);
  return index.toString();
}
async function findHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  let find_last = false;
  if (args.last !== void 0) {
    STPALib.STAssert.isString(
      args.last,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'last' argument can not be a closure.")
    );
    find_last = STParse.toBoolean(args.last);
  }
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = find_last ? Array.from(list.entries()).reverse() : list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const item_passed = STParse.toBoolean(result.pipe);
    if (item_passed) {
      return typeof item === "string" ? item : JSON.stringify(item);
    }
  }
  return "";
}
async function findIndexHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  let find_last = false;
  if (args.last !== void 0) {
    STPALib.STAssert.isString(
      args.last,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'last' argument can not be a closure.")
    );
    find_last = STParse.toBoolean(args.last);
  }
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = find_last ? Array.from(list.entries()).reverse() : list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let found_index = -1;
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted || result.isBreak) return args._scope.pipe;
    const item_passed = STParse.toBoolean(result.pipe);
    if (item_passed) {
      found_index = index;
      break;
    }
  }
  return found_index.toString();
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 725
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(81);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

const {
  SlashCommand,
  SlashCommandParser,
  SlashCommandNamedArgument,
  SlashCommandArgument,
  ARGUMENT_TYPE
} = SillyTavern.getContext();
const { EnumProviders } = STPALib;
const numProv = EnumProviders.typeEnum("number");
const shorthandListProv = EnumProviders.shorthandAndTypeEnum("all", "list");
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum("all", "all");
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-map",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .mapHandler */ .ND,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to map",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to map with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The mapped list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-flat",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .flatHandler */ .eB,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "depth",
        description: "The maximum depth to flatten to",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to flatten",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The flattened list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-flatMap",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .flatMapHandler */ .Ux,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to map and flatten",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to map and flatten with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The flattened mapped list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-reduce",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .reduceHandler */ .HZ,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to reduce",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "initial",
        description: "The initial value of the accumulator",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to reduce with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The reduced value"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-reduceRight",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .reduceRightHandler */ .T7,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "list",
        description: "The list to reduce from the right",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "initial",
        description: "The initial value of the accumulator",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The closure to reduce with",
        typeList: [
          ARGUMENT_TYPE.CLOSURE
        ],
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The reduced value"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-join",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .joinHandler */ .t$,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "separator",
        description: "The string to separate the elements with",
        typeList: [
          ARGUMENT_TYPE.STRING
        ]
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to join",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The joined string"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-slice",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .sliceHandler */ .$O,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "start",
        description: "The index to start slicing at",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "end",
        description: "The index to end slicing at",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to slice",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The sliced list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-toReversed",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .toReversedHandler */ .Yk,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to reverse",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The reversed list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-toSpliced",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .toSplicedHandler */ .Uj,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "start",
        description: "The index to start splicing at",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "del",
        description: "The number of values to remove",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to splice",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The values to insert",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-with",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .withHandler */ .jg,
    namedArgumentList: [
      SlashCommandNamedArgument.fromProps({
        name: "index",
        description: "The index of the element to replace",
        typeList: [
          ARGUMENT_TYPE.NUMBER
        ],
        enumProvider: numProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandNamedArgument.fromProps({
        name: "value",
        description: "The value to replace the element with",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to replace the element in",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      })
    ],
    splitUnnamedArgument: false,
    helpString: "",
    returns: "The new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-of",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .ofHandler */ .iU,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The values to collect into the list",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        isRequired: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The new list"
  }));
  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "list-concat",
    callback: _trans_handlers_js__WEBPACK_IMPORTED_MODULE_0__/* .concatHandler */ .dT,
    unnamedArgumentList: [
      SlashCommandArgument.fromProps({
        description: "The list to concatenate to",
        typeList: [
          ARGUMENT_TYPE.LIST,
          "variable shorthand"
        ],
        enumProvider: shorthandListProv,
        forceEnum: true,
        isRequired: true
      }),
      SlashCommandArgument.fromProps({
        description: "The values to concatenate",
        typeList: [
          ARGUMENT_TYPE.STRING,
          ARGUMENT_TYPE.NUMBER,
          ARGUMENT_TYPE.BOOLEAN,
          ARGUMENT_TYPE.LIST,
          ARGUMENT_TYPE.DICTIONARY,
          "variable shorthand"
        ],
        enumProvider: shorthandAllProv,
        forceEnum: true,
        acceptsMultiple: true
      })
    ],
    splitUnnamedArgument: true,
    helpString: "",
    returns: "The new list"
  }));
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 81
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $O: () => (/* binding */ sliceHandler),
/* harmony export */   HZ: () => (/* binding */ reduceHandler),
/* harmony export */   ND: () => (/* binding */ mapHandler),
/* harmony export */   T7: () => (/* binding */ reduceRightHandler),
/* harmony export */   Uj: () => (/* binding */ toSplicedHandler),
/* harmony export */   Ux: () => (/* binding */ flatMapHandler),
/* harmony export */   Yk: () => (/* binding */ toReversedHandler),
/* harmony export */   dT: () => (/* binding */ concatHandler),
/* harmony export */   eB: () => (/* binding */ flatHandler),
/* harmony export */   iU: () => (/* binding */ ofHandler),
/* harmony export */   jg: () => (/* binding */ withHandler),
/* harmony export */   t$: () => (/* binding */ joinHandler)
/* harmony export */ });
/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(974);

const { STParse } = STPALib;
const {
  SlashCommandNamedArgumentAssignment,
  SlashCommandBreakController
} = await getUnstableContext.category("$SlashCommand/Closures");
async function mapHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let closure_break = false;
  const mapped_list = [];
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    const mapped_item = STParse.parse(result.pipe);
    mapped_list.push(mapped_item);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return JSON.stringify(mapped_list);
}
async function flatHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  let depth = 1;
  if (args.depth !== void 0) {
    STPALib.STAssert.isString(
      args.depth,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'depth' argument can not be a closure.")
    );
    depth = STParse.toInteger(args.depth);
  }
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(list.flat(depth));
}
async function flatMapHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  const iter = list.entries();
  if (closure.argumentList.length > 2) {
    closure.providedArgumentList[2].value = JSON.stringify(list);
  }
  let closure_break = false;
  const flattened_list = [];
  for (const [index, item] of iter) {
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    const mapped_item = STParse.parse(result.pipe);
    if (Array.isArray(mapped_item)) {
      flattened_list.push(...mapped_item);
    } else {
      flattened_list.push(mapped_item);
    }
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return JSON.stringify(flattened_list);
}
async function reduceHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  let acc;
  let start_index = 0;
  if (args.initial !== void 0) {
    STPALib.STAssert.isString(
      args.initial,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'initial' argument can not be a closure.")
    );
    acc = STParse.parse(args.initial);
  } else {
    if (list.length === 0) {
      throw new Error((0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Can not reduce an empty list without an initial value."));
    }
    acc = list[0];
    start_index = 1;
  }
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "acc";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 3) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  if (closure.argumentList.length > 3) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[3].name;
    closure.providedArgumentList[3] = ass;
  }
  if (closure.argumentList.length > 3) {
    closure.providedArgumentList[3].value = JSON.stringify(list);
  }
  let closure_break = false;
  for (let index = start_index; index < list.length; index++) {
    const item = list[index];
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof acc === "string" ? acc : JSON.stringify(acc);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 2) {
      closure.providedArgumentList[2].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    acc = STParse.parse(result.pipe);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return typeof acc === "string" ? acc : JSON.stringify(acc);
}
async function reduceRightHandler(args, val) {
  STPALib.STAssert.isString(
    args.list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument can not be a closure.")
  );
  STPALib.STAssert.isClosure(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The unnamed argument must be a closure.")
  );
  const list = STParse.varParse(args.list, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'list' argument must be an array.")
  );
  let acc;
  let end_index;
  if (args.initial !== void 0) {
    STPALib.STAssert.isString(
      args.initial,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'initial' argument can not be a closure.")
    );
    acc = STParse.parse(args.initial);
    end_index = list.length - 1;
  } else {
    if (list.length === 0) {
      throw new Error((0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Can not reduce an empty list without an initial value."));
    }
    acc = list[list.length - 1];
    end_index = list.length - 2;
  }
  const closure = val;
  if (closure.argumentList.length === 0) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "acc";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 1) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "item";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 2) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "index";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length === 3) {
    const arg = new SlashCommandNamedArgumentAssignment();
    arg.name = "list";
    closure.argumentList.push(arg);
  }
  if (closure.argumentList.length > 0) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[0].name;
    closure.providedArgumentList[0] = ass;
  }
  if (closure.argumentList.length > 1) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[1].name;
    closure.providedArgumentList[1] = ass;
  }
  if (closure.argumentList.length > 2) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[2].name;
    closure.providedArgumentList[2] = ass;
  }
  if (closure.argumentList.length > 3) {
    const ass = new SlashCommandNamedArgumentAssignment();
    ass.name = closure.argumentList[3].name;
    closure.providedArgumentList[3] = ass;
  }
  if (closure.argumentList.length > 3) {
    closure.providedArgumentList[3].value = JSON.stringify(list);
  }
  let closure_break = false;
  for (let index = end_index; index >= 0; index--) {
    const item = list[index];
    if (closure.argumentList.length > 0) {
      closure.providedArgumentList[0].value = typeof acc === "string" ? acc : JSON.stringify(acc);
    }
    if (closure.argumentList.length > 1) {
      closure.providedArgumentList[1].value = typeof item === "string" ? item : JSON.stringify(item);
    }
    if (closure.argumentList.length > 2) {
      closure.providedArgumentList[2].value = index.toString();
    }
    closure.breakController = new SlashCommandBreakController();
    const result = await closure.execute();
    if (result.isAborted) break;
    if (result.isBreak) {
      closure_break = true;
      break;
    }
    acc = STParse.parse(result.pipe);
  }
  if (closure_break) {
    return args._scope.pipe;
  }
  return typeof acc === "string" ? acc : JSON.stringify(acc);
}
async function joinHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  let separator = ",";
  if (typeof args.separator !== "undefined") {
    STPALib.STAssert.isString(
      args.separator,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'separator' argument can not be a closure.")
    );
    separator = args.separator;
  }
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return list.join(separator);
}
async function sliceHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  let start;
  if (typeof args.start !== "undefined") {
    STPALib.STAssert.isString(
      args.start,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'start' argument can not be a closure.")
    );
    start = STParse.toInteger(args.start);
  }
  let end;
  if (typeof args.end !== "undefined") {
    STPALib.STAssert.isString(
      args.end,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'end' argument can not be a closure.")
    );
    end = STParse.toInteger(args.end);
  }
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(list.slice(start, end));
}
async function toReversedHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(list.toReversed());
}
async function toSplicedHandler(args, val) {
  const is_arr = Array.isArray(val);
  if (is_arr) {
    STPALib.STAssert.isStringArray(
      val,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("None of the unnamed args can be closures.")
    );
  } else {
    STPALib.STAssert.isString(
      val,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
    );
  }
  STPALib.STAssert.isString(
    args.start,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'start' argument can not be a closure.")
  );
  let delete_count;
  if (args.del === void 0) {
    delete_count = 0;
  } else {
    STPALib.STAssert.isString(
      args.del,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'del' argument can not be a closure.")
    );
    delete_count = STParse.toInteger(args.del);
  }
  const start = STParse.toInteger(args.start);
  let list;
  if (is_arr) {
    list = STParse.varParse(
      /** @type {string} */
      val.shift(),
      args._scope
    );
  } else {
    list = STParse.varParse(val, args._scope);
  }
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The first unnamed argument must be an array.")
  );
  const sources = [];
  if (is_arr) {
    val.forEach((item) => {
      sources.push(STParse.varParse(item, args._scope));
    });
  }
  return JSON.stringify(list.toSpliced(start, delete_count, ...sources));
}
async function withHandler(args, val) {
  STPALib.STAssert.isString(
    val,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.index,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'index' argument can not be a closure.")
  );
  STPALib.STAssert.isString(
    args.value,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The 'value' argument can not be a closure.")
  );
  const index = STParse.toInteger(args.index);
  const value = STParse.varParse(args.value, args._scope);
  const list = STParse.varParse(val, args._scope);
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value must be an array.")
  );
  return JSON.stringify(list.with(index, value));
}
async function ofHandler(args, vals) {
  if (Array.isArray(vals)) {
    STPALib.STAssert.isStringArray(
      vals,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("None of the unnamed args can be closures.")
    );
  } else {
    throw new TypeError(
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("Expected at least 1 unnamed argument.")
    );
  }
  const sources = vals.map((item) => {
    return STParse.varParse(item, args._scope);
  });
  return JSON.stringify(sources);
}
async function concatHandler(args, val) {
  const is_arr = Array.isArray(val);
  if (is_arr) {
    STPALib.STAssert.isStringArray(
      val,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("None of the unnamed args can be closures.")
    );
  } else {
    STPALib.STAssert.isString(
      val,
      (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The value can not be a closure.")
    );
  }
  let list;
  if (is_arr) {
    list = STParse.varParse(
      /** @type {string} */
      val.shift(),
      args._scope
    );
  } else {
    list = STParse.varParse(val, args._scope);
  }
  STPALib.STAssert.isArray(
    list,
    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__/* .extTagger */ .Ob)("The first unnamed argument must be an array.")
  );
  const sources = [];
  if (is_arr) {
    val.forEach((item) => {
      sources.push(STParse.varParse(item, args._scope));
    });
  }
  return JSON.stringify(list.concat(...sources));
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ 337
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _cmds_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(695);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_cmds_index_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_cmds_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {
  (0,_cmds_index_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)();
});
__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 236
(__webpack_module__, __unused_webpack___webpack_exports__, __webpack_require__) {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony import */ var _core_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(337);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_core_index_js__WEBPACK_IMPORTED_MODULE_0__]);
var __webpack_async_dependencies_result__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
_core_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_async_dependencies_result__[0];

(0,_core_index_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)();

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ },

/***/ 827
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Q: () => (/* binding */ simpleHelp),
/* harmony export */   q: () => (/* binding */ complexHelp)
/* harmony export */ });
function simpleHelp(str) {
  let help_string = "<p>";
  if (Array.isArray(str)) {
    help_string += str.join("\n").replaceAll(/!%/g, "<code>").replaceAll(/\/%/g, "</code>");
  } else {
    help_string += str.replaceAll(/!%/g, "<code>").replaceAll(/\/%/g, "</code>");
  }
  help_string += "</p>";
  return help_string;
}
function complexHelp(description, examples) {
  let help_desc = "<div>";
  for (const text of description) {
    if (Array.isArray(text)) {
      help_desc += /* html */
      `<p>${text.join("\n")}</p>`.replaceAll(/!%/g, "<code>").replaceAll(/\/%/g, "</code>");
    } else {
      help_desc += /* html */
      `<p>${text}</p>`.replaceAll(/!%/g, "<code>").replaceAll(/\/%/g, "</code>");
    }
  }
  help_desc += "</div>";
  let help_ex = "<div><strong>Example:</strong><ul>";
  for (const texts of examples) {
    const script_sec = (
      /* html */
      `<pre><code class="language-stscript">${texts[0]}</code></pre>`
    );
    const desc_sec = (
      /* html */
      `<span>${texts[1]}</span>`.replaceAll(/!%/g, "<code>").replaceAll(/\/%/g, "</code>")
    );
    help_ex += /* html */
    `<li>${script_sec}${desc_sec}</li>`;
  }
  help_ex += "</ul></div>";
  return help_desc + help_ex;
}


/***/ },

/***/ 974
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ob: () => (/* binding */ extTagger)
/* harmony export */ });
/* unused harmony exports extLogger, extNotify */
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


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/async module */
/******/ 	(() => {
/******/ 		const webpackQueues = Symbol("webpack queues");
/******/ 		const webpackExports = Symbol("webpack exports");
/******/ 		const webpackError = Symbol("webpack error");
/******/ 		
/******/ 		const resolveQueue = (queue) => {
/******/ 			if(queue?.d < 1) {
/******/ 				queue.d = 1;
/******/ 				queue.forEach((fn) => (fn.r--));
/******/ 				queue.forEach((fn) => (fn.r-- ? fn.r++ : fn()));
/******/ 			}
/******/ 		}
/******/ 		const wrapDeps = (deps) => (deps.map((dep) => {
/******/ 			if(dep && typeof dep === "object") {
/******/ 		
/******/ 				if(dep[webpackQueues]) return dep;
/******/ 				if(dep.then) {
/******/ 					const queue = [];
/******/ 					queue.d = 0;
/******/ 					dep.then((r) => {
/******/ 						obj[webpackExports] = r;
/******/ 						resolveQueue(queue);
/******/ 					}, (e) => {
/******/ 						obj[webpackError] = e;
/******/ 						resolveQueue(queue);
/******/ 					});
/******/ 					const obj = {};
/******/ 		
/******/ 					obj[webpackQueues] = (fn) => (fn(queue));
/******/ 					return obj;
/******/ 				}
/******/ 			}
/******/ 			return { [webpackQueues]: x => {}, [webpackExports]: dep };
/******/ 		}));
/******/ 		__webpack_require__.a = (module, body, hasAwait) => {
/******/ 			let queue;
/******/ 			hasAwait && ((queue = []).d = -1);
/******/ 			const depQueues = new Set();
/******/ 			const exports = module.exports;
/******/ 			let currentDeps;
/******/ 			let outerResolve;
/******/ 			let reject;
/******/ 			const promise = new Promise((resolve, rej) => {
/******/ 				reject = rej;
/******/ 				outerResolve = resolve;
/******/ 			});
/******/ 			promise[webpackExports] = exports;
/******/ 			promise[webpackQueues] = (fn) => (queue && fn(queue), depQueues.forEach(fn), promise["catch"](x => {}));
/******/ 			module.exports = promise;
/******/ 			const handle = (deps) => {
/******/ 				currentDeps = wrapDeps(deps);
/******/ 				let fn;
/******/ 				const getResult = () => (currentDeps.map((d) => {
/******/ 		
/******/ 					if(d[webpackError]) throw d[webpackError];
/******/ 					return d[webpackExports];
/******/ 				}))
/******/ 				const promise = new Promise((resolve) => {
/******/ 					fn = () => (resolve(getResult));
/******/ 					fn.r = 0;
/******/ 					const fnQueue = (q) => (q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn))));
/******/ 					currentDeps.forEach((dep) => (dep[webpackQueues](fnQueue)));
/******/ 				});
/******/ 				return fn.r ? promise : getResult();
/******/ 			}
/******/ 			const done = (err) => ((err ? reject(promise[webpackError] = err) : outerResolve(exports)), resolveQueue(queue))
/******/ 		
/******/ 			body(handle, done);
/******/ 			queue?.d < 0 && (queue.d = 0);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		if(Array.isArray(definition)) {
/******/ 			var i = 0;
/******/ 			while(i < definition.length) {
/******/ 				var key = definition[i++];
/******/ 				var binding = definition[i++];
/******/ 				var descriptor = binding ? { enumerable: true, get: binding } : { enumerable: true, value: definition[i++] };
/******/ 				if(!__webpack_require__.o(exports, key)) Object.defineProperty(exports, key, descriptor);
/******/ 			}
/******/ 		} else {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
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
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module used 'module' so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__(236);
/******/ 	
/******/ })()
;