/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/core/cmds/index.js"
/*!********************************!*\
  !*** ./src/core/cmds/index.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _lists_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lists/index.js */ \"./src/core/cmds/lists/index.js\");\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {\n  (0,_lists_index_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/core/cmds/index.js?\n}");

/***/ },

/***/ "./src/core/cmds/lists/index.js"
/*!**************************************!*\
  !*** ./src/core/cmds/lists/index.js ***!
  \**************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _iter_cmds_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./iter-cmds.js */ \"./src/core/cmds/lists/iter-cmds.js\");\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {\n  (0,_iter_cmds_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/core/cmds/lists/index.js?\n}");

/***/ },

/***/ "./src/core/cmds/lists/iter-cmds.js"
/*!******************************************!*\
  !*** ./src/core/cmds/lists/iter-cmds.js ***!
  \******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _iter_handlers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./iter-handlers.js */ \"./src/core/cmds/lists/iter-handlers.js\");\n\nconst {\n  SlashCommand,\n  SlashCommandParser,\n  SlashCommandNamedArgument,\n  SlashCommandArgument,\n  ARGUMENT_TYPE\n} = SillyTavern.getContext();\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {\n  SlashCommandParser.addCommandObject(SlashCommand.fromProps({\n    name: \"list-entries\",\n    callback: _iter_handlers_js__WEBPACK_IMPORTED_MODULE_0__.entriesHandler,\n    unnamedArgumentList: [\n      SlashCommandArgument.fromProps({\n        description: \"The list to get entries from\",\n        typeList: [\n          ARGUMENT_TYPE.LIST,\n          \"variable shorthand\"\n        ],\n        isRequired: true\n      })\n    ],\n    splitUnnamedArgument: false,\n    helpString: \"\",\n    returns: \"A tuple of a list's indices and values\"\n  }));\n  SlashCommandParser.addCommandObject(SlashCommand.fromProps({\n    name: \"list-keys\",\n    callback: _iter_handlers_js__WEBPACK_IMPORTED_MODULE_0__.keysHandler,\n    unnamedArgumentList: [\n      SlashCommandArgument.fromProps({\n        description: \"The list to get keys from\",\n        typeList: [\n          ARGUMENT_TYPE.LIST,\n          \"variable shorthand\"\n        ],\n        isRequired: true\n      })\n    ],\n    splitUnnamedArgument: false,\n    helpString: \"\",\n    returns: \"A list of a list's indices\"\n  }));\n  SlashCommandParser.addCommandObject(SlashCommand.fromProps({\n    name: \"list-values\",\n    callback: _iter_handlers_js__WEBPACK_IMPORTED_MODULE_0__.valuesHandler,\n    unnamedArgumentList: [\n      SlashCommandArgument.fromProps({\n        description: \"The list to get values from\",\n        typeList: [\n          ARGUMENT_TYPE.LIST,\n          \"variable shorthand\"\n        ],\n        isRequired: true\n      })\n    ],\n    splitUnnamedArgument: false,\n    helpString: \"\",\n    returns: \"A list of a list's values\"\n  }));\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/core/cmds/lists/iter-cmds.js?\n}");

/***/ },

/***/ "./src/core/cmds/lists/iter-handlers.js"
/*!**********************************************!*\
  !*** ./src/core/cmds/lists/iter-handlers.js ***!
  \**********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   entriesHandler: () => (/* binding */ entriesHandler),\n/* harmony export */   keysHandler: () => (/* binding */ keysHandler),\n/* harmony export */   valuesHandler: () => (/* binding */ valuesHandler)\n/* harmony export */ });\n/* harmony import */ var _utils_logging_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../utils/logging.js */ \"./src/utils/logging.js\");\n\nconst { STParse } = STPALib;\nasync function entriesHandler(_, val) {\n  STPALib.STAssert.isString(\n    val,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value can not be a closure.\")\n  );\n  const parsed_list = STParse.varParse(val, _._scope);\n  STPALib.STAssert.isArray(\n    parsed_list,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value must be an array.\")\n  );\n  return JSON.stringify(parsed_list.entries());\n}\nasync function keysHandler(_, val) {\n  STPALib.STAssert.isString(\n    val,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value can not be a closure.\")\n  );\n  const parsed_list = STParse.varParse(val, _._scope);\n  STPALib.STAssert.isArray(\n    parsed_list,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value must be an array.\")\n  );\n  return JSON.stringify(parsed_list.keys());\n}\nasync function valuesHandler(_, val) {\n  STPALib.STAssert.isString(\n    val,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value can not be a closure.\")\n  );\n  const parsed_list = STParse.varParse(val, _._scope);\n  STPALib.STAssert.isArray(\n    parsed_list,\n    (0,_utils_logging_js__WEBPACK_IMPORTED_MODULE_0__.extTagger)(\"The value must be an array.\")\n  );\n  return JSON.stringify(parsed_list.values());\n}\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/core/cmds/lists/iter-handlers.js?\n}");

/***/ },

/***/ "./src/core/index.js"
/*!***************************!*\
  !*** ./src/core/index.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _cmds_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cmds/index.js */ \"./src/core/cmds/index.js\");\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {\n  (0,_cmds_index_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/core/index.js?\n}");

/***/ },

/***/ "./src/main.js"
/*!*********************!*\
  !*** ./src/main.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _core_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/index.js */ \"./src/core/index.js\");\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async () => {\n  (0,_core_index_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/main.js?\n}");

/***/ },

/***/ "./src/utils/logging.js"
/*!******************************!*\
  !*** ./src/utils/logging.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   extLogger: () => (/* binding */ extLogger),\n/* harmony export */   extNotify: () => (/* binding */ extNotify),\n/* harmony export */   extTagger: () => (/* binding */ extTagger)\n/* harmony export */ });\nconst extLogger = {\n  /**\n   * Log a debug message.\n   */\n  debug: console.debug.bind(console, \"[Coll-Utils] \"),\n  /**\n   * Log an info message.\n   */\n  info: console.info.bind(console, \"[Coll-Utils] \"),\n  /**\n   * Log a message.\n   */\n  log: console.log.bind(console, \"[Coll-Utils] \"),\n  /**\n   * Log a warning message.\n   */\n  warn: console.warn.bind(console, \"[Coll-Utils] \"),\n  /**\n   * Log an error message.\n   */\n  error: console.error.bind(console, \"[Coll-Utils] \")\n};\nconst extNotify = {\n  /**\n   * Display an info message.\n   */\n  // @ts-expect-error - Core SillyTavern typing issue.\n  info: toastr.info.bind(toastr, \"[Coll-Utils] \"),\n  /**\n   * Display a success message.\n   */\n  // @ts-expect-error - Core SillyTavern typing issue.\n  success: toastr.success.bind(toastr, \"[Coll-Utils] \"),\n  /**\n   * Display a warning message.\n   */\n  // @ts-expect-error - Core SillyTavern typing issue.\n  warning: toastr.warning.bind(toastr, \"[Coll-Utils] \"),\n  /**\n   * Display an error message.\n   */\n  // @ts-expect-error - Core SillyTavern typing issue.\n  error: toastr.error.bind(toastr, \"[Coll-Utils] \")\n};\nfunction extTagger(string) {\n  return `[Coll-Utils] ${string}`;\n}\n\n\n//# sourceURL=webpack://sillytavern-stscript-collection-utils/./src/utils/logging.js?\n}");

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
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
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
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/main.js");
/******/ 	
/******/ })()
;