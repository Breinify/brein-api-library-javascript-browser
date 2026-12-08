/*
 * breinify-api
 * v1.0.25
 **/
/*
 * We inject a dependencyScope variable, which will be used
 * for all further dependencies. Thus, the dependencies won't
 * register any global variables.
 */
;(function(window) {

  // make sure we do not have any Breinify instance already
  if (typeof window.Breinify === 'object') {
    const version = typeof window.Breinify.version === 'string' ? window.Breinify.version : 'n/a';
    const apiVersion = typeof window.Breinify.plugins === 'object' && typeof window.Breinify.plugins.api === 'object' && typeof window.Breinify.plugins.api.version === 'string' ? window.Breinify.plugins.api.version : 'n/a';;
    console.log('Breinify already available (version: ' + version + ', API version: ' + apiVersion + ')');

    return;
  }

  // create the dependencyScope
  const dependencyScope = {
    skipRequire: true
  };

  try {;
/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */
( function( global, factory ) {

	"use strict";

	if ( typeof module === "object" && typeof module.exports === "object" ) {

		// For CommonJS and CommonJS-like environments where a proper `window`
		// is present, execute the factory and get jQuery.
		// For environments that do not have a `window` with a `document`
		// (such as Node.js), expose a factory as module.exports.
		// This accentuates the need for the creation of a real `window`.
		// e.g. var jQuery = require("jquery")(window);
		// See ticket trac-14549 for more info.
		module.exports = global.document ?
			factory( global, true ) :
			function( w ) {
				if ( !w.document ) {
					throw new Error( "jQuery requires a window with a document" );
				}
				return factory( w );
			};
	} else {
		factory( global );
	}

// Pass this if window is not defined yet
} )( typeof window !== "undefined" ? window : this, function( window, noGlobal ) {

// Edge <= 12 - 13+, Firefox <=18 - 45+, IE 10 - 11, Safari 5.1 - 9+, iOS 6 - 9.1
// throw exceptions when non-strict code (e.g., ASP.NET 4.5) accesses strict mode
// arguments.callee.caller (trac-13335). But as of jQuery 3.0 (2016), strict mode should be common
// enough that all such attempts are guarded in a try block.
"use strict";

var arr = [];

var getProto = Object.getPrototypeOf;

var slice = arr.slice;

var flat = arr.flat ? function( array ) {
	return arr.flat.call( array );
} : function( array ) {
	return arr.concat.apply( [], array );
};


var push = arr.push;

var indexOf = arr.indexOf;

var class2type = {};

var toString = class2type.toString;

var hasOwn = class2type.hasOwnProperty;

var fnToString = hasOwn.toString;

var ObjectFunctionString = fnToString.call( Object );

var support = {};

var isFunction = function isFunction( obj ) {

		// Support: Chrome <=57, Firefox <=52
		// In some browsers, typeof returns "function" for HTML <object> elements
		// (i.e., `typeof document.createElement( "object" ) === "function"`).
		// We don't want to classify *any* DOM node as a function.
		// Support: QtWeb <=3.8.5, WebKit <=534.34, wkhtmltopdf tool <=0.12.5
		// Plus for old WebKit, typeof returns "function" for HTML collections
		// (e.g., `typeof document.getElementsByTagName("div") === "function"`). (gh-4756)
		return typeof obj === "function" && typeof obj.nodeType !== "number" &&
			typeof obj.item !== "function";
	};


var isWindow = function isWindow( obj ) {
		return obj != null && obj === obj.window;
	};


var document = window.document;



	var preservedScriptAttributes = {
		type: true,
		src: true,
		nonce: true,
		noModule: true
	};

	function DOMEval( code, node, doc ) {
		doc = doc || document;

		var i, val,
			script = doc.createElement( "script" );

		script.text = code;
		if ( node ) {
			for ( i in preservedScriptAttributes ) {

				// Support: Firefox 64+, Edge 18+
				// Some browsers don't support the "nonce" property on scripts.
				// On the other hand, just using `getAttribute` is not enough as
				// the `nonce` attribute is reset to an empty string whenever it
				// becomes browsing-context connected.
				// See https://github.com/whatwg/html/issues/2369
				// See https://html.spec.whatwg.org/#nonce-attributes
				// The `node.getAttribute` check was added for the sake of
				// `jQuery.globalEval` so that it can fake a nonce-containing node
				// via an object.
				val = node[ i ] || node.getAttribute && node.getAttribute( i );
				if ( val ) {
					script.setAttribute( i, val );
				}
			}
		}
		doc.head.appendChild( script ).parentNode.removeChild( script );
	}


function toType( obj ) {
	if ( obj == null ) {
		return obj + "";
	}

	// Support: Android <=2.3 only (functionish RegExp)
	return typeof obj === "object" || typeof obj === "function" ?
		class2type[ toString.call( obj ) ] || "object" :
		typeof obj;
}
/* global Symbol */
// Defining this global in .eslintrc.json would create a danger of using the global
// unguarded in another place, it seems safer to define global only for this module



var version = "3.7.1",

	rhtmlSuffix = /HTML$/i,

	// Define a local copy of jQuery
	jQuery = function( selector, context ) {

		// The jQuery object is actually just the init constructor 'enhanced'
		// Need init if jQuery is called (just allow error to be thrown if not included)
		return new jQuery.fn.init( selector, context );
	};

jQuery.fn = jQuery.prototype = {

	// The current version of jQuery being used
	jquery: version,

	constructor: jQuery,

	// The default length of a jQuery object is 0
	length: 0,

	toArray: function() {
		return slice.call( this );
	},

	// Get the Nth element in the matched element set OR
	// Get the whole matched element set as a clean array
	get: function( num ) {

		// Return all the elements in a clean array
		if ( num == null ) {
			return slice.call( this );
		}

		// Return just the one element from the set
		return num < 0 ? this[ num + this.length ] : this[ num ];
	},

	// Take an array of elements and push it onto the stack
	// (returning the new matched element set)
	pushStack: function( elems ) {

		// Build a new jQuery matched element set
		var ret = jQuery.merge( this.constructor(), elems );

		// Add the old object onto the stack (as a reference)
		ret.prevObject = this;

		// Return the newly-formed element set
		return ret;
	},

	// Execute a callback for every element in the matched set.
	each: function( callback ) {
		return jQuery.each( this, callback );
	},

	map: function( callback ) {
		return this.pushStack( jQuery.map( this, function( elem, i ) {
			return callback.call( elem, i, elem );
		} ) );
	},

	slice: function() {
		return this.pushStack( slice.apply( this, arguments ) );
	},

	first: function() {
		return this.eq( 0 );
	},

	last: function() {
		return this.eq( -1 );
	},

	even: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return ( i + 1 ) % 2;
		} ) );
	},

	odd: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return i % 2;
		} ) );
	},

	eq: function( i ) {
		var len = this.length,
			j = +i + ( i < 0 ? len : 0 );
		return this.pushStack( j >= 0 && j < len ? [ this[ j ] ] : [] );
	},

	end: function() {
		return this.prevObject || this.constructor();
	},

	// For internal use only.
	// Behaves like an Array's method, not like a jQuery method.
	push: push,
	sort: arr.sort,
	splice: arr.splice
};

jQuery.extend = jQuery.fn.extend = function() {
	var options, name, src, copy, copyIsArray, clone,
		target = arguments[ 0 ] || {},
		i = 1,
		length = arguments.length,
		deep = false;

	// Handle a deep copy situation
	if ( typeof target === "boolean" ) {
		deep = target;

		// Skip the boolean and the target
		target = arguments[ i ] || {};
		i++;
	}

	// Handle case when target is a string or something (possible in deep copy)
	if ( typeof target !== "object" && !isFunction( target ) ) {
		target = {};
	}

	// Extend jQuery itself if only one argument is passed
	if ( i === length ) {
		target = this;
		i--;
	}

	for ( ; i < length; i++ ) {

		// Only deal with non-null/undefined values
		if ( ( options = arguments[ i ] ) != null ) {

			// Extend the base object
			for ( name in options ) {
				copy = options[ name ];

				// Prevent Object.prototype pollution
				// Prevent never-ending loop
				if ( name === "__proto__" || target === copy ) {
					continue;
				}

				// Recurse if we're merging plain objects or arrays
				if ( deep && copy && ( jQuery.isPlainObject( copy ) ||
					( copyIsArray = Array.isArray( copy ) ) ) ) {
					src = target[ name ];

					// Ensure proper type for the source value
					if ( copyIsArray && !Array.isArray( src ) ) {
						clone = [];
					} else if ( !copyIsArray && !jQuery.isPlainObject( src ) ) {
						clone = {};
					} else {
						clone = src;
					}
					copyIsArray = false;

					// Never move original objects, clone them
					target[ name ] = jQuery.extend( deep, clone, copy );

				// Don't bring in undefined values
				} else if ( copy !== undefined ) {
					target[ name ] = copy;
				}
			}
		}
	}

	// Return the modified object
	return target;
};

jQuery.extend( {

	// Unique for each copy of jQuery on the page
	expando: "jQuery" + ( version + Math.random() ).replace( /\D/g, "" ),

	// Assume jQuery is ready without the ready module
	isReady: true,

	error: function( msg ) {
		throw new Error( msg );
	},

	noop: function() {},

	isPlainObject: function( obj ) {
		var proto, Ctor;

		// Detect obvious negatives
		// Use toString instead of jQuery.type to catch host objects
		if ( !obj || toString.call( obj ) !== "[object Object]" ) {
			return false;
		}

		proto = getProto( obj );

		// Objects with no prototype (e.g., `Object.create( null )`) are plain
		if ( !proto ) {
			return true;
		}

		// Objects with prototype are plain iff they were constructed by a global Object function
		Ctor = hasOwn.call( proto, "constructor" ) && proto.constructor;
		return typeof Ctor === "function" && fnToString.call( Ctor ) === ObjectFunctionString;
	},

	isEmptyObject: function( obj ) {
		var name;

		for ( name in obj ) {
			return false;
		}
		return true;
	},

	// Evaluates a script in a provided context; falls back to the global one
	// if not specified.
	globalEval: function( code, options, doc ) {
		DOMEval( code, { nonce: options && options.nonce }, doc );
	},

	each: function( obj, callback ) {
		var length, i = 0;

		if ( isArrayLike( obj ) ) {
			length = obj.length;
			for ( ; i < length; i++ ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		} else {
			for ( i in obj ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		}

		return obj;
	},


	// Retrieve the text value of an array of DOM nodes
	text: function( elem ) {
		var node,
			ret = "",
			i = 0,
			nodeType = elem.nodeType;

		if ( !nodeType ) {

			// If no nodeType, this is expected to be an array
			while ( ( node = elem[ i++ ] ) ) {

				// Do not traverse comment nodes
				ret += jQuery.text( node );
			}
		}
		if ( nodeType === 1 || nodeType === 11 ) {
			return elem.textContent;
		}
		if ( nodeType === 9 ) {
			return elem.documentElement.textContent;
		}
		if ( nodeType === 3 || nodeType === 4 ) {
			return elem.nodeValue;
		}

		// Do not include comment or processing instruction nodes

		return ret;
	},

	// results is for internal usage only
	makeArray: function( arr, results ) {
		var ret = results || [];

		if ( arr != null ) {
			if ( isArrayLike( Object( arr ) ) ) {
				jQuery.merge( ret,
					typeof arr === "string" ?
						[ arr ] : arr
				);
			} else {
				push.call( ret, arr );
			}
		}

		return ret;
	},

	inArray: function( elem, arr, i ) {
		return arr == null ? -1 : indexOf.call( arr, elem, i );
	},

	isXMLDoc: function( elem ) {
		var namespace = elem && elem.namespaceURI,
			docElem = elem && ( elem.ownerDocument || elem ).documentElement;

		// Assume HTML when documentElement doesn't yet exist, such as inside
		// document fragments.
		return !rhtmlSuffix.test( namespace || docElem && docElem.nodeName || "HTML" );
	},

	// Support: Android <=4.0 only, PhantomJS 1 only
	// push.apply(_, arraylike) throws on ancient WebKit
	merge: function( first, second ) {
		var len = +second.length,
			j = 0,
			i = first.length;

		for ( ; j < len; j++ ) {
			first[ i++ ] = second[ j ];
		}

		first.length = i;

		return first;
	},

	grep: function( elems, callback, invert ) {
		var callbackInverse,
			matches = [],
			i = 0,
			length = elems.length,
			callbackExpect = !invert;

		// Go through the array, only saving the items
		// that pass the validator function
		for ( ; i < length; i++ ) {
			callbackInverse = !callback( elems[ i ], i );
			if ( callbackInverse !== callbackExpect ) {
				matches.push( elems[ i ] );
			}
		}

		return matches;
	},

	// arg is for internal usage only
	map: function( elems, callback, arg ) {
		var length, value,
			i = 0,
			ret = [];

		// Go through the array, translating each of the items to their new values
		if ( isArrayLike( elems ) ) {
			length = elems.length;
			for ( ; i < length; i++ ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}

		// Go through every key on the object,
		} else {
			for ( i in elems ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}
		}

		// Flatten any nested arrays
		return flat( ret );
	},

	// A global GUID counter for objects
	guid: 1,

	// jQuery.support is not used in Core but other projects attach their
	// properties to it so it needs to exist.
	support: support
} );

if ( typeof Symbol === "function" ) {
	jQuery.fn[ Symbol.iterator ] = arr[ Symbol.iterator ];
}

// Populate the class2type map
jQuery.each( "Boolean Number String Function Array Date RegExp Object Error Symbol".split( " " ),
	function( _i, name ) {
		class2type[ "[object " + name + "]" ] = name.toLowerCase();
	} );

function isArrayLike( obj ) {

	// Support: real iOS 8.2 only (not reproducible in simulator)
	// `in` check used to prevent JIT error (gh-2145)
	// hasOwn isn't used here due to false negatives
	// regarding Nodelist length in IE
	var length = !!obj && "length" in obj && obj.length,
		type = toType( obj );

	if ( isFunction( obj ) || isWindow( obj ) ) {
		return false;
	}

	return type === "array" || length === 0 ||
		typeof length === "number" && length > 0 && ( length - 1 ) in obj;
}


function nodeName( elem, name ) {

	return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();

}
var pop = arr.pop;


var sort = arr.sort;


var splice = arr.splice;


var whitespace = "[\\x20\\t\\r\\n\\f]";


var rtrimCSS = new RegExp(
	"^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
	"g"
);




// Note: an element does not contain itself
jQuery.contains = function( a, b ) {
	var bup = b && b.parentNode;

	return a === bup || !!( bup && bup.nodeType === 1 && (

		// Support: IE 9 - 11+
		// IE doesn't have `contains` on SVG.
		a.contains ?
			a.contains( bup ) :
			a.compareDocumentPosition && a.compareDocumentPosition( bup ) & 16
	) );
};




// CSS string/identifier serialization
// https://drafts.csswg.org/cssom/#common-serializing-idioms
var rcssescape = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;

function fcssescape( ch, asCodePoint ) {
	if ( asCodePoint ) {

		// U+0000 NULL becomes U+FFFD REPLACEMENT CHARACTER
		if ( ch === "\0" ) {
			return "\uFFFD";
		}

		// Control characters and (dependent upon position) numbers get escaped as code points
		return ch.slice( 0, -1 ) + "\\" + ch.charCodeAt( ch.length - 1 ).toString( 16 ) + " ";
	}

	// Other potentially-special ASCII characters get backslash-escaped
	return "\\" + ch;
}

jQuery.escapeSelector = function( sel ) {
	return ( sel + "" ).replace( rcssescape, fcssescape );
};




var preferredDoc = document,
	pushNative = push;

( function() {

var i,
	Expr,
	outermostContext,
	sortInput,
	hasDuplicate,
	push = pushNative,

	// Local document vars
	document,
	documentElement,
	documentIsHTML,
	rbuggyQSA,
	matches,

	// Instance-specific data
	expando = jQuery.expando,
	dirruns = 0,
	done = 0,
	classCache = createCache(),
	tokenCache = createCache(),
	compilerCache = createCache(),
	nonnativeSelectorCache = createCache(),
	sortOrder = function( a, b ) {
		if ( a === b ) {
			hasDuplicate = true;
		}
		return 0;
	},

	booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|" +
		"loop|multiple|open|readonly|required|scoped",

	// Regular expressions

	// https://www.w3.org/TR/css-syntax-3/#ident-token-diagram
	identifier = "(?:\\\\[\\da-fA-F]{1,6}" + whitespace +
		"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",

	// Attribute selectors: https://www.w3.org/TR/selectors/#attribute-selectors
	attributes = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace +

		// Operator (capture 2)
		"*([*^$|!~]?=)" + whitespace +

		// "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
		"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + identifier + "))|)" +
		whitespace + "*\\]",

	pseudos = ":(" + identifier + ")(?:\\((" +

		// To reduce the number of selectors needing tokenize in the preFilter, prefer arguments:
		// 1. quoted (capture 3; capture 4 or capture 5)
		"('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|" +

		// 2. simple (capture 6)
		"((?:\\\\.|[^\\\\()[\\]]|" + attributes + ")*)|" +

		// 3. anything else (capture 2)
		".*" +
		")\\)|)",

	// Leading and non-escaped trailing whitespace, capturing some non-whitespace characters preceding the latter
	rwhitespace = new RegExp( whitespace + "+", "g" ),

	rcomma = new RegExp( "^" + whitespace + "*," + whitespace + "*" ),
	rleadingCombinator = new RegExp( "^" + whitespace + "*([>+~]|" + whitespace + ")" +
		whitespace + "*" ),
	rdescend = new RegExp( whitespace + "|>" ),

	rpseudo = new RegExp( pseudos ),
	ridentifier = new RegExp( "^" + identifier + "$" ),

	matchExpr = {
		ID: new RegExp( "^#(" + identifier + ")" ),
		CLASS: new RegExp( "^\\.(" + identifier + ")" ),
		TAG: new RegExp( "^(" + identifier + "|[*])" ),
		ATTR: new RegExp( "^" + attributes ),
		PSEUDO: new RegExp( "^" + pseudos ),
		CHILD: new RegExp(
			"^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
				whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" +
				whitespace + "*(\\d+)|))" + whitespace + "*\\)|)", "i" ),
		bool: new RegExp( "^(?:" + booleans + ")$", "i" ),

		// For use in libraries implementing .is()
		// We use this for POS matching in `select`
		needsContext: new RegExp( "^" + whitespace +
			"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace +
			"*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i" )
	},

	rinputs = /^(?:input|select|textarea|button)$/i,
	rheader = /^h\d$/i,

	// Easily-parseable/retrievable ID or TAG or CLASS selectors
	rquickExpr = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,

	rsibling = /[+~]/,

	// CSS escapes
	// https://www.w3.org/TR/CSS21/syndata.html#escaped-characters
	runescape = new RegExp( "\\\\[\\da-fA-F]{1,6}" + whitespace +
		"?|\\\\([^\\r\\n\\f])", "g" ),
	funescape = function( escape, nonHex ) {
		var high = "0x" + escape.slice( 1 ) - 0x10000;

		if ( nonHex ) {

			// Strip the backslash prefix from a non-hex escape sequence
			return nonHex;
		}

		// Replace a hexadecimal escape sequence with the encoded Unicode code point
		// Support: IE <=11+
		// For values outside the Basic Multilingual Plane (BMP), manually construct a
		// surrogate pair
		return high < 0 ?
			String.fromCharCode( high + 0x10000 ) :
			String.fromCharCode( high >> 10 | 0xD800, high & 0x3FF | 0xDC00 );
	},

	// Used for iframes; see `setDocument`.
	// Support: IE 9 - 11+, Edge 12 - 18+
	// Removing the function wrapper causes a "Permission Denied"
	// error in IE/Edge.
	unloadHandler = function() {
		setDocument();
	},

	inDisabledFieldset = addCombinator(
		function( elem ) {
			return elem.disabled === true && nodeName( elem, "fieldset" );
		},
		{ dir: "parentNode", next: "legend" }
	);

// Support: IE <=9 only
// Accessing document.activeElement can throw unexpectedly
// https://bugs.jquery.com/ticket/13393
function safeActiveElement() {
	try {
		return document.activeElement;
	} catch ( err ) { }
}

// Optimize for push.apply( _, NodeList )
try {
	push.apply(
		( arr = slice.call( preferredDoc.childNodes ) ),
		preferredDoc.childNodes
	);

	// Support: Android <=4.0
	// Detect silently failing push.apply
	// eslint-disable-next-line no-unused-expressions
	arr[ preferredDoc.childNodes.length ].nodeType;
} catch ( e ) {
	push = {
		apply: function( target, els ) {
			pushNative.apply( target, slice.call( els ) );
		},
		call: function( target ) {
			pushNative.apply( target, slice.call( arguments, 1 ) );
		}
	};
}

function find( selector, context, results, seed ) {
	var m, i, elem, nid, match, groups, newSelector,
		newContext = context && context.ownerDocument,

		// nodeType defaults to 9, since context defaults to document
		nodeType = context ? context.nodeType : 9;

	results = results || [];

	// Return early from calls with invalid selector or context
	if ( typeof selector !== "string" || !selector ||
		nodeType !== 1 && nodeType !== 9 && nodeType !== 11 ) {

		return results;
	}

	// Try to shortcut find operations (as opposed to filters) in HTML documents
	if ( !seed ) {
		setDocument( context );
		context = context || document;

		if ( documentIsHTML ) {

			// If the selector is sufficiently simple, try using a "get*By*" DOM method
			// (excepting DocumentFragment context, where the methods don't exist)
			if ( nodeType !== 11 && ( match = rquickExpr.exec( selector ) ) ) {

				// ID selector
				if ( ( m = match[ 1 ] ) ) {

					// Document context
					if ( nodeType === 9 ) {
						if ( ( elem = context.getElementById( m ) ) ) {

							// Support: IE 9 only
							// getElementById can match elements by name instead of ID
							if ( elem.id === m ) {
								push.call( results, elem );
								return results;
							}
						} else {
							return results;
						}

					// Element context
					} else {

						// Support: IE 9 only
						// getElementById can match elements by name instead of ID
						if ( newContext && ( elem = newContext.getElementById( m ) ) &&
							find.contains( context, elem ) &&
							elem.id === m ) {

							push.call( results, elem );
							return results;
						}
					}

				// Type selector
				} else if ( match[ 2 ] ) {
					push.apply( results, context.getElementsByTagName( selector ) );
					return results;

				// Class selector
				} else if ( ( m = match[ 3 ] ) && context.getElementsByClassName ) {
					push.apply( results, context.getElementsByClassName( m ) );
					return results;
				}
			}

			// Take advantage of querySelectorAll
			if ( !nonnativeSelectorCache[ selector + " " ] &&
				( !rbuggyQSA || !rbuggyQSA.test( selector ) ) ) {

				newSelector = selector;
				newContext = context;

				// qSA considers elements outside a scoping root when evaluating child or
				// descendant combinators, which is not what we want.
				// In such cases, we work around the behavior by prefixing every selector in the
				// list with an ID selector referencing the scope context.
				// The technique has to be used as well when a leading combinator is used
				// as such selectors are not recognized by querySelectorAll.
				// Thanks to Andrew Dupont for this technique.
				if ( nodeType === 1 &&
					( rdescend.test( selector ) || rleadingCombinator.test( selector ) ) ) {

					// Expand context for sibling selectors
					newContext = rsibling.test( selector ) && testContext( context.parentNode ) ||
						context;

					// We can use :scope instead of the ID hack if the browser
					// supports it & if we're not changing the context.
					// Support: IE 11+, Edge 17 - 18+
					// IE/Edge sometimes throw a "Permission denied" error when
					// strict-comparing two documents; shallow comparisons work.
					// eslint-disable-next-line eqeqeq
					if ( newContext != context || !support.scope ) {

						// Capture the context ID, setting it first if necessary
						if ( ( nid = context.getAttribute( "id" ) ) ) {
							nid = jQuery.escapeSelector( nid );
						} else {
							context.setAttribute( "id", ( nid = expando ) );
						}
					}

					// Prefix every selector in the list
					groups = tokenize( selector );
					i = groups.length;
					while ( i-- ) {
						groups[ i ] = ( nid ? "#" + nid : ":scope" ) + " " +
							toSelector( groups[ i ] );
					}
					newSelector = groups.join( "," );
				}

				try {
					push.apply( results,
						newContext.querySelectorAll( newSelector )
					);
					return results;
				} catch ( qsaError ) {
					nonnativeSelectorCache( selector, true );
				} finally {
					if ( nid === expando ) {
						context.removeAttribute( "id" );
					}
				}
			}
		}
	}

	// All others
	return select( selector.replace( rtrimCSS, "$1" ), context, results, seed );
}

/**
 * Create key-value caches of limited size
 * @returns {function(string, object)} Returns the Object data after storing it on itself with
 *	property name the (space-suffixed) string and (if the cache is larger than Expr.cacheLength)
 *	deleting the oldest entry
 */
function createCache() {
	var keys = [];

	function cache( key, value ) {

		// Use (key + " ") to avoid collision with native prototype properties
		// (see https://github.com/jquery/sizzle/issues/157)
		if ( keys.push( key + " " ) > Expr.cacheLength ) {

			// Only keep the most recent entries
			delete cache[ keys.shift() ];
		}
		return ( cache[ key + " " ] = value );
	}
	return cache;
}

/**
 * Mark a function for special use by jQuery selector module
 * @param {Function} fn The function to mark
 */
function markFunction( fn ) {
	fn[ expando ] = true;
	return fn;
}

/**
 * Support testing using an element
 * @param {Function} fn Passed the created element and returns a boolean result
 */
function assert( fn ) {
	var el = document.createElement( "fieldset" );

	try {
		return !!fn( el );
	} catch ( e ) {
		return false;
	} finally {

		// Remove from its parent by default
		if ( el.parentNode ) {
			el.parentNode.removeChild( el );
		}

		// release memory in IE
		el = null;
	}
}

/**
 * Returns a function to use in pseudos for input types
 * @param {String} type
 */
function createInputPseudo( type ) {
	return function( elem ) {
		return nodeName( elem, "input" ) && elem.type === type;
	};
}

/**
 * Returns a function to use in pseudos for buttons
 * @param {String} type
 */
function createButtonPseudo( type ) {
	return function( elem ) {
		return ( nodeName( elem, "input" ) || nodeName( elem, "button" ) ) &&
			elem.type === type;
	};
}

/**
 * Returns a function to use in pseudos for :enabled/:disabled
 * @param {Boolean} disabled true for :disabled; false for :enabled
 */
function createDisabledPseudo( disabled ) {

	// Known :disabled false positives: fieldset[disabled] > legend:nth-of-type(n+2) :can-disable
	return function( elem ) {

		// Only certain elements can match :enabled or :disabled
		// https://html.spec.whatwg.org/multipage/scripting.html#selector-enabled
		// https://html.spec.whatwg.org/multipage/scripting.html#selector-disabled
		if ( "form" in elem ) {

			// Check for inherited disabledness on relevant non-disabled elements:
			// * listed form-associated elements in a disabled fieldset
			//   https://html.spec.whatwg.org/multipage/forms.html#category-listed
			//   https://html.spec.whatwg.org/multipage/forms.html#concept-fe-disabled
			// * option elements in a disabled optgroup
			//   https://html.spec.whatwg.org/multipage/forms.html#concept-option-disabled
			// All such elements have a "form" property.
			if ( elem.parentNode && elem.disabled === false ) {

				// Option elements defer to a parent optgroup if present
				if ( "label" in elem ) {
					if ( "label" in elem.parentNode ) {
						return elem.parentNode.disabled === disabled;
					} else {
						return elem.disabled === disabled;
					}
				}

				// Support: IE 6 - 11+
				// Use the isDisabled shortcut property to check for disabled fieldset ancestors
				return elem.isDisabled === disabled ||

					// Where there is no isDisabled, check manually
					elem.isDisabled !== !disabled &&
						inDisabledFieldset( elem ) === disabled;
			}

			return elem.disabled === disabled;

		// Try to winnow out elements that can't be disabled before trusting the disabled property.
		// Some victims get caught in our net (label, legend, menu, track), but it shouldn't
		// even exist on them, let alone have a boolean value.
		} else if ( "label" in elem ) {
			return elem.disabled === disabled;
		}

		// Remaining elements are neither :enabled nor :disabled
		return false;
	};
}

/**
 * Returns a function to use in pseudos for positionals
 * @param {Function} fn
 */
function createPositionalPseudo( fn ) {
	return markFunction( function( argument ) {
		argument = +argument;
		return markFunction( function( seed, matches ) {
			var j,
				matchIndexes = fn( [], seed.length, argument ),
				i = matchIndexes.length;

			// Match elements found at the specified indexes
			while ( i-- ) {
				if ( seed[ ( j = matchIndexes[ i ] ) ] ) {
					seed[ j ] = !( matches[ j ] = seed[ j ] );
				}
			}
		} );
	} );
}

/**
 * Checks a node for validity as a jQuery selector context
 * @param {Element|Object=} context
 * @returns {Element|Object|Boolean} The input node if acceptable, otherwise a falsy value
 */
function testContext( context ) {
	return context && typeof context.getElementsByTagName !== "undefined" && context;
}

/**
 * Sets document-related variables once based on the current document
 * @param {Element|Object} [node] An element or document object to use to set the document
 * @returns {Object} Returns the current document
 */
function setDocument( node ) {
	var subWindow,
		doc = node ? node.ownerDocument || node : preferredDoc;

	// Return early if doc is invalid or already selected
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( doc == document || doc.nodeType !== 9 || !doc.documentElement ) {
		return document;
	}

	// Update global variables
	document = doc;
	documentElement = document.documentElement;
	documentIsHTML = !jQuery.isXMLDoc( document );

	// Support: iOS 7 only, IE 9 - 11+
	// Older browsers didn't support unprefixed `matches`.
	matches = documentElement.matches ||
		documentElement.webkitMatchesSelector ||
		documentElement.msMatchesSelector;

	// Support: IE 9 - 11+, Edge 12 - 18+
	// Accessing iframe documents after unload throws "permission denied" errors
	// (see trac-13936).
	// Limit the fix to IE & Edge Legacy; despite Edge 15+ implementing `matches`,
	// all IE 9+ and Edge Legacy versions implement `msMatchesSelector` as well.
	if ( documentElement.msMatchesSelector &&

		// Support: IE 11+, Edge 17 - 18+
		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
		// two documents; shallow comparisons work.
		// eslint-disable-next-line eqeqeq
		preferredDoc != document &&
		( subWindow = document.defaultView ) && subWindow.top !== subWindow ) {

		// Support: IE 9 - 11+, Edge 12 - 18+
		subWindow.addEventListener( "unload", unloadHandler );
	}

	// Support: IE <10
	// Check if getElementById returns elements by name
	// The broken getElementById methods don't pick up programmatically-set names,
	// so use a roundabout getElementsByName test
	support.getById = assert( function( el ) {
		documentElement.appendChild( el ).id = jQuery.expando;
		return !document.getElementsByName ||
			!document.getElementsByName( jQuery.expando ).length;
	} );

	// Support: IE 9 only
	// Check to see if it's possible to do matchesSelector
	// on a disconnected node.
	support.disconnectedMatch = assert( function( el ) {
		return matches.call( el, "*" );
	} );

	// Support: IE 9 - 11+, Edge 12 - 18+
	// IE/Edge don't support the :scope pseudo-class.
	support.scope = assert( function() {
		return document.querySelectorAll( ":scope" );
	} );

	// Support: Chrome 105 - 111 only, Safari 15.4 - 16.3 only
	// Make sure the `:has()` argument is parsed unforgivingly.
	// We include `*` in the test to detect buggy implementations that are
	// _selectively_ forgiving (specifically when the list includes at least
	// one valid selector).
	// Note that we treat complete lack of support for `:has()` as if it were
	// spec-compliant support, which is fine because use of `:has()` in such
	// environments will fail in the qSA path and fall back to jQuery traversal
	// anyway.
	support.cssHas = assert( function() {
		try {
			document.querySelector( ":has(*,:jqfake)" );
			return false;
		} catch ( e ) {
			return true;
		}
	} );

	// ID filter and find
	if ( support.getById ) {
		Expr.filter.ID = function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				return elem.getAttribute( "id" ) === attrId;
			};
		};
		Expr.find.ID = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var elem = context.getElementById( id );
				return elem ? [ elem ] : [];
			}
		};
	} else {
		Expr.filter.ID =  function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				var node = typeof elem.getAttributeNode !== "undefined" &&
					elem.getAttributeNode( "id" );
				return node && node.value === attrId;
			};
		};

		// Support: IE 6 - 7 only
		// getElementById is not reliable as a find shortcut
		Expr.find.ID = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var node, i, elems,
					elem = context.getElementById( id );

				if ( elem ) {

					// Verify the id attribute
					node = elem.getAttributeNode( "id" );
					if ( node && node.value === id ) {
						return [ elem ];
					}

					// Fall back on getElementsByName
					elems = context.getElementsByName( id );
					i = 0;
					while ( ( elem = elems[ i++ ] ) ) {
						node = elem.getAttributeNode( "id" );
						if ( node && node.value === id ) {
							return [ elem ];
						}
					}
				}

				return [];
			}
		};
	}

	// Tag
	Expr.find.TAG = function( tag, context ) {
		if ( typeof context.getElementsByTagName !== "undefined" ) {
			return context.getElementsByTagName( tag );

		// DocumentFragment nodes don't have gEBTN
		} else {
			return context.querySelectorAll( tag );
		}
	};

	// Class
	Expr.find.CLASS = function( className, context ) {
		if ( typeof context.getElementsByClassName !== "undefined" && documentIsHTML ) {
			return context.getElementsByClassName( className );
		}
	};

	/* QSA/matchesSelector
	---------------------------------------------------------------------- */

	// QSA and matchesSelector support

	rbuggyQSA = [];

	// Build QSA regex
	// Regex strategy adopted from Diego Perini
	assert( function( el ) {

		var input;

		documentElement.appendChild( el ).innerHTML =
			"<a id='" + expando + "' href='' disabled='disabled'></a>" +
			"<select id='" + expando + "-\r\\' disabled='disabled'>" +
			"<option selected=''></option></select>";

		// Support: iOS <=7 - 8 only
		// Boolean attributes and "value" are not treated correctly in some XML documents
		if ( !el.querySelectorAll( "[selected]" ).length ) {
			rbuggyQSA.push( "\\[" + whitespace + "*(?:value|" + booleans + ")" );
		}

		// Support: iOS <=7 - 8 only
		if ( !el.querySelectorAll( "[id~=" + expando + "-]" ).length ) {
			rbuggyQSA.push( "~=" );
		}

		// Support: iOS 8 only
		// https://bugs.webkit.org/show_bug.cgi?id=136851
		// In-page `selector#id sibling-combinator selector` fails
		if ( !el.querySelectorAll( "a#" + expando + "+*" ).length ) {
			rbuggyQSA.push( ".#.+[+~]" );
		}

		// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
		// In some of the document kinds, these selectors wouldn't work natively.
		// This is probably OK but for backwards compatibility we want to maintain
		// handling them through jQuery traversal in jQuery 3.x.
		if ( !el.querySelectorAll( ":checked" ).length ) {
			rbuggyQSA.push( ":checked" );
		}

		// Support: Windows 8 Native Apps
		// The type and name attributes are restricted during .innerHTML assignment
		input = document.createElement( "input" );
		input.setAttribute( "type", "hidden" );
		el.appendChild( input ).setAttribute( "name", "D" );

		// Support: IE 9 - 11+
		// IE's :disabled selector does not pick up the children of disabled fieldsets
		// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
		// In some of the document kinds, these selectors wouldn't work natively.
		// This is probably OK but for backwards compatibility we want to maintain
		// handling them through jQuery traversal in jQuery 3.x.
		documentElement.appendChild( el ).disabled = true;
		if ( el.querySelectorAll( ":disabled" ).length !== 2 ) {
			rbuggyQSA.push( ":enabled", ":disabled" );
		}

		// Support: IE 11+, Edge 15 - 18+
		// IE 11/Edge don't find elements on a `[name='']` query in some cases.
		// Adding a temporary attribute to the document before the selection works
		// around the issue.
		// Interestingly, IE 10 & older don't seem to have the issue.
		input = document.createElement( "input" );
		input.setAttribute( "name", "" );
		el.appendChild( input );
		if ( !el.querySelectorAll( "[name='']" ).length ) {
			rbuggyQSA.push( "\\[" + whitespace + "*name" + whitespace + "*=" +
				whitespace + "*(?:''|\"\")" );
		}
	} );

	if ( !support.cssHas ) {

		// Support: Chrome 105 - 110+, Safari 15.4 - 16.3+
		// Our regular `try-catch` mechanism fails to detect natively-unsupported
		// pseudo-classes inside `:has()` (such as `:has(:contains("Foo"))`)
		// in browsers that parse the `:has()` argument as a forgiving selector list.
		// https://drafts.csswg.org/selectors/#relational now requires the argument
		// to be parsed unforgivingly, but browsers have not yet fully adjusted.
		rbuggyQSA.push( ":has" );
	}

	rbuggyQSA = rbuggyQSA.length && new RegExp( rbuggyQSA.join( "|" ) );

	/* Sorting
	---------------------------------------------------------------------- */

	// Document order sorting
	sortOrder = function( a, b ) {

		// Flag for duplicate removal
		if ( a === b ) {
			hasDuplicate = true;
			return 0;
		}

		// Sort on method existence if only one input has compareDocumentPosition
		var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
		if ( compare ) {
			return compare;
		}

		// Calculate position if both inputs belong to the same document
		// Support: IE 11+, Edge 17 - 18+
		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
		// two documents; shallow comparisons work.
		// eslint-disable-next-line eqeqeq
		compare = ( a.ownerDocument || a ) == ( b.ownerDocument || b ) ?
			a.compareDocumentPosition( b ) :

			// Otherwise we know they are disconnected
			1;

		// Disconnected nodes
		if ( compare & 1 ||
			( !support.sortDetached && b.compareDocumentPosition( a ) === compare ) ) {

			// Choose the first element that is related to our preferred document
			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			if ( a === document || a.ownerDocument == preferredDoc &&
				find.contains( preferredDoc, a ) ) {
				return -1;
			}

			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			if ( b === document || b.ownerDocument == preferredDoc &&
				find.contains( preferredDoc, b ) ) {
				return 1;
			}

			// Maintain original order
			return sortInput ?
				( indexOf.call( sortInput, a ) - indexOf.call( sortInput, b ) ) :
				0;
		}

		return compare & 4 ? -1 : 1;
	};

	return document;
}

find.matches = function( expr, elements ) {
	return find( expr, null, null, elements );
};

find.matchesSelector = function( elem, expr ) {
	setDocument( elem );

	if ( documentIsHTML &&
		!nonnativeSelectorCache[ expr + " " ] &&
		( !rbuggyQSA || !rbuggyQSA.test( expr ) ) ) {

		try {
			var ret = matches.call( elem, expr );

			// IE 9's matchesSelector returns false on disconnected nodes
			if ( ret || support.disconnectedMatch ||

					// As well, disconnected nodes are said to be in a document
					// fragment in IE 9
					elem.document && elem.document.nodeType !== 11 ) {
				return ret;
			}
		} catch ( e ) {
			nonnativeSelectorCache( expr, true );
		}
	}

	return find( expr, document, null, [ elem ] ).length > 0;
};

find.contains = function( context, elem ) {

	// Set document vars if needed
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( ( context.ownerDocument || context ) != document ) {
		setDocument( context );
	}
	return jQuery.contains( context, elem );
};


find.attr = function( elem, name ) {

	// Set document vars if needed
	// Support: IE 11+, Edge 17 - 18+
	// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
	// two documents; shallow comparisons work.
	// eslint-disable-next-line eqeqeq
	if ( ( elem.ownerDocument || elem ) != document ) {
		setDocument( elem );
	}

	var fn = Expr.attrHandle[ name.toLowerCase() ],

		// Don't get fooled by Object.prototype properties (see trac-13807)
		val = fn && hasOwn.call( Expr.attrHandle, name.toLowerCase() ) ?
			fn( elem, name, !documentIsHTML ) :
			undefined;

	if ( val !== undefined ) {
		return val;
	}

	return elem.getAttribute( name );
};

find.error = function( msg ) {
	throw new Error( "Syntax error, unrecognized expression: " + msg );
};

/**
 * Document sorting and removing duplicates
 * @param {ArrayLike} results
 */
jQuery.uniqueSort = function( results ) {
	var elem,
		duplicates = [],
		j = 0,
		i = 0;

	// Unless we *know* we can detect duplicates, assume their presence
	//
	// Support: Android <=4.0+
	// Testing for detecting duplicates is unpredictable so instead assume we can't
	// depend on duplicate detection in all browsers without a stable sort.
	hasDuplicate = !support.sortStable;
	sortInput = !support.sortStable && slice.call( results, 0 );
	sort.call( results, sortOrder );

	if ( hasDuplicate ) {
		while ( ( elem = results[ i++ ] ) ) {
			if ( elem === results[ i ] ) {
				j = duplicates.push( i );
			}
		}
		while ( j-- ) {
			splice.call( results, duplicates[ j ], 1 );
		}
	}

	// Clear input after sorting to release objects
	// See https://github.com/jquery/sizzle/pull/225
	sortInput = null;

	return results;
};

jQuery.fn.uniqueSort = function() {
	return this.pushStack( jQuery.uniqueSort( slice.apply( this ) ) );
};

Expr = jQuery.expr = {

	// Can be adjusted by the user
	cacheLength: 50,

	createPseudo: markFunction,

	match: matchExpr,

	attrHandle: {},

	find: {},

	relative: {
		">": { dir: "parentNode", first: true },
		" ": { dir: "parentNode" },
		"+": { dir: "previousSibling", first: true },
		"~": { dir: "previousSibling" }
	},

	preFilter: {
		ATTR: function( match ) {
			match[ 1 ] = match[ 1 ].replace( runescape, funescape );

			// Move the given value to match[3] whether quoted or unquoted
			match[ 3 ] = ( match[ 3 ] || match[ 4 ] || match[ 5 ] || "" )
				.replace( runescape, funescape );

			if ( match[ 2 ] === "~=" ) {
				match[ 3 ] = " " + match[ 3 ] + " ";
			}

			return match.slice( 0, 4 );
		},

		CHILD: function( match ) {

			/* matches from matchExpr["CHILD"]
				1 type (only|nth|...)
				2 what (child|of-type)
				3 argument (even|odd|\d*|\d*n([+-]\d+)?|...)
				4 xn-component of xn+y argument ([+-]?\d*n|)
				5 sign of xn-component
				6 x of xn-component
				7 sign of y-component
				8 y of y-component
			*/
			match[ 1 ] = match[ 1 ].toLowerCase();

			if ( match[ 1 ].slice( 0, 3 ) === "nth" ) {

				// nth-* requires argument
				if ( !match[ 3 ] ) {
					find.error( match[ 0 ] );
				}

				// numeric x and y parameters for Expr.filter.CHILD
				// remember that false/true cast respectively to 0/1
				match[ 4 ] = +( match[ 4 ] ?
					match[ 5 ] + ( match[ 6 ] || 1 ) :
					2 * ( match[ 3 ] === "even" || match[ 3 ] === "odd" )
				);
				match[ 5 ] = +( ( match[ 7 ] + match[ 8 ] ) || match[ 3 ] === "odd" );

			// other types prohibit arguments
			} else if ( match[ 3 ] ) {
				find.error( match[ 0 ] );
			}

			return match;
		},

		PSEUDO: function( match ) {
			var excess,
				unquoted = !match[ 6 ] && match[ 2 ];

			if ( matchExpr.CHILD.test( match[ 0 ] ) ) {
				return null;
			}

			// Accept quoted arguments as-is
			if ( match[ 3 ] ) {
				match[ 2 ] = match[ 4 ] || match[ 5 ] || "";

			// Strip excess characters from unquoted arguments
			} else if ( unquoted && rpseudo.test( unquoted ) &&

				// Get excess from tokenize (recursively)
				( excess = tokenize( unquoted, true ) ) &&

				// advance to the next closing parenthesis
				( excess = unquoted.indexOf( ")", unquoted.length - excess ) - unquoted.length ) ) {

				// excess is a negative index
				match[ 0 ] = match[ 0 ].slice( 0, excess );
				match[ 2 ] = unquoted.slice( 0, excess );
			}

			// Return only captures needed by the pseudo filter method (type and argument)
			return match.slice( 0, 3 );
		}
	},

	filter: {

		TAG: function( nodeNameSelector ) {
			var expectedNodeName = nodeNameSelector.replace( runescape, funescape ).toLowerCase();
			return nodeNameSelector === "*" ?
				function() {
					return true;
				} :
				function( elem ) {
					return nodeName( elem, expectedNodeName );
				};
		},

		CLASS: function( className ) {
			var pattern = classCache[ className + " " ];

			return pattern ||
				( pattern = new RegExp( "(^|" + whitespace + ")" + className +
					"(" + whitespace + "|$)" ) ) &&
				classCache( className, function( elem ) {
					return pattern.test(
						typeof elem.className === "string" && elem.className ||
							typeof elem.getAttribute !== "undefined" &&
								elem.getAttribute( "class" ) ||
							""
					);
				} );
		},

		ATTR: function( name, operator, check ) {
			return function( elem ) {
				var result = find.attr( elem, name );

				if ( result == null ) {
					return operator === "!=";
				}
				if ( !operator ) {
					return true;
				}

				result += "";

				if ( operator === "=" ) {
					return result === check;
				}
				if ( operator === "!=" ) {
					return result !== check;
				}
				if ( operator === "^=" ) {
					return check && result.indexOf( check ) === 0;
				}
				if ( operator === "*=" ) {
					return check && result.indexOf( check ) > -1;
				}
				if ( operator === "$=" ) {
					return check && result.slice( -check.length ) === check;
				}
				if ( operator === "~=" ) {
					return ( " " + result.replace( rwhitespace, " " ) + " " )
						.indexOf( check ) > -1;
				}
				if ( operator === "|=" ) {
					return result === check || result.slice( 0, check.length + 1 ) === check + "-";
				}

				return false;
			};
		},

		CHILD: function( type, what, _argument, first, last ) {
			var simple = type.slice( 0, 3 ) !== "nth",
				forward = type.slice( -4 ) !== "last",
				ofType = what === "of-type";

			return first === 1 && last === 0 ?

				// Shortcut for :nth-*(n)
				function( elem ) {
					return !!elem.parentNode;
				} :

				function( elem, _context, xml ) {
					var cache, outerCache, node, nodeIndex, start,
						dir = simple !== forward ? "nextSibling" : "previousSibling",
						parent = elem.parentNode,
						name = ofType && elem.nodeName.toLowerCase(),
						useCache = !xml && !ofType,
						diff = false;

					if ( parent ) {

						// :(first|last|only)-(child|of-type)
						if ( simple ) {
							while ( dir ) {
								node = elem;
								while ( ( node = node[ dir ] ) ) {
									if ( ofType ?
										nodeName( node, name ) :
										node.nodeType === 1 ) {

										return false;
									}
								}

								// Reverse direction for :only-* (if we haven't yet done so)
								start = dir = type === "only" && !start && "nextSibling";
							}
							return true;
						}

						start = [ forward ? parent.firstChild : parent.lastChild ];

						// non-xml :nth-child(...) stores cache data on `parent`
						if ( forward && useCache ) {

							// Seek `elem` from a previously-cached index
							outerCache = parent[ expando ] || ( parent[ expando ] = {} );
							cache = outerCache[ type ] || [];
							nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
							diff = nodeIndex && cache[ 2 ];
							node = nodeIndex && parent.childNodes[ nodeIndex ];

							while ( ( node = ++nodeIndex && node && node[ dir ] ||

								// Fallback to seeking `elem` from the start
								( diff = nodeIndex = 0 ) || start.pop() ) ) {

								// When found, cache indexes on `parent` and break
								if ( node.nodeType === 1 && ++diff && node === elem ) {
									outerCache[ type ] = [ dirruns, nodeIndex, diff ];
									break;
								}
							}

						} else {

							// Use previously-cached element index if available
							if ( useCache ) {
								outerCache = elem[ expando ] || ( elem[ expando ] = {} );
								cache = outerCache[ type ] || [];
								nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
								diff = nodeIndex;
							}

							// xml :nth-child(...)
							// or :nth-last-child(...) or :nth(-last)?-of-type(...)
							if ( diff === false ) {

								// Use the same loop as above to seek `elem` from the start
								while ( ( node = ++nodeIndex && node && node[ dir ] ||
									( diff = nodeIndex = 0 ) || start.pop() ) ) {

									if ( ( ofType ?
										nodeName( node, name ) :
										node.nodeType === 1 ) &&
										++diff ) {

										// Cache the index of each encountered element
										if ( useCache ) {
											outerCache = node[ expando ] ||
												( node[ expando ] = {} );
											outerCache[ type ] = [ dirruns, diff ];
										}

										if ( node === elem ) {
											break;
										}
									}
								}
							}
						}

						// Incorporate the offset, then check against cycle size
						diff -= last;
						return diff === first || ( diff % first === 0 && diff / first >= 0 );
					}
				};
		},

		PSEUDO: function( pseudo, argument ) {

			// pseudo-class names are case-insensitive
			// https://www.w3.org/TR/selectors/#pseudo-classes
			// Prioritize by case sensitivity in case custom pseudos are added with uppercase letters
			// Remember that setFilters inherits from pseudos
			var args,
				fn = Expr.pseudos[ pseudo ] || Expr.setFilters[ pseudo.toLowerCase() ] ||
					find.error( "unsupported pseudo: " + pseudo );

			// The user may use createPseudo to indicate that
			// arguments are needed to create the filter function
			// just as jQuery does
			if ( fn[ expando ] ) {
				return fn( argument );
			}

			// But maintain support for old signatures
			if ( fn.length > 1 ) {
				args = [ pseudo, pseudo, "", argument ];
				return Expr.setFilters.hasOwnProperty( pseudo.toLowerCase() ) ?
					markFunction( function( seed, matches ) {
						var idx,
							matched = fn( seed, argument ),
							i = matched.length;
						while ( i-- ) {
							idx = indexOf.call( seed, matched[ i ] );
							seed[ idx ] = !( matches[ idx ] = matched[ i ] );
						}
					} ) :
					function( elem ) {
						return fn( elem, 0, args );
					};
			}

			return fn;
		}
	},

	pseudos: {

		// Potentially complex pseudos
		not: markFunction( function( selector ) {

			// Trim the selector passed to compile
			// to avoid treating leading and trailing
			// spaces as combinators
			var input = [],
				results = [],
				matcher = compile( selector.replace( rtrimCSS, "$1" ) );

			return matcher[ expando ] ?
				markFunction( function( seed, matches, _context, xml ) {
					var elem,
						unmatched = matcher( seed, null, xml, [] ),
						i = seed.length;

					// Match elements unmatched by `matcher`
					while ( i-- ) {
						if ( ( elem = unmatched[ i ] ) ) {
							seed[ i ] = !( matches[ i ] = elem );
						}
					}
				} ) :
				function( elem, _context, xml ) {
					input[ 0 ] = elem;
					matcher( input, null, xml, results );

					// Don't keep the element
					// (see https://github.com/jquery/sizzle/issues/299)
					input[ 0 ] = null;
					return !results.pop();
				};
		} ),

		has: markFunction( function( selector ) {
			return function( elem ) {
				return find( selector, elem ).length > 0;
			};
		} ),

		contains: markFunction( function( text ) {
			text = text.replace( runescape, funescape );
			return function( elem ) {
				return ( elem.textContent || jQuery.text( elem ) ).indexOf( text ) > -1;
			};
		} ),

		// "Whether an element is represented by a :lang() selector
		// is based solely on the element's language value
		// being equal to the identifier C,
		// or beginning with the identifier C immediately followed by "-".
		// The matching of C against the element's language value is performed case-insensitively.
		// The identifier C does not have to be a valid language name."
		// https://www.w3.org/TR/selectors/#lang-pseudo
		lang: markFunction( function( lang ) {

			// lang value must be a valid identifier
			if ( !ridentifier.test( lang || "" ) ) {
				find.error( "unsupported lang: " + lang );
			}
			lang = lang.replace( runescape, funescape ).toLowerCase();
			return function( elem ) {
				var elemLang;
				do {
					if ( ( elemLang = documentIsHTML ?
						elem.lang :
						elem.getAttribute( "xml:lang" ) || elem.getAttribute( "lang" ) ) ) {

						elemLang = elemLang.toLowerCase();
						return elemLang === lang || elemLang.indexOf( lang + "-" ) === 0;
					}
				} while ( ( elem = elem.parentNode ) && elem.nodeType === 1 );
				return false;
			};
		} ),

		// Miscellaneous
		target: function( elem ) {
			var hash = window.location && window.location.hash;
			return hash && hash.slice( 1 ) === elem.id;
		},

		root: function( elem ) {
			return elem === documentElement;
		},

		focus: function( elem ) {
			return elem === safeActiveElement() &&
				document.hasFocus() &&
				!!( elem.type || elem.href || ~elem.tabIndex );
		},

		// Boolean properties
		enabled: createDisabledPseudo( false ),
		disabled: createDisabledPseudo( true ),

		checked: function( elem ) {

			// In CSS3, :checked should return both checked and selected elements
			// https://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked
			return ( nodeName( elem, "input" ) && !!elem.checked ) ||
				( nodeName( elem, "option" ) && !!elem.selected );
		},

		selected: function( elem ) {

			// Support: IE <=11+
			// Accessing the selectedIndex property
			// forces the browser to treat the default option as
			// selected when in an optgroup.
			if ( elem.parentNode ) {
				// eslint-disable-next-line no-unused-expressions
				elem.parentNode.selectedIndex;
			}

			return elem.selected === true;
		},

		// Contents
		empty: function( elem ) {

			// https://www.w3.org/TR/selectors/#empty-pseudo
			// :empty is negated by element (1) or content nodes (text: 3; cdata: 4; entity ref: 5),
			//   but not by others (comment: 8; processing instruction: 7; etc.)
			// nodeType < 6 works because attributes (2) do not appear as children
			for ( elem = elem.firstChild; elem; elem = elem.nextSibling ) {
				if ( elem.nodeType < 6 ) {
					return false;
				}
			}
			return true;
		},

		parent: function( elem ) {
			return !Expr.pseudos.empty( elem );
		},

		// Element/input types
		header: function( elem ) {
			return rheader.test( elem.nodeName );
		},

		input: function( elem ) {
			return rinputs.test( elem.nodeName );
		},

		button: function( elem ) {
			return nodeName( elem, "input" ) && elem.type === "button" ||
				nodeName( elem, "button" );
		},

		text: function( elem ) {
			var attr;
			return nodeName( elem, "input" ) && elem.type === "text" &&

				// Support: IE <10 only
				// New HTML5 attribute values (e.g., "search") appear
				// with elem.type === "text"
				( ( attr = elem.getAttribute( "type" ) ) == null ||
					attr.toLowerCase() === "text" );
		},

		// Position-in-collection
		first: createPositionalPseudo( function() {
			return [ 0 ];
		} ),

		last: createPositionalPseudo( function( _matchIndexes, length ) {
			return [ length - 1 ];
		} ),

		eq: createPositionalPseudo( function( _matchIndexes, length, argument ) {
			return [ argument < 0 ? argument + length : argument ];
		} ),

		even: createPositionalPseudo( function( matchIndexes, length ) {
			var i = 0;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		odd: createPositionalPseudo( function( matchIndexes, length ) {
			var i = 1;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		lt: createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i;

			if ( argument < 0 ) {
				i = argument + length;
			} else if ( argument > length ) {
				i = length;
			} else {
				i = argument;
			}

			for ( ; --i >= 0; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		gt: createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i = argument < 0 ? argument + length : argument;
			for ( ; ++i < length; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} )
	}
};

Expr.pseudos.nth = Expr.pseudos.eq;

// Add button/input type pseudos
for ( i in { radio: true, checkbox: true, file: true, password: true, image: true } ) {
	Expr.pseudos[ i ] = createInputPseudo( i );
}
for ( i in { submit: true, reset: true } ) {
	Expr.pseudos[ i ] = createButtonPseudo( i );
}

// Easy API for creating new setFilters
function setFilters() {}
setFilters.prototype = Expr.filters = Expr.pseudos;
Expr.setFilters = new setFilters();

function tokenize( selector, parseOnly ) {
	var matched, match, tokens, type,
		soFar, groups, preFilters,
		cached = tokenCache[ selector + " " ];

	if ( cached ) {
		return parseOnly ? 0 : cached.slice( 0 );
	}

	soFar = selector;
	groups = [];
	preFilters = Expr.preFilter;

	while ( soFar ) {

		// Comma and first run
		if ( !matched || ( match = rcomma.exec( soFar ) ) ) {
			if ( match ) {

				// Don't consume trailing commas as valid
				soFar = soFar.slice( match[ 0 ].length ) || soFar;
			}
			groups.push( ( tokens = [] ) );
		}

		matched = false;

		// Combinators
		if ( ( match = rleadingCombinator.exec( soFar ) ) ) {
			matched = match.shift();
			tokens.push( {
				value: matched,

				// Cast descendant combinators to space
				type: match[ 0 ].replace( rtrimCSS, " " )
			} );
			soFar = soFar.slice( matched.length );
		}

		// Filters
		for ( type in Expr.filter ) {
			if ( ( match = matchExpr[ type ].exec( soFar ) ) && ( !preFilters[ type ] ||
				( match = preFilters[ type ]( match ) ) ) ) {
				matched = match.shift();
				tokens.push( {
					value: matched,
					type: type,
					matches: match
				} );
				soFar = soFar.slice( matched.length );
			}
		}

		if ( !matched ) {
			break;
		}
	}

	// Return the length of the invalid excess
	// if we're just parsing
	// Otherwise, throw an error or return tokens
	if ( parseOnly ) {
		return soFar.length;
	}

	return soFar ?
		find.error( selector ) :

		// Cache the tokens
		tokenCache( selector, groups ).slice( 0 );
}

function toSelector( tokens ) {
	var i = 0,
		len = tokens.length,
		selector = "";
	for ( ; i < len; i++ ) {
		selector += tokens[ i ].value;
	}
	return selector;
}

function addCombinator( matcher, combinator, base ) {
	var dir = combinator.dir,
		skip = combinator.next,
		key = skip || dir,
		checkNonElements = base && key === "parentNode",
		doneName = done++;

	return combinator.first ?

		// Check against closest ancestor/preceding element
		function( elem, context, xml ) {
			while ( ( elem = elem[ dir ] ) ) {
				if ( elem.nodeType === 1 || checkNonElements ) {
					return matcher( elem, context, xml );
				}
			}
			return false;
		} :

		// Check against all ancestor/preceding elements
		function( elem, context, xml ) {
			var oldCache, outerCache,
				newCache = [ dirruns, doneName ];

			// We can't set arbitrary data on XML nodes, so they don't benefit from combinator caching
			if ( xml ) {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						if ( matcher( elem, context, xml ) ) {
							return true;
						}
					}
				}
			} else {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						outerCache = elem[ expando ] || ( elem[ expando ] = {} );

						if ( skip && nodeName( elem, skip ) ) {
							elem = elem[ dir ] || elem;
						} else if ( ( oldCache = outerCache[ key ] ) &&
							oldCache[ 0 ] === dirruns && oldCache[ 1 ] === doneName ) {

							// Assign to newCache so results back-propagate to previous elements
							return ( newCache[ 2 ] = oldCache[ 2 ] );
						} else {

							// Reuse newcache so results back-propagate to previous elements
							outerCache[ key ] = newCache;

							// A match means we're done; a fail means we have to keep checking
							if ( ( newCache[ 2 ] = matcher( elem, context, xml ) ) ) {
								return true;
							}
						}
					}
				}
			}
			return false;
		};
}

function elementMatcher( matchers ) {
	return matchers.length > 1 ?
		function( elem, context, xml ) {
			var i = matchers.length;
			while ( i-- ) {
				if ( !matchers[ i ]( elem, context, xml ) ) {
					return false;
				}
			}
			return true;
		} :
		matchers[ 0 ];
}

function multipleContexts( selector, contexts, results ) {
	var i = 0,
		len = contexts.length;
	for ( ; i < len; i++ ) {
		find( selector, contexts[ i ], results );
	}
	return results;
}

function condense( unmatched, map, filter, context, xml ) {
	var elem,
		newUnmatched = [],
		i = 0,
		len = unmatched.length,
		mapped = map != null;

	for ( ; i < len; i++ ) {
		if ( ( elem = unmatched[ i ] ) ) {
			if ( !filter || filter( elem, context, xml ) ) {
				newUnmatched.push( elem );
				if ( mapped ) {
					map.push( i );
				}
			}
		}
	}

	return newUnmatched;
}

function setMatcher( preFilter, selector, matcher, postFilter, postFinder, postSelector ) {
	if ( postFilter && !postFilter[ expando ] ) {
		postFilter = setMatcher( postFilter );
	}
	if ( postFinder && !postFinder[ expando ] ) {
		postFinder = setMatcher( postFinder, postSelector );
	}
	return markFunction( function( seed, results, context, xml ) {
		var temp, i, elem, matcherOut,
			preMap = [],
			postMap = [],
			preexisting = results.length,

			// Get initial elements from seed or context
			elems = seed ||
				multipleContexts( selector || "*",
					context.nodeType ? [ context ] : context, [] ),

			// Prefilter to get matcher input, preserving a map for seed-results synchronization
			matcherIn = preFilter && ( seed || !selector ) ?
				condense( elems, preMap, preFilter, context, xml ) :
				elems;

		if ( matcher ) {

			// If we have a postFinder, or filtered seed, or non-seed postFilter
			// or preexisting results,
			matcherOut = postFinder || ( seed ? preFilter : preexisting || postFilter ) ?

				// ...intermediate processing is necessary
				[] :

				// ...otherwise use results directly
				results;

			// Find primary matches
			matcher( matcherIn, matcherOut, context, xml );
		} else {
			matcherOut = matcherIn;
		}

		// Apply postFilter
		if ( postFilter ) {
			temp = condense( matcherOut, postMap );
			postFilter( temp, [], context, xml );

			// Un-match failing elements by moving them back to matcherIn
			i = temp.length;
			while ( i-- ) {
				if ( ( elem = temp[ i ] ) ) {
					matcherOut[ postMap[ i ] ] = !( matcherIn[ postMap[ i ] ] = elem );
				}
			}
		}

		if ( seed ) {
			if ( postFinder || preFilter ) {
				if ( postFinder ) {

					// Get the final matcherOut by condensing this intermediate into postFinder contexts
					temp = [];
					i = matcherOut.length;
					while ( i-- ) {
						if ( ( elem = matcherOut[ i ] ) ) {

							// Restore matcherIn since elem is not yet a final match
							temp.push( ( matcherIn[ i ] = elem ) );
						}
					}
					postFinder( null, ( matcherOut = [] ), temp, xml );
				}

				// Move matched elements from seed to results to keep them synchronized
				i = matcherOut.length;
				while ( i-- ) {
					if ( ( elem = matcherOut[ i ] ) &&
						( temp = postFinder ? indexOf.call( seed, elem ) : preMap[ i ] ) > -1 ) {

						seed[ temp ] = !( results[ temp ] = elem );
					}
				}
			}

		// Add elements to results, through postFinder if defined
		} else {
			matcherOut = condense(
				matcherOut === results ?
					matcherOut.splice( preexisting, matcherOut.length ) :
					matcherOut
			);
			if ( postFinder ) {
				postFinder( null, results, matcherOut, xml );
			} else {
				push.apply( results, matcherOut );
			}
		}
	} );
}

function matcherFromTokens( tokens ) {
	var checkContext, matcher, j,
		len = tokens.length,
		leadingRelative = Expr.relative[ tokens[ 0 ].type ],
		implicitRelative = leadingRelative || Expr.relative[ " " ],
		i = leadingRelative ? 1 : 0,

		// The foundational matcher ensures that elements are reachable from top-level context(s)
		matchContext = addCombinator( function( elem ) {
			return elem === checkContext;
		}, implicitRelative, true ),
		matchAnyContext = addCombinator( function( elem ) {
			return indexOf.call( checkContext, elem ) > -1;
		}, implicitRelative, true ),
		matchers = [ function( elem, context, xml ) {

			// Support: IE 11+, Edge 17 - 18+
			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
			// two documents; shallow comparisons work.
			// eslint-disable-next-line eqeqeq
			var ret = ( !leadingRelative && ( xml || context != outermostContext ) ) || (
				( checkContext = context ).nodeType ?
					matchContext( elem, context, xml ) :
					matchAnyContext( elem, context, xml ) );

			// Avoid hanging onto element
			// (see https://github.com/jquery/sizzle/issues/299)
			checkContext = null;
			return ret;
		} ];

	for ( ; i < len; i++ ) {
		if ( ( matcher = Expr.relative[ tokens[ i ].type ] ) ) {
			matchers = [ addCombinator( elementMatcher( matchers ), matcher ) ];
		} else {
			matcher = Expr.filter[ tokens[ i ].type ].apply( null, tokens[ i ].matches );

			// Return special upon seeing a positional matcher
			if ( matcher[ expando ] ) {

				// Find the next relative operator (if any) for proper handling
				j = ++i;
				for ( ; j < len; j++ ) {
					if ( Expr.relative[ tokens[ j ].type ] ) {
						break;
					}
				}
				return setMatcher(
					i > 1 && elementMatcher( matchers ),
					i > 1 && toSelector(

						// If the preceding token was a descendant combinator, insert an implicit any-element `*`
						tokens.slice( 0, i - 1 )
							.concat( { value: tokens[ i - 2 ].type === " " ? "*" : "" } )
					).replace( rtrimCSS, "$1" ),
					matcher,
					i < j && matcherFromTokens( tokens.slice( i, j ) ),
					j < len && matcherFromTokens( ( tokens = tokens.slice( j ) ) ),
					j < len && toSelector( tokens )
				);
			}
			matchers.push( matcher );
		}
	}

	return elementMatcher( matchers );
}

function matcherFromGroupMatchers( elementMatchers, setMatchers ) {
	var bySet = setMatchers.length > 0,
		byElement = elementMatchers.length > 0,
		superMatcher = function( seed, context, xml, results, outermost ) {
			var elem, j, matcher,
				matchedCount = 0,
				i = "0",
				unmatched = seed && [],
				setMatched = [],
				contextBackup = outermostContext,

				// We must always have either seed elements or outermost context
				elems = seed || byElement && Expr.find.TAG( "*", outermost ),

				// Use integer dirruns iff this is the outermost matcher
				dirrunsUnique = ( dirruns += contextBackup == null ? 1 : Math.random() || 0.1 ),
				len = elems.length;

			if ( outermost ) {

				// Support: IE 11+, Edge 17 - 18+
				// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
				// two documents; shallow comparisons work.
				// eslint-disable-next-line eqeqeq
				outermostContext = context == document || context || outermost;
			}

			// Add elements passing elementMatchers directly to results
			// Support: iOS <=7 - 9 only
			// Tolerate NodeList properties (IE: "length"; Safari: <number>) matching
			// elements by id. (see trac-14142)
			for ( ; i !== len && ( elem = elems[ i ] ) != null; i++ ) {
				if ( byElement && elem ) {
					j = 0;

					// Support: IE 11+, Edge 17 - 18+
					// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
					// two documents; shallow comparisons work.
					// eslint-disable-next-line eqeqeq
					if ( !context && elem.ownerDocument != document ) {
						setDocument( elem );
						xml = !documentIsHTML;
					}
					while ( ( matcher = elementMatchers[ j++ ] ) ) {
						if ( matcher( elem, context || document, xml ) ) {
							push.call( results, elem );
							break;
						}
					}
					if ( outermost ) {
						dirruns = dirrunsUnique;
					}
				}

				// Track unmatched elements for set filters
				if ( bySet ) {

					// They will have gone through all possible matchers
					if ( ( elem = !matcher && elem ) ) {
						matchedCount--;
					}

					// Lengthen the array for every element, matched or not
					if ( seed ) {
						unmatched.push( elem );
					}
				}
			}

			// `i` is now the count of elements visited above, and adding it to `matchedCount`
			// makes the latter nonnegative.
			matchedCount += i;

			// Apply set filters to unmatched elements
			// NOTE: This can be skipped if there are no unmatched elements (i.e., `matchedCount`
			// equals `i`), unless we didn't visit _any_ elements in the above loop because we have
			// no element matchers and no seed.
			// Incrementing an initially-string "0" `i` allows `i` to remain a string only in that
			// case, which will result in a "00" `matchedCount` that differs from `i` but is also
			// numerically zero.
			if ( bySet && i !== matchedCount ) {
				j = 0;
				while ( ( matcher = setMatchers[ j++ ] ) ) {
					matcher( unmatched, setMatched, context, xml );
				}

				if ( seed ) {

					// Reintegrate element matches to eliminate the need for sorting
					if ( matchedCount > 0 ) {
						while ( i-- ) {
							if ( !( unmatched[ i ] || setMatched[ i ] ) ) {
								setMatched[ i ] = pop.call( results );
							}
						}
					}

					// Discard index placeholder values to get only actual matches
					setMatched = condense( setMatched );
				}

				// Add matches to results
				push.apply( results, setMatched );

				// Seedless set matches succeeding multiple successful matchers stipulate sorting
				if ( outermost && !seed && setMatched.length > 0 &&
					( matchedCount + setMatchers.length ) > 1 ) {

					jQuery.uniqueSort( results );
				}
			}

			// Override manipulation of globals by nested matchers
			if ( outermost ) {
				dirruns = dirrunsUnique;
				outermostContext = contextBackup;
			}

			return unmatched;
		};

	return bySet ?
		markFunction( superMatcher ) :
		superMatcher;
}

function compile( selector, match /* Internal Use Only */ ) {
	var i,
		setMatchers = [],
		elementMatchers = [],
		cached = compilerCache[ selector + " " ];

	if ( !cached ) {

		// Generate a function of recursive functions that can be used to check each element
		if ( !match ) {
			match = tokenize( selector );
		}
		i = match.length;
		while ( i-- ) {
			cached = matcherFromTokens( match[ i ] );
			if ( cached[ expando ] ) {
				setMatchers.push( cached );
			} else {
				elementMatchers.push( cached );
			}
		}

		// Cache the compiled function
		cached = compilerCache( selector,
			matcherFromGroupMatchers( elementMatchers, setMatchers ) );

		// Save selector and tokenization
		cached.selector = selector;
	}
	return cached;
}

/**
 * A low-level selection function that works with jQuery's compiled
 *  selector functions
 * @param {String|Function} selector A selector or a pre-compiled
 *  selector function built with jQuery selector compile
 * @param {Element} context
 * @param {Array} [results]
 * @param {Array} [seed] A set of elements to match against
 */
function select( selector, context, results, seed ) {
	var i, tokens, token, type, find,
		compiled = typeof selector === "function" && selector,
		match = !seed && tokenize( ( selector = compiled.selector || selector ) );

	results = results || [];

	// Try to minimize operations if there is only one selector in the list and no seed
	// (the latter of which guarantees us context)
	if ( match.length === 1 ) {

		// Reduce context if the leading compound selector is an ID
		tokens = match[ 0 ] = match[ 0 ].slice( 0 );
		if ( tokens.length > 2 && ( token = tokens[ 0 ] ).type === "ID" &&
				context.nodeType === 9 && documentIsHTML && Expr.relative[ tokens[ 1 ].type ] ) {

			context = ( Expr.find.ID(
				token.matches[ 0 ].replace( runescape, funescape ),
				context
			) || [] )[ 0 ];
			if ( !context ) {
				return results;

			// Precompiled matchers will still verify ancestry, so step up a level
			} else if ( compiled ) {
				context = context.parentNode;
			}

			selector = selector.slice( tokens.shift().value.length );
		}

		// Fetch a seed set for right-to-left matching
		i = matchExpr.needsContext.test( selector ) ? 0 : tokens.length;
		while ( i-- ) {
			token = tokens[ i ];

			// Abort if we hit a combinator
			if ( Expr.relative[ ( type = token.type ) ] ) {
				break;
			}
			if ( ( find = Expr.find[ type ] ) ) {

				// Search, expanding context for leading sibling combinators
				if ( ( seed = find(
					token.matches[ 0 ].replace( runescape, funescape ),
					rsibling.test( tokens[ 0 ].type ) &&
						testContext( context.parentNode ) || context
				) ) ) {

					// If seed is empty or no tokens remain, we can return early
					tokens.splice( i, 1 );
					selector = seed.length && toSelector( tokens );
					if ( !selector ) {
						push.apply( results, seed );
						return results;
					}

					break;
				}
			}
		}
	}

	// Compile and execute a filtering function if one is not provided
	// Provide `match` to avoid retokenization if we modified the selector above
	( compiled || compile( selector, match ) )(
		seed,
		context,
		!documentIsHTML,
		results,
		!context || rsibling.test( selector ) && testContext( context.parentNode ) || context
	);
	return results;
}

// One-time assignments

// Support: Android <=4.0 - 4.1+
// Sort stability
support.sortStable = expando.split( "" ).sort( sortOrder ).join( "" ) === expando;

// Initialize against the default document
setDocument();

// Support: Android <=4.0 - 4.1+
// Detached nodes confoundingly follow *each other*
support.sortDetached = assert( function( el ) {

	// Should return 1, but returns 4 (following)
	return el.compareDocumentPosition( document.createElement( "fieldset" ) ) & 1;
} );

jQuery.find = find;

// Deprecated
jQuery.expr[ ":" ] = jQuery.expr.pseudos;
jQuery.unique = jQuery.uniqueSort;

// These have always been private, but they used to be documented as part of
// Sizzle so let's maintain them for now for backwards compatibility purposes.
find.compile = compile;
find.select = select;
find.setDocument = setDocument;
find.tokenize = tokenize;

find.escape = jQuery.escapeSelector;
find.getText = jQuery.text;
find.isXML = jQuery.isXMLDoc;
find.selectors = jQuery.expr;
find.support = jQuery.support;
find.uniqueSort = jQuery.uniqueSort;

	/* eslint-enable */

} )();


var dir = function( elem, dir, until ) {
	var matched = [],
		truncate = until !== undefined;

	while ( ( elem = elem[ dir ] ) && elem.nodeType !== 9 ) {
		if ( elem.nodeType === 1 ) {
			if ( truncate && jQuery( elem ).is( until ) ) {
				break;
			}
			matched.push( elem );
		}
	}
	return matched;
};


var siblings = function( n, elem ) {
	var matched = [];

	for ( ; n; n = n.nextSibling ) {
		if ( n.nodeType === 1 && n !== elem ) {
			matched.push( n );
		}
	}

	return matched;
};


var rneedsContext = jQuery.expr.match.needsContext;

var rsingleTag = ( /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i );



// Implement the identical functionality for filter and not
function winnow( elements, qualifier, not ) {
	if ( isFunction( qualifier ) ) {
		return jQuery.grep( elements, function( elem, i ) {
			return !!qualifier.call( elem, i, elem ) !== not;
		} );
	}

	// Single element
	if ( qualifier.nodeType ) {
		return jQuery.grep( elements, function( elem ) {
			return ( elem === qualifier ) !== not;
		} );
	}

	// Arraylike of elements (jQuery, arguments, Array)
	if ( typeof qualifier !== "string" ) {
		return jQuery.grep( elements, function( elem ) {
			return ( indexOf.call( qualifier, elem ) > -1 ) !== not;
		} );
	}

	// Filtered directly for both simple and complex selectors
	return jQuery.filter( qualifier, elements, not );
}

jQuery.filter = function( expr, elems, not ) {
	var elem = elems[ 0 ];

	if ( not ) {
		expr = ":not(" + expr + ")";
	}

	if ( elems.length === 1 && elem.nodeType === 1 ) {
		return jQuery.find.matchesSelector( elem, expr ) ? [ elem ] : [];
	}

	return jQuery.find.matches( expr, jQuery.grep( elems, function( elem ) {
		return elem.nodeType === 1;
	} ) );
};

jQuery.fn.extend( {
	find: function( selector ) {
		var i, ret,
			len = this.length,
			self = this;

		if ( typeof selector !== "string" ) {
			return this.pushStack( jQuery( selector ).filter( function() {
				for ( i = 0; i < len; i++ ) {
					if ( jQuery.contains( self[ i ], this ) ) {
						return true;
					}
				}
			} ) );
		}

		ret = this.pushStack( [] );

		for ( i = 0; i < len; i++ ) {
			jQuery.find( selector, self[ i ], ret );
		}

		return len > 1 ? jQuery.uniqueSort( ret ) : ret;
	},
	filter: function( selector ) {
		return this.pushStack( winnow( this, selector || [], false ) );
	},
	not: function( selector ) {
		return this.pushStack( winnow( this, selector || [], true ) );
	},
	is: function( selector ) {
		return !!winnow(
			this,

			// If this is a positional/relative selector, check membership in the returned set
			// so $("p:first").is("p:last") won't return true for a doc with two "p".
			typeof selector === "string" && rneedsContext.test( selector ) ?
				jQuery( selector ) :
				selector || [],
			false
		).length;
	}
} );


// Initialize a jQuery object


// A central reference to the root jQuery(document)
var rootjQuery,

	// A simple way to check for HTML strings
	// Prioritize #id over <tag> to avoid XSS via location.hash (trac-9521)
	// Strict HTML recognition (trac-11290: must start with <)
	// Shortcut simple #id case for speed
	rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,

	init = jQuery.fn.init = function( selector, context, root ) {
		var match, elem;

		// HANDLE: $(""), $(null), $(undefined), $(false)
		if ( !selector ) {
			return this;
		}

		// Method init() accepts an alternate rootjQuery
		// so migrate can support jQuery.sub (gh-2101)
		root = root || rootjQuery;

		// Handle HTML strings
		if ( typeof selector === "string" ) {
			if ( selector[ 0 ] === "<" &&
				selector[ selector.length - 1 ] === ">" &&
				selector.length >= 3 ) {

				// Assume that strings that start and end with <> are HTML and skip the regex check
				match = [ null, selector, null ];

			} else {
				match = rquickExpr.exec( selector );
			}

			// Match html or make sure no context is specified for #id
			if ( match && ( match[ 1 ] || !context ) ) {

				// HANDLE: $(html) -> $(array)
				if ( match[ 1 ] ) {
					context = context instanceof jQuery ? context[ 0 ] : context;

					// Option to run scripts is true for back-compat
					// Intentionally let the error be thrown if parseHTML is not present
					jQuery.merge( this, jQuery.parseHTML(
						match[ 1 ],
						context && context.nodeType ? context.ownerDocument || context : document,
						true
					) );

					// HANDLE: $(html, props)
					if ( rsingleTag.test( match[ 1 ] ) && jQuery.isPlainObject( context ) ) {
						for ( match in context ) {

							// Properties of context are called as methods if possible
							if ( isFunction( this[ match ] ) ) {
								this[ match ]( context[ match ] );

							// ...and otherwise set as attributes
							} else {
								this.attr( match, context[ match ] );
							}
						}
					}

					return this;

				// HANDLE: $(#id)
				} else {
					elem = document.getElementById( match[ 2 ] );

					if ( elem ) {

						// Inject the element directly into the jQuery object
						this[ 0 ] = elem;
						this.length = 1;
					}
					return this;
				}

			// HANDLE: $(expr, $(...))
			} else if ( !context || context.jquery ) {
				return ( context || root ).find( selector );

			// HANDLE: $(expr, context)
			// (which is just equivalent to: $(context).find(expr)
			} else {
				return this.constructor( context ).find( selector );
			}

		// HANDLE: $(DOMElement)
		} else if ( selector.nodeType ) {
			this[ 0 ] = selector;
			this.length = 1;
			return this;

		// HANDLE: $(function)
		// Shortcut for document ready
		} else if ( isFunction( selector ) ) {
			return root.ready !== undefined ?
				root.ready( selector ) :

				// Execute immediately if ready is not present
				selector( jQuery );
		}

		return jQuery.makeArray( selector, this );
	};

// Give the init function the jQuery prototype for later instantiation
init.prototype = jQuery.fn;

// Initialize central reference
rootjQuery = jQuery( document );


var rparentsprev = /^(?:parents|prev(?:Until|All))/,

	// Methods guaranteed to produce a unique set when starting from a unique set
	guaranteedUnique = {
		children: true,
		contents: true,
		next: true,
		prev: true
	};

jQuery.fn.extend( {
	has: function( target ) {
		var targets = jQuery( target, this ),
			l = targets.length;

		return this.filter( function() {
			var i = 0;
			for ( ; i < l; i++ ) {
				if ( jQuery.contains( this, targets[ i ] ) ) {
					return true;
				}
			}
		} );
	},

	closest: function( selectors, context ) {
		var cur,
			i = 0,
			l = this.length,
			matched = [],
			targets = typeof selectors !== "string" && jQuery( selectors );

		// Positional selectors never match, since there's no _selection_ context
		if ( !rneedsContext.test( selectors ) ) {
			for ( ; i < l; i++ ) {
				for ( cur = this[ i ]; cur && cur !== context; cur = cur.parentNode ) {

					// Always skip document fragments
					if ( cur.nodeType < 11 && ( targets ?
						targets.index( cur ) > -1 :

						// Don't pass non-elements to jQuery#find
						cur.nodeType === 1 &&
							jQuery.find.matchesSelector( cur, selectors ) ) ) {

						matched.push( cur );
						break;
					}
				}
			}
		}

		return this.pushStack( matched.length > 1 ? jQuery.uniqueSort( matched ) : matched );
	},

	// Determine the position of an element within the set
	index: function( elem ) {

		// No argument, return index in parent
		if ( !elem ) {
			return ( this[ 0 ] && this[ 0 ].parentNode ) ? this.first().prevAll().length : -1;
		}

		// Index in selector
		if ( typeof elem === "string" ) {
			return indexOf.call( jQuery( elem ), this[ 0 ] );
		}

		// Locate the position of the desired element
		return indexOf.call( this,

			// If it receives a jQuery object, the first element is used
			elem.jquery ? elem[ 0 ] : elem
		);
	},

	add: function( selector, context ) {
		return this.pushStack(
			jQuery.uniqueSort(
				jQuery.merge( this.get(), jQuery( selector, context ) )
			)
		);
	},

	addBack: function( selector ) {
		return this.add( selector == null ?
			this.prevObject : this.prevObject.filter( selector )
		);
	}
} );

function sibling( cur, dir ) {
	while ( ( cur = cur[ dir ] ) && cur.nodeType !== 1 ) {}
	return cur;
}

jQuery.each( {
	parent: function( elem ) {
		var parent = elem.parentNode;
		return parent && parent.nodeType !== 11 ? parent : null;
	},
	parents: function( elem ) {
		return dir( elem, "parentNode" );
	},
	parentsUntil: function( elem, _i, until ) {
		return dir( elem, "parentNode", until );
	},
	next: function( elem ) {
		return sibling( elem, "nextSibling" );
	},
	prev: function( elem ) {
		return sibling( elem, "previousSibling" );
	},
	nextAll: function( elem ) {
		return dir( elem, "nextSibling" );
	},
	prevAll: function( elem ) {
		return dir( elem, "previousSibling" );
	},
	nextUntil: function( elem, _i, until ) {
		return dir( elem, "nextSibling", until );
	},
	prevUntil: function( elem, _i, until ) {
		return dir( elem, "previousSibling", until );
	},
	siblings: function( elem ) {
		return siblings( ( elem.parentNode || {} ).firstChild, elem );
	},
	children: function( elem ) {
		return siblings( elem.firstChild );
	},
	contents: function( elem ) {
		if ( elem.contentDocument != null &&

			// Support: IE 11+
			// <object> elements with no `data` attribute has an object
			// `contentDocument` with a `null` prototype.
			getProto( elem.contentDocument ) ) {

			return elem.contentDocument;
		}

		// Support: IE 9 - 11 only, iOS 7 only, Android Browser <=4.3 only
		// Treat the template element as a regular one in browsers that
		// don't support it.
		if ( nodeName( elem, "template" ) ) {
			elem = elem.content || elem;
		}

		return jQuery.merge( [], elem.childNodes );
	}
}, function( name, fn ) {
	jQuery.fn[ name ] = function( until, selector ) {
		var matched = jQuery.map( this, fn, until );

		if ( name.slice( -5 ) !== "Until" ) {
			selector = until;
		}

		if ( selector && typeof selector === "string" ) {
			matched = jQuery.filter( selector, matched );
		}

		if ( this.length > 1 ) {

			// Remove duplicates
			if ( !guaranteedUnique[ name ] ) {
				jQuery.uniqueSort( matched );
			}

			// Reverse order for parents* and prev-derivatives
			if ( rparentsprev.test( name ) ) {
				matched.reverse();
			}
		}

		return this.pushStack( matched );
	};
} );
var rnothtmlwhite = ( /[^\x20\t\r\n\f]+/g );



// Convert String-formatted options into Object-formatted ones
function createOptions( options ) {
	var object = {};
	jQuery.each( options.match( rnothtmlwhite ) || [], function( _, flag ) {
		object[ flag ] = true;
	} );
	return object;
}

/*
 * Create a callback list using the following parameters:
 *
 *	options: an optional list of space-separated options that will change how
 *			the callback list behaves or a more traditional option object
 *
 * By default a callback list will act like an event callback list and can be
 * "fired" multiple times.
 *
 * Possible options:
 *
 *	once:			will ensure the callback list can only be fired once (like a Deferred)
 *
 *	memory:			will keep track of previous values and will call any callback added
 *					after the list has been fired right away with the latest "memorized"
 *					values (like a Deferred)
 *
 *	unique:			will ensure a callback can only be added once (no duplicate in the list)
 *
 *	stopOnFalse:	interrupt callings when a callback returns false
 *
 */
jQuery.Callbacks = function( options ) {

	// Convert options from String-formatted to Object-formatted if needed
	// (we check in cache first)
	options = typeof options === "string" ?
		createOptions( options ) :
		jQuery.extend( {}, options );

	var // Flag to know if list is currently firing
		firing,

		// Last fire value for non-forgettable lists
		memory,

		// Flag to know if list was already fired
		fired,

		// Flag to prevent firing
		locked,

		// Actual callback list
		list = [],

		// Queue of execution data for repeatable lists
		queue = [],

		// Index of currently firing callback (modified by add/remove as needed)
		firingIndex = -1,

		// Fire callbacks
		fire = function() {

			// Enforce single-firing
			locked = locked || options.once;

			// Execute callbacks for all pending executions,
			// respecting firingIndex overrides and runtime changes
			fired = firing = true;
			for ( ; queue.length; firingIndex = -1 ) {
				memory = queue.shift();
				while ( ++firingIndex < list.length ) {

					// Run callback and check for early termination
					if ( list[ firingIndex ].apply( memory[ 0 ], memory[ 1 ] ) === false &&
						options.stopOnFalse ) {

						// Jump to end and forget the data so .add doesn't re-fire
						firingIndex = list.length;
						memory = false;
					}
				}
			}

			// Forget the data if we're done with it
			if ( !options.memory ) {
				memory = false;
			}

			firing = false;

			// Clean up if we're done firing for good
			if ( locked ) {

				// Keep an empty list if we have data for future add calls
				if ( memory ) {
					list = [];

				// Otherwise, this object is spent
				} else {
					list = "";
				}
			}
		},

		// Actual Callbacks object
		self = {

			// Add a callback or a collection of callbacks to the list
			add: function() {
				if ( list ) {

					// If we have memory from a past run, we should fire after adding
					if ( memory && !firing ) {
						firingIndex = list.length - 1;
						queue.push( memory );
					}

					( function add( args ) {
						jQuery.each( args, function( _, arg ) {
							if ( isFunction( arg ) ) {
								if ( !options.unique || !self.has( arg ) ) {
									list.push( arg );
								}
							} else if ( arg && arg.length && toType( arg ) !== "string" ) {

								// Inspect recursively
								add( arg );
							}
						} );
					} )( arguments );

					if ( memory && !firing ) {
						fire();
					}
				}
				return this;
			},

			// Remove a callback from the list
			remove: function() {
				jQuery.each( arguments, function( _, arg ) {
					var index;
					while ( ( index = jQuery.inArray( arg, list, index ) ) > -1 ) {
						list.splice( index, 1 );

						// Handle firing indexes
						if ( index <= firingIndex ) {
							firingIndex--;
						}
					}
				} );
				return this;
			},

			// Check if a given callback is in the list.
			// If no argument is given, return whether or not list has callbacks attached.
			has: function( fn ) {
				return fn ?
					jQuery.inArray( fn, list ) > -1 :
					list.length > 0;
			},

			// Remove all callbacks from the list
			empty: function() {
				if ( list ) {
					list = [];
				}
				return this;
			},

			// Disable .fire and .add
			// Abort any current/pending executions
			// Clear all callbacks and values
			disable: function() {
				locked = queue = [];
				list = memory = "";
				return this;
			},
			disabled: function() {
				return !list;
			},

			// Disable .fire
			// Also disable .add unless we have memory (since it would have no effect)
			// Abort any pending executions
			lock: function() {
				locked = queue = [];
				if ( !memory && !firing ) {
					list = memory = "";
				}
				return this;
			},
			locked: function() {
				return !!locked;
			},

			// Call all callbacks with the given context and arguments
			fireWith: function( context, args ) {
				if ( !locked ) {
					args = args || [];
					args = [ context, args.slice ? args.slice() : args ];
					queue.push( args );
					if ( !firing ) {
						fire();
					}
				}
				return this;
			},

			// Call all the callbacks with the given arguments
			fire: function() {
				self.fireWith( this, arguments );
				return this;
			},

			// To know if the callbacks have already been called at least once
			fired: function() {
				return !!fired;
			}
		};

	return self;
};


function Identity( v ) {
	return v;
}
function Thrower( ex ) {
	throw ex;
}

function adoptValue( value, resolve, reject, noValue ) {
	var method;

	try {

		// Check for promise aspect first to privilege synchronous behavior
		if ( value && isFunction( ( method = value.promise ) ) ) {
			method.call( value ).done( resolve ).fail( reject );

		// Other thenables
		} else if ( value && isFunction( ( method = value.then ) ) ) {
			method.call( value, resolve, reject );

		// Other non-thenables
		} else {

			// Control `resolve` arguments by letting Array#slice cast boolean `noValue` to integer:
			// * false: [ value ].slice( 0 ) => resolve( value )
			// * true: [ value ].slice( 1 ) => resolve()
			resolve.apply( undefined, [ value ].slice( noValue ) );
		}

	// For Promises/A+, convert exceptions into rejections
	// Since jQuery.when doesn't unwrap thenables, we can skip the extra checks appearing in
	// Deferred#then to conditionally suppress rejection.
	} catch ( value ) {

		// Support: Android 4.0 only
		// Strict mode functions invoked without .call/.apply get global-object context
		reject.apply( undefined, [ value ] );
	}
}

jQuery.extend( {

	Deferred: function( func ) {
		var tuples = [

				// action, add listener, callbacks,
				// ... .then handlers, argument index, [final state]
				[ "notify", "progress", jQuery.Callbacks( "memory" ),
					jQuery.Callbacks( "memory" ), 2 ],
				[ "resolve", "done", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 0, "resolved" ],
				[ "reject", "fail", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 1, "rejected" ]
			],
			state = "pending",
			promise = {
				state: function() {
					return state;
				},
				always: function() {
					deferred.done( arguments ).fail( arguments );
					return this;
				},
				"catch": function( fn ) {
					return promise.then( null, fn );
				},

				// Keep pipe for back-compat
				pipe: function( /* fnDone, fnFail, fnProgress */ ) {
					var fns = arguments;

					return jQuery.Deferred( function( newDefer ) {
						jQuery.each( tuples, function( _i, tuple ) {

							// Map tuples (progress, done, fail) to arguments (done, fail, progress)
							var fn = isFunction( fns[ tuple[ 4 ] ] ) && fns[ tuple[ 4 ] ];

							// deferred.progress(function() { bind to newDefer or newDefer.notify })
							// deferred.done(function() { bind to newDefer or newDefer.resolve })
							// deferred.fail(function() { bind to newDefer or newDefer.reject })
							deferred[ tuple[ 1 ] ]( function() {
								var returned = fn && fn.apply( this, arguments );
								if ( returned && isFunction( returned.promise ) ) {
									returned.promise()
										.progress( newDefer.notify )
										.done( newDefer.resolve )
										.fail( newDefer.reject );
								} else {
									newDefer[ tuple[ 0 ] + "With" ](
										this,
										fn ? [ returned ] : arguments
									);
								}
							} );
						} );
						fns = null;
					} ).promise();
				},
				then: function( onFulfilled, onRejected, onProgress ) {
					var maxDepth = 0;
					function resolve( depth, deferred, handler, special ) {
						return function() {
							var that = this,
								args = arguments,
								mightThrow = function() {
									var returned, then;

									// Support: Promises/A+ section 2.3.3.3.3
									// https://promisesaplus.com/#point-59
									// Ignore double-resolution attempts
									if ( depth < maxDepth ) {
										return;
									}

									returned = handler.apply( that, args );

									// Support: Promises/A+ section 2.3.1
									// https://promisesaplus.com/#point-48
									if ( returned === deferred.promise() ) {
										throw new TypeError( "Thenable self-resolution" );
									}

									// Support: Promises/A+ sections 2.3.3.1, 3.5
									// https://promisesaplus.com/#point-54
									// https://promisesaplus.com/#point-75
									// Retrieve `then` only once
									then = returned &&

										// Support: Promises/A+ section 2.3.4
										// https://promisesaplus.com/#point-64
										// Only check objects and functions for thenability
										( typeof returned === "object" ||
											typeof returned === "function" ) &&
										returned.then;

									// Handle a returned thenable
									if ( isFunction( then ) ) {

										// Special processors (notify) just wait for resolution
										if ( special ) {
											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special )
											);

										// Normal processors (resolve) also hook into progress
										} else {

											// ...and disregard older resolution values
											maxDepth++;

											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special ),
												resolve( maxDepth, deferred, Identity,
													deferred.notifyWith )
											);
										}

									// Handle all other returned values
									} else {

										// Only substitute handlers pass on context
										// and multiple values (non-spec behavior)
										if ( handler !== Identity ) {
											that = undefined;
											args = [ returned ];
										}

										// Process the value(s)
										// Default process is resolve
										( special || deferred.resolveWith )( that, args );
									}
								},

								// Only normal processors (resolve) catch and reject exceptions
								process = special ?
									mightThrow :
									function() {
										try {
											mightThrow();
										} catch ( e ) {

											if ( jQuery.Deferred.exceptionHook ) {
												jQuery.Deferred.exceptionHook( e,
													process.error );
											}

											// Support: Promises/A+ section 2.3.3.3.4.1
											// https://promisesaplus.com/#point-61
											// Ignore post-resolution exceptions
											if ( depth + 1 >= maxDepth ) {

												// Only substitute handlers pass on context
												// and multiple values (non-spec behavior)
												if ( handler !== Thrower ) {
													that = undefined;
													args = [ e ];
												}

												deferred.rejectWith( that, args );
											}
										}
									};

							// Support: Promises/A+ section 2.3.3.3.1
							// https://promisesaplus.com/#point-57
							// Re-resolve promises immediately to dodge false rejection from
							// subsequent errors
							if ( depth ) {
								process();
							} else {

								// Call an optional hook to record the error, in case of exception
								// since it's otherwise lost when execution goes async
								if ( jQuery.Deferred.getErrorHook ) {
									process.error = jQuery.Deferred.getErrorHook();

								// The deprecated alias of the above. While the name suggests
								// returning the stack, not an error instance, jQuery just passes
								// it directly to `console.warn` so both will work; an instance
								// just better cooperates with source maps.
								} else if ( jQuery.Deferred.getStackHook ) {
									process.error = jQuery.Deferred.getStackHook();
								}
								window.setTimeout( process );
							}
						};
					}

					return jQuery.Deferred( function( newDefer ) {

						// progress_handlers.add( ... )
						tuples[ 0 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onProgress ) ?
									onProgress :
									Identity,
								newDefer.notifyWith
							)
						);

						// fulfilled_handlers.add( ... )
						tuples[ 1 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onFulfilled ) ?
									onFulfilled :
									Identity
							)
						);

						// rejected_handlers.add( ... )
						tuples[ 2 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onRejected ) ?
									onRejected :
									Thrower
							)
						);
					} ).promise();
				},

				// Get a promise for this deferred
				// If obj is provided, the promise aspect is added to the object
				promise: function( obj ) {
					return obj != null ? jQuery.extend( obj, promise ) : promise;
				}
			},
			deferred = {};

		// Add list-specific methods
		jQuery.each( tuples, function( i, tuple ) {
			var list = tuple[ 2 ],
				stateString = tuple[ 5 ];

			// promise.progress = list.add
			// promise.done = list.add
			// promise.fail = list.add
			promise[ tuple[ 1 ] ] = list.add;

			// Handle state
			if ( stateString ) {
				list.add(
					function() {

						// state = "resolved" (i.e., fulfilled)
						// state = "rejected"
						state = stateString;
					},

					// rejected_callbacks.disable
					// fulfilled_callbacks.disable
					tuples[ 3 - i ][ 2 ].disable,

					// rejected_handlers.disable
					// fulfilled_handlers.disable
					tuples[ 3 - i ][ 3 ].disable,

					// progress_callbacks.lock
					tuples[ 0 ][ 2 ].lock,

					// progress_handlers.lock
					tuples[ 0 ][ 3 ].lock
				);
			}

			// progress_handlers.fire
			// fulfilled_handlers.fire
			// rejected_handlers.fire
			list.add( tuple[ 3 ].fire );

			// deferred.notify = function() { deferred.notifyWith(...) }
			// deferred.resolve = function() { deferred.resolveWith(...) }
			// deferred.reject = function() { deferred.rejectWith(...) }
			deferred[ tuple[ 0 ] ] = function() {
				deferred[ tuple[ 0 ] + "With" ]( this === deferred ? undefined : this, arguments );
				return this;
			};

			// deferred.notifyWith = list.fireWith
			// deferred.resolveWith = list.fireWith
			// deferred.rejectWith = list.fireWith
			deferred[ tuple[ 0 ] + "With" ] = list.fireWith;
		} );

		// Make the deferred a promise
		promise.promise( deferred );

		// Call given func if any
		if ( func ) {
			func.call( deferred, deferred );
		}

		// All done!
		return deferred;
	},

	// Deferred helper
	when: function( singleValue ) {
		var

			// count of uncompleted subordinates
			remaining = arguments.length,

			// count of unprocessed arguments
			i = remaining,

			// subordinate fulfillment data
			resolveContexts = Array( i ),
			resolveValues = slice.call( arguments ),

			// the primary Deferred
			primary = jQuery.Deferred(),

			// subordinate callback factory
			updateFunc = function( i ) {
				return function( value ) {
					resolveContexts[ i ] = this;
					resolveValues[ i ] = arguments.length > 1 ? slice.call( arguments ) : value;
					if ( !( --remaining ) ) {
						primary.resolveWith( resolveContexts, resolveValues );
					}
				};
			};

		// Single- and empty arguments are adopted like Promise.resolve
		if ( remaining <= 1 ) {
			adoptValue( singleValue, primary.done( updateFunc( i ) ).resolve, primary.reject,
				!remaining );

			// Use .then() to unwrap secondary thenables (cf. gh-3000)
			if ( primary.state() === "pending" ||
				isFunction( resolveValues[ i ] && resolveValues[ i ].then ) ) {

				return primary.then();
			}
		}

		// Multiple arguments are aggregated like Promise.all array elements
		while ( i-- ) {
			adoptValue( resolveValues[ i ], updateFunc( i ), primary.reject );
		}

		return primary.promise();
	}
} );


// These usually indicate a programmer mistake during development,
// warn about them ASAP rather than swallowing them by default.
var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;

// If `jQuery.Deferred.getErrorHook` is defined, `asyncError` is an error
// captured before the async barrier to get the original error cause
// which may otherwise be hidden.
jQuery.Deferred.exceptionHook = function( error, asyncError ) {

	// Support: IE 8 - 9 only
	// Console exists when dev tools are open, which can happen at any time
	if ( window.console && window.console.warn && error && rerrorNames.test( error.name ) ) {
		window.console.warn( "jQuery.Deferred exception: " + error.message,
			error.stack, asyncError );
	}
};




jQuery.readyException = function( error ) {
	window.setTimeout( function() {
		throw error;
	} );
};




// The deferred used on DOM ready
var readyList = jQuery.Deferred();

jQuery.fn.ready = function( fn ) {

	readyList
		.then( fn )

		// Wrap jQuery.readyException in a function so that the lookup
		// happens at the time of error handling instead of callback
		// registration.
		.catch( function( error ) {
			jQuery.readyException( error );
		} );

	return this;
};

jQuery.extend( {

	// Is the DOM ready to be used? Set to true once it occurs.
	isReady: false,

	// A counter to track how many items to wait for before
	// the ready event fires. See trac-6781
	readyWait: 1,

	// Handle when the DOM is ready
	ready: function( wait ) {

		// Abort if there are pending holds or we're already ready
		if ( wait === true ? --jQuery.readyWait : jQuery.isReady ) {
			return;
		}

		// Remember that the DOM is ready
		jQuery.isReady = true;

		// If a normal DOM Ready event fired, decrement, and wait if need be
		if ( wait !== true && --jQuery.readyWait > 0 ) {
			return;
		}

		// If there are functions bound, to execute
		readyList.resolveWith( document, [ jQuery ] );
	}
} );

jQuery.ready.then = readyList.then;

// The ready event handler and self cleanup method
function completed() {
	document.removeEventListener( "DOMContentLoaded", completed );
	window.removeEventListener( "load", completed );
	jQuery.ready();
}

// Catch cases where $(document).ready() is called
// after the browser event has already occurred.
// Support: IE <=9 - 10 only
// Older IE sometimes signals "interactive" too soon
if ( document.readyState === "complete" ||
	( document.readyState !== "loading" && !document.documentElement.doScroll ) ) {

	// Handle it asynchronously to allow scripts the opportunity to delay ready
	window.setTimeout( jQuery.ready );

} else {

	// Use the handy event callback
	document.addEventListener( "DOMContentLoaded", completed );

	// A fallback to window.onload, that will always work
	window.addEventListener( "load", completed );
}




// Multifunctional method to get and set values of a collection
// The value/s can optionally be executed if it's a function
var access = function( elems, fn, key, value, chainable, emptyGet, raw ) {
	var i = 0,
		len = elems.length,
		bulk = key == null;

	// Sets many values
	if ( toType( key ) === "object" ) {
		chainable = true;
		for ( i in key ) {
			access( elems, fn, i, key[ i ], true, emptyGet, raw );
		}

	// Sets one value
	} else if ( value !== undefined ) {
		chainable = true;

		if ( !isFunction( value ) ) {
			raw = true;
		}

		if ( bulk ) {

			// Bulk operations run against the entire set
			if ( raw ) {
				fn.call( elems, value );
				fn = null;

			// ...except when executing function values
			} else {
				bulk = fn;
				fn = function( elem, _key, value ) {
					return bulk.call( jQuery( elem ), value );
				};
			}
		}

		if ( fn ) {
			for ( ; i < len; i++ ) {
				fn(
					elems[ i ], key, raw ?
						value :
						value.call( elems[ i ], i, fn( elems[ i ], key ) )
				);
			}
		}
	}

	if ( chainable ) {
		return elems;
	}

	// Gets
	if ( bulk ) {
		return fn.call( elems );
	}

	return len ? fn( elems[ 0 ], key ) : emptyGet;
};


// Matches dashed string for camelizing
var rmsPrefix = /^-ms-/,
	rdashAlpha = /-([a-z])/g;

// Used by camelCase as callback to replace()
function fcamelCase( _all, letter ) {
	return letter.toUpperCase();
}

// Convert dashed to camelCase; used by the css and data modules
// Support: IE <=9 - 11, Edge 12 - 15
// Microsoft forgot to hump their vendor prefix (trac-9572)
function camelCase( string ) {
	return string.replace( rmsPrefix, "ms-" ).replace( rdashAlpha, fcamelCase );
}
var acceptData = function( owner ) {

	// Accepts only:
	//  - Node
	//    - Node.ELEMENT_NODE
	//    - Node.DOCUMENT_NODE
	//  - Object
	//    - Any
	return owner.nodeType === 1 || owner.nodeType === 9 || !( +owner.nodeType );
};




function Data() {
	this.expando = jQuery.expando + Data.uid++;
}

Data.uid = 1;

Data.prototype = {

	cache: function( owner ) {

		// Check if the owner object already has a cache
		var value = owner[ this.expando ];

		// If not, create one
		if ( !value ) {
			value = {};

			// We can accept data for non-element nodes in modern browsers,
			// but we should not, see trac-8335.
			// Always return an empty object.
			if ( acceptData( owner ) ) {

				// If it is a node unlikely to be stringify-ed or looped over
				// use plain assignment
				if ( owner.nodeType ) {
					owner[ this.expando ] = value;

				// Otherwise secure it in a non-enumerable property
				// configurable must be true to allow the property to be
				// deleted when data is removed
				} else {
					Object.defineProperty( owner, this.expando, {
						value: value,
						configurable: true
					} );
				}
			}
		}

		return value;
	},
	set: function( owner, data, value ) {
		var prop,
			cache = this.cache( owner );

		// Handle: [ owner, key, value ] args
		// Always use camelCase key (gh-2257)
		if ( typeof data === "string" ) {
			cache[ camelCase( data ) ] = value;

		// Handle: [ owner, { properties } ] args
		} else {

			// Copy the properties one-by-one to the cache object
			for ( prop in data ) {
				cache[ camelCase( prop ) ] = data[ prop ];
			}
		}
		return cache;
	},
	get: function( owner, key ) {
		return key === undefined ?
			this.cache( owner ) :

			// Always use camelCase key (gh-2257)
			owner[ this.expando ] && owner[ this.expando ][ camelCase( key ) ];
	},
	access: function( owner, key, value ) {

		// In cases where either:
		//
		//   1. No key was specified
		//   2. A string key was specified, but no value provided
		//
		// Take the "read" path and allow the get method to determine
		// which value to return, respectively either:
		//
		//   1. The entire cache object
		//   2. The data stored at the key
		//
		if ( key === undefined ||
				( ( key && typeof key === "string" ) && value === undefined ) ) {

			return this.get( owner, key );
		}

		// When the key is not a string, or both a key and value
		// are specified, set or extend (existing objects) with either:
		//
		//   1. An object of properties
		//   2. A key and value
		//
		this.set( owner, key, value );

		// Since the "set" path can have two possible entry points
		// return the expected data based on which path was taken[*]
		return value !== undefined ? value : key;
	},
	remove: function( owner, key ) {
		var i,
			cache = owner[ this.expando ];

		if ( cache === undefined ) {
			return;
		}

		if ( key !== undefined ) {

			// Support array or space separated string of keys
			if ( Array.isArray( key ) ) {

				// If key is an array of keys...
				// We always set camelCase keys, so remove that.
				key = key.map( camelCase );
			} else {
				key = camelCase( key );

				// If a key with the spaces exists, use it.
				// Otherwise, create an array by matching non-whitespace
				key = key in cache ?
					[ key ] :
					( key.match( rnothtmlwhite ) || [] );
			}

			i = key.length;

			while ( i-- ) {
				delete cache[ key[ i ] ];
			}
		}

		// Remove the expando if there's no more data
		if ( key === undefined || jQuery.isEmptyObject( cache ) ) {

			// Support: Chrome <=35 - 45
			// Webkit & Blink performance suffers when deleting properties
			// from DOM nodes, so set to undefined instead
			// https://bugs.chromium.org/p/chromium/issues/detail?id=378607 (bug restricted)
			if ( owner.nodeType ) {
				owner[ this.expando ] = undefined;
			} else {
				delete owner[ this.expando ];
			}
		}
	},
	hasData: function( owner ) {
		var cache = owner[ this.expando ];
		return cache !== undefined && !jQuery.isEmptyObject( cache );
	}
};
var dataPriv = new Data();

var dataUser = new Data();



//	Implementation Summary
//
//	1. Enforce API surface and semantic compatibility with 1.9.x branch
//	2. Improve the module's maintainability by reducing the storage
//		paths to a single mechanism.
//	3. Use the same single mechanism to support "private" and "user" data.
//	4. _Never_ expose "private" data to user code (TODO: Drop _data, _removeData)
//	5. Avoid exposing implementation details on user objects (eg. expando properties)
//	6. Provide a clear path for implementation upgrade to WeakMap in 2014

var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
	rmultiDash = /[A-Z]/g;

function getData( data ) {
	if ( data === "true" ) {
		return true;
	}

	if ( data === "false" ) {
		return false;
	}

	if ( data === "null" ) {
		return null;
	}

	// Only convert to a number if it doesn't change the string
	if ( data === +data + "" ) {
		return +data;
	}

	if ( rbrace.test( data ) ) {
		return JSON.parse( data );
	}

	return data;
}

function dataAttr( elem, key, data ) {
	var name;

	// If nothing was found internally, try to fetch any
	// data from the HTML5 data-* attribute
	if ( data === undefined && elem.nodeType === 1 ) {
		name = "data-" + key.replace( rmultiDash, "-$&" ).toLowerCase();
		data = elem.getAttribute( name );

		if ( typeof data === "string" ) {
			try {
				data = getData( data );
			} catch ( e ) {}

			// Make sure we set the data so it isn't changed later
			dataUser.set( elem, key, data );
		} else {
			data = undefined;
		}
	}
	return data;
}

jQuery.extend( {
	hasData: function( elem ) {
		return dataUser.hasData( elem ) || dataPriv.hasData( elem );
	},

	data: function( elem, name, data ) {
		return dataUser.access( elem, name, data );
	},

	removeData: function( elem, name ) {
		dataUser.remove( elem, name );
	},

	// TODO: Now that all calls to _data and _removeData have been replaced
	// with direct calls to dataPriv methods, these can be deprecated.
	_data: function( elem, name, data ) {
		return dataPriv.access( elem, name, data );
	},

	_removeData: function( elem, name ) {
		dataPriv.remove( elem, name );
	}
} );

jQuery.fn.extend( {
	data: function( key, value ) {
		var i, name, data,
			elem = this[ 0 ],
			attrs = elem && elem.attributes;

		// Gets all values
		if ( key === undefined ) {
			if ( this.length ) {
				data = dataUser.get( elem );

				if ( elem.nodeType === 1 && !dataPriv.get( elem, "hasDataAttrs" ) ) {
					i = attrs.length;
					while ( i-- ) {

						// Support: IE 11 only
						// The attrs elements can be null (trac-14894)
						if ( attrs[ i ] ) {
							name = attrs[ i ].name;
							if ( name.indexOf( "data-" ) === 0 ) {
								name = camelCase( name.slice( 5 ) );
								dataAttr( elem, name, data[ name ] );
							}
						}
					}
					dataPriv.set( elem, "hasDataAttrs", true );
				}
			}

			return data;
		}

		// Sets multiple values
		if ( typeof key === "object" ) {
			return this.each( function() {
				dataUser.set( this, key );
			} );
		}

		return access( this, function( value ) {
			var data;

			// The calling jQuery object (element matches) is not empty
			// (and therefore has an element appears at this[ 0 ]) and the
			// `value` parameter was not undefined. An empty jQuery object
			// will result in `undefined` for elem = this[ 0 ] which will
			// throw an exception if an attempt to read a data cache is made.
			if ( elem && value === undefined ) {

				// Attempt to get data from the cache
				// The key will always be camelCased in Data
				data = dataUser.get( elem, key );
				if ( data !== undefined ) {
					return data;
				}

				// Attempt to "discover" the data in
				// HTML5 custom data-* attrs
				data = dataAttr( elem, key );
				if ( data !== undefined ) {
					return data;
				}

				// We tried really hard, but the data doesn't exist.
				return;
			}

			// Set the data...
			this.each( function() {

				// We always store the camelCased key
				dataUser.set( this, key, value );
			} );
		}, null, value, arguments.length > 1, null, true );
	},

	removeData: function( key ) {
		return this.each( function() {
			dataUser.remove( this, key );
		} );
	}
} );


jQuery.extend( {
	queue: function( elem, type, data ) {
		var queue;

		if ( elem ) {
			type = ( type || "fx" ) + "queue";
			queue = dataPriv.get( elem, type );

			// Speed up dequeue by getting out quickly if this is just a lookup
			if ( data ) {
				if ( !queue || Array.isArray( data ) ) {
					queue = dataPriv.access( elem, type, jQuery.makeArray( data ) );
				} else {
					queue.push( data );
				}
			}
			return queue || [];
		}
	},

	dequeue: function( elem, type ) {
		type = type || "fx";

		var queue = jQuery.queue( elem, type ),
			startLength = queue.length,
			fn = queue.shift(),
			hooks = jQuery._queueHooks( elem, type ),
			next = function() {
				jQuery.dequeue( elem, type );
			};

		// If the fx queue is dequeued, always remove the progress sentinel
		if ( fn === "inprogress" ) {
			fn = queue.shift();
			startLength--;
		}

		if ( fn ) {

			// Add a progress sentinel to prevent the fx queue from being
			// automatically dequeued
			if ( type === "fx" ) {
				queue.unshift( "inprogress" );
			}

			// Clear up the last queue stop function
			delete hooks.stop;
			fn.call( elem, next, hooks );
		}

		if ( !startLength && hooks ) {
			hooks.empty.fire();
		}
	},

	// Not public - generate a queueHooks object, or return the current one
	_queueHooks: function( elem, type ) {
		var key = type + "queueHooks";
		return dataPriv.get( elem, key ) || dataPriv.access( elem, key, {
			empty: jQuery.Callbacks( "once memory" ).add( function() {
				dataPriv.remove( elem, [ type + "queue", key ] );
			} )
		} );
	}
} );

jQuery.fn.extend( {
	queue: function( type, data ) {
		var setter = 2;

		if ( typeof type !== "string" ) {
			data = type;
			type = "fx";
			setter--;
		}

		if ( arguments.length < setter ) {
			return jQuery.queue( this[ 0 ], type );
		}

		return data === undefined ?
			this :
			this.each( function() {
				var queue = jQuery.queue( this, type, data );

				// Ensure a hooks for this queue
				jQuery._queueHooks( this, type );

				if ( type === "fx" && queue[ 0 ] !== "inprogress" ) {
					jQuery.dequeue( this, type );
				}
			} );
	},
	dequeue: function( type ) {
		return this.each( function() {
			jQuery.dequeue( this, type );
		} );
	},
	clearQueue: function( type ) {
		return this.queue( type || "fx", [] );
	},

	// Get a promise resolved when queues of a certain type
	// are emptied (fx is the type by default)
	promise: function( type, obj ) {
		var tmp,
			count = 1,
			defer = jQuery.Deferred(),
			elements = this,
			i = this.length,
			resolve = function() {
				if ( !( --count ) ) {
					defer.resolveWith( elements, [ elements ] );
				}
			};

		if ( typeof type !== "string" ) {
			obj = type;
			type = undefined;
		}
		type = type || "fx";

		while ( i-- ) {
			tmp = dataPriv.get( elements[ i ], type + "queueHooks" );
			if ( tmp && tmp.empty ) {
				count++;
				tmp.empty.add( resolve );
			}
		}
		resolve();
		return defer.promise( obj );
	}
} );
var pnum = ( /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/ ).source;

var rcssNum = new RegExp( "^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i" );


var cssExpand = [ "Top", "Right", "Bottom", "Left" ];

var documentElement = document.documentElement;



	var isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem );
		},
		composed = { composed: true };

	// Support: IE 9 - 11+, Edge 12 - 18+, iOS 10.0 - 10.2 only
	// Check attachment across shadow DOM boundaries when possible (gh-3504)
	// Support: iOS 10.0-10.2 only
	// Early iOS 10 versions support `attachShadow` but not `getRootNode`,
	// leading to errors. We need to check for `getRootNode`.
	if ( documentElement.getRootNode ) {
		isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem ) ||
				elem.getRootNode( composed ) === elem.ownerDocument;
		};
	}
var isHiddenWithinTree = function( elem, el ) {

		// isHiddenWithinTree might be called from jQuery#filter function;
		// in that case, element will be second argument
		elem = el || elem;

		// Inline style trumps all
		return elem.style.display === "none" ||
			elem.style.display === "" &&

			// Otherwise, check computed style
			// Support: Firefox <=43 - 45
			// Disconnected elements can have computed display: none, so first confirm that elem is
			// in the document.
			isAttached( elem ) &&

			jQuery.css( elem, "display" ) === "none";
	};



function adjustCSS( elem, prop, valueParts, tween ) {
	var adjusted, scale,
		maxIterations = 20,
		currentValue = tween ?
			function() {
				return tween.cur();
			} :
			function() {
				return jQuery.css( elem, prop, "" );
			},
		initial = currentValue(),
		unit = valueParts && valueParts[ 3 ] || ( jQuery.cssNumber[ prop ] ? "" : "px" ),

		// Starting value computation is required for potential unit mismatches
		initialInUnit = elem.nodeType &&
			( jQuery.cssNumber[ prop ] || unit !== "px" && +initial ) &&
			rcssNum.exec( jQuery.css( elem, prop ) );

	if ( initialInUnit && initialInUnit[ 3 ] !== unit ) {

		// Support: Firefox <=54
		// Halve the iteration target value to prevent interference from CSS upper bounds (gh-2144)
		initial = initial / 2;

		// Trust units reported by jQuery.css
		unit = unit || initialInUnit[ 3 ];

		// Iteratively approximate from a nonzero starting point
		initialInUnit = +initial || 1;

		while ( maxIterations-- ) {

			// Evaluate and update our best guess (doubling guesses that zero out).
			// Finish if the scale equals or crosses 1 (making the old*new product non-positive).
			jQuery.style( elem, prop, initialInUnit + unit );
			if ( ( 1 - scale ) * ( 1 - ( scale = currentValue() / initial || 0.5 ) ) <= 0 ) {
				maxIterations = 0;
			}
			initialInUnit = initialInUnit / scale;

		}

		initialInUnit = initialInUnit * 2;
		jQuery.style( elem, prop, initialInUnit + unit );

		// Make sure we update the tween properties later on
		valueParts = valueParts || [];
	}

	if ( valueParts ) {
		initialInUnit = +initialInUnit || +initial || 0;

		// Apply relative offset (+=/-=) if specified
		adjusted = valueParts[ 1 ] ?
			initialInUnit + ( valueParts[ 1 ] + 1 ) * valueParts[ 2 ] :
			+valueParts[ 2 ];
		if ( tween ) {
			tween.unit = unit;
			tween.start = initialInUnit;
			tween.end = adjusted;
		}
	}
	return adjusted;
}


var defaultDisplayMap = {};

function getDefaultDisplay( elem ) {
	var temp,
		doc = elem.ownerDocument,
		nodeName = elem.nodeName,
		display = defaultDisplayMap[ nodeName ];

	if ( display ) {
		return display;
	}

	temp = doc.body.appendChild( doc.createElement( nodeName ) );
	display = jQuery.css( temp, "display" );

	temp.parentNode.removeChild( temp );

	if ( display === "none" ) {
		display = "block";
	}
	defaultDisplayMap[ nodeName ] = display;

	return display;
}

function showHide( elements, show ) {
	var display, elem,
		values = [],
		index = 0,
		length = elements.length;

	// Determine new display value for elements that need to change
	for ( ; index < length; index++ ) {
		elem = elements[ index ];
		if ( !elem.style ) {
			continue;
		}

		display = elem.style.display;
		if ( show ) {

			// Since we force visibility upon cascade-hidden elements, an immediate (and slow)
			// check is required in this first loop unless we have a nonempty display value (either
			// inline or about-to-be-restored)
			if ( display === "none" ) {
				values[ index ] = dataPriv.get( elem, "display" ) || null;
				if ( !values[ index ] ) {
					elem.style.display = "";
				}
			}
			if ( elem.style.display === "" && isHiddenWithinTree( elem ) ) {
				values[ index ] = getDefaultDisplay( elem );
			}
		} else {
			if ( display !== "none" ) {
				values[ index ] = "none";

				// Remember what we're overwriting
				dataPriv.set( elem, "display", display );
			}
		}
	}

	// Set the display of the elements in a second loop to avoid constant reflow
	for ( index = 0; index < length; index++ ) {
		if ( values[ index ] != null ) {
			elements[ index ].style.display = values[ index ];
		}
	}

	return elements;
}

jQuery.fn.extend( {
	show: function() {
		return showHide( this, true );
	},
	hide: function() {
		return showHide( this );
	},
	toggle: function( state ) {
		if ( typeof state === "boolean" ) {
			return state ? this.show() : this.hide();
		}

		return this.each( function() {
			if ( isHiddenWithinTree( this ) ) {
				jQuery( this ).show();
			} else {
				jQuery( this ).hide();
			}
		} );
	}
} );
var rcheckableType = ( /^(?:checkbox|radio)$/i );

var rtagName = ( /<([a-z][^\/\0>\x20\t\r\n\f]*)/i );

var rscriptType = ( /^$|^module$|\/(?:java|ecma)script/i );



( function() {
	var fragment = document.createDocumentFragment(),
		div = fragment.appendChild( document.createElement( "div" ) ),
		input = document.createElement( "input" );

	// Support: Android 4.0 - 4.3 only
	// Check state lost if the name is set (trac-11217)
	// Support: Windows Web Apps (WWA)
	// `name` and `type` must use .setAttribute for WWA (trac-14901)
	input.setAttribute( "type", "radio" );
	input.setAttribute( "checked", "checked" );
	input.setAttribute( "name", "t" );

	div.appendChild( input );

	// Support: Android <=4.1 only
	// Older WebKit doesn't clone checked state correctly in fragments
	support.checkClone = div.cloneNode( true ).cloneNode( true ).lastChild.checked;

	// Support: IE <=11 only
	// Make sure textarea (and checkbox) defaultValue is properly cloned
	div.innerHTML = "<textarea>x</textarea>";
	support.noCloneChecked = !!div.cloneNode( true ).lastChild.defaultValue;

	// Support: IE <=9 only
	// IE <=9 replaces <option> tags with their contents when inserted outside of
	// the select element.
	div.innerHTML = "<option></option>";
	support.option = !!div.lastChild;
} )();


// We have to close these tags to support XHTML (trac-13200)
var wrapMap = {

	// XHTML parsers do not magically insert elements in the
	// same way that tag soup parsers do. So we cannot shorten
	// this by omitting <tbody> or other required elements.
	thead: [ 1, "<table>", "</table>" ],
	col: [ 2, "<table><colgroup>", "</colgroup></table>" ],
	tr: [ 2, "<table><tbody>", "</tbody></table>" ],
	td: [ 3, "<table><tbody><tr>", "</tr></tbody></table>" ],

	_default: [ 0, "", "" ]
};

wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
wrapMap.th = wrapMap.td;

// Support: IE <=9 only
if ( !support.option ) {
	wrapMap.optgroup = wrapMap.option = [ 1, "<select multiple='multiple'>", "</select>" ];
}


function getAll( context, tag ) {

	// Support: IE <=9 - 11 only
	// Use typeof to avoid zero-argument method invocation on host objects (trac-15151)
	var ret;

	if ( typeof context.getElementsByTagName !== "undefined" ) {
		ret = context.getElementsByTagName( tag || "*" );

	} else if ( typeof context.querySelectorAll !== "undefined" ) {
		ret = context.querySelectorAll( tag || "*" );

	} else {
		ret = [];
	}

	if ( tag === undefined || tag && nodeName( context, tag ) ) {
		return jQuery.merge( [ context ], ret );
	}

	return ret;
}


// Mark scripts as having already been evaluated
function setGlobalEval( elems, refElements ) {
	var i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		dataPriv.set(
			elems[ i ],
			"globalEval",
			!refElements || dataPriv.get( refElements[ i ], "globalEval" )
		);
	}
}


var rhtml = /<|&#?\w+;/;

function buildFragment( elems, context, scripts, selection, ignored ) {
	var elem, tmp, tag, wrap, attached, j,
		fragment = context.createDocumentFragment(),
		nodes = [],
		i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		elem = elems[ i ];

		if ( elem || elem === 0 ) {

			// Add nodes directly
			if ( toType( elem ) === "object" ) {

				// Support: Android <=4.0 only, PhantomJS 1 only
				// push.apply(_, arraylike) throws on ancient WebKit
				jQuery.merge( nodes, elem.nodeType ? [ elem ] : elem );

			// Convert non-html into a text node
			} else if ( !rhtml.test( elem ) ) {
				nodes.push( context.createTextNode( elem ) );

			// Convert html into DOM nodes
			} else {
				tmp = tmp || fragment.appendChild( context.createElement( "div" ) );

				// Deserialize a standard representation
				tag = ( rtagName.exec( elem ) || [ "", "" ] )[ 1 ].toLowerCase();
				wrap = wrapMap[ tag ] || wrapMap._default;
				tmp.innerHTML = wrap[ 1 ] + jQuery.htmlPrefilter( elem ) + wrap[ 2 ];

				// Descend through wrappers to the right content
				j = wrap[ 0 ];
				while ( j-- ) {
					tmp = tmp.lastChild;
				}

				// Support: Android <=4.0 only, PhantomJS 1 only
				// push.apply(_, arraylike) throws on ancient WebKit
				jQuery.merge( nodes, tmp.childNodes );

				// Remember the top-level container
				tmp = fragment.firstChild;

				// Ensure the created nodes are orphaned (trac-12392)
				tmp.textContent = "";
			}
		}
	}

	// Remove wrapper from fragment
	fragment.textContent = "";

	i = 0;
	while ( ( elem = nodes[ i++ ] ) ) {

		// Skip elements already in the context collection (trac-4087)
		if ( selection && jQuery.inArray( elem, selection ) > -1 ) {
			if ( ignored ) {
				ignored.push( elem );
			}
			continue;
		}

		attached = isAttached( elem );

		// Append to fragment
		tmp = getAll( fragment.appendChild( elem ), "script" );

		// Preserve script evaluation history
		if ( attached ) {
			setGlobalEval( tmp );
		}

		// Capture executables
		if ( scripts ) {
			j = 0;
			while ( ( elem = tmp[ j++ ] ) ) {
				if ( rscriptType.test( elem.type || "" ) ) {
					scripts.push( elem );
				}
			}
		}
	}

	return fragment;
}


var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;

function returnTrue() {
	return true;
}

function returnFalse() {
	return false;
}

function on( elem, types, selector, data, fn, one ) {
	var origFn, type;

	// Types can be a map of types/handlers
	if ( typeof types === "object" ) {

		// ( types-Object, selector, data )
		if ( typeof selector !== "string" ) {

			// ( types-Object, data )
			data = data || selector;
			selector = undefined;
		}
		for ( type in types ) {
			on( elem, type, selector, data, types[ type ], one );
		}
		return elem;
	}

	if ( data == null && fn == null ) {

		// ( types, fn )
		fn = selector;
		data = selector = undefined;
	} else if ( fn == null ) {
		if ( typeof selector === "string" ) {

			// ( types, selector, fn )
			fn = data;
			data = undefined;
		} else {

			// ( types, data, fn )
			fn = data;
			data = selector;
			selector = undefined;
		}
	}
	if ( fn === false ) {
		fn = returnFalse;
	} else if ( !fn ) {
		return elem;
	}

	if ( one === 1 ) {
		origFn = fn;
		fn = function( event ) {

			// Can use an empty set, since event contains the info
			jQuery().off( event );
			return origFn.apply( this, arguments );
		};

		// Use same guid so caller can remove using origFn
		fn.guid = origFn.guid || ( origFn.guid = jQuery.guid++ );
	}
	return elem.each( function() {
		jQuery.event.add( this, types, fn, data, selector );
	} );
}

/*
 * Helper functions for managing events -- not part of the public interface.
 * Props to Dean Edwards' addEvent library for many of the ideas.
 */
jQuery.event = {

	global: {},

	add: function( elem, types, handler, data, selector ) {

		var handleObjIn, eventHandle, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.get( elem );

		// Only attach events to objects that accept data
		if ( !acceptData( elem ) ) {
			return;
		}

		// Caller can pass in an object of custom data in lieu of the handler
		if ( handler.handler ) {
			handleObjIn = handler;
			handler = handleObjIn.handler;
			selector = handleObjIn.selector;
		}

		// Ensure that invalid selectors throw exceptions at attach time
		// Evaluate against documentElement in case elem is a non-element node (e.g., document)
		if ( selector ) {
			jQuery.find.matchesSelector( documentElement, selector );
		}

		// Make sure that the handler has a unique ID, used to find/remove it later
		if ( !handler.guid ) {
			handler.guid = jQuery.guid++;
		}

		// Init the element's event structure and main handler, if this is the first
		if ( !( events = elemData.events ) ) {
			events = elemData.events = Object.create( null );
		}
		if ( !( eventHandle = elemData.handle ) ) {
			eventHandle = elemData.handle = function( e ) {

				// Discard the second event of a jQuery.event.trigger() and
				// when an event is called after a page has unloaded
				return typeof jQuery !== "undefined" && jQuery.event.triggered !== e.type ?
					jQuery.event.dispatch.apply( elem, arguments ) : undefined;
			};
		}

		// Handle multiple events separated by a space
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// There *must* be a type, no attaching namespace-only handlers
			if ( !type ) {
				continue;
			}

			// If event changes its type, use the special event handlers for the changed type
			special = jQuery.event.special[ type ] || {};

			// If selector defined, determine special event api type, otherwise given type
			type = ( selector ? special.delegateType : special.bindType ) || type;

			// Update special based on newly reset type
			special = jQuery.event.special[ type ] || {};

			// handleObj is passed to all event handlers
			handleObj = jQuery.extend( {
				type: type,
				origType: origType,
				data: data,
				handler: handler,
				guid: handler.guid,
				selector: selector,
				needsContext: selector && jQuery.expr.match.needsContext.test( selector ),
				namespace: namespaces.join( "." )
			}, handleObjIn );

			// Init the event handler queue if we're the first
			if ( !( handlers = events[ type ] ) ) {
				handlers = events[ type ] = [];
				handlers.delegateCount = 0;

				// Only use addEventListener if the special events handler returns false
				if ( !special.setup ||
					special.setup.call( elem, data, namespaces, eventHandle ) === false ) {

					if ( elem.addEventListener ) {
						elem.addEventListener( type, eventHandle );
					}
				}
			}

			if ( special.add ) {
				special.add.call( elem, handleObj );

				if ( !handleObj.handler.guid ) {
					handleObj.handler.guid = handler.guid;
				}
			}

			// Add to the element's handler list, delegates in front
			if ( selector ) {
				handlers.splice( handlers.delegateCount++, 0, handleObj );
			} else {
				handlers.push( handleObj );
			}

			// Keep track of which events have ever been used, for event optimization
			jQuery.event.global[ type ] = true;
		}

	},

	// Detach an event or set of events from an element
	remove: function( elem, types, handler, selector, mappedTypes ) {

		var j, origCount, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.hasData( elem ) && dataPriv.get( elem );

		if ( !elemData || !( events = elemData.events ) ) {
			return;
		}

		// Once for each type.namespace in types; type may be omitted
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// Unbind all events (on this namespace, if provided) for the element
			if ( !type ) {
				for ( type in events ) {
					jQuery.event.remove( elem, type + types[ t ], handler, selector, true );
				}
				continue;
			}

			special = jQuery.event.special[ type ] || {};
			type = ( selector ? special.delegateType : special.bindType ) || type;
			handlers = events[ type ] || [];
			tmp = tmp[ 2 ] &&
				new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" );

			// Remove matching events
			origCount = j = handlers.length;
			while ( j-- ) {
				handleObj = handlers[ j ];

				if ( ( mappedTypes || origType === handleObj.origType ) &&
					( !handler || handler.guid === handleObj.guid ) &&
					( !tmp || tmp.test( handleObj.namespace ) ) &&
					( !selector || selector === handleObj.selector ||
						selector === "**" && handleObj.selector ) ) {
					handlers.splice( j, 1 );

					if ( handleObj.selector ) {
						handlers.delegateCount--;
					}
					if ( special.remove ) {
						special.remove.call( elem, handleObj );
					}
				}
			}

			// Remove generic event handler if we removed something and no more handlers exist
			// (avoids potential for endless recursion during removal of special event handlers)
			if ( origCount && !handlers.length ) {
				if ( !special.teardown ||
					special.teardown.call( elem, namespaces, elemData.handle ) === false ) {

					jQuery.removeEvent( elem, type, elemData.handle );
				}

				delete events[ type ];
			}
		}

		// Remove data and the expando if it's no longer used
		if ( jQuery.isEmptyObject( events ) ) {
			dataPriv.remove( elem, "handle events" );
		}
	},

	dispatch: function( nativeEvent ) {

		var i, j, ret, matched, handleObj, handlerQueue,
			args = new Array( arguments.length ),

			// Make a writable jQuery.Event from the native event object
			event = jQuery.event.fix( nativeEvent ),

			handlers = (
				dataPriv.get( this, "events" ) || Object.create( null )
			)[ event.type ] || [],
			special = jQuery.event.special[ event.type ] || {};

		// Use the fix-ed jQuery.Event rather than the (read-only) native event
		args[ 0 ] = event;

		for ( i = 1; i < arguments.length; i++ ) {
			args[ i ] = arguments[ i ];
		}

		event.delegateTarget = this;

		// Call the preDispatch hook for the mapped type, and let it bail if desired
		if ( special.preDispatch && special.preDispatch.call( this, event ) === false ) {
			return;
		}

		// Determine handlers
		handlerQueue = jQuery.event.handlers.call( this, event, handlers );

		// Run delegates first; they may want to stop propagation beneath us
		i = 0;
		while ( ( matched = handlerQueue[ i++ ] ) && !event.isPropagationStopped() ) {
			event.currentTarget = matched.elem;

			j = 0;
			while ( ( handleObj = matched.handlers[ j++ ] ) &&
				!event.isImmediatePropagationStopped() ) {

				// If the event is namespaced, then each handler is only invoked if it is
				// specially universal or its namespaces are a superset of the event's.
				if ( !event.rnamespace || handleObj.namespace === false ||
					event.rnamespace.test( handleObj.namespace ) ) {

					event.handleObj = handleObj;
					event.data = handleObj.data;

					ret = ( ( jQuery.event.special[ handleObj.origType ] || {} ).handle ||
						handleObj.handler ).apply( matched.elem, args );

					if ( ret !== undefined ) {
						if ( ( event.result = ret ) === false ) {
							event.preventDefault();
							event.stopPropagation();
						}
					}
				}
			}
		}

		// Call the postDispatch hook for the mapped type
		if ( special.postDispatch ) {
			special.postDispatch.call( this, event );
		}

		return event.result;
	},

	handlers: function( event, handlers ) {
		var i, handleObj, sel, matchedHandlers, matchedSelectors,
			handlerQueue = [],
			delegateCount = handlers.delegateCount,
			cur = event.target;

		// Find delegate handlers
		if ( delegateCount &&

			// Support: IE <=9
			// Black-hole SVG <use> instance trees (trac-13180)
			cur.nodeType &&

			// Support: Firefox <=42
			// Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
			// https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
			// Support: IE 11 only
			// ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
			!( event.type === "click" && event.button >= 1 ) ) {

			for ( ; cur !== this; cur = cur.parentNode || this ) {

				// Don't check non-elements (trac-13208)
				// Don't process clicks on disabled elements (trac-6911, trac-8165, trac-11382, trac-11764)
				if ( cur.nodeType === 1 && !( event.type === "click" && cur.disabled === true ) ) {
					matchedHandlers = [];
					matchedSelectors = {};
					for ( i = 0; i < delegateCount; i++ ) {
						handleObj = handlers[ i ];

						// Don't conflict with Object.prototype properties (trac-13203)
						sel = handleObj.selector + " ";

						if ( matchedSelectors[ sel ] === undefined ) {
							matchedSelectors[ sel ] = handleObj.needsContext ?
								jQuery( sel, this ).index( cur ) > -1 :
								jQuery.find( sel, this, null, [ cur ] ).length;
						}
						if ( matchedSelectors[ sel ] ) {
							matchedHandlers.push( handleObj );
						}
					}
					if ( matchedHandlers.length ) {
						handlerQueue.push( { elem: cur, handlers: matchedHandlers } );
					}
				}
			}
		}

		// Add the remaining (directly-bound) handlers
		cur = this;
		if ( delegateCount < handlers.length ) {
			handlerQueue.push( { elem: cur, handlers: handlers.slice( delegateCount ) } );
		}

		return handlerQueue;
	},

	addProp: function( name, hook ) {
		Object.defineProperty( jQuery.Event.prototype, name, {
			enumerable: true,
			configurable: true,

			get: isFunction( hook ) ?
				function() {
					if ( this.originalEvent ) {
						return hook( this.originalEvent );
					}
				} :
				function() {
					if ( this.originalEvent ) {
						return this.originalEvent[ name ];
					}
				},

			set: function( value ) {
				Object.defineProperty( this, name, {
					enumerable: true,
					configurable: true,
					writable: true,
					value: value
				} );
			}
		} );
	},

	fix: function( originalEvent ) {
		return originalEvent[ jQuery.expando ] ?
			originalEvent :
			new jQuery.Event( originalEvent );
	},

	special: {
		load: {

			// Prevent triggered image.load events from bubbling to window.load
			noBubble: true
		},
		click: {

			// Utilize native event to ensure correct state for checkable inputs
			setup: function( data ) {

				// For mutual compressibility with _default, replace `this` access with a local var.
				// `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// Claim the first handler
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					// dataPriv.set( el, "click", ... )
					leverageNative( el, "click", true );
				}

				// Return false to allow normal processing in the caller
				return false;
			},
			trigger: function( data ) {

				// For mutual compressibility with _default, replace `this` access with a local var.
				// `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// Force setup before triggering a click
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					leverageNative( el, "click" );
				}

				// Return non-false to allow normal event-path propagation
				return true;
			},

			// For cross-browser consistency, suppress native .click() on links
			// Also prevent it if we're currently inside a leveraged native-event stack
			_default: function( event ) {
				var target = event.target;
				return rcheckableType.test( target.type ) &&
					target.click && nodeName( target, "input" ) &&
					dataPriv.get( target, "click" ) ||
					nodeName( target, "a" );
			}
		},

		beforeunload: {
			postDispatch: function( event ) {

				// Support: Firefox 20+
				// Firefox doesn't alert if the returnValue field is not set.
				if ( event.result !== undefined && event.originalEvent ) {
					event.originalEvent.returnValue = event.result;
				}
			}
		}
	}
};

// Ensure the presence of an event listener that handles manually-triggered
// synthetic events by interrupting progress until reinvoked in response to
// *native* events that it fires directly, ensuring that state changes have
// already occurred before other listeners are invoked.
function leverageNative( el, type, isSetup ) {

	// Missing `isSetup` indicates a trigger call, which must force setup through jQuery.event.add
	if ( !isSetup ) {
		if ( dataPriv.get( el, type ) === undefined ) {
			jQuery.event.add( el, type, returnTrue );
		}
		return;
	}

	// Register the controller as a special universal handler for all event namespaces
	dataPriv.set( el, type, false );
	jQuery.event.add( el, type, {
		namespace: false,
		handler: function( event ) {
			var result,
				saved = dataPriv.get( this, type );

			if ( ( event.isTrigger & 1 ) && this[ type ] ) {

				// Interrupt processing of the outer synthetic .trigger()ed event
				if ( !saved ) {

					// Store arguments for use when handling the inner native event
					// There will always be at least one argument (an event object), so this array
					// will not be confused with a leftover capture object.
					saved = slice.call( arguments );
					dataPriv.set( this, type, saved );

					// Trigger the native event and capture its result
					this[ type ]();
					result = dataPriv.get( this, type );
					dataPriv.set( this, type, false );

					if ( saved !== result ) {

						// Cancel the outer synthetic event
						event.stopImmediatePropagation();
						event.preventDefault();

						return result;
					}

				// If this is an inner synthetic event for an event with a bubbling surrogate
				// (focus or blur), assume that the surrogate already propagated from triggering
				// the native event and prevent that from happening again here.
				// This technically gets the ordering wrong w.r.t. to `.trigger()` (in which the
				// bubbling surrogate propagates *after* the non-bubbling base), but that seems
				// less bad than duplication.
				} else if ( ( jQuery.event.special[ type ] || {} ).delegateType ) {
					event.stopPropagation();
				}

			// If this is a native event triggered above, everything is now in order
			// Fire an inner synthetic event with the original arguments
			} else if ( saved ) {

				// ...and capture the result
				dataPriv.set( this, type, jQuery.event.trigger(
					saved[ 0 ],
					saved.slice( 1 ),
					this
				) );

				// Abort handling of the native event by all jQuery handlers while allowing
				// native handlers on the same element to run. On target, this is achieved
				// by stopping immediate propagation just on the jQuery event. However,
				// the native event is re-wrapped by a jQuery one on each level of the
				// propagation so the only way to stop it for jQuery is to stop it for
				// everyone via native `stopPropagation()`. This is not a problem for
				// focus/blur which don't bubble, but it does also stop click on checkboxes
				// and radios. We accept this limitation.
				event.stopPropagation();
				event.isImmediatePropagationStopped = returnTrue;
			}
		}
	} );
}

jQuery.removeEvent = function( elem, type, handle ) {

	// This "if" is needed for plain objects
	if ( elem.removeEventListener ) {
		elem.removeEventListener( type, handle );
	}
};

jQuery.Event = function( src, props ) {

	// Allow instantiation without the 'new' keyword
	if ( !( this instanceof jQuery.Event ) ) {
		return new jQuery.Event( src, props );
	}

	// Event object
	if ( src && src.type ) {
		this.originalEvent = src;
		this.type = src.type;

		// Events bubbling up the document may have been marked as prevented
		// by a handler lower down the tree; reflect the correct value.
		this.isDefaultPrevented = src.defaultPrevented ||
				src.defaultPrevented === undefined &&

				// Support: Android <=2.3 only
				src.returnValue === false ?
			returnTrue :
			returnFalse;

		// Create target properties
		// Support: Safari <=6 - 7 only
		// Target should not be a text node (trac-504, trac-13143)
		this.target = ( src.target && src.target.nodeType === 3 ) ?
			src.target.parentNode :
			src.target;

		this.currentTarget = src.currentTarget;
		this.relatedTarget = src.relatedTarget;

	// Event type
	} else {
		this.type = src;
	}

	// Put explicitly provided properties onto the event object
	if ( props ) {
		jQuery.extend( this, props );
	}

	// Create a timestamp if incoming event doesn't have one
	this.timeStamp = src && src.timeStamp || Date.now();

	// Mark it as fixed
	this[ jQuery.expando ] = true;
};

// jQuery.Event is based on DOM3 Events as specified by the ECMAScript Language Binding
// https://www.w3.org/TR/2003/WD-DOM-Level-3-Events-20030331/ecma-script-binding.html
jQuery.Event.prototype = {
	constructor: jQuery.Event,
	isDefaultPrevented: returnFalse,
	isPropagationStopped: returnFalse,
	isImmediatePropagationStopped: returnFalse,
	isSimulated: false,

	preventDefault: function() {
		var e = this.originalEvent;

		this.isDefaultPrevented = returnTrue;

		if ( e && !this.isSimulated ) {
			e.preventDefault();
		}
	},
	stopPropagation: function() {
		var e = this.originalEvent;

		this.isPropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopPropagation();
		}
	},
	stopImmediatePropagation: function() {
		var e = this.originalEvent;

		this.isImmediatePropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopImmediatePropagation();
		}

		this.stopPropagation();
	}
};

// Includes all common event props including KeyEvent and MouseEvent specific props
jQuery.each( {
	altKey: true,
	bubbles: true,
	cancelable: true,
	changedTouches: true,
	ctrlKey: true,
	detail: true,
	eventPhase: true,
	metaKey: true,
	pageX: true,
	pageY: true,
	shiftKey: true,
	view: true,
	"char": true,
	code: true,
	charCode: true,
	key: true,
	keyCode: true,
	button: true,
	buttons: true,
	clientX: true,
	clientY: true,
	offsetX: true,
	offsetY: true,
	pointerId: true,
	pointerType: true,
	screenX: true,
	screenY: true,
	targetTouches: true,
	toElement: true,
	touches: true,
	which: true
}, jQuery.event.addProp );

jQuery.each( { focus: "focusin", blur: "focusout" }, function( type, delegateType ) {

	function focusMappedHandler( nativeEvent ) {
		if ( document.documentMode ) {

			// Support: IE 11+
			// Attach a single focusin/focusout handler on the document while someone wants
			// focus/blur. This is because the former are synchronous in IE while the latter
			// are async. In other browsers, all those handlers are invoked synchronously.

			// `handle` from private data would already wrap the event, but we need
			// to change the `type` here.
			var handle = dataPriv.get( this, "handle" ),
				event = jQuery.event.fix( nativeEvent );
			event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
			event.isSimulated = true;

			// First, handle focusin/focusout
			handle( nativeEvent );

			// ...then, handle focus/blur
			//
			// focus/blur don't bubble while focusin/focusout do; simulate the former by only
			// invoking the handler at the lower level.
			if ( event.target === event.currentTarget ) {

				// The setup part calls `leverageNative`, which, in turn, calls
				// `jQuery.event.add`, so event handle will already have been set
				// by this point.
				handle( event );
			}
		} else {

			// For non-IE browsers, attach a single capturing handler on the document
			// while someone wants focusin/focusout.
			jQuery.event.simulate( delegateType, nativeEvent.target,
				jQuery.event.fix( nativeEvent ) );
		}
	}

	jQuery.event.special[ type ] = {

		// Utilize native event if possible so blur/focus sequence is correct
		setup: function() {

			var attaches;

			// Claim the first handler
			// dataPriv.set( this, "focus", ... )
			// dataPriv.set( this, "blur", ... )
			leverageNative( this, type, true );

			if ( document.documentMode ) {

				// Support: IE 9 - 11+
				// We use the same native handler for focusin & focus (and focusout & blur)
				// so we need to coordinate setup & teardown parts between those events.
				// Use `delegateType` as the key as `type` is already used by `leverageNative`.
				attaches = dataPriv.get( this, delegateType );
				if ( !attaches ) {
					this.addEventListener( delegateType, focusMappedHandler );
				}
				dataPriv.set( this, delegateType, ( attaches || 0 ) + 1 );
			} else {

				// Return false to allow normal processing in the caller
				return false;
			}
		},
		trigger: function() {

			// Force setup before trigger
			leverageNative( this, type );

			// Return non-false to allow normal event-path propagation
			return true;
		},

		teardown: function() {
			var attaches;

			if ( document.documentMode ) {
				attaches = dataPriv.get( this, delegateType ) - 1;
				if ( !attaches ) {
					this.removeEventListener( delegateType, focusMappedHandler );
					dataPriv.remove( this, delegateType );
				} else {
					dataPriv.set( this, delegateType, attaches );
				}
			} else {

				// Return false to indicate standard teardown should be applied
				return false;
			}
		},

		// Suppress native focus or blur if we're currently inside
		// a leveraged native-event stack
		_default: function( event ) {
			return dataPriv.get( event.target, type );
		},

		delegateType: delegateType
	};

	// Support: Firefox <=44
	// Firefox doesn't have focus(in | out) events
	// Related ticket - https://bugzilla.mozilla.org/show_bug.cgi?id=687787
	//
	// Support: Chrome <=48 - 49, Safari <=9.0 - 9.1
	// focus(in | out) events fire after focus & blur events,
	// which is spec violation - http://www.w3.org/TR/DOM-Level-3-Events/#events-focusevent-event-order
	// Related ticket - https://bugs.chromium.org/p/chromium/issues/detail?id=449857
	//
	// Support: IE 9 - 11+
	// To preserve relative focusin/focus & focusout/blur event order guaranteed on the 3.x branch,
	// attach a single handler for both events in IE.
	jQuery.event.special[ delegateType ] = {
		setup: function() {

			// Handle: regular nodes (via `this.ownerDocument`), window
			// (via `this.document`) & document (via `this`).
			var doc = this.ownerDocument || this.document || this,
				dataHolder = document.documentMode ? this : doc,
				attaches = dataPriv.get( dataHolder, delegateType );

			// Support: IE 9 - 11+
			// We use the same native handler for focusin & focus (and focusout & blur)
			// so we need to coordinate setup & teardown parts between those events.
			// Use `delegateType` as the key as `type` is already used by `leverageNative`.
			if ( !attaches ) {
				if ( document.documentMode ) {
					this.addEventListener( delegateType, focusMappedHandler );
				} else {
					doc.addEventListener( type, focusMappedHandler, true );
				}
			}
			dataPriv.set( dataHolder, delegateType, ( attaches || 0 ) + 1 );
		},
		teardown: function() {
			var doc = this.ownerDocument || this.document || this,
				dataHolder = document.documentMode ? this : doc,
				attaches = dataPriv.get( dataHolder, delegateType ) - 1;

			if ( !attaches ) {
				if ( document.documentMode ) {
					this.removeEventListener( delegateType, focusMappedHandler );
				} else {
					doc.removeEventListener( type, focusMappedHandler, true );
				}
				dataPriv.remove( dataHolder, delegateType );
			} else {
				dataPriv.set( dataHolder, delegateType, attaches );
			}
		}
	};
} );

// Create mouseenter/leave events using mouseover/out and event-time checks
// so that event delegation works in jQuery.
// Do the same for pointerenter/pointerleave and pointerover/pointerout
//
// Support: Safari 7 only
// Safari sends mouseenter too often; see:
// https://bugs.chromium.org/p/chromium/issues/detail?id=470258
// for the description of the bug (it existed in older Chrome versions as well).
jQuery.each( {
	mouseenter: "mouseover",
	mouseleave: "mouseout",
	pointerenter: "pointerover",
	pointerleave: "pointerout"
}, function( orig, fix ) {
	jQuery.event.special[ orig ] = {
		delegateType: fix,
		bindType: fix,

		handle: function( event ) {
			var ret,
				target = this,
				related = event.relatedTarget,
				handleObj = event.handleObj;

			// For mouseenter/leave call the handler if related is outside the target.
			// NB: No relatedTarget if the mouse left/entered the browser window
			if ( !related || ( related !== target && !jQuery.contains( target, related ) ) ) {
				event.type = handleObj.origType;
				ret = handleObj.handler.apply( this, arguments );
				event.type = fix;
			}
			return ret;
		}
	};
} );

jQuery.fn.extend( {

	on: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn );
	},
	one: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn, 1 );
	},
	off: function( types, selector, fn ) {
		var handleObj, type;
		if ( types && types.preventDefault && types.handleObj ) {

			// ( event )  dispatched jQuery.Event
			handleObj = types.handleObj;
			jQuery( types.delegateTarget ).off(
				handleObj.namespace ?
					handleObj.origType + "." + handleObj.namespace :
					handleObj.origType,
				handleObj.selector,
				handleObj.handler
			);
			return this;
		}
		if ( typeof types === "object" ) {

			// ( types-object [, selector] )
			for ( type in types ) {
				this.off( type, selector, types[ type ] );
			}
			return this;
		}
		if ( selector === false || typeof selector === "function" ) {

			// ( types [, fn] )
			fn = selector;
			selector = undefined;
		}
		if ( fn === false ) {
			fn = returnFalse;
		}
		return this.each( function() {
			jQuery.event.remove( this, types, fn, selector );
		} );
	}
} );


var

	// Support: IE <=10 - 11, Edge 12 - 13 only
	// In IE/Edge using regex groups here causes severe slowdowns.
	// See https://connect.microsoft.com/IE/feedback/details/1736512/
	rnoInnerhtml = /<script|<style|<link/i,

	// checked="checked" or checked
	rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i,

	rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;

// Prefer a tbody over its parent table for containing new rows
function manipulationTarget( elem, content ) {
	if ( nodeName( elem, "table" ) &&
		nodeName( content.nodeType !== 11 ? content : content.firstChild, "tr" ) ) {

		return jQuery( elem ).children( "tbody" )[ 0 ] || elem;
	}

	return elem;
}

// Replace/restore the type attribute of script elements for safe DOM manipulation
function disableScript( elem ) {
	elem.type = ( elem.getAttribute( "type" ) !== null ) + "/" + elem.type;
	return elem;
}
function restoreScript( elem ) {
	if ( ( elem.type || "" ).slice( 0, 5 ) === "true/" ) {
		elem.type = elem.type.slice( 5 );
	} else {
		elem.removeAttribute( "type" );
	}

	return elem;
}

function cloneCopyEvent( src, dest ) {
	var i, l, type, pdataOld, udataOld, udataCur, events;

	if ( dest.nodeType !== 1 ) {
		return;
	}

	// 1. Copy private data: events, handlers, etc.
	if ( dataPriv.hasData( src ) ) {
		pdataOld = dataPriv.get( src );
		events = pdataOld.events;

		if ( events ) {
			dataPriv.remove( dest, "handle events" );

			for ( type in events ) {
				for ( i = 0, l = events[ type ].length; i < l; i++ ) {
					jQuery.event.add( dest, type, events[ type ][ i ] );
				}
			}
		}
	}

	// 2. Copy user data
	if ( dataUser.hasData( src ) ) {
		udataOld = dataUser.access( src );
		udataCur = jQuery.extend( {}, udataOld );

		dataUser.set( dest, udataCur );
	}
}

// Fix IE bugs, see support tests
function fixInput( src, dest ) {
	var nodeName = dest.nodeName.toLowerCase();

	// Fails to persist the checked state of a cloned checkbox or radio button.
	if ( nodeName === "input" && rcheckableType.test( src.type ) ) {
		dest.checked = src.checked;

	// Fails to return the selected option to the default selected state when cloning options
	} else if ( nodeName === "input" || nodeName === "textarea" ) {
		dest.defaultValue = src.defaultValue;
	}
}

function domManip( collection, args, callback, ignored ) {

	// Flatten any nested arrays
	args = flat( args );

	var fragment, first, scripts, hasScripts, node, doc,
		i = 0,
		l = collection.length,
		iNoClone = l - 1,
		value = args[ 0 ],
		valueIsFunction = isFunction( value );

	// We can't cloneNode fragments that contain checked, in WebKit
	if ( valueIsFunction ||
			( l > 1 && typeof value === "string" &&
				!support.checkClone && rchecked.test( value ) ) ) {
		return collection.each( function( index ) {
			var self = collection.eq( index );
			if ( valueIsFunction ) {
				args[ 0 ] = value.call( this, index, self.html() );
			}
			domManip( self, args, callback, ignored );
		} );
	}

	if ( l ) {
		fragment = buildFragment( args, collection[ 0 ].ownerDocument, false, collection, ignored );
		first = fragment.firstChild;

		if ( fragment.childNodes.length === 1 ) {
			fragment = first;
		}

		// Require either new content or an interest in ignored elements to invoke the callback
		if ( first || ignored ) {
			scripts = jQuery.map( getAll( fragment, "script" ), disableScript );
			hasScripts = scripts.length;

			// Use the original fragment for the last item
			// instead of the first because it can end up
			// being emptied incorrectly in certain situations (trac-8070).
			for ( ; i < l; i++ ) {
				node = fragment;

				if ( i !== iNoClone ) {
					node = jQuery.clone( node, true, true );

					// Keep references to cloned scripts for later restoration
					if ( hasScripts ) {

						// Support: Android <=4.0 only, PhantomJS 1 only
						// push.apply(_, arraylike) throws on ancient WebKit
						jQuery.merge( scripts, getAll( node, "script" ) );
					}
				}

				callback.call( collection[ i ], node, i );
			}

			if ( hasScripts ) {
				doc = scripts[ scripts.length - 1 ].ownerDocument;

				// Re-enable scripts
				jQuery.map( scripts, restoreScript );

				// Evaluate executable scripts on first document insertion
				for ( i = 0; i < hasScripts; i++ ) {
					node = scripts[ i ];
					if ( rscriptType.test( node.type || "" ) &&
						!dataPriv.access( node, "globalEval" ) &&
						jQuery.contains( doc, node ) ) {

						if ( node.src && ( node.type || "" ).toLowerCase()  !== "module" ) {

							// Optional AJAX dependency, but won't run scripts if not present
							if ( jQuery._evalUrl && !node.noModule ) {
								jQuery._evalUrl( node.src, {
									nonce: node.nonce || node.getAttribute( "nonce" )
								}, doc );
							}
						} else {

							// Unwrap a CDATA section containing script contents. This shouldn't be
							// needed as in XML documents they're already not visible when
							// inspecting element contents and in HTML documents they have no
							// meaning but we're preserving that logic for backwards compatibility.
							// This will be removed completely in 4.0. See gh-4904.
							DOMEval( node.textContent.replace( rcleanScript, "" ), node, doc );
						}
					}
				}
			}
		}
	}

	return collection;
}

function remove( elem, selector, keepData ) {
	var node,
		nodes = selector ? jQuery.filter( selector, elem ) : elem,
		i = 0;

	for ( ; ( node = nodes[ i ] ) != null; i++ ) {
		if ( !keepData && node.nodeType === 1 ) {
			jQuery.cleanData( getAll( node ) );
		}

		if ( node.parentNode ) {
			if ( keepData && isAttached( node ) ) {
				setGlobalEval( getAll( node, "script" ) );
			}
			node.parentNode.removeChild( node );
		}
	}

	return elem;
}

jQuery.extend( {
	htmlPrefilter: function( html ) {
		return html;
	},

	clone: function( elem, dataAndEvents, deepDataAndEvents ) {
		var i, l, srcElements, destElements,
			clone = elem.cloneNode( true ),
			inPage = isAttached( elem );

		// Fix IE cloning issues
		if ( !support.noCloneChecked && ( elem.nodeType === 1 || elem.nodeType === 11 ) &&
				!jQuery.isXMLDoc( elem ) ) {

			// We eschew jQuery#find here for performance reasons:
			// https://jsperf.com/getall-vs-sizzle/2
			destElements = getAll( clone );
			srcElements = getAll( elem );

			for ( i = 0, l = srcElements.length; i < l; i++ ) {
				fixInput( srcElements[ i ], destElements[ i ] );
			}
		}

		// Copy the events from the original to the clone
		if ( dataAndEvents ) {
			if ( deepDataAndEvents ) {
				srcElements = srcElements || getAll( elem );
				destElements = destElements || getAll( clone );

				for ( i = 0, l = srcElements.length; i < l; i++ ) {
					cloneCopyEvent( srcElements[ i ], destElements[ i ] );
				}
			} else {
				cloneCopyEvent( elem, clone );
			}
		}

		// Preserve script evaluation history
		destElements = getAll( clone, "script" );
		if ( destElements.length > 0 ) {
			setGlobalEval( destElements, !inPage && getAll( elem, "script" ) );
		}

		// Return the cloned set
		return clone;
	},

	cleanData: function( elems ) {
		var data, elem, type,
			special = jQuery.event.special,
			i = 0;

		for ( ; ( elem = elems[ i ] ) !== undefined; i++ ) {
			if ( acceptData( elem ) ) {
				if ( ( data = elem[ dataPriv.expando ] ) ) {
					if ( data.events ) {
						for ( type in data.events ) {
							if ( special[ type ] ) {
								jQuery.event.remove( elem, type );

							// This is a shortcut to avoid jQuery.event.remove's overhead
							} else {
								jQuery.removeEvent( elem, type, data.handle );
							}
						}
					}

					// Support: Chrome <=35 - 45+
					// Assign undefined instead of using delete, see Data#remove
					elem[ dataPriv.expando ] = undefined;
				}
				if ( elem[ dataUser.expando ] ) {

					// Support: Chrome <=35 - 45+
					// Assign undefined instead of using delete, see Data#remove
					elem[ dataUser.expando ] = undefined;
				}
			}
		}
	}
} );

jQuery.fn.extend( {
	detach: function( selector ) {
		return remove( this, selector, true );
	},

	remove: function( selector ) {
		return remove( this, selector );
	},

	text: function( value ) {
		return access( this, function( value ) {
			return value === undefined ?
				jQuery.text( this ) :
				this.empty().each( function() {
					if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
						this.textContent = value;
					}
				} );
		}, null, value, arguments.length );
	},

	append: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.appendChild( elem );
			}
		} );
	},

	prepend: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.insertBefore( elem, target.firstChild );
			}
		} );
	},

	before: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this );
			}
		} );
	},

	after: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this.nextSibling );
			}
		} );
	},

	empty: function() {
		var elem,
			i = 0;

		for ( ; ( elem = this[ i ] ) != null; i++ ) {
			if ( elem.nodeType === 1 ) {

				// Prevent memory leaks
				jQuery.cleanData( getAll( elem, false ) );

				// Remove any remaining nodes
				elem.textContent = "";
			}
		}

		return this;
	},

	clone: function( dataAndEvents, deepDataAndEvents ) {
		dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
		deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;

		return this.map( function() {
			return jQuery.clone( this, dataAndEvents, deepDataAndEvents );
		} );
	},

	html: function( value ) {
		return access( this, function( value ) {
			var elem = this[ 0 ] || {},
				i = 0,
				l = this.length;

			if ( value === undefined && elem.nodeType === 1 ) {
				return elem.innerHTML;
			}

			// See if we can take a shortcut and just use innerHTML
			if ( typeof value === "string" && !rnoInnerhtml.test( value ) &&
				!wrapMap[ ( rtagName.exec( value ) || [ "", "" ] )[ 1 ].toLowerCase() ] ) {

				value = jQuery.htmlPrefilter( value );

				try {
					for ( ; i < l; i++ ) {
						elem = this[ i ] || {};

						// Remove element nodes and prevent memory leaks
						if ( elem.nodeType === 1 ) {
							jQuery.cleanData( getAll( elem, false ) );
							elem.innerHTML = value;
						}
					}

					elem = 0;

				// If using innerHTML throws an exception, use the fallback method
				} catch ( e ) {}
			}

			if ( elem ) {
				this.empty().append( value );
			}
		}, null, value, arguments.length );
	},

	replaceWith: function() {
		var ignored = [];

		// Make the changes, replacing each non-ignored context element with the new content
		return domManip( this, arguments, function( elem ) {
			var parent = this.parentNode;

			if ( jQuery.inArray( this, ignored ) < 0 ) {
				jQuery.cleanData( getAll( this ) );
				if ( parent ) {
					parent.replaceChild( elem, this );
				}
			}

		// Force callback invocation
		}, ignored );
	}
} );

jQuery.each( {
	appendTo: "append",
	prependTo: "prepend",
	insertBefore: "before",
	insertAfter: "after",
	replaceAll: "replaceWith"
}, function( name, original ) {
	jQuery.fn[ name ] = function( selector ) {
		var elems,
			ret = [],
			insert = jQuery( selector ),
			last = insert.length - 1,
			i = 0;

		for ( ; i <= last; i++ ) {
			elems = i === last ? this : this.clone( true );
			jQuery( insert[ i ] )[ original ]( elems );

			// Support: Android <=4.0 only, PhantomJS 1 only
			// .get() because push.apply(_, arraylike) throws on ancient WebKit
			push.apply( ret, elems.get() );
		}

		return this.pushStack( ret );
	};
} );
var rnumnonpx = new RegExp( "^(" + pnum + ")(?!px)[a-z%]+$", "i" );

var rcustomProp = /^--/;


var getStyles = function( elem ) {

		// Support: IE <=11 only, Firefox <=30 (trac-15098, trac-14150)
		// IE throws on elements created in popups
		// FF meanwhile throws on frame elements through "defaultView.getComputedStyle"
		var view = elem.ownerDocument.defaultView;

		if ( !view || !view.opener ) {
			view = window;
		}

		return view.getComputedStyle( elem );
	};

var swap = function( elem, options, callback ) {
	var ret, name,
		old = {};

	// Remember the old values, and insert the new ones
	for ( name in options ) {
		old[ name ] = elem.style[ name ];
		elem.style[ name ] = options[ name ];
	}

	ret = callback.call( elem );

	// Revert the old values
	for ( name in options ) {
		elem.style[ name ] = old[ name ];
	}

	return ret;
};


var rboxStyle = new RegExp( cssExpand.join( "|" ), "i" );



( function() {

	// Executing both pixelPosition & boxSizingReliable tests require only one layout
	// so they're executed at the same time to save the second computation.
	function computeStyleTests() {

		// This is a singleton, we need to execute it only once
		if ( !div ) {
			return;
		}

		container.style.cssText = "position:absolute;left:-11111px;width:60px;" +
			"margin-top:1px;padding:0;border:0";
		div.style.cssText =
			"position:relative;display:block;box-sizing:border-box;overflow:scroll;" +
			"margin:auto;border:1px;padding:1px;" +
			"width:60%;top:1%";
		documentElement.appendChild( container ).appendChild( div );

		var divStyle = window.getComputedStyle( div );
		pixelPositionVal = divStyle.top !== "1%";

		// Support: Android 4.0 - 4.3 only, Firefox <=3 - 44
		reliableMarginLeftVal = roundPixelMeasures( divStyle.marginLeft ) === 12;

		// Support: Android 4.0 - 4.3 only, Safari <=9.1 - 10.1, iOS <=7.0 - 9.3
		// Some styles come back with percentage values, even though they shouldn't
		div.style.right = "60%";
		pixelBoxStylesVal = roundPixelMeasures( divStyle.right ) === 36;

		// Support: IE 9 - 11 only
		// Detect misreporting of content dimensions for box-sizing:border-box elements
		boxSizingReliableVal = roundPixelMeasures( divStyle.width ) === 36;

		// Support: IE 9 only
		// Detect overflow:scroll screwiness (gh-3699)
		// Support: Chrome <=64
		// Don't get tricked when zoom affects offsetWidth (gh-4029)
		div.style.position = "absolute";
		scrollboxSizeVal = roundPixelMeasures( div.offsetWidth / 3 ) === 12;

		documentElement.removeChild( container );

		// Nullify the div so it wouldn't be stored in the memory and
		// it will also be a sign that checks already performed
		div = null;
	}

	function roundPixelMeasures( measure ) {
		return Math.round( parseFloat( measure ) );
	}

	var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal,
		reliableTrDimensionsVal, reliableMarginLeftVal,
		container = document.createElement( "div" ),
		div = document.createElement( "div" );

	// Finish early in limited (non-browser) environments
	if ( !div.style ) {
		return;
	}

	// Support: IE <=9 - 11 only
	// Style of cloned element affects source element cloned (trac-8908)
	div.style.backgroundClip = "content-box";
	div.cloneNode( true ).style.backgroundClip = "";
	support.clearCloneStyle = div.style.backgroundClip === "content-box";

	jQuery.extend( support, {
		boxSizingReliable: function() {
			computeStyleTests();
			return boxSizingReliableVal;
		},
		pixelBoxStyles: function() {
			computeStyleTests();
			return pixelBoxStylesVal;
		},
		pixelPosition: function() {
			computeStyleTests();
			return pixelPositionVal;
		},
		reliableMarginLeft: function() {
			computeStyleTests();
			return reliableMarginLeftVal;
		},
		scrollboxSize: function() {
			computeStyleTests();
			return scrollboxSizeVal;
		},

		// Support: IE 9 - 11+, Edge 15 - 18+
		// IE/Edge misreport `getComputedStyle` of table rows with width/height
		// set in CSS while `offset*` properties report correct values.
		// Behavior in IE 9 is more subtle than in newer versions & it passes
		// some versions of this test; make sure not to make it pass there!
		//
		// Support: Firefox 70+
		// Only Firefox includes border widths
		// in computed dimensions. (gh-4529)
		reliableTrDimensions: function() {
			var table, tr, trChild, trStyle;
			if ( reliableTrDimensionsVal == null ) {
				table = document.createElement( "table" );
				tr = document.createElement( "tr" );
				trChild = document.createElement( "div" );

				table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate";
				tr.style.cssText = "box-sizing:content-box;border:1px solid";

				// Support: Chrome 86+
				// Height set through cssText does not get applied.
				// Computed height then comes back as 0.
				tr.style.height = "1px";
				trChild.style.height = "9px";

				// Support: Android 8 Chrome 86+
				// In our bodyBackground.html iframe,
				// display for all div elements is set to "inline",
				// which causes a problem only in Android 8 Chrome 86.
				// Ensuring the div is `display: block`
				// gets around this issue.
				trChild.style.display = "block";

				documentElement
					.appendChild( table )
					.appendChild( tr )
					.appendChild( trChild );

				trStyle = window.getComputedStyle( tr );
				reliableTrDimensionsVal = ( parseInt( trStyle.height, 10 ) +
					parseInt( trStyle.borderTopWidth, 10 ) +
					parseInt( trStyle.borderBottomWidth, 10 ) ) === tr.offsetHeight;

				documentElement.removeChild( table );
			}
			return reliableTrDimensionsVal;
		}
	} );
} )();


function curCSS( elem, name, computed ) {
	var width, minWidth, maxWidth, ret,
		isCustomProp = rcustomProp.test( name ),

		// Support: Firefox 51+
		// Retrieving style before computed somehow
		// fixes an issue with getting wrong values
		// on detached elements
		style = elem.style;

	computed = computed || getStyles( elem );

	// getPropertyValue is needed for:
	//   .css('filter') (IE 9 only, trac-12537)
	//   .css('--customProperty) (gh-3144)
	if ( computed ) {

		// Support: IE <=9 - 11+
		// IE only supports `"float"` in `getPropertyValue`; in computed styles
		// it's only available as `"cssFloat"`. We no longer modify properties
		// sent to `.css()` apart from camelCasing, so we need to check both.
		// Normally, this would create difference in behavior: if
		// `getPropertyValue` returns an empty string, the value returned
		// by `.css()` would be `undefined`. This is usually the case for
		// disconnected elements. However, in IE even disconnected elements
		// with no styles return `"none"` for `getPropertyValue( "float" )`
		ret = computed.getPropertyValue( name ) || computed[ name ];

		if ( isCustomProp && ret ) {

			// Support: Firefox 105+, Chrome <=105+
			// Spec requires trimming whitespace for custom properties (gh-4926).
			// Firefox only trims leading whitespace. Chrome just collapses
			// both leading & trailing whitespace to a single space.
			//
			// Fall back to `undefined` if empty string returned.
			// This collapses a missing definition with property defined
			// and set to an empty string but there's no standard API
			// allowing us to differentiate them without a performance penalty
			// and returning `undefined` aligns with older jQuery.
			//
			// rtrimCSS treats U+000D CARRIAGE RETURN and U+000C FORM FEED
			// as whitespace while CSS does not, but this is not a problem
			// because CSS preprocessing replaces them with U+000A LINE FEED
			// (which *is* CSS whitespace)
			// https://www.w3.org/TR/css-syntax-3/#input-preprocessing
			ret = ret.replace( rtrimCSS, "$1" ) || undefined;
		}

		if ( ret === "" && !isAttached( elem ) ) {
			ret = jQuery.style( elem, name );
		}

		// A tribute to the "awesome hack by Dean Edwards"
		// Android Browser returns percentage for some values,
		// but width seems to be reliably pixels.
		// This is against the CSSOM draft spec:
		// https://drafts.csswg.org/cssom/#resolved-values
		if ( !support.pixelBoxStyles() && rnumnonpx.test( ret ) && rboxStyle.test( name ) ) {

			// Remember the original values
			width = style.width;
			minWidth = style.minWidth;
			maxWidth = style.maxWidth;

			// Put in the new values to get a computed value out
			style.minWidth = style.maxWidth = style.width = ret;
			ret = computed.width;

			// Revert the changed values
			style.width = width;
			style.minWidth = minWidth;
			style.maxWidth = maxWidth;
		}
	}

	return ret !== undefined ?

		// Support: IE <=9 - 11 only
		// IE returns zIndex value as an integer.
		ret + "" :
		ret;
}


function addGetHookIf( conditionFn, hookFn ) {

	// Define the hook, we'll check on the first run if it's really needed.
	return {
		get: function() {
			if ( conditionFn() ) {

				// Hook not needed (or it's not possible to use it due
				// to missing dependency), remove it.
				delete this.get;
				return;
			}

			// Hook needed; redefine it so that the support test is not executed again.
			return ( this.get = hookFn ).apply( this, arguments );
		}
	};
}


var cssPrefixes = [ "Webkit", "Moz", "ms" ],
	emptyStyle = document.createElement( "div" ).style,
	vendorProps = {};

// Return a vendor-prefixed property or undefined
function vendorPropName( name ) {

	// Check for vendor prefixed names
	var capName = name[ 0 ].toUpperCase() + name.slice( 1 ),
		i = cssPrefixes.length;

	while ( i-- ) {
		name = cssPrefixes[ i ] + capName;
		if ( name in emptyStyle ) {
			return name;
		}
	}
}

// Return a potentially-mapped jQuery.cssProps or vendor prefixed property
function finalPropName( name ) {
	var final = jQuery.cssProps[ name ] || vendorProps[ name ];

	if ( final ) {
		return final;
	}
	if ( name in emptyStyle ) {
		return name;
	}
	return vendorProps[ name ] = vendorPropName( name ) || name;
}


var

	// Swappable if display is none or starts with table
	// except "table", "table-cell", or "table-caption"
	// See here for display values: https://developer.mozilla.org/en-US/docs/CSS/display
	rdisplayswap = /^(none|table(?!-c[ea]).+)/,
	cssShow = { position: "absolute", visibility: "hidden", display: "block" },
	cssNormalTransform = {
		letterSpacing: "0",
		fontWeight: "400"
	};

function setPositiveNumber( _elem, value, subtract ) {

	// Any relative (+/-) values have already been
	// normalized at this point
	var matches = rcssNum.exec( value );
	return matches ?

		// Guard against undefined "subtract", e.g., when used as in cssHooks
		Math.max( 0, matches[ 2 ] - ( subtract || 0 ) ) + ( matches[ 3 ] || "px" ) :
		value;
}

function boxModelAdjustment( elem, dimension, box, isBorderBox, styles, computedVal ) {
	var i = dimension === "width" ? 1 : 0,
		extra = 0,
		delta = 0,
		marginDelta = 0;

	// Adjustment may not be necessary
	if ( box === ( isBorderBox ? "border" : "content" ) ) {
		return 0;
	}

	for ( ; i < 4; i += 2 ) {

		// Both box models exclude margin
		// Count margin delta separately to only add it after scroll gutter adjustment.
		// This is needed to make negative margins work with `outerHeight( true )` (gh-3982).
		if ( box === "margin" ) {
			marginDelta += jQuery.css( elem, box + cssExpand[ i ], true, styles );
		}

		// If we get here with a content-box, we're seeking "padding" or "border" or "margin"
		if ( !isBorderBox ) {

			// Add padding
			delta += jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );

			// For "border" or "margin", add border
			if ( box !== "padding" ) {
				delta += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );

			// But still keep track of it otherwise
			} else {
				extra += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}

		// If we get here with a border-box (content + padding + border), we're seeking "content" or
		// "padding" or "margin"
		} else {

			// For "content", subtract padding
			if ( box === "content" ) {
				delta -= jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );
			}

			// For "content" or "padding", subtract border
			if ( box !== "margin" ) {
				delta -= jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}
		}
	}

	// Account for positive content-box scroll gutter when requested by providing computedVal
	if ( !isBorderBox && computedVal >= 0 ) {

		// offsetWidth/offsetHeight is a rounded sum of content, padding, scroll gutter, and border
		// Assuming integer scroll gutter, subtract the rest and round down
		delta += Math.max( 0, Math.ceil(
			elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
			computedVal -
			delta -
			extra -
			0.5

		// If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
		// Use an explicit zero to avoid NaN (gh-3964)
		) ) || 0;
	}

	return delta + marginDelta;
}

function getWidthOrHeight( elem, dimension, extra ) {

	// Start with computed style
	var styles = getStyles( elem ),

		// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-4322).
		// Fake content-box until we know it's needed to know the true value.
		boxSizingNeeded = !support.boxSizingReliable() || extra,
		isBorderBox = boxSizingNeeded &&
			jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
		valueIsBorderBox = isBorderBox,

		val = curCSS( elem, dimension, styles ),
		offsetProp = "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 );

	// Support: Firefox <=54
	// Return a confounding non-pixel value or feign ignorance, as appropriate.
	if ( rnumnonpx.test( val ) ) {
		if ( !extra ) {
			return val;
		}
		val = "auto";
	}


	// Support: IE 9 - 11 only
	// Use offsetWidth/offsetHeight for when box sizing is unreliable.
	// In those cases, the computed value can be trusted to be border-box.
	if ( ( !support.boxSizingReliable() && isBorderBox ||

		// Support: IE 10 - 11+, Edge 15 - 18+
		// IE/Edge misreport `getComputedStyle` of table rows with width/height
		// set in CSS while `offset*` properties report correct values.
		// Interestingly, in some cases IE 9 doesn't suffer from this issue.
		!support.reliableTrDimensions() && nodeName( elem, "tr" ) ||

		// Fall back to offsetWidth/offsetHeight when value is "auto"
		// This happens for inline elements with no explicit setting (gh-3571)
		val === "auto" ||

		// Support: Android <=4.1 - 4.3 only
		// Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
		!parseFloat( val ) && jQuery.css( elem, "display", false, styles ) === "inline" ) &&

		// Make sure the element is visible & connected
		elem.getClientRects().length ) {

		isBorderBox = jQuery.css( elem, "boxSizing", false, styles ) === "border-box";

		// Where available, offsetWidth/offsetHeight approximate border box dimensions.
		// Where not available (e.g., SVG), assume unreliable box-sizing and interpret the
		// retrieved value as a content box dimension.
		valueIsBorderBox = offsetProp in elem;
		if ( valueIsBorderBox ) {
			val = elem[ offsetProp ];
		}
	}

	// Normalize "" and auto
	val = parseFloat( val ) || 0;

	// Adjust for the element's box model
	return ( val +
		boxModelAdjustment(
			elem,
			dimension,
			extra || ( isBorderBox ? "border" : "content" ),
			valueIsBorderBox,
			styles,

			// Provide the current computed size to request scroll gutter calculation (gh-3589)
			val
		)
	) + "px";
}

jQuery.extend( {

	// Add in style property hooks for overriding the default
	// behavior of getting and setting a style property
	cssHooks: {
		opacity: {
			get: function( elem, computed ) {
				if ( computed ) {

					// We should always get a number back from opacity
					var ret = curCSS( elem, "opacity" );
					return ret === "" ? "1" : ret;
				}
			}
		}
	},

	// Don't automatically add "px" to these possibly-unitless properties
	cssNumber: {
		animationIterationCount: true,
		aspectRatio: true,
		borderImageSlice: true,
		columnCount: true,
		flexGrow: true,
		flexShrink: true,
		fontWeight: true,
		gridArea: true,
		gridColumn: true,
		gridColumnEnd: true,
		gridColumnStart: true,
		gridRow: true,
		gridRowEnd: true,
		gridRowStart: true,
		lineHeight: true,
		opacity: true,
		order: true,
		orphans: true,
		scale: true,
		widows: true,
		zIndex: true,
		zoom: true,

		// SVG-related
		fillOpacity: true,
		floodOpacity: true,
		stopOpacity: true,
		strokeMiterlimit: true,
		strokeOpacity: true
	},

	// Add in properties whose names you wish to fix before
	// setting or getting the value
	cssProps: {},

	// Get and set the style property on a DOM Node
	style: function( elem, name, value, extra ) {

		// Don't set styles on text and comment nodes
		if ( !elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style ) {
			return;
		}

		// Make sure that we're working with the right name
		var ret, type, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name ),
			style = elem.style;

		// Make sure that we're working with the right name. We don't
		// want to query the value if it is a CSS custom property
		// since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Gets hook for the prefixed version, then unprefixed version
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// Check if we're setting a value
		if ( value !== undefined ) {
			type = typeof value;

			// Convert "+=" or "-=" to relative numbers (trac-7345)
			if ( type === "string" && ( ret = rcssNum.exec( value ) ) && ret[ 1 ] ) {
				value = adjustCSS( elem, name, ret );

				// Fixes bug trac-9237
				type = "number";
			}

			// Make sure that null and NaN values aren't set (trac-7116)
			if ( value == null || value !== value ) {
				return;
			}

			// If a number was passed in, add the unit (except for certain CSS properties)
			// The isCustomProp check can be removed in jQuery 4.0 when we only auto-append
			// "px" to a few hardcoded values.
			if ( type === "number" && !isCustomProp ) {
				value += ret && ret[ 3 ] || ( jQuery.cssNumber[ origName ] ? "" : "px" );
			}

			// background-* props affect original clone's values
			if ( !support.clearCloneStyle && value === "" && name.indexOf( "background" ) === 0 ) {
				style[ name ] = "inherit";
			}

			// If a hook was provided, use that value, otherwise just set the specified value
			if ( !hooks || !( "set" in hooks ) ||
				( value = hooks.set( elem, value, extra ) ) !== undefined ) {

				if ( isCustomProp ) {
					style.setProperty( name, value );
				} else {
					style[ name ] = value;
				}
			}

		} else {

			// If a hook was provided get the non-computed value from there
			if ( hooks && "get" in hooks &&
				( ret = hooks.get( elem, false, extra ) ) !== undefined ) {

				return ret;
			}

			// Otherwise just get the value from the style object
			return style[ name ];
		}
	},

	css: function( elem, name, extra, styles ) {
		var val, num, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name );

		// Make sure that we're working with the right name. We don't
		// want to modify the value if it is a CSS custom property
		// since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Try prefixed name followed by the unprefixed name
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// If a hook was provided get the computed value from there
		if ( hooks && "get" in hooks ) {
			val = hooks.get( elem, true, extra );
		}

		// Otherwise, if a way to get the computed value exists, use that
		if ( val === undefined ) {
			val = curCSS( elem, name, styles );
		}

		// Convert "normal" to computed value
		if ( val === "normal" && name in cssNormalTransform ) {
			val = cssNormalTransform[ name ];
		}

		// Make numeric if forced or a qualifier was provided and val looks numeric
		if ( extra === "" || extra ) {
			num = parseFloat( val );
			return extra === true || isFinite( num ) ? num || 0 : val;
		}

		return val;
	}
} );

jQuery.each( [ "height", "width" ], function( _i, dimension ) {
	jQuery.cssHooks[ dimension ] = {
		get: function( elem, computed, extra ) {
			if ( computed ) {

				// Certain elements can have dimension info if we invisibly show them
				// but it must have a current display style that would benefit
				return rdisplayswap.test( jQuery.css( elem, "display" ) ) &&

					// Support: Safari 8+
					// Table columns in Safari have non-zero offsetWidth & zero
					// getBoundingClientRect().width unless display is changed.
					// Support: IE <=11 only
					// Running getBoundingClientRect on a disconnected node
					// in IE throws an error.
					( !elem.getClientRects().length || !elem.getBoundingClientRect().width ) ?
					swap( elem, cssShow, function() {
						return getWidthOrHeight( elem, dimension, extra );
					} ) :
					getWidthOrHeight( elem, dimension, extra );
			}
		},

		set: function( elem, value, extra ) {
			var matches,
				styles = getStyles( elem ),

				// Only read styles.position if the test has a chance to fail
				// to avoid forcing a reflow.
				scrollboxSizeBuggy = !support.scrollboxSize() &&
					styles.position === "absolute",

				// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-3991)
				boxSizingNeeded = scrollboxSizeBuggy || extra,
				isBorderBox = boxSizingNeeded &&
					jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
				subtract = extra ?
					boxModelAdjustment(
						elem,
						dimension,
						extra,
						isBorderBox,
						styles
					) :
					0;

			// Account for unreliable border-box dimensions by comparing offset* to computed and
			// faking a content-box to get border and padding (gh-3699)
			if ( isBorderBox && scrollboxSizeBuggy ) {
				subtract -= Math.ceil(
					elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
					parseFloat( styles[ dimension ] ) -
					boxModelAdjustment( elem, dimension, "border", false, styles ) -
					0.5
				);
			}

			// Convert to pixels if value adjustment is needed
			if ( subtract && ( matches = rcssNum.exec( value ) ) &&
				( matches[ 3 ] || "px" ) !== "px" ) {

				elem.style[ dimension ] = value;
				value = jQuery.css( elem, dimension );
			}

			return setPositiveNumber( elem, value, subtract );
		}
	};
} );

jQuery.cssHooks.marginLeft = addGetHookIf( support.reliableMarginLeft,
	function( elem, computed ) {
		if ( computed ) {
			return ( parseFloat( curCSS( elem, "marginLeft" ) ) ||
				elem.getBoundingClientRect().left -
					swap( elem, { marginLeft: 0 }, function() {
						return elem.getBoundingClientRect().left;
					} )
			) + "px";
		}
	}
);

// These hooks are used by animate to expand properties
jQuery.each( {
	margin: "",
	padding: "",
	border: "Width"
}, function( prefix, suffix ) {
	jQuery.cssHooks[ prefix + suffix ] = {
		expand: function( value ) {
			var i = 0,
				expanded = {},

				// Assumes a single number if not a string
				parts = typeof value === "string" ? value.split( " " ) : [ value ];

			for ( ; i < 4; i++ ) {
				expanded[ prefix + cssExpand[ i ] + suffix ] =
					parts[ i ] || parts[ i - 2 ] || parts[ 0 ];
			}

			return expanded;
		}
	};

	if ( prefix !== "margin" ) {
		jQuery.cssHooks[ prefix + suffix ].set = setPositiveNumber;
	}
} );

jQuery.fn.extend( {
	css: function( name, value ) {
		return access( this, function( elem, name, value ) {
			var styles, len,
				map = {},
				i = 0;

			if ( Array.isArray( name ) ) {
				styles = getStyles( elem );
				len = name.length;

				for ( ; i < len; i++ ) {
					map[ name[ i ] ] = jQuery.css( elem, name[ i ], false, styles );
				}

				return map;
			}

			return value !== undefined ?
				jQuery.style( elem, name, value ) :
				jQuery.css( elem, name );
		}, name, value, arguments.length > 1 );
	}
} );


function Tween( elem, options, prop, end, easing ) {
	return new Tween.prototype.init( elem, options, prop, end, easing );
}
jQuery.Tween = Tween;

Tween.prototype = {
	constructor: Tween,
	init: function( elem, options, prop, end, easing, unit ) {
		this.elem = elem;
		this.prop = prop;
		this.easing = easing || jQuery.easing._default;
		this.options = options;
		this.start = this.now = this.cur();
		this.end = end;
		this.unit = unit || ( jQuery.cssNumber[ prop ] ? "" : "px" );
	},
	cur: function() {
		var hooks = Tween.propHooks[ this.prop ];

		return hooks && hooks.get ?
			hooks.get( this ) :
			Tween.propHooks._default.get( this );
	},
	run: function( percent ) {
		var eased,
			hooks = Tween.propHooks[ this.prop ];

		if ( this.options.duration ) {
			this.pos = eased = jQuery.easing[ this.easing ](
				percent, this.options.duration * percent, 0, 1, this.options.duration
			);
		} else {
			this.pos = eased = percent;
		}
		this.now = ( this.end - this.start ) * eased + this.start;

		if ( this.options.step ) {
			this.options.step.call( this.elem, this.now, this );
		}

		if ( hooks && hooks.set ) {
			hooks.set( this );
		} else {
			Tween.propHooks._default.set( this );
		}
		return this;
	}
};

Tween.prototype.init.prototype = Tween.prototype;

Tween.propHooks = {
	_default: {
		get: function( tween ) {
			var result;

			// Use a property on the element directly when it is not a DOM element,
			// or when there is no matching style property that exists.
			if ( tween.elem.nodeType !== 1 ||
				tween.elem[ tween.prop ] != null && tween.elem.style[ tween.prop ] == null ) {
				return tween.elem[ tween.prop ];
			}

			// Passing an empty string as a 3rd parameter to .css will automatically
			// attempt a parseFloat and fallback to a string if the parse fails.
			// Simple values such as "10px" are parsed to Float;
			// complex values such as "rotate(1rad)" are returned as-is.
			result = jQuery.css( tween.elem, tween.prop, "" );

			// Empty strings, null, undefined and "auto" are converted to 0.
			return !result || result === "auto" ? 0 : result;
		},
		set: function( tween ) {

			// Use step hook for back compat.
			// Use cssHook if its there.
			// Use .style if available and use plain properties where available.
			if ( jQuery.fx.step[ tween.prop ] ) {
				jQuery.fx.step[ tween.prop ]( tween );
			} else if ( tween.elem.nodeType === 1 && (
				jQuery.cssHooks[ tween.prop ] ||
					tween.elem.style[ finalPropName( tween.prop ) ] != null ) ) {
				jQuery.style( tween.elem, tween.prop, tween.now + tween.unit );
			} else {
				tween.elem[ tween.prop ] = tween.now;
			}
		}
	}
};

// Support: IE <=9 only
// Panic based approach to setting things on disconnected nodes
Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
	set: function( tween ) {
		if ( tween.elem.nodeType && tween.elem.parentNode ) {
			tween.elem[ tween.prop ] = tween.now;
		}
	}
};

jQuery.easing = {
	linear: function( p ) {
		return p;
	},
	swing: function( p ) {
		return 0.5 - Math.cos( p * Math.PI ) / 2;
	},
	_default: "swing"
};

jQuery.fx = Tween.prototype.init;

// Back compat <1.8 extension point
jQuery.fx.step = {};




var
	fxNow, inProgress,
	rfxtypes = /^(?:toggle|show|hide)$/,
	rrun = /queueHooks$/;

function schedule() {
	if ( inProgress ) {
		if ( document.hidden === false && window.requestAnimationFrame ) {
			window.requestAnimationFrame( schedule );
		} else {
			window.setTimeout( schedule, jQuery.fx.interval );
		}

		jQuery.fx.tick();
	}
}

// Animations created synchronously will run synchronously
function createFxNow() {
	window.setTimeout( function() {
		fxNow = undefined;
	} );
	return ( fxNow = Date.now() );
}

// Generate parameters to create a standard animation
function genFx( type, includeWidth ) {
	var which,
		i = 0,
		attrs = { height: type };

	// If we include width, step value is 1 to do all cssExpand values,
	// otherwise step value is 2 to skip over Left and Right
	includeWidth = includeWidth ? 1 : 0;
	for ( ; i < 4; i += 2 - includeWidth ) {
		which = cssExpand[ i ];
		attrs[ "margin" + which ] = attrs[ "padding" + which ] = type;
	}

	if ( includeWidth ) {
		attrs.opacity = attrs.width = type;
	}

	return attrs;
}

function createTween( value, prop, animation ) {
	var tween,
		collection = ( Animation.tweeners[ prop ] || [] ).concat( Animation.tweeners[ "*" ] ),
		index = 0,
		length = collection.length;
	for ( ; index < length; index++ ) {
		if ( ( tween = collection[ index ].call( animation, prop, value ) ) ) {

			// We're done with this property
			return tween;
		}
	}
}

function defaultPrefilter( elem, props, opts ) {
	var prop, value, toggle, hooks, oldfire, propTween, restoreDisplay, display,
		isBox = "width" in props || "height" in props,
		anim = this,
		orig = {},
		style = elem.style,
		hidden = elem.nodeType && isHiddenWithinTree( elem ),
		dataShow = dataPriv.get( elem, "fxshow" );

	// Queue-skipping animations hijack the fx hooks
	if ( !opts.queue ) {
		hooks = jQuery._queueHooks( elem, "fx" );
		if ( hooks.unqueued == null ) {
			hooks.unqueued = 0;
			oldfire = hooks.empty.fire;
			hooks.empty.fire = function() {
				if ( !hooks.unqueued ) {
					oldfire();
				}
			};
		}
		hooks.unqueued++;

		anim.always( function() {

			// Ensure the complete handler is called before this completes
			anim.always( function() {
				hooks.unqueued--;
				if ( !jQuery.queue( elem, "fx" ).length ) {
					hooks.empty.fire();
				}
			} );
		} );
	}

	// Detect show/hide animations
	for ( prop in props ) {
		value = props[ prop ];
		if ( rfxtypes.test( value ) ) {
			delete props[ prop ];
			toggle = toggle || value === "toggle";
			if ( value === ( hidden ? "hide" : "show" ) ) {

				// Pretend to be hidden if this is a "show" and
				// there is still data from a stopped show/hide
				if ( value === "show" && dataShow && dataShow[ prop ] !== undefined ) {
					hidden = true;

				// Ignore all other no-op show/hide data
				} else {
					continue;
				}
			}
			orig[ prop ] = dataShow && dataShow[ prop ] || jQuery.style( elem, prop );
		}
	}

	// Bail out if this is a no-op like .hide().hide()
	propTween = !jQuery.isEmptyObject( props );
	if ( !propTween && jQuery.isEmptyObject( orig ) ) {
		return;
	}

	// Restrict "overflow" and "display" styles during box animations
	if ( isBox && elem.nodeType === 1 ) {

		// Support: IE <=9 - 11, Edge 12 - 15
		// Record all 3 overflow attributes because IE does not infer the shorthand
		// from identically-valued overflowX and overflowY and Edge just mirrors
		// the overflowX value there.
		opts.overflow = [ style.overflow, style.overflowX, style.overflowY ];

		// Identify a display type, preferring old show/hide data over the CSS cascade
		restoreDisplay = dataShow && dataShow.display;
		if ( restoreDisplay == null ) {
			restoreDisplay = dataPriv.get( elem, "display" );
		}
		display = jQuery.css( elem, "display" );
		if ( display === "none" ) {
			if ( restoreDisplay ) {
				display = restoreDisplay;
			} else {

				// Get nonempty value(s) by temporarily forcing visibility
				showHide( [ elem ], true );
				restoreDisplay = elem.style.display || restoreDisplay;
				display = jQuery.css( elem, "display" );
				showHide( [ elem ] );
			}
		}

		// Animate inline elements as inline-block
		if ( display === "inline" || display === "inline-block" && restoreDisplay != null ) {
			if ( jQuery.css( elem, "float" ) === "none" ) {

				// Restore the original display value at the end of pure show/hide animations
				if ( !propTween ) {
					anim.done( function() {
						style.display = restoreDisplay;
					} );
					if ( restoreDisplay == null ) {
						display = style.display;
						restoreDisplay = display === "none" ? "" : display;
					}
				}
				style.display = "inline-block";
			}
		}
	}

	if ( opts.overflow ) {
		style.overflow = "hidden";
		anim.always( function() {
			style.overflow = opts.overflow[ 0 ];
			style.overflowX = opts.overflow[ 1 ];
			style.overflowY = opts.overflow[ 2 ];
		} );
	}

	// Implement show/hide animations
	propTween = false;
	for ( prop in orig ) {

		// General show/hide setup for this element animation
		if ( !propTween ) {
			if ( dataShow ) {
				if ( "hidden" in dataShow ) {
					hidden = dataShow.hidden;
				}
			} else {
				dataShow = dataPriv.access( elem, "fxshow", { display: restoreDisplay } );
			}

			// Store hidden/visible for toggle so `.stop().toggle()` "reverses"
			if ( toggle ) {
				dataShow.hidden = !hidden;
			}

			// Show elements before animating them
			if ( hidden ) {
				showHide( [ elem ], true );
			}

			/* eslint-disable no-loop-func */

			anim.done( function() {

				/* eslint-enable no-loop-func */

				// The final step of a "hide" animation is actually hiding the element
				if ( !hidden ) {
					showHide( [ elem ] );
				}
				dataPriv.remove( elem, "fxshow" );
				for ( prop in orig ) {
					jQuery.style( elem, prop, orig[ prop ] );
				}
			} );
		}

		// Per-property setup
		propTween = createTween( hidden ? dataShow[ prop ] : 0, prop, anim );
		if ( !( prop in dataShow ) ) {
			dataShow[ prop ] = propTween.start;
			if ( hidden ) {
				propTween.end = propTween.start;
				propTween.start = 0;
			}
		}
	}
}

function propFilter( props, specialEasing ) {
	var index, name, easing, value, hooks;

	// camelCase, specialEasing and expand cssHook pass
	for ( index in props ) {
		name = camelCase( index );
		easing = specialEasing[ name ];
		value = props[ index ];
		if ( Array.isArray( value ) ) {
			easing = value[ 1 ];
			value = props[ index ] = value[ 0 ];
		}

		if ( index !== name ) {
			props[ name ] = value;
			delete props[ index ];
		}

		hooks = jQuery.cssHooks[ name ];
		if ( hooks && "expand" in hooks ) {
			value = hooks.expand( value );
			delete props[ name ];

			// Not quite $.extend, this won't overwrite existing keys.
			// Reusing 'index' because we have the correct "name"
			for ( index in value ) {
				if ( !( index in props ) ) {
					props[ index ] = value[ index ];
					specialEasing[ index ] = easing;
				}
			}
		} else {
			specialEasing[ name ] = easing;
		}
	}
}

function Animation( elem, properties, options ) {
	var result,
		stopped,
		index = 0,
		length = Animation.prefilters.length,
		deferred = jQuery.Deferred().always( function() {

			// Don't match elem in the :animated selector
			delete tick.elem;
		} ),
		tick = function() {
			if ( stopped ) {
				return false;
			}
			var currentTime = fxNow || createFxNow(),
				remaining = Math.max( 0, animation.startTime + animation.duration - currentTime ),

				// Support: Android 2.3 only
				// Archaic crash bug won't allow us to use `1 - ( 0.5 || 0 )` (trac-12497)
				temp = remaining / animation.duration || 0,
				percent = 1 - temp,
				index = 0,
				length = animation.tweens.length;

			for ( ; index < length; index++ ) {
				animation.tweens[ index ].run( percent );
			}

			deferred.notifyWith( elem, [ animation, percent, remaining ] );

			// If there's more to do, yield
			if ( percent < 1 && length ) {
				return remaining;
			}

			// If this was an empty animation, synthesize a final progress notification
			if ( !length ) {
				deferred.notifyWith( elem, [ animation, 1, 0 ] );
			}

			// Resolve the animation and report its conclusion
			deferred.resolveWith( elem, [ animation ] );
			return false;
		},
		animation = deferred.promise( {
			elem: elem,
			props: jQuery.extend( {}, properties ),
			opts: jQuery.extend( true, {
				specialEasing: {},
				easing: jQuery.easing._default
			}, options ),
			originalProperties: properties,
			originalOptions: options,
			startTime: fxNow || createFxNow(),
			duration: options.duration,
			tweens: [],
			createTween: function( prop, end ) {
				var tween = jQuery.Tween( elem, animation.opts, prop, end,
					animation.opts.specialEasing[ prop ] || animation.opts.easing );
				animation.tweens.push( tween );
				return tween;
			},
			stop: function( gotoEnd ) {
				var index = 0,

					// If we are going to the end, we want to run all the tweens
					// otherwise we skip this part
					length = gotoEnd ? animation.tweens.length : 0;
				if ( stopped ) {
					return this;
				}
				stopped = true;
				for ( ; index < length; index++ ) {
					animation.tweens[ index ].run( 1 );
				}

				// Resolve when we played the last frame; otherwise, reject
				if ( gotoEnd ) {
					deferred.notifyWith( elem, [ animation, 1, 0 ] );
					deferred.resolveWith( elem, [ animation, gotoEnd ] );
				} else {
					deferred.rejectWith( elem, [ animation, gotoEnd ] );
				}
				return this;
			}
		} ),
		props = animation.props;

	propFilter( props, animation.opts.specialEasing );

	for ( ; index < length; index++ ) {
		result = Animation.prefilters[ index ].call( animation, elem, props, animation.opts );
		if ( result ) {
			if ( isFunction( result.stop ) ) {
				jQuery._queueHooks( animation.elem, animation.opts.queue ).stop =
					result.stop.bind( result );
			}
			return result;
		}
	}

	jQuery.map( props, createTween, animation );

	if ( isFunction( animation.opts.start ) ) {
		animation.opts.start.call( elem, animation );
	}

	// Attach callbacks from options
	animation
		.progress( animation.opts.progress )
		.done( animation.opts.done, animation.opts.complete )
		.fail( animation.opts.fail )
		.always( animation.opts.always );

	jQuery.fx.timer(
		jQuery.extend( tick, {
			elem: elem,
			anim: animation,
			queue: animation.opts.queue
		} )
	);

	return animation;
}

jQuery.Animation = jQuery.extend( Animation, {

	tweeners: {
		"*": [ function( prop, value ) {
			var tween = this.createTween( prop, value );
			adjustCSS( tween.elem, prop, rcssNum.exec( value ), tween );
			return tween;
		} ]
	},

	tweener: function( props, callback ) {
		if ( isFunction( props ) ) {
			callback = props;
			props = [ "*" ];
		} else {
			props = props.match( rnothtmlwhite );
		}

		var prop,
			index = 0,
			length = props.length;

		for ( ; index < length; index++ ) {
			prop = props[ index ];
			Animation.tweeners[ prop ] = Animation.tweeners[ prop ] || [];
			Animation.tweeners[ prop ].unshift( callback );
		}
	},

	prefilters: [ defaultPrefilter ],

	prefilter: function( callback, prepend ) {
		if ( prepend ) {
			Animation.prefilters.unshift( callback );
		} else {
			Animation.prefilters.push( callback );
		}
	}
} );

jQuery.speed = function( speed, easing, fn ) {
	var opt = speed && typeof speed === "object" ? jQuery.extend( {}, speed ) : {
		complete: fn || !fn && easing ||
			isFunction( speed ) && speed,
		duration: speed,
		easing: fn && easing || easing && !isFunction( easing ) && easing
	};

	// Go to the end state if fx are off
	if ( jQuery.fx.off ) {
		opt.duration = 0;

	} else {
		if ( typeof opt.duration !== "number" ) {
			if ( opt.duration in jQuery.fx.speeds ) {
				opt.duration = jQuery.fx.speeds[ opt.duration ];

			} else {
				opt.duration = jQuery.fx.speeds._default;
			}
		}
	}

	// Normalize opt.queue - true/undefined/null -> "fx"
	if ( opt.queue == null || opt.queue === true ) {
		opt.queue = "fx";
	}

	// Queueing
	opt.old = opt.complete;

	opt.complete = function() {
		if ( isFunction( opt.old ) ) {
			opt.old.call( this );
		}

		if ( opt.queue ) {
			jQuery.dequeue( this, opt.queue );
		}
	};

	return opt;
};

jQuery.fn.extend( {
	fadeTo: function( speed, to, easing, callback ) {

		// Show any hidden elements after setting opacity to 0
		return this.filter( isHiddenWithinTree ).css( "opacity", 0 ).show()

			// Animate to the value specified
			.end().animate( { opacity: to }, speed, easing, callback );
	},
	animate: function( prop, speed, easing, callback ) {
		var empty = jQuery.isEmptyObject( prop ),
			optall = jQuery.speed( speed, easing, callback ),
			doAnimation = function() {

				// Operate on a copy of prop so per-property easing won't be lost
				var anim = Animation( this, jQuery.extend( {}, prop ), optall );

				// Empty animations, or finishing resolves immediately
				if ( empty || dataPriv.get( this, "finish" ) ) {
					anim.stop( true );
				}
			};

		doAnimation.finish = doAnimation;

		return empty || optall.queue === false ?
			this.each( doAnimation ) :
			this.queue( optall.queue, doAnimation );
	},
	stop: function( type, clearQueue, gotoEnd ) {
		var stopQueue = function( hooks ) {
			var stop = hooks.stop;
			delete hooks.stop;
			stop( gotoEnd );
		};

		if ( typeof type !== "string" ) {
			gotoEnd = clearQueue;
			clearQueue = type;
			type = undefined;
		}
		if ( clearQueue ) {
			this.queue( type || "fx", [] );
		}

		return this.each( function() {
			var dequeue = true,
				index = type != null && type + "queueHooks",
				timers = jQuery.timers,
				data = dataPriv.get( this );

			if ( index ) {
				if ( data[ index ] && data[ index ].stop ) {
					stopQueue( data[ index ] );
				}
			} else {
				for ( index in data ) {
					if ( data[ index ] && data[ index ].stop && rrun.test( index ) ) {
						stopQueue( data[ index ] );
					}
				}
			}

			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this &&
					( type == null || timers[ index ].queue === type ) ) {

					timers[ index ].anim.stop( gotoEnd );
					dequeue = false;
					timers.splice( index, 1 );
				}
			}

			// Start the next in the queue if the last step wasn't forced.
			// Timers currently will call their complete callbacks, which
			// will dequeue but only if they were gotoEnd.
			if ( dequeue || !gotoEnd ) {
				jQuery.dequeue( this, type );
			}
		} );
	},
	finish: function( type ) {
		if ( type !== false ) {
			type = type || "fx";
		}
		return this.each( function() {
			var index,
				data = dataPriv.get( this ),
				queue = data[ type + "queue" ],
				hooks = data[ type + "queueHooks" ],
				timers = jQuery.timers,
				length = queue ? queue.length : 0;

			// Enable finishing flag on private data
			data.finish = true;

			// Empty the queue first
			jQuery.queue( this, type, [] );

			if ( hooks && hooks.stop ) {
				hooks.stop.call( this, true );
			}

			// Look for any active animations, and finish them
			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this && timers[ index ].queue === type ) {
					timers[ index ].anim.stop( true );
					timers.splice( index, 1 );
				}
			}

			// Look for any animations in the old queue and finish them
			for ( index = 0; index < length; index++ ) {
				if ( queue[ index ] && queue[ index ].finish ) {
					queue[ index ].finish.call( this );
				}
			}

			// Turn off finishing flag
			delete data.finish;
		} );
	}
} );

jQuery.each( [ "toggle", "show", "hide" ], function( _i, name ) {
	var cssFn = jQuery.fn[ name ];
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return speed == null || typeof speed === "boolean" ?
			cssFn.apply( this, arguments ) :
			this.animate( genFx( name, true ), speed, easing, callback );
	};
} );

// Generate shortcuts for custom animations
jQuery.each( {
	slideDown: genFx( "show" ),
	slideUp: genFx( "hide" ),
	slideToggle: genFx( "toggle" ),
	fadeIn: { opacity: "show" },
	fadeOut: { opacity: "hide" },
	fadeToggle: { opacity: "toggle" }
}, function( name, props ) {
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return this.animate( props, speed, easing, callback );
	};
} );

jQuery.timers = [];
jQuery.fx.tick = function() {
	var timer,
		i = 0,
		timers = jQuery.timers;

	fxNow = Date.now();

	for ( ; i < timers.length; i++ ) {
		timer = timers[ i ];

		// Run the timer and safely remove it when done (allowing for external removal)
		if ( !timer() && timers[ i ] === timer ) {
			timers.splice( i--, 1 );
		}
	}

	if ( !timers.length ) {
		jQuery.fx.stop();
	}
	fxNow = undefined;
};

jQuery.fx.timer = function( timer ) {
	jQuery.timers.push( timer );
	jQuery.fx.start();
};

jQuery.fx.interval = 13;
jQuery.fx.start = function() {
	if ( inProgress ) {
		return;
	}

	inProgress = true;
	schedule();
};

jQuery.fx.stop = function() {
	inProgress = null;
};

jQuery.fx.speeds = {
	slow: 600,
	fast: 200,

	// Default speed
	_default: 400
};


// Based off of the plugin by Clint Helfers, with permission.
jQuery.fn.delay = function( time, type ) {
	time = jQuery.fx ? jQuery.fx.speeds[ time ] || time : time;
	type = type || "fx";

	return this.queue( type, function( next, hooks ) {
		var timeout = window.setTimeout( next, time );
		hooks.stop = function() {
			window.clearTimeout( timeout );
		};
	} );
};


( function() {
	var input = document.createElement( "input" ),
		select = document.createElement( "select" ),
		opt = select.appendChild( document.createElement( "option" ) );

	input.type = "checkbox";

	// Support: Android <=4.3 only
	// Default value for a checkbox should be "on"
	support.checkOn = input.value !== "";

	// Support: IE <=11 only
	// Must access selectedIndex to make default options select
	support.optSelected = opt.selected;

	// Support: IE <=11 only
	// An input loses its value after becoming a radio
	input = document.createElement( "input" );
	input.value = "t";
	input.type = "radio";
	support.radioValue = input.value === "t";
} )();


var boolHook,
	attrHandle = jQuery.expr.attrHandle;

jQuery.fn.extend( {
	attr: function( name, value ) {
		return access( this, jQuery.attr, name, value, arguments.length > 1 );
	},

	removeAttr: function( name ) {
		return this.each( function() {
			jQuery.removeAttr( this, name );
		} );
	}
} );

jQuery.extend( {
	attr: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Don't get/set attributes on text, comment and attribute nodes
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		// Fallback to prop when attributes are not supported
		if ( typeof elem.getAttribute === "undefined" ) {
			return jQuery.prop( elem, name, value );
		}

		// Attribute hooks are determined by the lowercase version
		// Grab necessary hook if one is defined
		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {
			hooks = jQuery.attrHooks[ name.toLowerCase() ] ||
				( jQuery.expr.match.bool.test( name ) ? boolHook : undefined );
		}

		if ( value !== undefined ) {
			if ( value === null ) {
				jQuery.removeAttr( elem, name );
				return;
			}

			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			elem.setAttribute( name, value + "" );
			return value;
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		ret = jQuery.find.attr( elem, name );

		// Non-existent attributes return null, we normalize to undefined
		return ret == null ? undefined : ret;
	},

	attrHooks: {
		type: {
			set: function( elem, value ) {
				if ( !support.radioValue && value === "radio" &&
					nodeName( elem, "input" ) ) {
					var val = elem.value;
					elem.setAttribute( "type", value );
					if ( val ) {
						elem.value = val;
					}
					return value;
				}
			}
		}
	},

	removeAttr: function( elem, value ) {
		var name,
			i = 0,

			// Attribute names can contain non-HTML whitespace characters
			// https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
			attrNames = value && value.match( rnothtmlwhite );

		if ( attrNames && elem.nodeType === 1 ) {
			while ( ( name = attrNames[ i++ ] ) ) {
				elem.removeAttribute( name );
			}
		}
	}
} );

// Hooks for boolean attributes
boolHook = {
	set: function( elem, value, name ) {
		if ( value === false ) {

			// Remove boolean attributes when set to false
			jQuery.removeAttr( elem, name );
		} else {
			elem.setAttribute( name, name );
		}
		return name;
	}
};

jQuery.each( jQuery.expr.match.bool.source.match( /\w+/g ), function( _i, name ) {
	var getter = attrHandle[ name ] || jQuery.find.attr;

	attrHandle[ name ] = function( elem, name, isXML ) {
		var ret, handle,
			lowercaseName = name.toLowerCase();

		if ( !isXML ) {

			// Avoid an infinite loop by temporarily removing this function from the getter
			handle = attrHandle[ lowercaseName ];
			attrHandle[ lowercaseName ] = ret;
			ret = getter( elem, name, isXML ) != null ?
				lowercaseName :
				null;
			attrHandle[ lowercaseName ] = handle;
		}
		return ret;
	};
} );




var rfocusable = /^(?:input|select|textarea|button)$/i,
	rclickable = /^(?:a|area)$/i;

jQuery.fn.extend( {
	prop: function( name, value ) {
		return access( this, jQuery.prop, name, value, arguments.length > 1 );
	},

	removeProp: function( name ) {
		return this.each( function() {
			delete this[ jQuery.propFix[ name ] || name ];
		} );
	}
} );

jQuery.extend( {
	prop: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Don't get/set properties on text, comment and attribute nodes
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {

			// Fix name and attach hooks
			name = jQuery.propFix[ name ] || name;
			hooks = jQuery.propHooks[ name ];
		}

		if ( value !== undefined ) {
			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			return ( elem[ name ] = value );
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		return elem[ name ];
	},

	propHooks: {
		tabIndex: {
			get: function( elem ) {

				// Support: IE <=9 - 11 only
				// elem.tabIndex doesn't always return the
				// correct value when it hasn't been explicitly set
				// Use proper attribute retrieval (trac-12072)
				var tabindex = jQuery.find.attr( elem, "tabindex" );

				if ( tabindex ) {
					return parseInt( tabindex, 10 );
				}

				if (
					rfocusable.test( elem.nodeName ) ||
					rclickable.test( elem.nodeName ) &&
					elem.href
				) {
					return 0;
				}

				return -1;
			}
		}
	},

	propFix: {
		"for": "htmlFor",
		"class": "className"
	}
} );

// Support: IE <=11 only
// Accessing the selectedIndex property
// forces the browser to respect setting selected
// on the option
// The getter ensures a default option is selected
// when in an optgroup
// eslint rule "no-unused-expressions" is disabled for this code
// since it considers such accessions noop
if ( !support.optSelected ) {
	jQuery.propHooks.selected = {
		get: function( elem ) {

			/* eslint no-unused-expressions: "off" */

			var parent = elem.parentNode;
			if ( parent && parent.parentNode ) {
				parent.parentNode.selectedIndex;
			}
			return null;
		},
		set: function( elem ) {

			/* eslint no-unused-expressions: "off" */

			var parent = elem.parentNode;
			if ( parent ) {
				parent.selectedIndex;

				if ( parent.parentNode ) {
					parent.parentNode.selectedIndex;
				}
			}
		}
	};
}

jQuery.each( [
	"tabIndex",
	"readOnly",
	"maxLength",
	"cellSpacing",
	"cellPadding",
	"rowSpan",
	"colSpan",
	"useMap",
	"frameBorder",
	"contentEditable"
], function() {
	jQuery.propFix[ this.toLowerCase() ] = this;
} );




	// Strip and collapse whitespace according to HTML spec
	// https://infra.spec.whatwg.org/#strip-and-collapse-ascii-whitespace
	function stripAndCollapse( value ) {
		var tokens = value.match( rnothtmlwhite ) || [];
		return tokens.join( " " );
	}


function getClass( elem ) {
	return elem.getAttribute && elem.getAttribute( "class" ) || "";
}

function classesToArray( value ) {
	if ( Array.isArray( value ) ) {
		return value;
	}
	if ( typeof value === "string" ) {
		return value.match( rnothtmlwhite ) || [];
	}
	return [];
}

jQuery.fn.extend( {
	addClass: function( value ) {
		var classNames, cur, curValue, className, i, finalValue;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).addClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		classNames = classesToArray( value );

		if ( classNames.length ) {
			return this.each( function() {
				curValue = getClass( this );
				cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					for ( i = 0; i < classNames.length; i++ ) {
						className = classNames[ i ];
						if ( cur.indexOf( " " + className + " " ) < 0 ) {
							cur += className + " ";
						}
					}

					// Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						this.setAttribute( "class", finalValue );
					}
				}
			} );
		}

		return this;
	},

	removeClass: function( value ) {
		var classNames, cur, curValue, className, i, finalValue;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).removeClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		if ( !arguments.length ) {
			return this.attr( "class", "" );
		}

		classNames = classesToArray( value );

		if ( classNames.length ) {
			return this.each( function() {
				curValue = getClass( this );

				// This expression is here for better compressibility (see addClass)
				cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					for ( i = 0; i < classNames.length; i++ ) {
						className = classNames[ i ];

						// Remove *all* instances
						while ( cur.indexOf( " " + className + " " ) > -1 ) {
							cur = cur.replace( " " + className + " ", " " );
						}
					}

					// Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						this.setAttribute( "class", finalValue );
					}
				}
			} );
		}

		return this;
	},

	toggleClass: function( value, stateVal ) {
		var classNames, className, i, self,
			type = typeof value,
			isValidValue = type === "string" || Array.isArray( value );

		if ( isFunction( value ) ) {
			return this.each( function( i ) {
				jQuery( this ).toggleClass(
					value.call( this, i, getClass( this ), stateVal ),
					stateVal
				);
			} );
		}

		if ( typeof stateVal === "boolean" && isValidValue ) {
			return stateVal ? this.addClass( value ) : this.removeClass( value );
		}

		classNames = classesToArray( value );

		return this.each( function() {
			if ( isValidValue ) {

				// Toggle individual class names
				self = jQuery( this );

				for ( i = 0; i < classNames.length; i++ ) {
					className = classNames[ i ];

					// Check each className given, space separated list
					if ( self.hasClass( className ) ) {
						self.removeClass( className );
					} else {
						self.addClass( className );
					}
				}

			// Toggle whole class name
			} else if ( value === undefined || type === "boolean" ) {
				className = getClass( this );
				if ( className ) {

					// Store className if set
					dataPriv.set( this, "__className__", className );
				}

				// If the element has a class name or if we're passed `false`,
				// then remove the whole classname (if there was one, the above saved it).
				// Otherwise bring back whatever was previously saved (if anything),
				// falling back to the empty string if nothing was stored.
				if ( this.setAttribute ) {
					this.setAttribute( "class",
						className || value === false ?
							"" :
							dataPriv.get( this, "__className__" ) || ""
					);
				}
			}
		} );
	},

	hasClass: function( selector ) {
		var className, elem,
			i = 0;

		className = " " + selector + " ";
		while ( ( elem = this[ i++ ] ) ) {
			if ( elem.nodeType === 1 &&
				( " " + stripAndCollapse( getClass( elem ) ) + " " ).indexOf( className ) > -1 ) {
				return true;
			}
		}

		return false;
	}
} );




var rreturn = /\r/g;

jQuery.fn.extend( {
	val: function( value ) {
		var hooks, ret, valueIsFunction,
			elem = this[ 0 ];

		if ( !arguments.length ) {
			if ( elem ) {
				hooks = jQuery.valHooks[ elem.type ] ||
					jQuery.valHooks[ elem.nodeName.toLowerCase() ];

				if ( hooks &&
					"get" in hooks &&
					( ret = hooks.get( elem, "value" ) ) !== undefined
				) {
					return ret;
				}

				ret = elem.value;

				// Handle most common string cases
				if ( typeof ret === "string" ) {
					return ret.replace( rreturn, "" );
				}

				// Handle cases where value is null/undef or number
				return ret == null ? "" : ret;
			}

			return;
		}

		valueIsFunction = isFunction( value );

		return this.each( function( i ) {
			var val;

			if ( this.nodeType !== 1 ) {
				return;
			}

			if ( valueIsFunction ) {
				val = value.call( this, i, jQuery( this ).val() );
			} else {
				val = value;
			}

			// Treat null/undefined as ""; convert numbers to string
			if ( val == null ) {
				val = "";

			} else if ( typeof val === "number" ) {
				val += "";

			} else if ( Array.isArray( val ) ) {
				val = jQuery.map( val, function( value ) {
					return value == null ? "" : value + "";
				} );
			}

			hooks = jQuery.valHooks[ this.type ] || jQuery.valHooks[ this.nodeName.toLowerCase() ];

			// If set returns undefined, fall back to normal setting
			if ( !hooks || !( "set" in hooks ) || hooks.set( this, val, "value" ) === undefined ) {
				this.value = val;
			}
		} );
	}
} );

jQuery.extend( {
	valHooks: {
		option: {
			get: function( elem ) {

				var val = jQuery.find.attr( elem, "value" );
				return val != null ?
					val :

					// Support: IE <=10 - 11 only
					// option.text throws exceptions (trac-14686, trac-14858)
					// Strip and collapse whitespace
					// https://html.spec.whatwg.org/#strip-and-collapse-whitespace
					stripAndCollapse( jQuery.text( elem ) );
			}
		},
		select: {
			get: function( elem ) {
				var value, option, i,
					options = elem.options,
					index = elem.selectedIndex,
					one = elem.type === "select-one",
					values = one ? null : [],
					max = one ? index + 1 : options.length;

				if ( index < 0 ) {
					i = max;

				} else {
					i = one ? index : 0;
				}

				// Loop through all the selected options
				for ( ; i < max; i++ ) {
					option = options[ i ];

					// Support: IE <=9 only
					// IE8-9 doesn't update selected after form reset (trac-2551)
					if ( ( option.selected || i === index ) &&

							// Don't return options that are disabled or in a disabled optgroup
							!option.disabled &&
							( !option.parentNode.disabled ||
								!nodeName( option.parentNode, "optgroup" ) ) ) {

						// Get the specific value for the option
						value = jQuery( option ).val();

						// We don't need an array for one selects
						if ( one ) {
							return value;
						}

						// Multi-Selects return an array
						values.push( value );
					}
				}

				return values;
			},

			set: function( elem, value ) {
				var optionSet, option,
					options = elem.options,
					values = jQuery.makeArray( value ),
					i = options.length;

				while ( i-- ) {
					option = options[ i ];

					/* eslint-disable no-cond-assign */

					if ( option.selected =
						jQuery.inArray( jQuery.valHooks.option.get( option ), values ) > -1
					) {
						optionSet = true;
					}

					/* eslint-enable no-cond-assign */
				}

				// Force browsers to behave consistently when non-matching value is set
				if ( !optionSet ) {
					elem.selectedIndex = -1;
				}
				return values;
			}
		}
	}
} );

// Radios and checkboxes getter/setter
jQuery.each( [ "radio", "checkbox" ], function() {
	jQuery.valHooks[ this ] = {
		set: function( elem, value ) {
			if ( Array.isArray( value ) ) {
				return ( elem.checked = jQuery.inArray( jQuery( elem ).val(), value ) > -1 );
			}
		}
	};
	if ( !support.checkOn ) {
		jQuery.valHooks[ this ].get = function( elem ) {
			return elem.getAttribute( "value" ) === null ? "on" : elem.value;
		};
	}
} );




// Return jQuery for attributes-only inclusion
var location = window.location;

var nonce = { guid: Date.now() };

var rquery = ( /\?/ );



// Cross-browser xml parsing
jQuery.parseXML = function( data ) {
	var xml, parserErrorElem;
	if ( !data || typeof data !== "string" ) {
		return null;
	}

	// Support: IE 9 - 11 only
	// IE throws on parseFromString with invalid input.
	try {
		xml = ( new window.DOMParser() ).parseFromString( data, "text/xml" );
	} catch ( e ) {}

	parserErrorElem = xml && xml.getElementsByTagName( "parsererror" )[ 0 ];
	if ( !xml || parserErrorElem ) {
		jQuery.error( "Invalid XML: " + (
			parserErrorElem ?
				jQuery.map( parserErrorElem.childNodes, function( el ) {
					return el.textContent;
				} ).join( "\n" ) :
				data
		) );
	}
	return xml;
};


var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
	stopPropagationCallback = function( e ) {
		e.stopPropagation();
	};

jQuery.extend( jQuery.event, {

	trigger: function( event, data, elem, onlyHandlers ) {

		var i, cur, tmp, bubbleType, ontype, handle, special, lastElement,
			eventPath = [ elem || document ],
			type = hasOwn.call( event, "type" ) ? event.type : event,
			namespaces = hasOwn.call( event, "namespace" ) ? event.namespace.split( "." ) : [];

		cur = lastElement = tmp = elem = elem || document;

		// Don't do events on text and comment nodes
		if ( elem.nodeType === 3 || elem.nodeType === 8 ) {
			return;
		}

		// focus/blur morphs to focusin/out; ensure we're not firing them right now
		if ( rfocusMorph.test( type + jQuery.event.triggered ) ) {
			return;
		}

		if ( type.indexOf( "." ) > -1 ) {

			// Namespaced trigger; create a regexp to match event type in handle()
			namespaces = type.split( "." );
			type = namespaces.shift();
			namespaces.sort();
		}
		ontype = type.indexOf( ":" ) < 0 && "on" + type;

		// Caller can pass in a jQuery.Event object, Object, or just an event type string
		event = event[ jQuery.expando ] ?
			event :
			new jQuery.Event( type, typeof event === "object" && event );

		// Trigger bitmask: & 1 for native handlers; & 2 for jQuery (always true)
		event.isTrigger = onlyHandlers ? 2 : 3;
		event.namespace = namespaces.join( "." );
		event.rnamespace = event.namespace ?
			new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" ) :
			null;

		// Clean up the event in case it is being reused
		event.result = undefined;
		if ( !event.target ) {
			event.target = elem;
		}

		// Clone any incoming data and prepend the event, creating the handler arg list
		data = data == null ?
			[ event ] :
			jQuery.makeArray( data, [ event ] );

		// Allow special events to draw outside the lines
		special = jQuery.event.special[ type ] || {};
		if ( !onlyHandlers && special.trigger && special.trigger.apply( elem, data ) === false ) {
			return;
		}

		// Determine event propagation path in advance, per W3C events spec (trac-9951)
		// Bubble up to document, then to window; watch for a global ownerDocument var (trac-9724)
		if ( !onlyHandlers && !special.noBubble && !isWindow( elem ) ) {

			bubbleType = special.delegateType || type;
			if ( !rfocusMorph.test( bubbleType + type ) ) {
				cur = cur.parentNode;
			}
			for ( ; cur; cur = cur.parentNode ) {
				eventPath.push( cur );
				tmp = cur;
			}

			// Only add window if we got to document (e.g., not plain obj or detached DOM)
			if ( tmp === ( elem.ownerDocument || document ) ) {
				eventPath.push( tmp.defaultView || tmp.parentWindow || window );
			}
		}

		// Fire handlers on the event path
		i = 0;
		while ( ( cur = eventPath[ i++ ] ) && !event.isPropagationStopped() ) {
			lastElement = cur;
			event.type = i > 1 ?
				bubbleType :
				special.bindType || type;

			// jQuery handler
			handle = ( dataPriv.get( cur, "events" ) || Object.create( null ) )[ event.type ] &&
				dataPriv.get( cur, "handle" );
			if ( handle ) {
				handle.apply( cur, data );
			}

			// Native handler
			handle = ontype && cur[ ontype ];
			if ( handle && handle.apply && acceptData( cur ) ) {
				event.result = handle.apply( cur, data );
				if ( event.result === false ) {
					event.preventDefault();
				}
			}
		}
		event.type = type;

		// If nobody prevented the default action, do it now
		if ( !onlyHandlers && !event.isDefaultPrevented() ) {

			if ( ( !special._default ||
				special._default.apply( eventPath.pop(), data ) === false ) &&
				acceptData( elem ) ) {

				// Call a native DOM method on the target with the same name as the event.
				// Don't do default actions on window, that's where global variables be (trac-6170)
				if ( ontype && isFunction( elem[ type ] ) && !isWindow( elem ) ) {

					// Don't re-trigger an onFOO event when we call its FOO() method
					tmp = elem[ ontype ];

					if ( tmp ) {
						elem[ ontype ] = null;
					}

					// Prevent re-triggering of the same event, since we already bubbled it above
					jQuery.event.triggered = type;

					if ( event.isPropagationStopped() ) {
						lastElement.addEventListener( type, stopPropagationCallback );
					}

					elem[ type ]();

					if ( event.isPropagationStopped() ) {
						lastElement.removeEventListener( type, stopPropagationCallback );
					}

					jQuery.event.triggered = undefined;

					if ( tmp ) {
						elem[ ontype ] = tmp;
					}
				}
			}
		}

		return event.result;
	},

	// Piggyback on a donor event to simulate a different one
	// Used only for `focus(in | out)` events
	simulate: function( type, elem, event ) {
		var e = jQuery.extend(
			new jQuery.Event(),
			event,
			{
				type: type,
				isSimulated: true
			}
		);

		jQuery.event.trigger( e, null, elem );
	}

} );

jQuery.fn.extend( {

	trigger: function( type, data ) {
		return this.each( function() {
			jQuery.event.trigger( type, data, this );
		} );
	},
	triggerHandler: function( type, data ) {
		var elem = this[ 0 ];
		if ( elem ) {
			return jQuery.event.trigger( type, data, elem, true );
		}
	}
} );


var
	rbracket = /\[\]$/,
	rCRLF = /\r?\n/g,
	rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
	rsubmittable = /^(?:input|select|textarea|keygen)/i;

function buildParams( prefix, obj, traditional, add ) {
	var name;

	if ( Array.isArray( obj ) ) {

		// Serialize array item.
		jQuery.each( obj, function( i, v ) {
			if ( traditional || rbracket.test( prefix ) ) {

				// Treat each array item as a scalar.
				add( prefix, v );

			} else {

				// Item is non-scalar (array or object), encode its numeric index.
				buildParams(
					prefix + "[" + ( typeof v === "object" && v != null ? i : "" ) + "]",
					v,
					traditional,
					add
				);
			}
		} );

	} else if ( !traditional && toType( obj ) === "object" ) {

		// Serialize object item.
		for ( name in obj ) {
			buildParams( prefix + "[" + name + "]", obj[ name ], traditional, add );
		}

	} else {

		// Serialize scalar item.
		add( prefix, obj );
	}
}

// Serialize an array of form elements or a set of
// key/values into a query string
jQuery.param = function( a, traditional ) {
	var prefix,
		s = [],
		add = function( key, valueOrFunction ) {

			// If value is a function, invoke it and use its return value
			var value = isFunction( valueOrFunction ) ?
				valueOrFunction() :
				valueOrFunction;

			s[ s.length ] = encodeURIComponent( key ) + "=" +
				encodeURIComponent( value == null ? "" : value );
		};

	if ( a == null ) {
		return "";
	}

	// If an array was passed in, assume that it is an array of form elements.
	if ( Array.isArray( a ) || ( a.jquery && !jQuery.isPlainObject( a ) ) ) {

		// Serialize the form elements
		jQuery.each( a, function() {
			add( this.name, this.value );
		} );

	} else {

		// If traditional, encode the "old" way (the way 1.3.2 or older
		// did it), otherwise encode params recursively.
		for ( prefix in a ) {
			buildParams( prefix, a[ prefix ], traditional, add );
		}
	}

	// Return the resulting serialization
	return s.join( "&" );
};

jQuery.fn.extend( {
	serialize: function() {
		return jQuery.param( this.serializeArray() );
	},
	serializeArray: function() {
		return this.map( function() {

			// Can add propHook for "elements" to filter or add form elements
			var elements = jQuery.prop( this, "elements" );
			return elements ? jQuery.makeArray( elements ) : this;
		} ).filter( function() {
			var type = this.type;

			// Use .is( ":disabled" ) so that fieldset[disabled] works
			return this.name && !jQuery( this ).is( ":disabled" ) &&
				rsubmittable.test( this.nodeName ) && !rsubmitterTypes.test( type ) &&
				( this.checked || !rcheckableType.test( type ) );
		} ).map( function( _i, elem ) {
			var val = jQuery( this ).val();

			if ( val == null ) {
				return null;
			}

			if ( Array.isArray( val ) ) {
				return jQuery.map( val, function( val ) {
					return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
				} );
			}

			return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
		} ).get();
	}
} );


var
	r20 = /%20/g,
	rhash = /#.*$/,
	rantiCache = /([?&])_=[^&]*/,
	rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg,

	// trac-7653, trac-8125, trac-8152: local protocol detection
	rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
	rnoContent = /^(?:GET|HEAD)$/,
	rprotocol = /^\/\//,

	/* Prefilters
	 * 1) They are useful to introduce custom dataTypes (see ajax/jsonp.js for an example)
	 * 2) These are called:
	 *    - BEFORE asking for a transport
	 *    - AFTER param serialization (s.data is a string if s.processData is true)
	 * 3) key is the dataType
	 * 4) the catchall symbol "*" can be used
	 * 5) execution will start with transport dataType and THEN continue down to "*" if needed
	 */
	prefilters = {},

	/* Transports bindings
	 * 1) key is the dataType
	 * 2) the catchall symbol "*" can be used
	 * 3) selection will start with transport dataType and THEN go to "*" if needed
	 */
	transports = {},

	// Avoid comment-prolog char sequence (trac-10098); must appease lint and evade compression
	allTypes = "*/".concat( "*" ),

	// Anchor tag for parsing the document origin
	originAnchor = document.createElement( "a" );

originAnchor.href = location.href;

// Base "constructor" for jQuery.ajaxPrefilter and jQuery.ajaxTransport
function addToPrefiltersOrTransports( structure ) {

	// dataTypeExpression is optional and defaults to "*"
	return function( dataTypeExpression, func ) {

		if ( typeof dataTypeExpression !== "string" ) {
			func = dataTypeExpression;
			dataTypeExpression = "*";
		}

		var dataType,
			i = 0,
			dataTypes = dataTypeExpression.toLowerCase().match( rnothtmlwhite ) || [];

		if ( isFunction( func ) ) {

			// For each dataType in the dataTypeExpression
			while ( ( dataType = dataTypes[ i++ ] ) ) {

				// Prepend if requested
				if ( dataType[ 0 ] === "+" ) {
					dataType = dataType.slice( 1 ) || "*";
					( structure[ dataType ] = structure[ dataType ] || [] ).unshift( func );

				// Otherwise append
				} else {
					( structure[ dataType ] = structure[ dataType ] || [] ).push( func );
				}
			}
		}
	};
}

// Base inspection function for prefilters and transports
function inspectPrefiltersOrTransports( structure, options, originalOptions, jqXHR ) {

	var inspected = {},
		seekingTransport = ( structure === transports );

	function inspect( dataType ) {
		var selected;
		inspected[ dataType ] = true;
		jQuery.each( structure[ dataType ] || [], function( _, prefilterOrFactory ) {
			var dataTypeOrTransport = prefilterOrFactory( options, originalOptions, jqXHR );
			if ( typeof dataTypeOrTransport === "string" &&
				!seekingTransport && !inspected[ dataTypeOrTransport ] ) {

				options.dataTypes.unshift( dataTypeOrTransport );
				inspect( dataTypeOrTransport );
				return false;
			} else if ( seekingTransport ) {
				return !( selected = dataTypeOrTransport );
			}
		} );
		return selected;
	}

	return inspect( options.dataTypes[ 0 ] ) || !inspected[ "*" ] && inspect( "*" );
}

// A special extend for ajax options
// that takes "flat" options (not to be deep extended)
// Fixes trac-9887
function ajaxExtend( target, src ) {
	var key, deep,
		flatOptions = jQuery.ajaxSettings.flatOptions || {};

	for ( key in src ) {
		if ( src[ key ] !== undefined ) {
			( flatOptions[ key ] ? target : ( deep || ( deep = {} ) ) )[ key ] = src[ key ];
		}
	}
	if ( deep ) {
		jQuery.extend( true, target, deep );
	}

	return target;
}

/* Handles responses to an ajax request:
 * - finds the right dataType (mediates between content-type and expected dataType)
 * - returns the corresponding response
 */
function ajaxHandleResponses( s, jqXHR, responses ) {

	var ct, type, finalDataType, firstDataType,
		contents = s.contents,
		dataTypes = s.dataTypes;

	// Remove auto dataType and get content-type in the process
	while ( dataTypes[ 0 ] === "*" ) {
		dataTypes.shift();
		if ( ct === undefined ) {
			ct = s.mimeType || jqXHR.getResponseHeader( "Content-Type" );
		}
	}

	// Check if we're dealing with a known content-type
	if ( ct ) {
		for ( type in contents ) {
			if ( contents[ type ] && contents[ type ].test( ct ) ) {
				dataTypes.unshift( type );
				break;
			}
		}
	}

	// Check to see if we have a response for the expected dataType
	if ( dataTypes[ 0 ] in responses ) {
		finalDataType = dataTypes[ 0 ];
	} else {

		// Try convertible dataTypes
		for ( type in responses ) {
			if ( !dataTypes[ 0 ] || s.converters[ type + " " + dataTypes[ 0 ] ] ) {
				finalDataType = type;
				break;
			}
			if ( !firstDataType ) {
				firstDataType = type;
			}
		}

		// Or just use first one
		finalDataType = finalDataType || firstDataType;
	}

	// If we found a dataType
	// We add the dataType to the list if needed
	// and return the corresponding response
	if ( finalDataType ) {
		if ( finalDataType !== dataTypes[ 0 ] ) {
			dataTypes.unshift( finalDataType );
		}
		return responses[ finalDataType ];
	}
}

/* Chain conversions given the request and the original response
 * Also sets the responseXXX fields on the jqXHR instance
 */
function ajaxConvert( s, response, jqXHR, isSuccess ) {
	var conv2, current, conv, tmp, prev,
		converters = {},

		// Work with a copy of dataTypes in case we need to modify it for conversion
		dataTypes = s.dataTypes.slice();

	// Create converters map with lowercased keys
	if ( dataTypes[ 1 ] ) {
		for ( conv in s.converters ) {
			converters[ conv.toLowerCase() ] = s.converters[ conv ];
		}
	}

	current = dataTypes.shift();

	// Convert to each sequential dataType
	while ( current ) {

		if ( s.responseFields[ current ] ) {
			jqXHR[ s.responseFields[ current ] ] = response;
		}

		// Apply the dataFilter if provided
		if ( !prev && isSuccess && s.dataFilter ) {
			response = s.dataFilter( response, s.dataType );
		}

		prev = current;
		current = dataTypes.shift();

		if ( current ) {

			// There's only work to do if current dataType is non-auto
			if ( current === "*" ) {

				current = prev;

			// Convert response if prev dataType is non-auto and differs from current
			} else if ( prev !== "*" && prev !== current ) {

				// Seek a direct converter
				conv = converters[ prev + " " + current ] || converters[ "* " + current ];

				// If none found, seek a pair
				if ( !conv ) {
					for ( conv2 in converters ) {

						// If conv2 outputs current
						tmp = conv2.split( " " );
						if ( tmp[ 1 ] === current ) {

							// If prev can be converted to accepted input
							conv = converters[ prev + " " + tmp[ 0 ] ] ||
								converters[ "* " + tmp[ 0 ] ];
							if ( conv ) {

								// Condense equivalence converters
								if ( conv === true ) {
									conv = converters[ conv2 ];

								// Otherwise, insert the intermediate dataType
								} else if ( converters[ conv2 ] !== true ) {
									current = tmp[ 0 ];
									dataTypes.unshift( tmp[ 1 ] );
								}
								break;
							}
						}
					}
				}

				// Apply converter (if not an equivalence)
				if ( conv !== true ) {

					// Unless errors are allowed to bubble, catch and return them
					if ( conv && s.throws ) {
						response = conv( response );
					} else {
						try {
							response = conv( response );
						} catch ( e ) {
							return {
								state: "parsererror",
								error: conv ? e : "No conversion from " + prev + " to " + current
							};
						}
					}
				}
			}
		}
	}

	return { state: "success", data: response };
}

jQuery.extend( {

	// Counter for holding the number of active queries
	active: 0,

	// Last-Modified header cache for next request
	lastModified: {},
	etag: {},

	ajaxSettings: {
		url: location.href,
		type: "GET",
		isLocal: rlocalProtocol.test( location.protocol ),
		global: true,
		processData: true,
		async: true,
		contentType: "application/x-www-form-urlencoded; charset=UTF-8",

		/*
		timeout: 0,
		data: null,
		dataType: null,
		username: null,
		password: null,
		cache: null,
		throws: false,
		traditional: false,
		headers: {},
		*/

		accepts: {
			"*": allTypes,
			text: "text/plain",
			html: "text/html",
			xml: "application/xml, text/xml",
			json: "application/json, text/javascript"
		},

		contents: {
			xml: /\bxml\b/,
			html: /\bhtml/,
			json: /\bjson\b/
		},

		responseFields: {
			xml: "responseXML",
			text: "responseText",
			json: "responseJSON"
		},

		// Data converters
		// Keys separate source (or catchall "*") and destination types with a single space
		converters: {

			// Convert anything to text
			"* text": String,

			// Text to html (true = no transformation)
			"text html": true,

			// Evaluate text as a json expression
			"text json": JSON.parse,

			// Parse text as xml
			"text xml": jQuery.parseXML
		},

		// For options that shouldn't be deep extended:
		// you can add your own custom options here if
		// and when you create one that shouldn't be
		// deep extended (see ajaxExtend)
		flatOptions: {
			url: true,
			context: true
		}
	},

	// Creates a full fledged settings object into target
	// with both ajaxSettings and settings fields.
	// If target is omitted, writes into ajaxSettings.
	ajaxSetup: function( target, settings ) {
		return settings ?

			// Building a settings object
			ajaxExtend( ajaxExtend( target, jQuery.ajaxSettings ), settings ) :

			// Extending ajaxSettings
			ajaxExtend( jQuery.ajaxSettings, target );
	},

	ajaxPrefilter: addToPrefiltersOrTransports( prefilters ),
	ajaxTransport: addToPrefiltersOrTransports( transports ),

	// Main method
	ajax: function( url, options ) {

		// If url is an object, simulate pre-1.5 signature
		if ( typeof url === "object" ) {
			options = url;
			url = undefined;
		}

		// Force options to be an object
		options = options || {};

		var transport,

			// URL without anti-cache param
			cacheURL,

			// Response headers
			responseHeadersString,
			responseHeaders,

			// timeout handle
			timeoutTimer,

			// Url cleanup var
			urlAnchor,

			// Request state (becomes false upon send and true upon completion)
			completed,

			// To know if global events are to be dispatched
			fireGlobals,

			// Loop variable
			i,

			// uncached part of the url
			uncached,

			// Create the final options object
			s = jQuery.ajaxSetup( {}, options ),

			// Callbacks context
			callbackContext = s.context || s,

			// Context for global events is callbackContext if it is a DOM node or jQuery collection
			globalEventContext = s.context &&
				( callbackContext.nodeType || callbackContext.jquery ) ?
				jQuery( callbackContext ) :
				jQuery.event,

			// Deferreds
			deferred = jQuery.Deferred(),
			completeDeferred = jQuery.Callbacks( "once memory" ),

			// Status-dependent callbacks
			statusCode = s.statusCode || {},

			// Headers (they are sent all at once)
			requestHeaders = {},
			requestHeadersNames = {},

			// Default abort message
			strAbort = "canceled",

			// Fake xhr
			jqXHR = {
				readyState: 0,

				// Builds headers hashtable if needed
				getResponseHeader: function( key ) {
					var match;
					if ( completed ) {
						if ( !responseHeaders ) {
							responseHeaders = {};
							while ( ( match = rheaders.exec( responseHeadersString ) ) ) {
								responseHeaders[ match[ 1 ].toLowerCase() + " " ] =
									( responseHeaders[ match[ 1 ].toLowerCase() + " " ] || [] )
										.concat( match[ 2 ] );
							}
						}
						match = responseHeaders[ key.toLowerCase() + " " ];
					}
					return match == null ? null : match.join( ", " );
				},

				// Raw string
				getAllResponseHeaders: function() {
					return completed ? responseHeadersString : null;
				},

				// Caches the header
				setRequestHeader: function( name, value ) {
					if ( completed == null ) {
						name = requestHeadersNames[ name.toLowerCase() ] =
							requestHeadersNames[ name.toLowerCase() ] || name;
						requestHeaders[ name ] = value;
					}
					return this;
				},

				// Overrides response content-type header
				overrideMimeType: function( type ) {
					if ( completed == null ) {
						s.mimeType = type;
					}
					return this;
				},

				// Status-dependent callbacks
				statusCode: function( map ) {
					var code;
					if ( map ) {
						if ( completed ) {

							// Execute the appropriate callbacks
							jqXHR.always( map[ jqXHR.status ] );
						} else {

							// Lazy-add the new callbacks in a way that preserves old ones
							for ( code in map ) {
								statusCode[ code ] = [ statusCode[ code ], map[ code ] ];
							}
						}
					}
					return this;
				},

				// Cancel the request
				abort: function( statusText ) {
					var finalText = statusText || strAbort;
					if ( transport ) {
						transport.abort( finalText );
					}
					done( 0, finalText );
					return this;
				}
			};

		// Attach deferreds
		deferred.promise( jqXHR );

		// Add protocol if not provided (prefilters might expect it)
		// Handle falsy url in the settings object (trac-10093: consistency with old signature)
		// We also use the url parameter if available
		s.url = ( ( url || s.url || location.href ) + "" )
			.replace( rprotocol, location.protocol + "//" );

		// Alias method option to type as per ticket trac-12004
		s.type = options.method || options.type || s.method || s.type;

		// Extract dataTypes list
		s.dataTypes = ( s.dataType || "*" ).toLowerCase().match( rnothtmlwhite ) || [ "" ];

		// A cross-domain request is in order when the origin doesn't match the current origin.
		if ( s.crossDomain == null ) {
			urlAnchor = document.createElement( "a" );

			// Support: IE <=8 - 11, Edge 12 - 15
			// IE throws exception on accessing the href property if url is malformed,
			// e.g. http://example.com:80x/
			try {
				urlAnchor.href = s.url;

				// Support: IE <=8 - 11 only
				// Anchor's host property isn't correctly set when s.url is relative
				urlAnchor.href = urlAnchor.href;
				s.crossDomain = originAnchor.protocol + "//" + originAnchor.host !==
					urlAnchor.protocol + "//" + urlAnchor.host;
			} catch ( e ) {

				// If there is an error parsing the URL, assume it is crossDomain,
				// it can be rejected by the transport if it is invalid
				s.crossDomain = true;
			}
		}

		// Convert data if not already a string
		if ( s.data && s.processData && typeof s.data !== "string" ) {
			s.data = jQuery.param( s.data, s.traditional );
		}

		// Apply prefilters
		inspectPrefiltersOrTransports( prefilters, s, options, jqXHR );

		// If request was aborted inside a prefilter, stop there
		if ( completed ) {
			return jqXHR;
		}

		// We can fire global events as of now if asked to
		// Don't fire events if jQuery.event is undefined in an AMD-usage scenario (trac-15118)
		fireGlobals = jQuery.event && s.global;

		// Watch for a new set of requests
		if ( fireGlobals && jQuery.active++ === 0 ) {
			jQuery.event.trigger( "ajaxStart" );
		}

		// Uppercase the type
		s.type = s.type.toUpperCase();

		// Determine if request has content
		s.hasContent = !rnoContent.test( s.type );

		// Save the URL in case we're toying with the If-Modified-Since
		// and/or If-None-Match header later on
		// Remove hash to simplify url manipulation
		cacheURL = s.url.replace( rhash, "" );

		// More options handling for requests with no content
		if ( !s.hasContent ) {

			// Remember the hash so we can put it back
			uncached = s.url.slice( cacheURL.length );

			// If data is available and should be processed, append data to url
			if ( s.data && ( s.processData || typeof s.data === "string" ) ) {
				cacheURL += ( rquery.test( cacheURL ) ? "&" : "?" ) + s.data;

				// trac-9682: remove data so that it's not used in an eventual retry
				delete s.data;
			}

			// Add or update anti-cache param if needed
			if ( s.cache === false ) {
				cacheURL = cacheURL.replace( rantiCache, "$1" );
				uncached = ( rquery.test( cacheURL ) ? "&" : "?" ) + "_=" + ( nonce.guid++ ) +
					uncached;
			}

			// Put hash and anti-cache on the URL that will be requested (gh-1732)
			s.url = cacheURL + uncached;

		// Change '%20' to '+' if this is encoded form body content (gh-2658)
		} else if ( s.data && s.processData &&
			( s.contentType || "" ).indexOf( "application/x-www-form-urlencoded" ) === 0 ) {
			s.data = s.data.replace( r20, "+" );
		}

		// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
		if ( s.ifModified ) {
			if ( jQuery.lastModified[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-Modified-Since", jQuery.lastModified[ cacheURL ] );
			}
			if ( jQuery.etag[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-None-Match", jQuery.etag[ cacheURL ] );
			}
		}

		// Set the correct header, if data is being sent
		if ( s.data && s.hasContent && s.contentType !== false || options.contentType ) {
			jqXHR.setRequestHeader( "Content-Type", s.contentType );
		}

		// Set the Accepts header for the server, depending on the dataType
		jqXHR.setRequestHeader(
			"Accept",
			s.dataTypes[ 0 ] && s.accepts[ s.dataTypes[ 0 ] ] ?
				s.accepts[ s.dataTypes[ 0 ] ] +
					( s.dataTypes[ 0 ] !== "*" ? ", " + allTypes + "; q=0.01" : "" ) :
				s.accepts[ "*" ]
		);

		// Check for headers option
		for ( i in s.headers ) {
			jqXHR.setRequestHeader( i, s.headers[ i ] );
		}

		// Allow custom headers/mimetypes and early abort
		if ( s.beforeSend &&
			( s.beforeSend.call( callbackContext, jqXHR, s ) === false || completed ) ) {

			// Abort if not done already and return
			return jqXHR.abort();
		}

		// Aborting is no longer a cancellation
		strAbort = "abort";

		// Install callbacks on deferreds
		completeDeferred.add( s.complete );
		jqXHR.done( s.success );
		jqXHR.fail( s.error );

		// Get transport
		transport = inspectPrefiltersOrTransports( transports, s, options, jqXHR );

		// If no transport, we auto-abort
		if ( !transport ) {
			done( -1, "No Transport" );
		} else {
			jqXHR.readyState = 1;

			// Send global event
			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxSend", [ jqXHR, s ] );
			}

			// If request was aborted inside ajaxSend, stop there
			if ( completed ) {
				return jqXHR;
			}

			// Timeout
			if ( s.async && s.timeout > 0 ) {
				timeoutTimer = window.setTimeout( function() {
					jqXHR.abort( "timeout" );
				}, s.timeout );
			}

			try {
				completed = false;
				transport.send( requestHeaders, done );
			} catch ( e ) {

				// Rethrow post-completion exceptions
				if ( completed ) {
					throw e;
				}

				// Propagate others as results
				done( -1, e );
			}
		}

		// Callback for when everything is done
		function done( status, nativeStatusText, responses, headers ) {
			var isSuccess, success, error, response, modified,
				statusText = nativeStatusText;

			// Ignore repeat invocations
			if ( completed ) {
				return;
			}

			completed = true;

			// Clear timeout if it exists
			if ( timeoutTimer ) {
				window.clearTimeout( timeoutTimer );
			}

			// Dereference transport for early garbage collection
			// (no matter how long the jqXHR object will be used)
			transport = undefined;

			// Cache response headers
			responseHeadersString = headers || "";

			// Set readyState
			jqXHR.readyState = status > 0 ? 4 : 0;

			// Determine if successful
			isSuccess = status >= 200 && status < 300 || status === 304;

			// Get response data
			if ( responses ) {
				response = ajaxHandleResponses( s, jqXHR, responses );
			}

			// Use a noop converter for missing script but not if jsonp
			if ( !isSuccess &&
				jQuery.inArray( "script", s.dataTypes ) > -1 &&
				jQuery.inArray( "json", s.dataTypes ) < 0 ) {
				s.converters[ "text script" ] = function() {};
			}

			// Convert no matter what (that way responseXXX fields are always set)
			response = ajaxConvert( s, response, jqXHR, isSuccess );

			// If successful, handle type chaining
			if ( isSuccess ) {

				// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
				if ( s.ifModified ) {
					modified = jqXHR.getResponseHeader( "Last-Modified" );
					if ( modified ) {
						jQuery.lastModified[ cacheURL ] = modified;
					}
					modified = jqXHR.getResponseHeader( "etag" );
					if ( modified ) {
						jQuery.etag[ cacheURL ] = modified;
					}
				}

				// if no content
				if ( status === 204 || s.type === "HEAD" ) {
					statusText = "nocontent";

				// if not modified
				} else if ( status === 304 ) {
					statusText = "notmodified";

				// If we have data, let's convert it
				} else {
					statusText = response.state;
					success = response.data;
					error = response.error;
					isSuccess = !error;
				}
			} else {

				// Extract error from statusText and normalize for non-aborts
				error = statusText;
				if ( status || !statusText ) {
					statusText = "error";
					if ( status < 0 ) {
						status = 0;
					}
				}
			}

			// Set data for the fake xhr object
			jqXHR.status = status;
			jqXHR.statusText = ( nativeStatusText || statusText ) + "";

			// Success/Error
			if ( isSuccess ) {
				deferred.resolveWith( callbackContext, [ success, statusText, jqXHR ] );
			} else {
				deferred.rejectWith( callbackContext, [ jqXHR, statusText, error ] );
			}

			// Status-dependent callbacks
			jqXHR.statusCode( statusCode );
			statusCode = undefined;

			if ( fireGlobals ) {
				globalEventContext.trigger( isSuccess ? "ajaxSuccess" : "ajaxError",
					[ jqXHR, s, isSuccess ? success : error ] );
			}

			// Complete
			completeDeferred.fireWith( callbackContext, [ jqXHR, statusText ] );

			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxComplete", [ jqXHR, s ] );

				// Handle the global AJAX counter
				if ( !( --jQuery.active ) ) {
					jQuery.event.trigger( "ajaxStop" );
				}
			}
		}

		return jqXHR;
	},

	getJSON: function( url, data, callback ) {
		return jQuery.get( url, data, callback, "json" );
	},

	getScript: function( url, callback ) {
		return jQuery.get( url, undefined, callback, "script" );
	}
} );

jQuery.each( [ "get", "post" ], function( _i, method ) {
	jQuery[ method ] = function( url, data, callback, type ) {

		// Shift arguments if data argument was omitted
		if ( isFunction( data ) ) {
			type = type || callback;
			callback = data;
			data = undefined;
		}

		// The url can be an options object (which then must have .url)
		return jQuery.ajax( jQuery.extend( {
			url: url,
			type: method,
			dataType: type,
			data: data,
			success: callback
		}, jQuery.isPlainObject( url ) && url ) );
	};
} );

jQuery.ajaxPrefilter( function( s ) {
	var i;
	for ( i in s.headers ) {
		if ( i.toLowerCase() === "content-type" ) {
			s.contentType = s.headers[ i ] || "";
		}
	}
} );


jQuery._evalUrl = function( url, options, doc ) {
	return jQuery.ajax( {
		url: url,

		// Make this explicit, since user can override this through ajaxSetup (trac-11264)
		type: "GET",
		dataType: "script",
		cache: true,
		async: false,
		global: false,

		// Only evaluate the response if it is successful (gh-4126)
		// dataFilter is not invoked for failure responses, so using it instead
		// of the default converter is kludgy but it works.
		converters: {
			"text script": function() {}
		},
		dataFilter: function( response ) {
			jQuery.globalEval( response, options, doc );
		}
	} );
};


jQuery.fn.extend( {
	wrapAll: function( html ) {
		var wrap;

		if ( this[ 0 ] ) {
			if ( isFunction( html ) ) {
				html = html.call( this[ 0 ] );
			}

			// The elements to wrap the target around
			wrap = jQuery( html, this[ 0 ].ownerDocument ).eq( 0 ).clone( true );

			if ( this[ 0 ].parentNode ) {
				wrap.insertBefore( this[ 0 ] );
			}

			wrap.map( function() {
				var elem = this;

				while ( elem.firstElementChild ) {
					elem = elem.firstElementChild;
				}

				return elem;
			} ).append( this );
		}

		return this;
	},

	wrapInner: function( html ) {
		if ( isFunction( html ) ) {
			return this.each( function( i ) {
				jQuery( this ).wrapInner( html.call( this, i ) );
			} );
		}

		return this.each( function() {
			var self = jQuery( this ),
				contents = self.contents();

			if ( contents.length ) {
				contents.wrapAll( html );

			} else {
				self.append( html );
			}
		} );
	},

	wrap: function( html ) {
		var htmlIsFunction = isFunction( html );

		return this.each( function( i ) {
			jQuery( this ).wrapAll( htmlIsFunction ? html.call( this, i ) : html );
		} );
	},

	unwrap: function( selector ) {
		this.parent( selector ).not( "body" ).each( function() {
			jQuery( this ).replaceWith( this.childNodes );
		} );
		return this;
	}
} );


jQuery.expr.pseudos.hidden = function( elem ) {
	return !jQuery.expr.pseudos.visible( elem );
};
jQuery.expr.pseudos.visible = function( elem ) {
	return !!( elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length );
};




jQuery.ajaxSettings.xhr = function() {
	try {
		return new window.XMLHttpRequest();
	} catch ( e ) {}
};

var xhrSuccessStatus = {

		// File protocol always yields status code 0, assume 200
		0: 200,

		// Support: IE <=9 only
		// trac-1450: sometimes IE returns 1223 when it should be 204
		1223: 204
	},
	xhrSupported = jQuery.ajaxSettings.xhr();

support.cors = !!xhrSupported && ( "withCredentials" in xhrSupported );
support.ajax = xhrSupported = !!xhrSupported;

jQuery.ajaxTransport( function( options ) {
	var callback, errorCallback;

	// Cross domain only allowed if supported through XMLHttpRequest
	if ( support.cors || xhrSupported && !options.crossDomain ) {
		return {
			send: function( headers, complete ) {
				var i,
					xhr = options.xhr();

				xhr.open(
					options.type,
					options.url,
					options.async,
					options.username,
					options.password
				);

				// Apply custom fields if provided
				if ( options.xhrFields ) {
					for ( i in options.xhrFields ) {
						xhr[ i ] = options.xhrFields[ i ];
					}
				}

				// Override mime type if needed
				if ( options.mimeType && xhr.overrideMimeType ) {
					xhr.overrideMimeType( options.mimeType );
				}

				// X-Requested-With header
				// For cross-domain requests, seeing as conditions for a preflight are
				// akin to a jigsaw puzzle, we simply never set it to be sure.
				// (it can always be set on a per-request basis or even using ajaxSetup)
				// For same-domain requests, won't change header if already provided.
				if ( !options.crossDomain && !headers[ "X-Requested-With" ] ) {
					headers[ "X-Requested-With" ] = "XMLHttpRequest";
				}

				// Set headers
				for ( i in headers ) {
					xhr.setRequestHeader( i, headers[ i ] );
				}

				// Callback
				callback = function( type ) {
					return function() {
						if ( callback ) {
							callback = errorCallback = xhr.onload =
								xhr.onerror = xhr.onabort = xhr.ontimeout =
									xhr.onreadystatechange = null;

							if ( type === "abort" ) {
								xhr.abort();
							} else if ( type === "error" ) {

								// Support: IE <=9 only
								// On a manual native abort, IE9 throws
								// errors on any property access that is not readyState
								if ( typeof xhr.status !== "number" ) {
									complete( 0, "error" );
								} else {
									complete(

										// File: protocol always yields status 0; see trac-8605, trac-14207
										xhr.status,
										xhr.statusText
									);
								}
							} else {
								complete(
									xhrSuccessStatus[ xhr.status ] || xhr.status,
									xhr.statusText,

									// Support: IE <=9 only
									// IE9 has no XHR2 but throws on binary (trac-11426)
									// For XHR2 non-text, let the caller handle it (gh-2498)
									( xhr.responseType || "text" ) !== "text"  ||
									typeof xhr.responseText !== "string" ?
										{ binary: xhr.response } :
										{ text: xhr.responseText },
									xhr.getAllResponseHeaders()
								);
							}
						}
					};
				};

				// Listen to events
				xhr.onload = callback();
				errorCallback = xhr.onerror = xhr.ontimeout = callback( "error" );

				// Support: IE 9 only
				// Use onreadystatechange to replace onabort
				// to handle uncaught aborts
				if ( xhr.onabort !== undefined ) {
					xhr.onabort = errorCallback;
				} else {
					xhr.onreadystatechange = function() {

						// Check readyState before timeout as it changes
						if ( xhr.readyState === 4 ) {

							// Allow onerror to be called first,
							// but that will not handle a native abort
							// Also, save errorCallback to a variable
							// as xhr.onerror cannot be accessed
							window.setTimeout( function() {
								if ( callback ) {
									errorCallback();
								}
							} );
						}
					};
				}

				// Create the abort callback
				callback = callback( "abort" );

				try {

					// Do send the request (this may raise an exception)
					xhr.send( options.hasContent && options.data || null );
				} catch ( e ) {

					// trac-14683: Only rethrow if this hasn't been notified as an error yet
					if ( callback ) {
						throw e;
					}
				}
			},

			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




// Prevent auto-execution of scripts when no explicit dataType was provided (See gh-2432)
jQuery.ajaxPrefilter( function( s ) {
	if ( s.crossDomain ) {
		s.contents.script = false;
	}
} );

// Install script dataType
jQuery.ajaxSetup( {
	accepts: {
		script: "text/javascript, application/javascript, " +
			"application/ecmascript, application/x-ecmascript"
	},
	contents: {
		script: /\b(?:java|ecma)script\b/
	},
	converters: {
		"text script": function( text ) {
			jQuery.globalEval( text );
			return text;
		}
	}
} );

// Handle cache's special case and crossDomain
jQuery.ajaxPrefilter( "script", function( s ) {
	if ( s.cache === undefined ) {
		s.cache = false;
	}
	if ( s.crossDomain ) {
		s.type = "GET";
	}
} );

// Bind script tag hack transport
jQuery.ajaxTransport( "script", function( s ) {

	// This transport only deals with cross domain or forced-by-attrs requests
	if ( s.crossDomain || s.scriptAttrs ) {
		var script, callback;
		return {
			send: function( _, complete ) {
				script = jQuery( "<script>" )
					.attr( s.scriptAttrs || {} )
					.prop( { charset: s.scriptCharset, src: s.url } )
					.on( "load error", callback = function( evt ) {
						script.remove();
						callback = null;
						if ( evt ) {
							complete( evt.type === "error" ? 404 : 200, evt.type );
						}
					} );

				// Use native DOM manipulation to avoid our domManip AJAX trickery
				document.head.appendChild( script[ 0 ] );
			},
			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




var oldCallbacks = [],
	rjsonp = /(=)\?(?=&|$)|\?\?/;

// Default jsonp settings
jQuery.ajaxSetup( {
	jsonp: "callback",
	jsonpCallback: function() {
		var callback = oldCallbacks.pop() || ( jQuery.expando + "_" + ( nonce.guid++ ) );
		this[ callback ] = true;
		return callback;
	}
} );

// Detect, normalize options and install callbacks for jsonp requests
jQuery.ajaxPrefilter( "json jsonp", function( s, originalSettings, jqXHR ) {

	var callbackName, overwritten, responseContainer,
		jsonProp = s.jsonp !== false && ( rjsonp.test( s.url ) ?
			"url" :
			typeof s.data === "string" &&
				( s.contentType || "" )
					.indexOf( "application/x-www-form-urlencoded" ) === 0 &&
				rjsonp.test( s.data ) && "data"
		);

	// Handle iff the expected data type is "jsonp" or we have a parameter to set
	if ( jsonProp || s.dataTypes[ 0 ] === "jsonp" ) {

		// Get callback name, remembering preexisting value associated with it
		callbackName = s.jsonpCallback = isFunction( s.jsonpCallback ) ?
			s.jsonpCallback() :
			s.jsonpCallback;

		// Insert callback into url or form data
		if ( jsonProp ) {
			s[ jsonProp ] = s[ jsonProp ].replace( rjsonp, "$1" + callbackName );
		} else if ( s.jsonp !== false ) {
			s.url += ( rquery.test( s.url ) ? "&" : "?" ) + s.jsonp + "=" + callbackName;
		}

		// Use data converter to retrieve json after script execution
		s.converters[ "script json" ] = function() {
			if ( !responseContainer ) {
				jQuery.error( callbackName + " was not called" );
			}
			return responseContainer[ 0 ];
		};

		// Force json dataType
		s.dataTypes[ 0 ] = "json";

		// Install callback
		overwritten = window[ callbackName ];
		window[ callbackName ] = function() {
			responseContainer = arguments;
		};

		// Clean-up function (fires after converters)
		jqXHR.always( function() {

			// If previous value didn't exist - remove it
			if ( overwritten === undefined ) {
				jQuery( window ).removeProp( callbackName );

			// Otherwise restore preexisting value
			} else {
				window[ callbackName ] = overwritten;
			}

			// Save back as free
			if ( s[ callbackName ] ) {

				// Make sure that re-using the options doesn't screw things around
				s.jsonpCallback = originalSettings.jsonpCallback;

				// Save the callback name for future use
				oldCallbacks.push( callbackName );
			}

			// Call if it was a function and we have a response
			if ( responseContainer && isFunction( overwritten ) ) {
				overwritten( responseContainer[ 0 ] );
			}

			responseContainer = overwritten = undefined;
		} );

		// Delegate to script
		return "script";
	}
} );




// Support: Safari 8 only
// In Safari 8 documents created via document.implementation.createHTMLDocument
// collapse sibling forms: the second one becomes a child of the first one.
// Because of that, this security measure has to be disabled in Safari 8.
// https://bugs.webkit.org/show_bug.cgi?id=137337
support.createHTMLDocument = ( function() {
	var body = document.implementation.createHTMLDocument( "" ).body;
	body.innerHTML = "<form></form><form></form>";
	return body.childNodes.length === 2;
} )();


// Argument "data" should be string of html
// context (optional): If specified, the fragment will be created in this context,
// defaults to document
// keepScripts (optional): If true, will include scripts passed in the html string
jQuery.parseHTML = function( data, context, keepScripts ) {
	if ( typeof data !== "string" ) {
		return [];
	}
	if ( typeof context === "boolean" ) {
		keepScripts = context;
		context = false;
	}

	var base, parsed, scripts;

	if ( !context ) {

		// Stop scripts or inline event handlers from being executed immediately
		// by using document.implementation
		if ( support.createHTMLDocument ) {
			context = document.implementation.createHTMLDocument( "" );

			// Set the base href for the created document
			// so any parsed elements with URLs
			// are based on the document's URL (gh-2965)
			base = context.createElement( "base" );
			base.href = document.location.href;
			context.head.appendChild( base );
		} else {
			context = document;
		}
	}

	parsed = rsingleTag.exec( data );
	scripts = !keepScripts && [];

	// Single tag
	if ( parsed ) {
		return [ context.createElement( parsed[ 1 ] ) ];
	}

	parsed = buildFragment( [ data ], context, scripts );

	if ( scripts && scripts.length ) {
		jQuery( scripts ).remove();
	}

	return jQuery.merge( [], parsed.childNodes );
};


/**
 * Load a url into a page
 */
jQuery.fn.load = function( url, params, callback ) {
	var selector, type, response,
		self = this,
		off = url.indexOf( " " );

	if ( off > -1 ) {
		selector = stripAndCollapse( url.slice( off ) );
		url = url.slice( 0, off );
	}

	// If it's a function
	if ( isFunction( params ) ) {

		// We assume that it's the callback
		callback = params;
		params = undefined;

	// Otherwise, build a param string
	} else if ( params && typeof params === "object" ) {
		type = "POST";
	}

	// If we have elements to modify, make the request
	if ( self.length > 0 ) {
		jQuery.ajax( {
			url: url,

			// If "type" variable is undefined, then "GET" method will be used.
			// Make value of this field explicit since
			// user can override it through ajaxSetup method
			type: type || "GET",
			dataType: "html",
			data: params
		} ).done( function( responseText ) {

			// Save response for use in complete callback
			response = arguments;

			self.html( selector ?

				// If a selector was specified, locate the right elements in a dummy div
				// Exclude scripts to avoid IE 'Permission Denied' errors
				jQuery( "<div>" ).append( jQuery.parseHTML( responseText ) ).find( selector ) :

				// Otherwise use the full result
				responseText );

		// If the request succeeds, this function gets "data", "status", "jqXHR"
		// but they are ignored because response was set above.
		// If it fails, this function gets "jqXHR", "status", "error"
		} ).always( callback && function( jqXHR, status ) {
			self.each( function() {
				callback.apply( this, response || [ jqXHR.responseText, status, jqXHR ] );
			} );
		} );
	}

	return this;
};




jQuery.expr.pseudos.animated = function( elem ) {
	return jQuery.grep( jQuery.timers, function( fn ) {
		return elem === fn.elem;
	} ).length;
};




jQuery.offset = {
	setOffset: function( elem, options, i ) {
		var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition,
			position = jQuery.css( elem, "position" ),
			curElem = jQuery( elem ),
			props = {};

		// Set position first, in-case top/left are set even on static elem
		if ( position === "static" ) {
			elem.style.position = "relative";
		}

		curOffset = curElem.offset();
		curCSSTop = jQuery.css( elem, "top" );
		curCSSLeft = jQuery.css( elem, "left" );
		calculatePosition = ( position === "absolute" || position === "fixed" ) &&
			( curCSSTop + curCSSLeft ).indexOf( "auto" ) > -1;

		// Need to be able to calculate position if either
		// top or left is auto and position is either absolute or fixed
		if ( calculatePosition ) {
			curPosition = curElem.position();
			curTop = curPosition.top;
			curLeft = curPosition.left;

		} else {
			curTop = parseFloat( curCSSTop ) || 0;
			curLeft = parseFloat( curCSSLeft ) || 0;
		}

		if ( isFunction( options ) ) {

			// Use jQuery.extend here to allow modification of coordinates argument (gh-1848)
			options = options.call( elem, i, jQuery.extend( {}, curOffset ) );
		}

		if ( options.top != null ) {
			props.top = ( options.top - curOffset.top ) + curTop;
		}
		if ( options.left != null ) {
			props.left = ( options.left - curOffset.left ) + curLeft;
		}

		if ( "using" in options ) {
			options.using.call( elem, props );

		} else {
			curElem.css( props );
		}
	}
};

jQuery.fn.extend( {

	// offset() relates an element's border box to the document origin
	offset: function( options ) {

		// Preserve chaining for setter
		if ( arguments.length ) {
			return options === undefined ?
				this :
				this.each( function( i ) {
					jQuery.offset.setOffset( this, options, i );
				} );
		}

		var rect, win,
			elem = this[ 0 ];

		if ( !elem ) {
			return;
		}

		// Return zeros for disconnected and hidden (display: none) elements (gh-2310)
		// Support: IE <=11 only
		// Running getBoundingClientRect on a
		// disconnected node in IE throws an error
		if ( !elem.getClientRects().length ) {
			return { top: 0, left: 0 };
		}

		// Get document-relative position by adding viewport scroll to viewport-relative gBCR
		rect = elem.getBoundingClientRect();
		win = elem.ownerDocument.defaultView;
		return {
			top: rect.top + win.pageYOffset,
			left: rect.left + win.pageXOffset
		};
	},

	// position() relates an element's margin box to its offset parent's padding box
	// This corresponds to the behavior of CSS absolute positioning
	position: function() {
		if ( !this[ 0 ] ) {
			return;
		}

		var offsetParent, offset, doc,
			elem = this[ 0 ],
			parentOffset = { top: 0, left: 0 };

		// position:fixed elements are offset from the viewport, which itself always has zero offset
		if ( jQuery.css( elem, "position" ) === "fixed" ) {

			// Assume position:fixed implies availability of getBoundingClientRect
			offset = elem.getBoundingClientRect();

		} else {
			offset = this.offset();

			// Account for the *real* offset parent, which can be the document or its root element
			// when a statically positioned element is identified
			doc = elem.ownerDocument;
			offsetParent = elem.offsetParent || doc.documentElement;
			while ( offsetParent &&
				( offsetParent === doc.body || offsetParent === doc.documentElement ) &&
				jQuery.css( offsetParent, "position" ) === "static" ) {

				offsetParent = offsetParent.parentNode;
			}
			if ( offsetParent && offsetParent !== elem && offsetParent.nodeType === 1 ) {

				// Incorporate borders into its offset, since they are outside its content origin
				parentOffset = jQuery( offsetParent ).offset();
				parentOffset.top += jQuery.css( offsetParent, "borderTopWidth", true );
				parentOffset.left += jQuery.css( offsetParent, "borderLeftWidth", true );
			}
		}

		// Subtract parent offsets and element margins
		return {
			top: offset.top - parentOffset.top - jQuery.css( elem, "marginTop", true ),
			left: offset.left - parentOffset.left - jQuery.css( elem, "marginLeft", true )
		};
	},

	// This method will return documentElement in the following cases:
	// 1) For the element inside the iframe without offsetParent, this method will return
	//    documentElement of the parent window
	// 2) For the hidden or detached element
	// 3) For body or html element, i.e. in case of the html node - it will return itself
	//
	// but those exceptions were never presented as a real life use-cases
	// and might be considered as more preferable results.
	//
	// This logic, however, is not guaranteed and can change at any point in the future
	offsetParent: function() {
		return this.map( function() {
			var offsetParent = this.offsetParent;

			while ( offsetParent && jQuery.css( offsetParent, "position" ) === "static" ) {
				offsetParent = offsetParent.offsetParent;
			}

			return offsetParent || documentElement;
		} );
	}
} );

// Create scrollLeft and scrollTop methods
jQuery.each( { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function( method, prop ) {
	var top = "pageYOffset" === prop;

	jQuery.fn[ method ] = function( val ) {
		return access( this, function( elem, method, val ) {

			// Coalesce documents and windows
			var win;
			if ( isWindow( elem ) ) {
				win = elem;
			} else if ( elem.nodeType === 9 ) {
				win = elem.defaultView;
			}

			if ( val === undefined ) {
				return win ? win[ prop ] : elem[ method ];
			}

			if ( win ) {
				win.scrollTo(
					!top ? val : win.pageXOffset,
					top ? val : win.pageYOffset
				);

			} else {
				elem[ method ] = val;
			}
		}, method, val, arguments.length );
	};
} );

// Support: Safari <=7 - 9.1, Chrome <=37 - 49
// Add the top/left cssHooks using jQuery.fn.position
// Webkit bug: https://bugs.webkit.org/show_bug.cgi?id=29084
// Blink bug: https://bugs.chromium.org/p/chromium/issues/detail?id=589347
// getComputedStyle returns percent when specified for top/left/bottom/right;
// rather than make the css module depend on the offset module, just check for it here
jQuery.each( [ "top", "left" ], function( _i, prop ) {
	jQuery.cssHooks[ prop ] = addGetHookIf( support.pixelPosition,
		function( elem, computed ) {
			if ( computed ) {
				computed = curCSS( elem, prop );

				// If curCSS returns percentage, fallback to offset
				return rnumnonpx.test( computed ) ?
					jQuery( elem ).position()[ prop ] + "px" :
					computed;
			}
		}
	);
} );


// Create innerHeight, innerWidth, height, width, outerHeight and outerWidth methods
jQuery.each( { Height: "height", Width: "width" }, function( name, type ) {
	jQuery.each( {
		padding: "inner" + name,
		content: type,
		"": "outer" + name
	}, function( defaultExtra, funcName ) {

		// Margin is only for outerHeight, outerWidth
		jQuery.fn[ funcName ] = function( margin, value ) {
			var chainable = arguments.length && ( defaultExtra || typeof margin !== "boolean" ),
				extra = defaultExtra || ( margin === true || value === true ? "margin" : "border" );

			return access( this, function( elem, type, value ) {
				var doc;

				if ( isWindow( elem ) ) {

					// $( window ).outerWidth/Height return w/h including scrollbars (gh-1729)
					return funcName.indexOf( "outer" ) === 0 ?
						elem[ "inner" + name ] :
						elem.document.documentElement[ "client" + name ];
				}

				// Get document width or height
				if ( elem.nodeType === 9 ) {
					doc = elem.documentElement;

					// Either scroll[Width/Height] or offset[Width/Height] or client[Width/Height],
					// whichever is greatest
					return Math.max(
						elem.body[ "scroll" + name ], doc[ "scroll" + name ],
						elem.body[ "offset" + name ], doc[ "offset" + name ],
						doc[ "client" + name ]
					);
				}

				return value === undefined ?

					// Get width or height on the element, requesting but not forcing parseFloat
					jQuery.css( elem, type, extra ) :

					// Set width or height on the element
					jQuery.style( elem, type, value, extra );
			}, type, chainable ? margin : undefined, chainable );
		};
	} );
} );


jQuery.each( [
	"ajaxStart",
	"ajaxStop",
	"ajaxComplete",
	"ajaxError",
	"ajaxSuccess",
	"ajaxSend"
], function( _i, type ) {
	jQuery.fn[ type ] = function( fn ) {
		return this.on( type, fn );
	};
} );




jQuery.fn.extend( {

	bind: function( types, data, fn ) {
		return this.on( types, null, data, fn );
	},
	unbind: function( types, fn ) {
		return this.off( types, null, fn );
	},

	delegate: function( selector, types, data, fn ) {
		return this.on( types, selector, data, fn );
	},
	undelegate: function( selector, types, fn ) {

		// ( namespace ) or ( selector, types [, fn] )
		return arguments.length === 1 ?
			this.off( selector, "**" ) :
			this.off( types, selector || "**", fn );
	},

	hover: function( fnOver, fnOut ) {
		return this
			.on( "mouseenter", fnOver )
			.on( "mouseleave", fnOut || fnOver );
	}
} );

jQuery.each(
	( "blur focus focusin focusout resize scroll click dblclick " +
	"mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave " +
	"change select submit keydown keypress keyup contextmenu" ).split( " " ),
	function( _i, name ) {

		// Handle event binding
		jQuery.fn[ name ] = function( data, fn ) {
			return arguments.length > 0 ?
				this.on( name, null, data, fn ) :
				this.trigger( name );
		};
	}
);




// Support: Android <=4.0 only
// Make sure we trim BOM and NBSP
// Require that the "whitespace run" starts from a non-whitespace
// to avoid O(N^2) behavior when the engine would try matching "\s+$" at each space position.
var rtrim = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;

// Bind a function to a context, optionally partially applying any
// arguments.
// jQuery.proxy is deprecated to promote standards (specifically Function#bind)
// However, it is not slated for removal any time soon
jQuery.proxy = function( fn, context ) {
	var tmp, args, proxy;

	if ( typeof context === "string" ) {
		tmp = fn[ context ];
		context = fn;
		fn = tmp;
	}

	// Quick check to determine if target is callable, in the spec
	// this throws a TypeError, but we will just return undefined.
	if ( !isFunction( fn ) ) {
		return undefined;
	}

	// Simulated bind
	args = slice.call( arguments, 2 );
	proxy = function() {
		return fn.apply( context || this, args.concat( slice.call( arguments ) ) );
	};

	// Set the guid of unique handler to the same of original handler, so it can be removed
	proxy.guid = fn.guid = fn.guid || jQuery.guid++;

	return proxy;
};

jQuery.holdReady = function( hold ) {
	if ( hold ) {
		jQuery.readyWait++;
	} else {
		jQuery.ready( true );
	}
};
jQuery.isArray = Array.isArray;
jQuery.parseJSON = JSON.parse;
jQuery.nodeName = nodeName;
jQuery.isFunction = isFunction;
jQuery.isWindow = isWindow;
jQuery.camelCase = camelCase;
jQuery.type = toType;

jQuery.now = Date.now;

jQuery.isNumeric = function( obj ) {

	// As of jQuery 3.0, isNumeric is limited to
	// strings and numbers (primitives or objects)
	// that can be coerced to finite numbers (gh-2662)
	var type = jQuery.type( obj );
	return ( type === "number" || type === "string" ) &&

		// parseFloat NaNs numeric-cast false positives ("")
		// ...but misinterprets leading-number strings, particularly hex literals ("0x...")
		// subtraction forces infinities to NaN
		!isNaN( obj - parseFloat( obj ) );
};

jQuery.trim = function( text ) {
	return text == null ?
		"" :
		( text + "" ).replace( rtrim, "$1" );
};



// Register as a named AMD module, since jQuery can be concatenated with other
// files that may use define, but not via a proper concatenation script that
// understands anonymous AMD modules. A named AMD is safest and most robust
// way to register. Lowercase jquery is used because AMD module names are
// derived from file names, and jQuery is normally delivered in a lowercase
// file name. Do this after creating the global so that if an AMD module wants
// to call noConflict to hide this version of jQuery, it will work.

// Note that for maximum portability, libraries that are not jQuery should
// declare themselves as anonymous modules, and avoid setting a global if an
// AMD loader is present. jQuery is a special case. For more information, see
// https://github.com/jrburke/requirejs/wiki/Updating-existing-libraries#wiki-anon

if ( typeof define === "function" && define.amd ) {
	define( "jquery", [], function() {
		return jQuery;
	} );
}




var

	// Map over jQuery in case of overwrite
	_jQuery = window.jQuery,

	// Map over the $ in case of overwrite
	_$ = window.$;

jQuery.noConflict = function( deep ) {
	if ( window.$ === jQuery ) {
		window.$ = _$;
	}

	if ( deep && window.jQuery === jQuery ) {
		window.jQuery = _jQuery;
	}

	return jQuery;
};

// Expose jQuery and $ identifiers, even in AMD
// (trac-7102#comment:10, https://github.com/jquery/jquery/pull/557)
// and CommonJS for browser emulators (trac-13566)
if ( typeof noGlobal === "undefined" ) {
	window.jQuery = window.$ = jQuery;
}




return jQuery;
} );
;
/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
/**
 * CryptoJS core components.
 */
var CryptoJS = CryptoJS || (function (Math, undefined) {
    /**
     * CryptoJS namespace.
     */
    var C = {};

    /**
     * Library namespace.
     */
    var C_lib = C.lib = {};

    /**
     * Base object for prototypal inheritance.
     */
    var Base = C_lib.Base = (function () {
        function F() {}

        return {
            /**
             * Creates a new object that inherits from this object.
             *
             * @param {Object} overrides Properties to copy into the new object.
             *
             * @return {Object} The new object.
             *
             * @static
             *
             * @example
             *
             *     var MyType = CryptoJS.lib.Base.extend({
             *         field: 'value',
             *
             *         method: function () {
             *         }
             *     });
             */
            extend: function (overrides) {
                // Spawn
                F.prototype = this;
                var subtype = new F();

                // Augment
                if (overrides) {
                    subtype.mixIn(overrides);
                }

                // Create default initializer
                if (!subtype.hasOwnProperty('init')) {
                    subtype.init = function () {
                        subtype.$super.init.apply(this, arguments);
                    };
                }

                // Initializer's prototype is the subtype object
                subtype.init.prototype = subtype;

                // Reference supertype
                subtype.$super = this;

                return subtype;
            },

            /**
             * Extends this object and runs the init method.
             * Arguments to create() will be passed to init().
             *
             * @return {Object} The new object.
             *
             * @static
             *
             * @example
             *
             *     var instance = MyType.create();
             */
            create: function () {
                var instance = this.extend();
                instance.init.apply(instance, arguments);

                return instance;
            },

            /**
             * Initializes a newly created object.
             * Override this method to add some logic when your objects are created.
             *
             * @example
             *
             *     var MyType = CryptoJS.lib.Base.extend({
             *         init: function () {
             *             // ...
             *         }
             *     });
             */
            init: function () {
            },

            /**
             * Copies properties into this object.
             *
             * @param {Object} properties The properties to mix in.
             *
             * @example
             *
             *     MyType.mixIn({
             *         field: 'value'
             *     });
             */
            mixIn: function (properties) {
                for (var propertyName in properties) {
                    if (properties.hasOwnProperty(propertyName)) {
                        this[propertyName] = properties[propertyName];
                    }
                }

                // IE won't copy toString using the loop above
                if (properties.hasOwnProperty('toString')) {
                    this.toString = properties.toString;
                }
            },

            /**
             * Creates a copy of this object.
             *
             * @return {Object} The clone.
             *
             * @example
             *
             *     var clone = instance.clone();
             */
            clone: function () {
                return this.init.prototype.extend(this);
            }
        };
    }());

    /**
     * An array of 32-bit words.
     *
     * @property {Array} words The array of 32-bit words.
     * @property {number} sigBytes The number of significant bytes in this word array.
     */
    var WordArray = C_lib.WordArray = Base.extend({
        /**
         * Initializes a newly created word array.
         *
         * @param {Array} words (Optional) An array of 32-bit words.
         * @param {number} sigBytes (Optional) The number of significant bytes in the words.
         *
         * @example
         *
         *     var wordArray = CryptoJS.lib.WordArray.create();
         *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607]);
         *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607], 6);
         */
        init: function (words, sigBytes) {
            words = this.words = words || [];

            if (sigBytes != undefined) {
                this.sigBytes = sigBytes;
            } else {
                this.sigBytes = words.length * 4;
            }
        },

        /**
         * Converts this word array to a string.
         *
         * @param {Encoder} encoder (Optional) The encoding strategy to use. Default: CryptoJS.enc.Hex
         *
         * @return {string} The stringified word array.
         *
         * @example
         *
         *     var string = wordArray + '';
         *     var string = wordArray.toString();
         *     var string = wordArray.toString(CryptoJS.enc.Utf8);
         */
        toString: function (encoder) {
            return (encoder || Hex).stringify(this);
        },

        /**
         * Concatenates a word array to this word array.
         *
         * @param {WordArray} wordArray The word array to append.
         *
         * @return {WordArray} This word array.
         *
         * @example
         *
         *     wordArray1.concat(wordArray2);
         */
        concat: function (wordArray) {
            // Shortcuts
            var thisWords = this.words;
            var thatWords = wordArray.words;
            var thisSigBytes = this.sigBytes;
            var thatSigBytes = wordArray.sigBytes;

            // Clamp excess bits
            this.clamp();

            // Concat
            if (thisSigBytes % 4) {
                // Copy one byte at a time
                for (var i = 0; i < thatSigBytes; i++) {
                    var thatByte = (thatWords[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                    thisWords[(thisSigBytes + i) >>> 2] |= thatByte << (24 - ((thisSigBytes + i) % 4) * 8);
                }
            } else if (thatWords.length > 0xffff) {
                // Copy one word at a time
                for (var i = 0; i < thatSigBytes; i += 4) {
                    thisWords[(thisSigBytes + i) >>> 2] = thatWords[i >>> 2];
                }
            } else {
                // Copy all words at once
                thisWords.push.apply(thisWords, thatWords);
            }
            this.sigBytes += thatSigBytes;

            // Chainable
            return this;
        },

        /**
         * Removes insignificant bits.
         *
         * @example
         *
         *     wordArray.clamp();
         */
        clamp: function () {
            // Shortcuts
            var words = this.words;
            var sigBytes = this.sigBytes;

            // Clamp
            words[sigBytes >>> 2] &= 0xffffffff << (32 - (sigBytes % 4) * 8);
            words.length = Math.ceil(sigBytes / 4);
        },

        /**
         * Creates a copy of this word array.
         *
         * @return {WordArray} The clone.
         *
         * @example
         *
         *     var clone = wordArray.clone();
         */
        clone: function () {
            var clone = Base.clone.call(this);
            clone.words = this.words.slice(0);

            return clone;
        },

        /**
         * Creates a word array filled with random bytes.
         *
         * @param {number} nBytes The number of random bytes to generate.
         *
         * @return {WordArray} The random word array.
         *
         * @static
         *
         * @example
         *
         *     var wordArray = CryptoJS.lib.WordArray.random(16);
         */
        random: function (nBytes) {
            var words = [];
            for (var i = 0; i < nBytes; i += 4) {
                words.push((Math.random() * 0x100000000) | 0);
            }

            return new WordArray.init(words, nBytes);
        }
    });

    /**
     * Encoder namespace.
     */
    var C_enc = C.enc = {};

    /**
     * Hex encoding strategy.
     */
    var Hex = C_enc.Hex = {
        /**
         * Converts a word array to a hex string.
         *
         * @param {WordArray} wordArray The word array.
         *
         * @return {string} The hex string.
         *
         * @static
         *
         * @example
         *
         *     var hexString = CryptoJS.enc.Hex.stringify(wordArray);
         */
        stringify: function (wordArray) {
            // Shortcuts
            var words = wordArray.words;
            var sigBytes = wordArray.sigBytes;

            // Convert
            var hexChars = [];
            for (var i = 0; i < sigBytes; i++) {
                var bite = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                hexChars.push((bite >>> 4).toString(16));
                hexChars.push((bite & 0x0f).toString(16));
            }

            return hexChars.join('');
        },

        /**
         * Converts a hex string to a word array.
         *
         * @param {string} hexStr The hex string.
         *
         * @return {WordArray} The word array.
         *
         * @static
         *
         * @example
         *
         *     var wordArray = CryptoJS.enc.Hex.parse(hexString);
         */
        parse: function (hexStr) {
            // Shortcut
            var hexStrLength = hexStr.length;

            // Convert
            var words = [];
            for (var i = 0; i < hexStrLength; i += 2) {
                words[i >>> 3] |= parseInt(hexStr.substr(i, 2), 16) << (24 - (i % 8) * 4);
            }

            return new WordArray.init(words, hexStrLength / 2);
        }
    };

    /**
     * Latin1 encoding strategy.
     */
    var Latin1 = C_enc.Latin1 = {
        /**
         * Converts a word array to a Latin1 string.
         *
         * @param {WordArray} wordArray The word array.
         *
         * @return {string} The Latin1 string.
         *
         * @static
         *
         * @example
         *
         *     var latin1String = CryptoJS.enc.Latin1.stringify(wordArray);
         */
        stringify: function (wordArray) {
            // Shortcuts
            var words = wordArray.words;
            var sigBytes = wordArray.sigBytes;

            // Convert
            var latin1Chars = [];
            for (var i = 0; i < sigBytes; i++) {
                var bite = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                latin1Chars.push(String.fromCharCode(bite));
            }

            return latin1Chars.join('');
        },

        /**
         * Converts a Latin1 string to a word array.
         *
         * @param {string} latin1Str The Latin1 string.
         *
         * @return {WordArray} The word array.
         *
         * @static
         *
         * @example
         *
         *     var wordArray = CryptoJS.enc.Latin1.parse(latin1String);
         */
        parse: function (latin1Str) {
            // Shortcut
            var latin1StrLength = latin1Str.length;

            // Convert
            var words = [];
            for (var i = 0; i < latin1StrLength; i++) {
                words[i >>> 2] |= (latin1Str.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
            }

            return new WordArray.init(words, latin1StrLength);
        }
    };

    /**
     * UTF-8 encoding strategy.
     */
    var Utf8 = C_enc.Utf8 = {
        /**
         * Converts a word array to a UTF-8 string.
         *
         * @param {WordArray} wordArray The word array.
         *
         * @return {string} The UTF-8 string.
         *
         * @static
         *
         * @example
         *
         *     var utf8String = CryptoJS.enc.Utf8.stringify(wordArray);
         */
        stringify: function (wordArray) {
            try {
                return decodeURIComponent(escape(Latin1.stringify(wordArray)));
            } catch (e) {
                throw new Error('Malformed UTF-8 data');
            }
        },

        /**
         * Converts a UTF-8 string to a word array.
         *
         * @param {string} utf8Str The UTF-8 string.
         *
         * @return {WordArray} The word array.
         *
         * @static
         *
         * @example
         *
         *     var wordArray = CryptoJS.enc.Utf8.parse(utf8String);
         */
        parse: function (utf8Str) {
            return Latin1.parse(unescape(encodeURIComponent(utf8Str)));
        }
    };

    /**
     * Abstract buffered block algorithm template.
     *
     * The property blockSize must be implemented in a concrete subtype.
     *
     * @property {number} _minBufferSize The number of blocks that should be kept unprocessed in the buffer. Default: 0
     */
    var BufferedBlockAlgorithm = C_lib.BufferedBlockAlgorithm = Base.extend({
        /**
         * Resets this block algorithm's data buffer to its initial state.
         *
         * @example
         *
         *     bufferedBlockAlgorithm.reset();
         */
        reset: function () {
            // Initial values
            this._data = new WordArray.init();
            this._nDataBytes = 0;
        },

        /**
         * Adds new data to this block algorithm's buffer.
         *
         * @param {WordArray|string} data The data to append. Strings are converted to a WordArray using UTF-8.
         *
         * @example
         *
         *     bufferedBlockAlgorithm._append('data');
         *     bufferedBlockAlgorithm._append(wordArray);
         */
        _append: function (data) {
            // Convert string to WordArray, else assume WordArray already
            if (typeof data == 'string') {
                data = Utf8.parse(data);
            }

            // Append
            this._data.concat(data);
            this._nDataBytes += data.sigBytes;
        },

        /**
         * Processes available data blocks.
         *
         * This method invokes _doProcessBlock(offset), which must be implemented by a concrete subtype.
         *
         * @param {boolean} doFlush Whether all blocks and partial blocks should be processed.
         *
         * @return {WordArray} The processed data.
         *
         * @example
         *
         *     var processedData = bufferedBlockAlgorithm._process();
         *     var processedData = bufferedBlockAlgorithm._process(!!'flush');
         */
        _process: function (doFlush) {
            // Shortcuts
            var data = this._data;
            var dataWords = data.words;
            var dataSigBytes = data.sigBytes;
            var blockSize = this.blockSize;
            var blockSizeBytes = blockSize * 4;

            // Count blocks ready
            var nBlocksReady = dataSigBytes / blockSizeBytes;
            if (doFlush) {
                // Round up to include partial blocks
                nBlocksReady = Math.ceil(nBlocksReady);
            } else {
                // Round down to include only full blocks,
                // less the number of blocks that must remain in the buffer
                nBlocksReady = Math.max((nBlocksReady | 0) - this._minBufferSize, 0);
            }

            // Count words ready
            var nWordsReady = nBlocksReady * blockSize;

            // Count bytes ready
            var nBytesReady = Math.min(nWordsReady * 4, dataSigBytes);

            // Process blocks
            if (nWordsReady) {
                for (var offset = 0; offset < nWordsReady; offset += blockSize) {
                    // Perform concrete-algorithm logic
                    this._doProcessBlock(dataWords, offset);
                }

                // Remove processed words
                var processedWords = dataWords.splice(0, nWordsReady);
                data.sigBytes -= nBytesReady;
            }

            // Return processed words
            return new WordArray.init(processedWords, nBytesReady);
        },

        /**
         * Creates a copy of this object.
         *
         * @return {Object} The clone.
         *
         * @example
         *
         *     var clone = bufferedBlockAlgorithm.clone();
         */
        clone: function () {
            var clone = Base.clone.call(this);
            clone._data = this._data.clone();

            return clone;
        },

        _minBufferSize: 0
    });

    /**
     * Abstract hasher template.
     *
     * @property {number} blockSize The number of 32-bit words this hasher operates on. Default: 16 (512 bits)
     */
    var Hasher = C_lib.Hasher = BufferedBlockAlgorithm.extend({
        /**
         * Configuration options.
         */
        cfg: Base.extend(),

        /**
         * Initializes a newly created hasher.
         *
         * @param {Object} cfg (Optional) The configuration options to use for this hash computation.
         *
         * @example
         *
         *     var hasher = CryptoJS.algo.SHA256.create();
         */
        init: function (cfg) {
            // Apply config defaults
            this.cfg = this.cfg.extend(cfg);

            // Set initial values
            this.reset();
        },

        /**
         * Resets this hasher to its initial state.
         *
         * @example
         *
         *     hasher.reset();
         */
        reset: function () {
            // Reset data buffer
            BufferedBlockAlgorithm.reset.call(this);

            // Perform concrete-hasher logic
            this._doReset();
        },

        /**
         * Updates this hasher with a message.
         *
         * @param {WordArray|string} messageUpdate The message to append.
         *
         * @return {Hasher} This hasher.
         *
         * @example
         *
         *     hasher.update('message');
         *     hasher.update(wordArray);
         */
        update: function (messageUpdate) {
            // Append
            this._append(messageUpdate);

            // Update the hash
            this._process();

            // Chainable
            return this;
        },

        /**
         * Finalizes the hash computation.
         * Note that the finalize operation is effectively a destructive, read-once operation.
         *
         * @param {WordArray|string} messageUpdate (Optional) A final message update.
         *
         * @return {WordArray} The hash.
         *
         * @example
         *
         *     var hash = hasher.finalize();
         *     var hash = hasher.finalize('message');
         *     var hash = hasher.finalize(wordArray);
         */
        finalize: function (messageUpdate) {
            // Final message update
            if (messageUpdate) {
                this._append(messageUpdate);
            }

            // Perform concrete-hasher logic
            var hash = this._doFinalize();

            return hash;
        },

        blockSize: 512/32,

        /**
         * Creates a shortcut function to a hasher's object interface.
         *
         * @param {Hasher} hasher The hasher to create a helper for.
         *
         * @return {Function} The shortcut function.
         *
         * @static
         *
         * @example
         *
         *     var SHA256 = CryptoJS.lib.Hasher._createHelper(CryptoJS.algo.SHA256);
         */
        _createHelper: function (hasher) {
            return function (message, cfg) {
                return new hasher.init(cfg).finalize(message);
            };
        },

        /**
         * Creates a shortcut function to the HMAC's object interface.
         *
         * @param {Hasher} hasher The hasher to use in this HMAC helper.
         *
         * @return {Function} The shortcut function.
         *
         * @static
         *
         * @example
         *
         *     var HmacSHA256 = CryptoJS.lib.Hasher._createHmacHelper(CryptoJS.algo.SHA256);
         */
        _createHmacHelper: function (hasher) {
            return function (message, key) {
                return new C_algo.HMAC.init(hasher, key).finalize(message);
            };
        }
    });

    /**
     * Algorithm namespace.
     */
    var C_algo = C.algo = {};

    return C;
}(Math));
;
/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
(function () {
    // Shortcuts
    var C = CryptoJS;
    var C_lib = C.lib;
    var WordArray = C_lib.WordArray;
    var C_enc = C.enc;

    /**
     * Base64 encoding strategy.
     */
    var Base64 = C_enc.Base64 = {
        /**
         * Converts a word array to a Base64 string.
         *
         * @param {WordArray} wordArray The word array.
         *
         * @return {string} The Base64 string.
         *
         * @static
         *
         * @example
         *
         *     var base64String = CryptoJS.enc.Base64.stringify(wordArray);
         */
        stringify: function (wordArray) {
            // Shortcuts
            var words = wordArray.words;
            var sigBytes = wordArray.sigBytes;
            var map = this._map;

            // Clamp excess bits
            wordArray.clamp();

            // Convert
            var base64Chars = [];
            for (var i = 0; i < sigBytes; i += 3) {
                var byte1 = (words[i >>> 2]       >>> (24 - (i % 4) * 8))       & 0xff;
                var byte2 = (words[(i + 1) >>> 2] >>> (24 - ((i + 1) % 4) * 8)) & 0xff;
                var byte3 = (words[(i + 2) >>> 2] >>> (24 - ((i + 2) % 4) * 8)) & 0xff;

                var triplet = (byte1 << 16) | (byte2 << 8) | byte3;

                for (var j = 0; (j < 4) && (i + j * 0.75 < sigBytes); j++) {
                    base64Chars.push(map.charAt((triplet >>> (6 * (3 - j))) & 0x3f));
                }
            }

            // Add padding
            var paddingChar = map.charAt(64);
            if (paddingChar) {
                while (base64Chars.length % 4) {
                    base64Chars.push(paddingChar);
                }
            }

            return base64Chars.join('');
        },

        /**
         * Converts a Base64 string to a word array.
         *
         * @param {string} base64Str The Base64 string.
         *
         * @return {WordArray} The word array.
         *
         * @static
         *
         * @example
         *
         *     var wordArray = CryptoJS.enc.Base64.parse(base64String);
         */
        parse: function (base64Str) {
            // Shortcuts
            var base64StrLength = base64Str.length;
            var map = this._map;

            // Ignore padding
            var paddingChar = map.charAt(64);
            if (paddingChar) {
                var paddingIndex = base64Str.indexOf(paddingChar);
                if (paddingIndex != -1) {
                    base64StrLength = paddingIndex;
                }
            }

            // Convert
            var words = [];
            var nBytes = 0;
            for (var i = 0; i < base64StrLength; i++) {
                if (i % 4) {
                    var bits1 = map.indexOf(base64Str.charAt(i - 1)) << ((i % 4) * 2);
                    var bits2 = map.indexOf(base64Str.charAt(i)) >>> (6 - (i % 4) * 2);
                    words[nBytes >>> 2] |= (bits1 | bits2) << (24 - (nBytes % 4) * 8);
                    nBytes++;
                }
            }

            return WordArray.create(words, nBytes);
        },

        _map: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='
    };
}());
;
/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
(function (Math) {
    // Shortcuts
    var C = CryptoJS;
    var C_lib = C.lib;
    var WordArray = C_lib.WordArray;
    var Hasher = C_lib.Hasher;
    var C_algo = C.algo;

    // Constants table
    var T = [];

    // Compute constants
    (function () {
        for (var i = 0; i < 64; i++) {
            T[i] = (Math.abs(Math.sin(i + 1)) * 0x100000000) | 0;
        }
    }());

    /**
     * MD5 hash algorithm.
     */
    var MD5 = C_algo.MD5 = Hasher.extend({
        _doReset: function () {
            this._hash = new WordArray.init([
                0x67452301, 0xefcdab89,
                0x98badcfe, 0x10325476
            ]);
        },

        _doProcessBlock: function (M, offset) {
            // Swap endian
            for (var i = 0; i < 16; i++) {
                // Shortcuts
                var offset_i = offset + i;
                var M_offset_i = M[offset_i];

                M[offset_i] = (
                    (((M_offset_i << 8)  | (M_offset_i >>> 24)) & 0x00ff00ff) |
                    (((M_offset_i << 24) | (M_offset_i >>> 8))  & 0xff00ff00)
                );
            }

            // Shortcuts
            var H = this._hash.words;

            var M_offset_0  = M[offset + 0];
            var M_offset_1  = M[offset + 1];
            var M_offset_2  = M[offset + 2];
            var M_offset_3  = M[offset + 3];
            var M_offset_4  = M[offset + 4];
            var M_offset_5  = M[offset + 5];
            var M_offset_6  = M[offset + 6];
            var M_offset_7  = M[offset + 7];
            var M_offset_8  = M[offset + 8];
            var M_offset_9  = M[offset + 9];
            var M_offset_10 = M[offset + 10];
            var M_offset_11 = M[offset + 11];
            var M_offset_12 = M[offset + 12];
            var M_offset_13 = M[offset + 13];
            var M_offset_14 = M[offset + 14];
            var M_offset_15 = M[offset + 15];

            // Working varialbes
            var a = H[0];
            var b = H[1];
            var c = H[2];
            var d = H[3];

            // Computation
            a = FF(a, b, c, d, M_offset_0,  7,  T[0]);
            d = FF(d, a, b, c, M_offset_1,  12, T[1]);
            c = FF(c, d, a, b, M_offset_2,  17, T[2]);
            b = FF(b, c, d, a, M_offset_3,  22, T[3]);
            a = FF(a, b, c, d, M_offset_4,  7,  T[4]);
            d = FF(d, a, b, c, M_offset_5,  12, T[5]);
            c = FF(c, d, a, b, M_offset_6,  17, T[6]);
            b = FF(b, c, d, a, M_offset_7,  22, T[7]);
            a = FF(a, b, c, d, M_offset_8,  7,  T[8]);
            d = FF(d, a, b, c, M_offset_9,  12, T[9]);
            c = FF(c, d, a, b, M_offset_10, 17, T[10]);
            b = FF(b, c, d, a, M_offset_11, 22, T[11]);
            a = FF(a, b, c, d, M_offset_12, 7,  T[12]);
            d = FF(d, a, b, c, M_offset_13, 12, T[13]);
            c = FF(c, d, a, b, M_offset_14, 17, T[14]);
            b = FF(b, c, d, a, M_offset_15, 22, T[15]);

            a = GG(a, b, c, d, M_offset_1,  5,  T[16]);
            d = GG(d, a, b, c, M_offset_6,  9,  T[17]);
            c = GG(c, d, a, b, M_offset_11, 14, T[18]);
            b = GG(b, c, d, a, M_offset_0,  20, T[19]);
            a = GG(a, b, c, d, M_offset_5,  5,  T[20]);
            d = GG(d, a, b, c, M_offset_10, 9,  T[21]);
            c = GG(c, d, a, b, M_offset_15, 14, T[22]);
            b = GG(b, c, d, a, M_offset_4,  20, T[23]);
            a = GG(a, b, c, d, M_offset_9,  5,  T[24]);
            d = GG(d, a, b, c, M_offset_14, 9,  T[25]);
            c = GG(c, d, a, b, M_offset_3,  14, T[26]);
            b = GG(b, c, d, a, M_offset_8,  20, T[27]);
            a = GG(a, b, c, d, M_offset_13, 5,  T[28]);
            d = GG(d, a, b, c, M_offset_2,  9,  T[29]);
            c = GG(c, d, a, b, M_offset_7,  14, T[30]);
            b = GG(b, c, d, a, M_offset_12, 20, T[31]);

            a = HH(a, b, c, d, M_offset_5,  4,  T[32]);
            d = HH(d, a, b, c, M_offset_8,  11, T[33]);
            c = HH(c, d, a, b, M_offset_11, 16, T[34]);
            b = HH(b, c, d, a, M_offset_14, 23, T[35]);
            a = HH(a, b, c, d, M_offset_1,  4,  T[36]);
            d = HH(d, a, b, c, M_offset_4,  11, T[37]);
            c = HH(c, d, a, b, M_offset_7,  16, T[38]);
            b = HH(b, c, d, a, M_offset_10, 23, T[39]);
            a = HH(a, b, c, d, M_offset_13, 4,  T[40]);
            d = HH(d, a, b, c, M_offset_0,  11, T[41]);
            c = HH(c, d, a, b, M_offset_3,  16, T[42]);
            b = HH(b, c, d, a, M_offset_6,  23, T[43]);
            a = HH(a, b, c, d, M_offset_9,  4,  T[44]);
            d = HH(d, a, b, c, M_offset_12, 11, T[45]);
            c = HH(c, d, a, b, M_offset_15, 16, T[46]);
            b = HH(b, c, d, a, M_offset_2,  23, T[47]);

            a = II(a, b, c, d, M_offset_0,  6,  T[48]);
            d = II(d, a, b, c, M_offset_7,  10, T[49]);
            c = II(c, d, a, b, M_offset_14, 15, T[50]);
            b = II(b, c, d, a, M_offset_5,  21, T[51]);
            a = II(a, b, c, d, M_offset_12, 6,  T[52]);
            d = II(d, a, b, c, M_offset_3,  10, T[53]);
            c = II(c, d, a, b, M_offset_10, 15, T[54]);
            b = II(b, c, d, a, M_offset_1,  21, T[55]);
            a = II(a, b, c, d, M_offset_8,  6,  T[56]);
            d = II(d, a, b, c, M_offset_15, 10, T[57]);
            c = II(c, d, a, b, M_offset_6,  15, T[58]);
            b = II(b, c, d, a, M_offset_13, 21, T[59]);
            a = II(a, b, c, d, M_offset_4,  6,  T[60]);
            d = II(d, a, b, c, M_offset_11, 10, T[61]);
            c = II(c, d, a, b, M_offset_2,  15, T[62]);
            b = II(b, c, d, a, M_offset_9,  21, T[63]);

            // Intermediate hash value
            H[0] = (H[0] + a) | 0;
            H[1] = (H[1] + b) | 0;
            H[2] = (H[2] + c) | 0;
            H[3] = (H[3] + d) | 0;
        },

        _doFinalize: function () {
            // Shortcuts
            var data = this._data;
            var dataWords = data.words;

            var nBitsTotal = this._nDataBytes * 8;
            var nBitsLeft = data.sigBytes * 8;

            // Add padding
            dataWords[nBitsLeft >>> 5] |= 0x80 << (24 - nBitsLeft % 32);

            var nBitsTotalH = Math.floor(nBitsTotal / 0x100000000);
            var nBitsTotalL = nBitsTotal;
            dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 15] = (
                (((nBitsTotalH << 8)  | (nBitsTotalH >>> 24)) & 0x00ff00ff) |
                (((nBitsTotalH << 24) | (nBitsTotalH >>> 8))  & 0xff00ff00)
            );
            dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 14] = (
                (((nBitsTotalL << 8)  | (nBitsTotalL >>> 24)) & 0x00ff00ff) |
                (((nBitsTotalL << 24) | (nBitsTotalL >>> 8))  & 0xff00ff00)
            );

            data.sigBytes = (dataWords.length + 1) * 4;

            // Hash final blocks
            this._process();

            // Shortcuts
            var hash = this._hash;
            var H = hash.words;

            // Swap endian
            for (var i = 0; i < 4; i++) {
                // Shortcut
                var H_i = H[i];

                H[i] = (((H_i << 8)  | (H_i >>> 24)) & 0x00ff00ff) |
                       (((H_i << 24) | (H_i >>> 8))  & 0xff00ff00);
            }

            // Return final computed hash
            return hash;
        },

        clone: function () {
            var clone = Hasher.clone.call(this);
            clone._hash = this._hash.clone();

            return clone;
        }
    });

    function FF(a, b, c, d, x, s, t) {
        var n = a + ((b & c) | (~b & d)) + x + t;
        return ((n << s) | (n >>> (32 - s))) + b;
    }

    function GG(a, b, c, d, x, s, t) {
        var n = a + ((b & d) | (c & ~d)) + x + t;
        return ((n << s) | (n >>> (32 - s))) + b;
    }

    function HH(a, b, c, d, x, s, t) {
        var n = a + (b ^ c ^ d) + x + t;
        return ((n << s) | (n >>> (32 - s))) + b;
    }

    function II(a, b, c, d, x, s, t) {
        var n = a + (c ^ (b | ~d)) + x + t;
        return ((n << s) | (n >>> (32 - s))) + b;
    }

    /**
     * Shortcut function to the hasher's object interface.
     *
     * @param {WordArray|string} message The message to hash.
     *
     * @return {WordArray} The hash.
     *
     * @static
     *
     * @example
     *
     *     var hash = CryptoJS.MD5('message');
     *     var hash = CryptoJS.MD5(wordArray);
     */
    C.MD5 = Hasher._createHelper(MD5);

    /**
     * Shortcut function to the HMAC's object interface.
     *
     * @param {WordArray|string} message The message to hash.
     * @param {WordArray|string} key The secret key.
     *
     * @return {WordArray} The HMAC.
     *
     * @static
     *
     * @example
     *
     *     var hmac = CryptoJS.HmacMD5(message, key);
     */
    C.HmacMD5 = Hasher._createHmacHelper(MD5);
}(Math));
;
/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
(function (Math) {
    // Shortcuts
    var C = CryptoJS;
    var C_lib = C.lib;
    var WordArray = C_lib.WordArray;
    var Hasher = C_lib.Hasher;
    var C_algo = C.algo;

    // Initialization and round constants tables
    var H = [];
    var K = [];

    // Compute constants
    (function () {
        function isPrime(n) {
            var sqrtN = Math.sqrt(n);
            for (var factor = 2; factor <= sqrtN; factor++) {
                if (!(n % factor)) {
                    return false;
                }
            }

            return true;
        }

        function getFractionalBits(n) {
            return ((n - (n | 0)) * 0x100000000) | 0;
        }

        var n = 2;
        var nPrime = 0;
        while (nPrime < 64) {
            if (isPrime(n)) {
                if (nPrime < 8) {
                    H[nPrime] = getFractionalBits(Math.pow(n, 1 / 2));
                }
                K[nPrime] = getFractionalBits(Math.pow(n, 1 / 3));

                nPrime++;
            }

            n++;
        }
    }());

    // Reusable object
    var W = [];

    /**
     * SHA-256 hash algorithm.
     */
    var SHA256 = C_algo.SHA256 = Hasher.extend({
        _doReset: function () {
            this._hash = new WordArray.init(H.slice(0));
        },

        _doProcessBlock: function (M, offset) {
            // Shortcut
            var H = this._hash.words;

            // Working variables
            var a = H[0];
            var b = H[1];
            var c = H[2];
            var d = H[3];
            var e = H[4];
            var f = H[5];
            var g = H[6];
            var h = H[7];

            // Computation
            for (var i = 0; i < 64; i++) {
                if (i < 16) {
                    W[i] = M[offset + i] | 0;
                } else {
                    var gamma0x = W[i - 15];
                    var gamma0  = ((gamma0x << 25) | (gamma0x >>> 7))  ^
                                  ((gamma0x << 14) | (gamma0x >>> 18)) ^
                                   (gamma0x >>> 3);

                    var gamma1x = W[i - 2];
                    var gamma1  = ((gamma1x << 15) | (gamma1x >>> 17)) ^
                                  ((gamma1x << 13) | (gamma1x >>> 19)) ^
                                   (gamma1x >>> 10);

                    W[i] = gamma0 + W[i - 7] + gamma1 + W[i - 16];
                }

                var ch  = (e & f) ^ (~e & g);
                var maj = (a & b) ^ (a & c) ^ (b & c);

                var sigma0 = ((a << 30) | (a >>> 2)) ^ ((a << 19) | (a >>> 13)) ^ ((a << 10) | (a >>> 22));
                var sigma1 = ((e << 26) | (e >>> 6)) ^ ((e << 21) | (e >>> 11)) ^ ((e << 7)  | (e >>> 25));

                var t1 = h + sigma1 + ch + K[i] + W[i];
                var t2 = sigma0 + maj;

                h = g;
                g = f;
                f = e;
                e = (d + t1) | 0;
                d = c;
                c = b;
                b = a;
                a = (t1 + t2) | 0;
            }

            // Intermediate hash value
            H[0] = (H[0] + a) | 0;
            H[1] = (H[1] + b) | 0;
            H[2] = (H[2] + c) | 0;
            H[3] = (H[3] + d) | 0;
            H[4] = (H[4] + e) | 0;
            H[5] = (H[5] + f) | 0;
            H[6] = (H[6] + g) | 0;
            H[7] = (H[7] + h) | 0;
        },

        _doFinalize: function () {
            // Shortcuts
            var data = this._data;
            var dataWords = data.words;

            var nBitsTotal = this._nDataBytes * 8;
            var nBitsLeft = data.sigBytes * 8;

            // Add padding
            dataWords[nBitsLeft >>> 5] |= 0x80 << (24 - nBitsLeft % 32);
            dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 14] = Math.floor(nBitsTotal / 0x100000000);
            dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 15] = nBitsTotal;
            data.sigBytes = dataWords.length * 4;

            // Hash final blocks
            this._process();

            // Return final computed hash
            return this._hash;
        },

        clone: function () {
            var clone = Hasher.clone.call(this);
            clone._hash = this._hash.clone();

            return clone;
        }
    });

    /**
     * Shortcut function to the hasher's object interface.
     *
     * @param {WordArray|string} message The message to hash.
     *
     * @return {WordArray} The hash.
     *
     * @static
     *
     * @example
     *
     *     var hash = CryptoJS.SHA256('message');
     *     var hash = CryptoJS.SHA256(wordArray);
     */
    C.SHA256 = Hasher._createHelper(SHA256);

    /**
     * Shortcut function to the HMAC's object interface.
     *
     * @param {WordArray|string} message The message to hash.
     * @param {WordArray|string} key The secret key.
     *
     * @return {WordArray} The HMAC.
     *
     * @static
     *
     * @example
     *
     *     var hmac = CryptoJS.HmacSHA256(message, key);
     */
    C.HmacSHA256 = Hasher._createHmacHelper(SHA256);
}(Math));
;
/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
(function () {
    // Shortcuts
    var C = CryptoJS;
    var C_lib = C.lib;
    var Base = C_lib.Base;
    var C_enc = C.enc;
    var Utf8 = C_enc.Utf8;
    var C_algo = C.algo;

    /**
     * HMAC algorithm.
     */
    var HMAC = C_algo.HMAC = Base.extend({
        /**
         * Initializes a newly created HMAC.
         *
         * @param {Hasher} hasher The hash algorithm to use.
         * @param {WordArray|string} key The secret key.
         *
         * @example
         *
         *     var hmacHasher = CryptoJS.algo.HMAC.create(CryptoJS.algo.SHA256, key);
         */
        init: function (hasher, key) {
            // Init hasher
            hasher = this._hasher = new hasher.init();

            // Convert string to WordArray, else assume WordArray already
            if (typeof key == 'string') {
                key = Utf8.parse(key);
            }

            // Shortcuts
            var hasherBlockSize = hasher.blockSize;
            var hasherBlockSizeBytes = hasherBlockSize * 4;

            // Allow arbitrary length keys
            if (key.sigBytes > hasherBlockSizeBytes) {
                key = hasher.finalize(key);
            }

            // Clamp excess bits
            key.clamp();

            // Clone key for inner and outer pads
            var oKey = this._oKey = key.clone();
            var iKey = this._iKey = key.clone();

            // Shortcuts
            var oKeyWords = oKey.words;
            var iKeyWords = iKey.words;

            // XOR keys with pad constants
            for (var i = 0; i < hasherBlockSize; i++) {
                oKeyWords[i] ^= 0x5c5c5c5c;
                iKeyWords[i] ^= 0x36363636;
            }
            oKey.sigBytes = iKey.sigBytes = hasherBlockSizeBytes;

            // Set initial values
            this.reset();
        },

        /**
         * Resets this HMAC to its initial state.
         *
         * @example
         *
         *     hmacHasher.reset();
         */
        reset: function () {
            // Shortcut
            var hasher = this._hasher;

            // Reset
            hasher.reset();
            hasher.update(this._iKey);
        },

        /**
         * Updates this HMAC with a message.
         *
         * @param {WordArray|string} messageUpdate The message to append.
         *
         * @return {HMAC} This HMAC instance.
         *
         * @example
         *
         *     hmacHasher.update('message');
         *     hmacHasher.update(wordArray);
         */
        update: function (messageUpdate) {
            this._hasher.update(messageUpdate);

            // Chainable
            return this;
        },

        /**
         * Finalizes the HMAC computation.
         * Note that the finalize operation is effectively a destructive, read-once operation.
         *
         * @param {WordArray|string} messageUpdate (Optional) A final message update.
         *
         * @return {WordArray} The HMAC.
         *
         * @example
         *
         *     var hmac = hmacHasher.finalize();
         *     var hmac = hmacHasher.finalize('message');
         *     var hmac = hmacHasher.finalize(wordArray);
         */
        finalize: function (messageUpdate) {
            // Shortcut
            var hasher = this._hasher;

            // Compute HMAC
            var innerHash = hasher.finalize(messageUpdate);
            hasher.reset();
            var hmac = hasher.finalize(this._oKey.clone().concat(innerHash));

            return hmac;
        }
    });
}());
;
"use strict";
/* 
 * Original script by Josh Fraser (http://www.onlineaspect.com)
 * Continued and maintained by Jon Nylander at https://bitbucket.org/pellepim/jstimezonedetect
 *
 * Provided under the Do Whatever You Want With This Code License.
 */

/**
 * Namespace to hold all the code for timezone detection.
 */
var jstz = function () {
  var HEMISPHERE_SOUTH = 's',
		retval = {
			timezone_name : '',
			uses_dst : '',
			utc_offset : 0,
			utc_name : '',
			hemisphere : ''
		};
	/** 
	 * Gets the offset in minutes from UTC for a certain date.
	 * @param {Date} date
	 * @returns {Number}
	 */
	function get_date_offset(date) {
		var offset = -date.getTimezoneOffset();
		return (offset !== null ? offset : 0);
	};

	function get_january_offset() {
		return get_date_offset(new Date(2010, 0, 1, 0, 0, 0, 0));
	};

	function get_june_offset() {
		return get_date_offset(new Date(2010, 5, 1, 0, 0, 0, 0));
	};

	/**
	 * Checks whether a given date is in daylight savings time.
	 * If the date supplied is after june, we assume that we're checking
	 * for southern hemisphere DST.
	 * @param {Date} date
	 * @returns {Boolean}
	 */
	function date_is_dst(date) {
		var base_offset = ((date.getMonth() > 5 ? get_june_offset() : get_january_offset())),
			date_offset = get_date_offset(date); 
		return (base_offset - date_offset) !== 0;
	};

	function set_utc_name(){
		retval.utc_name = '';
		var hour, min, sign;
		min = parseInt(retval.utc_offset % 60);
		if( min != 0 ) return;
		hour = parseInt(retval.utc_offset / 60);
		if( retval.dst ) hour += 1;
		sign = retval.utc_offset<0 ? '+' : '-';
		retval.utc_name = 'Etc/GMT' + sign + Math.abs(hour);
	}
	/**
	 * This function does some basic calculations to create information about 
	 * the user's timezone.
	 * 
	 * Returns a key that can be used to do lookups in jstz.olson.timezones.
	 * 
	 * @returns {String}  
	 */
	function lookup_olson_table() {
		var tmp, key;
		key = '' + retval.utc_offset;
		if( jstz.olson.timezones[key] ) tmp = jstz.olson.timezones[key];
		key += retval.uses_dst ? ',1' : ',0';
		if( jstz.olson.timezones[key] ) tmp = jstz.olson.timezones[key];
		//really nasty hack for "Mid-Atantic" windows timezone
		if(key == "-120,1"){
			var actual_offset = get_date_offset(new Date()),
				january_offset = get_january_offset();
			if(actual_offset != january_offset){
				retval.timezone_name = jstz.olson.timezones['-60,0'];
				retval.hemisphere = 'south';
			}
		}
		key += retval.hemisphere == 'south'? 's' : '';
		if( jstz.olson.timezones[key] ) tmp = jstz.olson.timezones[key];
		return tmp;
	};

	/**
	 * Checks if a timezone has possible ambiguities. I.e timezones that are similar.
	 * 
	 * If the preliminary scan determines that we're in America/Denver. We double check
	 * here that we're really there and not in America/Mazatlan.
	 * 
	 * This is done by checking known dates for when daylight savings start for different
	 * timezones.
	 */
	function ambiguity_check() {
		var ambiguity_list = jstz.olson.ambiguity_list[retval.timezone_name],
			length = ambiguity_list.length,
			tz = ambiguity_list[0],
			i;
		for (i = 0; i < length; i++) {
			tz = ambiguity_list[i];
			if (date_is_dst(jstz.olson.dst_start_dates[tz])) {
				retval.timezone_name = tz;
				return;
			} 
		}
	};

	/**
	 * Main function
	 */
	function determine() {
		var january_offset = get_january_offset(), 
			june_offset = get_june_offset(),
			diff = january_offset - june_offset;
		if (diff < 0) retval.utc_offset = january_offset;
		if (diff > 0) retval.utc_offset = june_offset;
		retval.uses_dst = diff == 0 ? false : true;
		retval.utc_offset = january_offset;
		var tmp = lookup_olson_table();
		retval.timezone_name = tmp[0];
		if( tmp[1]==='s' ) retval.hemisphere = 'south';
		if( tmp[1]==='n' ) retval.hemisphere = 'north';
		//handle ambiguous time zones
		if (jstz.olson.is_ambiguous(retval.timezone_name)) {
			ambiguity_check();
		}
		set_utc_name();
		return retval;
	};

	return determine();
};

jstz.olson = {
	/**
	 * The keys in this dictionary are comma separated as such:
	 * 
	 * First the offset compared to UTC time in minutes.
	 * Then a DST flag which is 0 if DST is disabled or 1 if is enabled
	 * Thirdly an optional 's' signifies that the timezone is in the southern hemisphere
	 */
	timezones : {
		'-720'     : ['Etc/GMT-12',''],
		'-660,0'   : ['Pacific/Pago_Pago','n'],
		'-600,1'   : ['America/Adak','n'],
		'-660,1,s' : ['Pacific/Apia','s'],
		'-600,0'   : ['Pacific/Honolulu','n'],
		'-570'     : ['Pacific/Marquesas','n'],
		'-540,0'   : ['Pacific/Gambier',''],
		'-540,1'   : ['America/Anchorage','n'],
		'-480,1'   : ['America/Los_Angeles','n'],
		'-480,0'   : ['Pacific/Pitcairn','n'],
		'-420,0'   : ['America/Phoenix','n'],
		'-420,1'   : ['America/Denver','n'],
		'-360,0'   : ['America/Guatemala','n'],
		'-360,1'   : ['America/Chicago','n'],
		'-360,1,s' : ['Pacific/Easter','s'],
		'-300,0'   : ['America/Bogota','n'],
		'-300,1'   : ['America/New_York','n'],
		'-270'     : ['America/Caracas','n'],
		'-240,1'   : ['America/Halifax','n'],
		'-240,0'   : ['America/Santo_Domingo',''],
		'-240,1,s' : ['America/Asuncion','s'],
		'-210'     : ['America/St_Johns','n'],
		'-180,1'   : ['America/Godthab','n'],
		'-180,0'   : ['America/Argentina/Buenos_Aires','s'],
		'-180,1,s' : ['America/Montevideo','s'],
		'-120,0'   : ['America/Noronha','s'],
		'-120,1'   : ['Atlantic/South_Georgia','s'],
		'-60,1'    : ['Atlantic/Azores',''],
		'-60,0'    : ['Atlantic/Cape_Verde','s'],
		'0,0'      : ['Etc/UTC',''],
		'0,1'      : ['Europe/London','n'],
		'60,0'     : ['Africa/Lagos','n'],
		'60,1'     : ['Europe/Berlin','n'],
		'60,1,s'   : ['Africa/Windhoek','s'],
		'120,1'    : ['Asia/Beirut','n'],
		'120,0'    : ['Africa/Johannesburg','n'],
		'180,1'    : ['Europe/Moscow','n'],
		'180,0'    : ['Asia/Baghdad','s'],
		'210,1'    : ['Asia/Tehran','n'],
		'240,0'    : ['Asia/Dubai','n'],
		'240,1'    : ['Asia/Yerevan','n'],
		'240,1,s'  : ['Etc/UTC+4','s'],
		'270'      : ['Asia/Kabul','n'],
		'300,1'    : ['Asia/Yekaterinburg','n'],
		'300,0'    : ['Asia/Karachi','n'],
		'330'      : ['Asia/Kolkata','n'],
		'345'      : ['Asia/Kathmandu','n'],
		'360,0'    : ['Asia/Dhaka','n'],
		'360,1'    : ['Asia/Omsk','n'],
		'390,0'    : ['Asia/Rangoon','n'],
		'420,1'    : ['Asia/Krasnoyarsk','n'],
		'420,0'    : ['Asia/Jakarta','n'],
		'480,0'    : ['Asia/Shanghai','n'],
		'480,1'    : ['Asia/Irkutsk','n'],
		'480,1,s'  : ['Australia/Perth','s'],
		'525,0'    : ['Australia/Eucla','n'],
		'525,1'    : ['Australia/Eucla','s'],
		'540,1'    : ['Asia/Yakutsk','n'],
		'540,0'    : ['Asia/Tokyo','n'],
		'570,0'    : ['Australia/Darwin','n'],
		'570,1'    : ['Australia/Adelaide','s'],
		'600,0'    : ['Australia/Brisbane','n'],
		'600,1'    : ['Asia/Vladivostok','n'],
		'600,1,s'  : ['Australia/Sydney','s'],
		'630'      : ['Australia/Lord_Howe','s'],
		'660,1'    : ['Asia/Kamchatka','n'],
		'660,0'    : ['Pacific/Noumea','n'],
		'690'      : ['Pacific/Norfolk','n'],
		'720,1'    : ['Etc/GMT+12','n'],
		'720,1,s'  : ['Pacific/Auckland','s'],
		'720,0'    : ['Pacific/Tarawa','n'],
		'765'      : ['Pacific/Chatham','s'],
		'780,0'    : ['Pacific/Tongatapu','n'],
		'780,1,s'  : ['Pacific/Pago_Pago','s'],
		'840,0'    : ['Pacific/Kiritimati','n']
	},
	/**
	 * Checks if it is possible that the timezone is ambiguous.
	 */
	is_ambiguous : function (timezone_name) {
		return typeof (this.ambiguity_list[timezone_name]) !== 'undefined';
	},
	/**
	 * The keys in this object are timezones that we know may be ambiguous after
	 * a preliminary scan.
	 * 
	 * The array of timezones to compare must be in the order that daylight savings
	 * starts for the regions.
	 */
	ambiguity_list : {
		'America/Denver' : ['America/Denver', 'America/Mazatlan'],
		'America/Chicago' : ['America/Chicago', 'America/Mexico_City'],
		'America/Asuncion' : ['Atlantic/Stanley', 'America/Asuncion', 'America/Santiago', 'America/Campo_Grande'],
		'America/Montevideo' : ['America/Montevideo', 'America/Sao_Paulo'],
		'Asia/Beirut' : ['Asia/Gaza', 'Asia/Beirut', 'Europe/Minsk', 'Europe/Helsinki', 'Europe/Istanbul', 'Asia/Damascus', 'Asia/Jerusalem', 'Africa/Cairo'],
		'Asia/Yerevan' : ['Asia/Yerevan', 'Asia/Baku'],
		'Pacific/Auckland' : ['Pacific/Auckland', 'Pacific/Fiji'],
		'America/Los_Angeles' : ['America/Los_Angeles', 'America/Santa_Isabel'],
		'America/Halifax' : ['America/Goose_Bay', 'America/Halifax'],
		'America/Godthab' : ['America/Miquelon', 'America/Godthab']
	},
	/**
	 * Contains information on when DST starts for different timezones.
	 * Each value is a date denoting when daylight savings starts for that timezone.
	 */
	dst_start_dates : {
		'America/Denver' : new Date(2011, 2, 13, 3, 0, 0, 0),
		'America/Mazatlan' : new Date(2011, 3, 3, 3, 0, 0, 0),
		'America/Chicago' : new Date(2011, 2, 13, 3, 0, 0, 0),
		'America/Mexico_City' : new Date(2011, 3, 3, 3, 0, 0, 0),
		'Atlantic/Stanley' : new Date(2011, 8, 4, 7, 0, 0, 0),
		'America/Asuncion' : new Date(2011, 9, 2, 3, 0, 0, 0),
		'America/Santiago' : new Date(2011, 9, 9, 3, 0, 0, 0),
		'America/Campo_Grande' : new Date(2011, 9, 16, 5, 0, 0, 0),
		'America/Montevideo' : new Date(2011, 9, 2, 3, 0, 0, 0),
		'America/Sao_Paulo' : new Date(2011, 9, 16, 5, 0, 0, 0),
		'America/Los_Angeles' : new Date(2011, 2, 13, 8, 0, 0, 0),
		'America/Santa_Isabel' : new Date(2011, 3, 5, 8, 0, 0, 0),
		'Asia/Gaza' : new Date(2011, 2, 26, 23, 0, 0, 0),
		'Asia/Beirut' : new Date(2011, 2, 27, 1, 0, 0, 0),
		'Europe/Minsk' : new Date(2011, 2, 27, 3, 0, 0, 0),
		'Europe/Helsinki' : new Date(2011, 2, 27, 4, 0, 0, 0),
		'Europe/Istanbul' : new Date(2011, 2, 28, 5, 0, 0, 0),
		'Asia/Damascus' : new Date(2011, 3, 1, 2, 0, 0, 0),
		'Asia/Jerusalem' : new Date(2011, 3, 1, 6, 0, 0, 0),
		'Africa/Cairo' : new Date(2010, 3, 30, 4, 0, 0, 0),
		'Asia/Yerevan' : new Date(2011, 2, 27, 4, 0, 0, 0),
		'Asia/Baku'    : new Date(2011, 2, 27, 8, 0, 0, 0),
		'Pacific/Auckland' : new Date(2011, 8, 26, 7, 0, 0, 0),
		'Pacific/Fiji' : new Date(2010, 11, 29, 23, 0, 0, 0),
		'America/Halifax' : new Date(2011, 2, 13, 6, 0, 0, 0),
		'America/Goose_Bay' : new Date(2011, 2, 13, 2, 1, 0, 0),
		'America/Miquelon' : new Date(2011, 2, 13, 5, 0, 0, 0),
		'America/Godthab' : new Date(2011, 2, 27, 1, 0, 0, 0)
	}
};
;
let $ = window.jQuery.noConflict(true);
dependencyScope.jQuery = $;
;
/*
 * We override the window parameter and make sure it'll be passed
 */
;(function(window) {
;
/*
 * brein-util-common
 * v1.0.0-snapshot
 * 2023-09-18
 **/
!function (scope) {
    var misc = {
        version: '1.0.0-snapshot'
    };

    var hasOwnProperty = Object.prototype.hasOwnProperty;

    /**
     * Method to check the status of skipRequire.
     *
     * @param skipRequire {boolean} if not set, the default (true) will be returned
     * @returns {boolean} the result stating if the "require" initialization should be skipped
     */
    misc.skipRequire = function (skipRequire) {
        return typeof scope === 'object' && scope.skipRequire === true;
    };

    /**
     * Method used to export an object with a specific name. The method
     * checks for different types of possibilities to export an object, i.e.
     * first AMD, second module.exports, and last but not least binding it
     * to the scope.
     *
     * @param scope {object} the scope to bind the object to if no other possibility was found
     * @param name {string} the name of the object within the scope
     * @param obj {object} the object to be bound
     * @param skipRequire {boolean} default false, set to true to skip require checks
     */
    misc.export = function (scope, name, obj, skipRequire) {

        if (this.skipRequire(skipRequire)) {
            scope[name] = obj;
        } else if (typeof define === 'function' && define.amd) {
            scope[name] = obj;

            //noinspection JSUnresolvedFunction
            define('breinify/' + name, [], obj);
        } else if (typeof module === 'object' && module.exports) {
            module.exports = obj;
        } else {
            scope[name] = obj;
        }
    };

    /**
     * Check if the specified instance (name) is available in the specified (scope).
     *
     * @param scope {object} the scope to check for the instance in
     * @param name {string} the instance to check for
     * @param skipRequire {boolean} default false, set to true to skip require checks
     * @returns {boolean} if the check was successful
     */
    misc.check = function (scope, name, skipRequire) {
        var obj = null;

        if (this.skipRequire(skipRequire)) {
            obj = scope[name];
        } else if (typeof require === 'function' && typeof define === 'function' && define.amd) {
            obj = require(name);
        } else if (typeof require === 'function' && module.exports) {
            obj = require(name);
        } else {
            obj = scope[name];
        }

        return typeof obj !== 'undefined' && obj !== null;
    };

    /**
     * Method to validate if the specified dependencies (instances) are available within the scope.
     *
     * @param scope {object} the scope to check the dependencies in
     * @param names {Array<string>} the names to check in the scope
     * @returns {boolean} if the check was successful
     */
    misc.checkMultiple = function (scope, names) {

        for (var i = 0; i < names.length; i++) {
            if (!misc.check(scope, names[i])) {
                return false;
            }
        }

        return true;
    };

    misc.isInteger = function (str) {
        if (typeof str === 'number') {
            str = '' + str;
        }

        var n = ~~Number(str);
        return String(n) === str ? n : false;
    };

    misc.isPositiveInteger = function (str, includeZero) {
        includeZero = typeof includeZero === 'boolean' ? includeZero : false;

        var n = misc.isInteger(str);
        if (n === false) {
            return false;
        } else {
            return n > 0 ? n : (includeZero && n === 0 ? 0 : false);
        }
    };

    misc.endsWith = function (str, suffix) {
        if (str === null || suffix === null) {
            return false;
        } else if (typeof str !== 'string') {
            throw new Error('The value to be validated must be a string.');
        }

        return str.indexOf(suffix, str.length - suffix.length) !== -1;
    };

    misc.inherits = function (SubType, SuperType) {
        var SubTypeProto = Object.create(SuperType.prototype);

        for (var propName in SubType.prototype) {
            if (hasOwnProperty.call(SubType.prototype, propName)) {
                SubTypeProto[propName] = SubType.prototype[propName];
            }
        }

        SubType.prototype = SubTypeProto;
        SubType.prototype.constructor = SubType;
    };

    misc.is = function (value, def) {
        var typeOf = typeof value;

        if (typeOf === 'boolean') {
            return value;
        } else if (typeOf === 'string') {
            value = value.trim().toLowerCase();

            if (value === 'true' || value === 'yes' || value === 'y') {
                return true;
            } else if (value === 'false' || value === 'no' || value === 'n') {
                return false;
            }
        }

        return typeof def === 'boolean' ? def : false;
    };

    misc.str = function (value, def, allowEmpty) {
        var typeOf = typeof value;
        allowEmpty = typeof allowEmpty === 'boolean' ? allowEmpty : false;

        if (typeOf === 'undefined' || value === null) {
            return def;
        } else if (typeof value === 'string') {

            if (allowEmpty) {
                return value;
            } else {
                return value.trim() === '' ? def : value;
            }
        } else {
            return '' + value;
        }
    };

    // export itself
    misc.export(scope, 'misc', misc);
}(window);;
!function (scope) {

    //noinspection JSUnresolvedVariable
    var misc = scope.misc;

    /**
     * Constructor of the IntervalTask.
     *
     * Notes:
     *  - the <i>runOnStart</i> is ignored if the <i>firstDelay</i> is set to <i>0</i>
     *
     * @param {int} interval the interval to run the task in milliseconds
     * @param {function} task the task to be performed
     * @param {int} [firstDelay=interval]   the first delay in milliseconds, i.e., the time to wait until the first execution
     * @param {boolean} [runOnStart=false] true if the task should be executed once, when the start method is executed; otherwise false (default)
     * @constructor
     */
    var IntervalTask = function (interval, task, firstDelay, runOnStart) {

        if (typeof task !== 'function') {
            throw new Error('The specified task must be a function.');
        } else if (typeof interval !== 'number') {
            throw new Error('The interval must be a number.');
        }

        this.version = '1.0.0-snapshot';
        this.interval = parseInt(interval);
        this.firstDelay = typeof firstDelay === 'number' ? parseInt(firstDelay) : this.interval;
        this.runOnStart = typeof runOnStart === 'boolean' ? runOnStart && this.firstDelay != 0 : false;
        this.task = task;
        this.handler = null;

        if (this.interval <= 0) {
            throw new Error('The interval must be a positive integer');
        } else if (this.firstDelay < 0) {
            throw new Error('The first delay must be a positive integer or 0');
        }
    };

    /**
     * Method used to calculate a first delay, so that the first task starts with the next minute.
     *
     * @param {int} [delay=0] the delay in milliseconds to be added after the next minute
     * @returns {int} the resulting first delay to be used when creating the task
     */
    IntervalTask.startOnNextMinute = function (delay) {
        delay = typeof delay === 'undefined' || delay === null ? 0 : parseInt(delay);
        return (60 - new Date().getSeconds()) * 1000 + delay;
    };

    IntervalTask.prototype = {
        constructor: IntervalTask,

        start: function () {
            if (this.handler !== null) {
                throw new Error('Task is already running.');
            }

            var instance = this;
            var doInterval = function () {
                instance.handler = setInterval(function () {
                    instance.task();
                }, instance.interval);
            };

            if (this.firstDelay === this.interval) {
                doInterval();
            } else if (this.firstDelay === 0) {
                instance.task();
                doInterval();
            } else {
                this.handler = setTimeout(function () {
                    instance.task();
                    doInterval();
                }, this.firstDelay);
            }

            // check if we should start it on start directly
            if (this.runOnStart) {
                instance.task();
            }
        },

        stop: function () {
            if (this.handler === null) {
                return;
            }

            clearTimeout(this.handler);
            clearInterval(this.handler);
            this.handler = null;
        }
    };

    misc.export(scope, 'IntervalTask', IntervalTask);
}(window);;
!function (scope) {
    var resizeListenerDataName = 'resize-listener';

    //noinspection JSUnresolvedVariable
    var misc = scope.misc;

    //noinspection JSUnusedGlobalSymbols
    var layouts = {

        vertical: function ($, $el) {
            var height = $el.height();
            var totalWidth = $el.width();

            // css the parent
            $el.css('position', 'relative');

            // layout each child
            var layoutedEls = [];
            var takenWidth = 0;
            var takenPercentage = 0;
            $el.children().each(function () {
                var $child = $(this);

                var width = $child.attr('data-width');
                width = typeof width === 'string' ? width.trim() : '';
                width = width === '' ? '0' : width;

                var isPercentage = false;
                if (misc.endsWith(width, '%')) {
                    width = width.slice(0, -1);
                    isPercentage = true;
                } else if (misc.endsWith(width, 'px')) {
                    width = width.slice(0, -2);
                } else if (width === '-1') {
                    width = $child.width();
                }

                // let's see if width matches
                if ((width = misc.isPositiveInteger(width)) === false) {
                    throw new Error('The specified width "' + $child.attr('data-width') + '" is invalid.');
                } else if (isPercentage) {
                    takenPercentage += width;
                    layoutedEls.push({
                        $el: $child,
                        relative: width,
                        width: 0
                    });
                } else {
                    takenWidth += width;
                    layoutedEls.push({
                        $el: $child,
                        relative: false,
                        width: width
                    });
                }
            });

            // the percentage once have to be calculated
            var availableWidth = totalWidth - takenWidth;
            if (availableWidth > 0 && takenPercentage > 0) {
                var offset = 0.0;

                $.each(layoutedEls, function (idx, layoutedEl) {
                    if (layoutedEl.relative !== false) {
                        var exactWidth = (layoutedEl.relative / 100) * availableWidth;
                        var width = Math.floor(exactWidth);

                        offset += exactWidth - width;
                        if (offset >= 1.0) {
                            width += 1;
                            offset -= 1;
                        }

                        layoutedEl.width = width;
                        layoutedEl.relative = false;
                    }
                });
            }

            // finally assign the values
            var currentPos = 0;
            $.each(layoutedEls, function (idx, layoutedEl) {
                var $layoutedEl = layoutedEl.$el;

                $layoutedEl.css({
                    'position': 'absolute',
                    'left': currentPos + 'px',
                    'top': '0'
                });

                var w = Math.max(0, layoutedEl.width - ($layoutedEl.outerWidth(true) - $layoutedEl.innerWidth()));
                var h = Math.max(0, height - ($layoutedEl.outerHeight(true) - $layoutedEl.innerHeight()));
                $layoutedEl.width(w);
                $layoutedEl.height(h);

                currentPos += layoutedEl.width;
            });
        }
    };

    // helper method to see if the data-resize is set
    var isResize = function ($el) {
        var resize = $el.attr('data-resize');
        return typeof resize === 'string' && resize.toLowerCase() === 'true';
    };

    var layouter = {
        version: '1.0.0-snapshot'
    };

    /**
     * Used to layout the children of the specified $el.
     *
     * @param {function} $ the jQuery implementation
     * @param {object} $el the selected jQuery element, for which the children should be aligned
     */
    layouter.layout = function ($, $el) {
        if ($el.length !== 1) {
            throw new Error('The element must select exactly one element.');
        }

        // get the layouter to be used for the element
        var layoutName = $el.attr('data-layout');
        if (typeof layoutName !== 'string') {
            return;
        }

        // get the layout to be used
        var layout = layouts[layoutName.toLowerCase()];
        if (typeof layout === 'undefined') {
            throw new Error('Invalid layout "' + layoutName + '" specified.');
        }

        // check if resizing is defined for this element and if a resizer is known
        if (isResize($el)) {
            layouter.bindToResizer($, $el, function () {
                layout($, $el);
            });

            // check the children for resizing
            $el.children().each(function () {
                layouter.layout($, $(this));
            });
        } else {

            // layout the area
            layout($, $el);
        }
    };

    layouter.layoutAll = function ($, selector) {
        $(selector).each(function () {
            layouter.layout($, $(this));
        });
    };


    layouter.bindToResizer = function ($, $el, callback) {
        if (typeof callback !== 'function') {
            throw new Error('The callback must be a function.');
        }

        var $resizeListener = layouter.resolveResizer($, $el);

        // unbind any current resize event with the specified name
        layouter.unbindToResizer($, $resizeListener, 'resize');

        var resizer = function () {
            callback();
            $el.triggerHandler('resize');
        };

        $resizeListener.on('resize', resizer);
        $.data($el.get(0), resizeListenerDataName, resizer);

        resizer();
    };

    layouter.unbindToResizer = function ($, $el, $resizeListener) {
        if (typeof $resizeListener !== 'undefined' && $resizeListener !== null &&
            $resizeListener instanceof $ && $resizeListener.length === 1) {

            var el = $el.get(0);
            var currentResizer = $.data(el, resizeListenerDataName);
            if (typeof currentResizer !== 'undefined' && currentResizer !== null) {
                $resizeListener.removeData(el, resizeListenerDataName);
                $resizeListener.off('resize', currentResizer);
            }
        }
    };

    layouter.resolveResizer = function ($, $el) {
        var $resizer = $el.parent().closest('[data-resize=true]');
        return $resizer.length === 1 ? $resizer : $(window);
    };

    //noinspection JSUnresolvedVariable
    misc.export(scope, 'layouter', layouter);
}(window);;
!function (scope) {

    //noinspection JSUnresolvedVariable
    var misc = scope.misc;

    var Observable = function () {
        this.observers = {};
    };

    Observable.prototype = {
        constructor: Observable,

        on: function (event, observer) {
            var observers = this.observers[event];

            if (!Array.isArray(observers)) {
                observers = [];
                this.observers[event] = observers;
            } else if (typeof observer !== 'function') {
                return false;
            }

            observers.push(observer);
            return true;
        },

        off: function (event, removeObserver) {
            var observers = this.observers[event];

            if (Array.isArray(observers)) {
                var length = observers.length;

                for (var i = 0; i < length; i++) {
                    var observer = observers[i];
                    if (observer === removeObserver) {
                        observers.splice(i, 1);
                        return true;
                    }
                }
            }

            return false;
        },

        size: function (event) {
            var observers = this.observers[event];

            if (Array.isArray(observers)) {
                return observers.length;
            } else {
                return 0;
            }
        },

        notify: function (event) {
            var observers = this.observers[event];

            if (Array.isArray(observers)) {
                var length = observers.length;

                for (var i = 0; i < length; i++) {
                    var observer = observers[i];
                    observer();
                }
            }
        }
    };

    misc.export(scope, 'Observable', Observable);
}(window);;
}(dependencyScope));;
"use strict";

!function (scope, dependencyScope) {

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(window, 'AttributeCollection', true)) {
        return;
    }

    const AttributeCollection = function () {
        this._defaultValues = {};
        this._settings = {};
        this._attributes = {};
        this._groups = {};
    };

    AttributeCollection.prototype = {

        defaults: function () {
            return this._defaultValues;
        },

        default: function (attribute) {
            return this._defaultValues[attribute];
        },

        all: function () {
            return this._attributes;
        },

        /**
         * Adds a key to the attributes. The settings define some settings for the specified attribute, i.e.,
         * - name (optional string, default key, defines the name of the attributes, used to read from an object)
         * - validate (optional function, default none, function triggered to validate a value of the attribute)
         * - defaultValue (optional, default undefined, the value used if no value is defined)
         * - group (optional unique identifier, default undefined, specifies a group of attributes, which may have to be present if one is set
         * - optional (optional boolean, default true, specifies if the attribute has to have a value when in a group)
         *
         * @param {string} key the key used to access the attributes name from outside
         * @param {object} setting the settings of the attribute
         */
        add: function (key, setting) {
            let name;

            if ($.isPlainObject(setting)) {
                if (typeof setting.name === 'string') {
                    name = setting.name;
                } else {
                    name = key;
                }
            } else if (typeof setting === 'string') {
                name = setting;
                setting = {
                    name: setting
                }
            } else {
                name = key;
                setting = {
                    name: key
                }
            }

            this._attributes[key] = name;
            this._settings[name] = setting;
            this._defaultValues[name] = setting.defaultValue;

            if (typeof setting.group !== 'undefined' && setting.optional === false) {
                let group = this._groups[setting.group];
                if (!$.isArray(group)) {
                    group = [];
                    this._groups[setting.group] = group;
                }

                group.push(setting);
            }
        },

        is: function (attribute) {
            return this._settings.hasOwnProperty(attribute);
        },

        setting: function (attribute) {
            const setting = this._settings[attribute];

            if (setting === null || typeof setting === 'undefined') {
                return null;
            } else {
                return setting;
            }
        },

        group: function (attribute) {
            const group = this._groups[attribute];

            if (group === null || typeof group === 'undefined') {
                return null;
            } else {
                return group;
            }
        },

        validate: function (attribute, value) {
            const setting = this.setting(attribute);

            if (setting === null) {
                return false;
            } else if ($.isFunction(setting.validate)) {
                return setting.validate(value);
            } else {
                return true;
            }
        },

        validateProperties: function (obj) {
            const instance = this;
            const groups = {};

            $.each(obj, function (attribute, value) {

                // check if it's a valid value
                if (!instance.is(attribute)) {
                    throw new Error('The attribute "' + attribute + '" is not valid.');
                } else if (!instance.validate(attribute, value)) {
                    throw new Error('The value "' + value + '" is invalid for the property "' + attribute + '".');
                }

                const setting = instance.setting(attribute);
                const groupName = setting.group;

                if (typeof groupName !== 'undefined' && setting.optional === false) {
                    let group = groups[groupName];
                    if (!$.isArray(group)) {
                        group = [];
                        groups[groupName] = group;
                    }

                    group.push(setting.name);
                }
            });

            // check the groups, we validate if for each found group the needed values exists
            $.each(groups, function (groupName, attributeNames) {
                const group = instance.group(groupName);

                // get all the settings for the group (i.e., all the none-optional attributes)
                $.each(group, function (idx, groupSetting) {
                    if ($.inArray(groupSetting.name, attributeNames) === -1) {
                        throw new Error('The group "' + groupName + '" expects a valid value for the attribute "' + groupSetting.name + '".');
                    }
                });
            });

            return true;
        }
    };

    //noinspection JSUnresolvedFunction
    misc.export(dependencyScope, 'AttributeCollection', AttributeCollection, true);
}(window, dependencyScope);;
// noinspection JSUnusedGlobalSymbols,JSUnresolvedReference

/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
!function (scope, dependencyScope) {
    "use strict";

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(window, 'BreinifyUtil', true)) {
        return;
    }

    const _private = {
        storage: {
            handles: {},
            preferences: {},
            memoryEntries: new Map(),
            identifierStorage: null,

            memory: {
                get length() {
                    return _private.storage.memoryEntries.size;
                },

                key: function (index) {
                    const keys = Array.from(_private.storage.memoryEntries.keys());
                    return typeof keys[index] === 'string' ? keys[index] : null;
                },

                getItem: function (name) {
                    const entries = _private.storage.memoryEntries;
                    const key = String(name);
                    return entries.has(key) ? entries.get(key) : null;
                },

                setItem: function (name, value) {
                    _private.storage.memoryEntries.set(String(name), String(value));
                },

                removeItem: function (name) {
                    _private.storage.memoryEntries.delete(String(name));
                },

                clear: function () {
                    _private.storage.memoryEntries.clear();
                }
            },

            /**
             * Selects one available backend for an explicit preference order, without reading or writing entries.
             * Equal orders reuse the selection for this library instance; operation failures never select again.
             */
            select: function (type) {
                if (!Array.isArray(type)) {
                    if (type !== 'local' && type !== 'session' && type !== 'memory') {
                        throw new TypeError('Unknown storage type: ' + type);
                    }
                    return type;
                } else if (type.length === 0) {
                    throw new TypeError('Storage preferences must not be empty.');
                }

                for (let i = 0; i < type.length; i++) {
                    const candidate = type[i];
                    if (candidate !== 'local' && candidate !== 'session' && candidate !== 'memory') {
                        throw new TypeError('Unknown storage type: ' + candidate);
                    }
                }

                const key = type.join('|');
                if (Object.prototype.hasOwnProperty.call(this.preferences, key)) {
                    return this.preferences[key];
                }

                let unavailable;
                for (let i = 0; i < type.length; i++) {
                    const candidate = type[i];
                    try {
                        this.resolve(candidate);
                        this.preferences[key] = candidate;
                        return candidate;
                    } catch (error) {
                        unavailable = error;
                    }
                }
                throw unavailable;
            },

            resolve: function (type) {
                type = this.select(type);
                let store;
                if (type === 'local') {
                    store = window.localStorage;
                } else if (type === 'session') {
                    store = window.sessionStorage;
                } else if (type === 'memory') {
                    store = this.memory;
                } else {
                    throw new TypeError('Unknown storage type: ' + type);
                }

                if (store == null || typeof store.getItem !== 'function' ||
                    typeof store.setItem !== 'function' || typeof store.removeItem !== 'function' ||
                    typeof store.key !== 'function' || typeof store.length !== 'number') {
                    throw new Error('Storage is unavailable: ' + type);
                }
                return store;
            },

            getIdentifierStorage: function () {
                if (this.identifierStorage === null) {
                    const localAvailable = BreinifyUtil.storage.isAvailable('local');
                    const sessionAvailable = BreinifyUtil.storage.isAvailable('session');
                    this.identifierStorage = localAvailable && sessionAvailable
                        ? anonymousIdStorage.browserStorage : anonymousIdStorage.cookieStorage;
                }
                return this.identifierStorage;
            }
        },

        consent: {
            levels: Object.freeze({
                CONTENT: 'content',
                FUNCTIONAL: 'functional',
                ANALYTICS: 'analytics',
                PERSONALIZATION: 'personalization'
            }),
            features: Object.freeze({
                RECOMMENDATIONS: 'recommendations',
                MODIFY_CONTENT: 'modifyContent',
                TEMPORAL_DATA: 'temporalData',
                ACTIVITIES: 'activities',
                DELAYED_ACTIVITIES: 'delayedActivities',
                CONTENT_STORAGE: 'contentStorage',
                CONTINUITY_STORAGE: 'continuityStorage',
                PRESENTATION_STORAGE: 'presentationStorage',
                IDENTIFIER_STORAGE: 'identifierStorage',
                PROFILE_STORAGE: 'profileStorage',
                SPLIT_TEST_STORAGE: 'splitTestStorage',
                CONTENT_TOKENS: 'contentTokens',
                PREFERENCE_MANAGEMENT: 'preferenceManagement'
            }),
            // standalone defaults; generated scripts supply their complete backend-owned definitions
            definitions: {
                recommendations: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['content']}
                    ]
                },
                modifyContent: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                temporalData: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: null, profile: 'personalization'},
                    dependencies: [
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                activities: {
                    type: 'operation',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                delayedActivities: {
                    type: 'operation',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'continuityStorage', required: true, requires: []},
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                contentTokens: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                preferenceManagement: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                identifierStorage: {
                    type: 'storage',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: null},
                    dependencies: []
                },
                profileStorage: {
                    type: 'storage',
                    requires: 'personalization',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                splitTestStorage: {
                    type: 'storage',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                contentStorage: {
                    type: 'storage',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                continuityStorage: {
                    type: 'storage',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                presentationStorage: {
                    type: 'storage',
                    requires: 'functional',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                }
            },
            injectedDefinitions: null,
            getDefinitions: function () {
                return this.injectedDefinitions || this.definitions;
            },

            parseDefinitions: function (value) {
                if (typeof value === 'undefined') {
                    return null;
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent definitions must be a complete plain object.');
                }
                const consent = this;
                const known = Object.keys(this.definitions);
                if (Object.keys(value).length !== known.length || known.some(function (feature) {
                    return !Object.prototype.hasOwnProperty.call(value, feature);
                })) {
                    throw new RangeError('Consent definitions must contain every registered feature and storage purpose.');
                }
                const result = {};
                known.forEach(function (feature) {
                    const definition = value[feature];
                    if (!$.isPlainObject(definition) || Object.keys(definition).some(function (key) {
                        return ['type', 'requires', 'userData', 'dependencies'].indexOf(key) === -1;
                    }) || definition.type !== consent.definitions[feature].type ||
                        typeof definition.requires !== 'string' || !$.isPlainObject(definition.userData) ||
                        Object.keys(definition.userData).some(function (key) {
                            return key !== 'identifiers' && key !== 'profile';
                        }) || !Array.isArray(definition.dependencies)) {
                        throw new TypeError('Invalid consent definition: ' + feature);
                    }
                    consent.parseRequirement(definition.requires);
                    const userData = {};
                    ['identifiers', 'profile'].forEach(function (key) {
                        const level = definition.userData[key];
                        if (level != null) {
                            if (typeof level !== 'string') {
                                throw new TypeError('A consent data requirement must be a level or null.');
                            }
                            consent.parseRequirement(level);
                        }
                        userData[key] = level == null ? null : level;
                    });
                    const targets = [];
                    const dependencies = definition.dependencies.map(function (dependency) {
                        if (definition.type === 'storage' || !$.isPlainObject(dependency) ||
                            Object.keys(dependency).some(function (key) {
                                return ['feature', 'required', 'requires'].indexOf(key) === -1;
                            }) || !Object.prototype.hasOwnProperty.call(consent.definitions, dependency.feature) ||
                            consent.definitions[dependency.feature].type !== 'storage' ||
                            typeof dependency.required !== 'boolean' || !Array.isArray(dependency.requires) ||
                            targets.indexOf(dependency.feature) !== -1) {
                            throw new TypeError('Invalid consent storage dependency: ' + feature);
                        }
                        targets.push(dependency.feature);
                        const requires = dependency.requires.length === 0 ? [] : consent.parseRequirement(dependency.requires);
                        return {feature: dependency.feature, required: dependency.required, requires: requires};
                    });
                    result[feature] = {type: definition.type, requires: definition.requires,
                        userData: userData, dependencies: dependencies};
                });
                return result;
            },

            featureRules: Object.freeze({}),
            storageRequirement: Object.freeze(['content']),
            dataRules: {},
            denied: Object.freeze({}),
            configured: false,
            provider: null,
            timeoutInMs: 2500,
            generation: 0,
            revision: 0,
            pending: null,
            current: null,
            unsubscribe: null,
            listeners: [],

            refreshing: false,
            publishing: false,
            storageFeatures: {},

            storageFeature: function (name) {
                const key = String(name);
                const featurePurpose = /^breinify::featureStorage::purpose::([^:]+)::feature::/.exec(key);
                if (featurePurpose !== null && this.isStoragePurpose(featurePurpose[1])) {
                    return featurePurpose[1];
                } else if (Object.prototype.hasOwnProperty.call(this.storageFeatures, key)) {
                    return this.storageFeatures[key];
                } else if (key.indexOf('breinify-content-') === 0) {
                    return 'contentStorage';
                } else if ((/^x-breinify-(bid|uuid)$/.test(key) || key.indexOf('br-storage-test-') === 0)) {
                    return 'identifierStorage';
                } else if (key === 'x-breinify-delayed' || key.indexOf('breinify-sa-data-') === 0) {
                    return 'continuityStorage';
                } else if (key === 'breinify-split-test-data' || key.indexOf('br-ctd-') === 0) {
                    return 'splitTestStorage';
                } else if (/^(br-wed-|br::wemc::|breinify::dev-studio::)/.test(key)) {
                    return 'presentationStorage';
                } else {
                    // unclassified values may contain customer profile information
                    return 'profileStorage';
                }
            },

            snapshot: function (feature, refresh) {
                this.validateFeature(feature);
                if (!this.configured) {
                    return null;
                }
                if (refresh !== false && !this.refreshing && !this.publishing) {
                    this.refreshing = true;
                    try {
                        this.readPermissions(function () {});
                    } finally {
                        this.refreshing = false;
                    }
                }
                return this.createDecision(feature, this.current || this.denied, this.featureRules[feature],
                    this.storageRequirement, this.generation);
            },

            isStoragePurpose: function (feature) {
                return typeof feature === 'string' && Object.prototype.hasOwnProperty.call(this.getDefinitions(), feature) &&
                    this.getDefinitions()[feature].type === 'storage';
            },

            // diagnostic dependencies only; request and storage enforcement retain their separate decisions
            inspectStorage: function (feature, decision) {
                const consent = this;
                const definition = this.getDefinitions()[feature];
                const dependencies = [];
                const add = function (purpose, required, permitted) {
                    const storageDecision = consent.snapshot(purpose, false);
                    dependencies.push({
                        feature: purpose,
                        required: required,
                        read: decision === null ? null : permitted && storageDecision.storage.read,
                        write: decision === null ? null : permitted && storageDecision.storage.write
                    });
                };
                if (definition.type === 'storage') {
                    add(feature, true, decision !== null && decision.granted);
                }
                definition.dependencies.forEach(function (dependency) {
                    const allowed = decision !== null && decision.granted && dependency.requires.every(function (level) {
                        return consent.permits(consent.current || consent.denied, level);
                    });
                    add(dependency.feature, dependency.required, allowed);
                });
                return dependencies;
            },

            storageAllowed: function (name, mode, refresh) {
                // developer activation flags are outside consent management, including global storage restrictions
                if (name === 'breinify' || name === 'previewIds') {
                    return true;
                }
                const key = String(name);
                const feature = key === 'x-breinify-delayed' || key.indexOf('breinify-sa-data-') === 0
                    ? 'delayedActivities' : this.storageFeature(key);
                const decision = this.snapshot(feature, refresh);
                return decision === null || decision.storage[mode] === true;
            },

            clearRestrictedData: function () {
                const consent = this;
                const user = BreinifyUtil.user;
                if (!consent.storageAllowed('x-breinify-bid', 'read', false)) {
                    user.browserId = null;
                    user.sessionId = null;
                    _private.storage.identifierStorage = null;
                }
                if (!consent.storageAllowed('x-breinify-rfr', 'read', false)) {
                    user.referrerData = null;
                    user.referrerDataResolved = false;
                }
                if (!consent.storageAllowed('breinify-split-test-data', 'read', false)) {
                    user.splitTestData = null;
                }
                ['local', 'session', 'memory'].forEach(function (type) {
                    try {
                        const store = _private.storage.resolve(type);
                        const keys = [];
                        for (let i = 0; i < store.length; i++) {
                            keys.push(store.key(i));
                        }
                        keys.forEach(function (key) {
                            const owned = /^(x-breinify-|breinify-|breinify::|br-wed-|br-ctd-|br::wemc::)/.test(key) ||
                                Object.prototype.hasOwnProperty.call(consent.storageFeatures, key);
                            if (owned && !consent.storageAllowed(key, 'read', false)) {
                                store.removeItem(key);
                            }
                        });
                    } catch (error) {
                        // inaccessible storage remains unreadable; do not replace it with another store
                    }
                });
                ['x-breinify-bid', 'x-breinify-uuid', 'x-breinify-rfr', 'x-breinify-delayed'].forEach(function (key) {
                    if (!consent.storageAllowed(key, 'read', false)) {
                        BreinifyUtil.cookie.reset(key);
                        BreinifyUtil.cookie.reset(key, BreinifyUtil.cookie.domain());
                    }
                });
            },

            validateFeature: function (feature) {
                if (typeof feature !== 'string') {
                    throw new TypeError('Consent evaluation requires a registered feature.');
                } else if (!Object.prototype.hasOwnProperty.call(this.getDefinitions(), feature)) {
                    throw new RangeError('Unknown consent feature: ' + feature);
                }
            },

            parseRequirement: function (value) {
                const levels = this.levels;
                const entries = Array.isArray(value) ? value.slice() : [value];
                if (entries.length === 0) {
                    throw new RangeError('A consent requirement must contain at least one level.');
                }
                for (let i = 0; i < entries.length; i++) {
                    const entry = entries[i];
                    if (typeof entry !== 'string') {
                        throw new TypeError('Consent requirements must contain level names.');
                    } else if (!Object.keys(levels).some(function (key) { return levels[key] === entry; })) {
                        throw new RangeError('Unknown consent level: ' + entry);
                    }
                }
                return Object.freeze(entries);
            },

            parseFeatureRules: function (value, definitions) {
                if (typeof value === 'undefined') {
                    return Object.freeze({});
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent features must be a plain object.');
                }
                const result = {};
                const consent = this;
                Object.keys(value).forEach(function (feature) {
                    consent.validateFeature(feature);
                    const rule = value[feature];
                    if (!$.isPlainObject(rule) || Object.keys(rule).some(function (key) {
                        return key !== 'requires' && key !== 'enabled';
                    }) || (typeof rule.enabled !== 'undefined' && typeof rule.enabled !== 'boolean')) {
                        throw new TypeError('A feature rule supports requires and a boolean enabled flag.');
                    }
                    const requirement = typeof rule.requires === 'undefined'
                        ? (definitions || consent.getDefinitions())[feature].requires : rule.requires;
                    result[feature] = Object.freeze({
                        enabled: rule.enabled !== false,
                        requires: consent.parseRequirement(requirement)
                    });
                });
                return Object.freeze(result);
            },

            dataFieldAliases: {
                sessionId: ['sessionId', 'sessionIds'],
                userId: ['userId', 'userIds'],
                email: ['email', 'emails']
            },

            normalizeDataPath: function (path) {
                const parts = path.split('.');
                const aliases = this.dataFieldAliases;
                Object.keys(aliases).some(function (field) {
                    if (aliases[field].indexOf(parts[0]) === -1) {
                        return false;
                    }
                    parts[0] = field;
                    return true;
                });
                return parts.join('.');
            },

            expandDataPaths: function (paths) {
                const consent = this;
                const result = [];
                paths.forEach(function (path) {
                    const parts = consent.normalizeDataPath(path).split('.');
                    const aliases = Object.prototype.hasOwnProperty.call(consent.dataFieldAliases, parts[0])
                        ? consent.dataFieldAliases[parts[0]] : [parts[0]];
                    aliases.forEach(function (alias) {
                        const expanded = [alias].concat(parts.slice(1)).join('.');
                        if (result.indexOf(expanded) === -1) {
                            result.push(expanded);
                        }
                    });
                });
                return result;
            },

            parseDataRules: function (value) {
                if (typeof value === 'undefined') {
                    return {};
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent data rules must be a plain object.');
                }
                const result = {};
                const paths = [];
                const consent = this;
                Object.keys(value).forEach(function (id) {
                    const rule = value[id];
                    if (id === '__proto__' || id === 'constructor' || id === 'prototype' || id.trim() === '' ||
                        !$.isPlainObject(rule) || Object.keys(rule).some(function (key) {
                            return key !== 'path' && key !== 'requires';
                        })) {
                        throw new TypeError('A consent data rule supports path and requires.');
                    }
                    const path = rule.path;
                    if (typeof path !== 'string' || !/^[a-zA-Z_$][\w$]*(\.[a-zA-Z_$][\w$]*)*$/.test(path) ||
                        path.split('.').some(function (part) {
                            return part === '__proto__' || part === 'prototype' || part === 'constructor';
                        })) {
                        throw new TypeError('Consent data rules require explicit, safe user field paths.');
                    }
                    const normalizedPath = consent.normalizeDataPath(path);
                    if (paths.some(function (other) {
                        return normalizedPath === other || normalizedPath.indexOf(other + '.') === 0 ||
                            other.indexOf(normalizedPath + '.') === 0;
                    })) {
                        throw new RangeError('Conflicting consent data path: ' + path);
                    }
                    paths.push(normalizedPath);
                    result[id] = {
                        path: path,
                        requires: rule.requires == null || Array.isArray(rule.requires) && rule.requires.length === 0
                            ? [] : consent.parseRequirement(rule.requires)
                    };
                });
                return result;
            },

            dataPermissions: function (permissions, activeGeneration) {
                const allowedFields = [];
                const deniedFields = [];
                const consent = this;
                Object.keys(this.dataRules).forEach(function (id) {
                    const rule = consent.dataRules[id];
                    const allowed = activeGeneration === consent.generation && rule.requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                    (allowed ? allowedFields : deniedFields).push(rule.path);
                });
                return {allowedFields: this.expandDataPaths(allowedFields), deniedFields: this.expandDataPaths(deniedFields)};
            },

            removeDeniedUserFields: function (user, fields) {
                this.expandDataPaths(fields).forEach(function (field) {
                    const parts = field.split('.');
                    let target = user;
                    for (let i = 0; i < parts.length - 1; i++) {
                        if (!$.isPlainObject(target) || !Object.prototype.hasOwnProperty.call(target, parts[i])) {
                            return;
                        }
                        target = target[parts[i]];
                    }
                    if ($.isPlainObject(target)) {
                        delete target[parts[parts.length - 1]];
                    }
                });
                return user;
            },

            copyAllowedUserFields: function (user, fields) {
                const result = {};
                this.expandDataPaths(fields).forEach(function (field) {
                    const parts = field.split('.');
                    let value = user;
                    for (let i = 0; i < parts.length; i++) {
                        if (!$.isPlainObject(value) || !Object.prototype.hasOwnProperty.call(value, parts[i])) {
                            return;
                        }
                        // do not invoke getters that may collect unrelated data
                        const property = Object.getOwnPropertyDescriptor(value, parts[i]);
                        if (!Object.prototype.hasOwnProperty.call(property, 'value')) {
                            return;
                        }
                        value = property.value;
                    }
                    // plural user attributes hold string arrays, never arbitrary object subtrees
                    if (Array.isArray(value) && ['sessionIds', 'userIds', 'emails'].indexOf(field) !== -1 &&
                        value.every(function (entry) { return typeof entry === 'string'; })) {
                        value = value.slice();
                    } else if (value !== null && typeof value !== 'string' && typeof value !== 'boolean' &&
                        (typeof value !== 'number' || !Number.isFinite(value))) {
                        return;
                    }
                    let target = result;
                    for (let i = 0; i < parts.length - 1; i++) {
                        const part = parts[i];
                        if (!$.isPlainObject(target[part])) {
                            target[part] = {};
                        }
                        target = target[part];
                    }
                    target[parts[parts.length - 1]] = value;
                });
                return result;
            },

            parseStorageRequirement: function (value) {
                if (typeof value === 'undefined') {
                    return this.parseRequirement(this.levels.CONTENT);
                } else if (!$.isPlainObject(value) || Object.keys(value).some(function (key) { return key !== 'requires'; })) {
                    throw new TypeError('Consent storage settings support only requires.');
                }
                return this.parseRequirement(typeof value.requires === 'undefined' ? this.levels.CONTENT : value.requires);
            },

            permits: function (permissions, level) {
                if (level === this.levels.CONTENT) {
                    return true;
                } else if (!Object.prototype.hasOwnProperty.call(permissions, level) || permissions[level] !== true) {
                    return false;
                } else {
                    return level !== this.levels.PERSONALIZATION ||
                        Object.prototype.hasOwnProperty.call(permissions, this.levels.ANALYTICS) &&
                        permissions[this.levels.ANALYTICS] === true;
                }
            },

            createDecision: function (feature, permissions, rule, storageRequirement, activeGeneration) {
                const consent = this;
                const definition = this.getDefinitions()[feature];
                const requires = rule === undefined ? [definition.requires] : rule.requires;
                let granted = activeGeneration === this.generation && (rule === undefined || rule.enabled) &&
                    this.permits(permissions, definition.requires) && requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                const required = definition.dependencies.filter(function (dependency) { return dependency.required; });
                let storageGranted = (definition.type === 'storage' || required.length > 0) &&
                    storageRequirement.every(function (level) { return consent.permits(permissions, level); });
                required.forEach(function (dependency) {
                    const storageDecision = consent.createDecision(dependency.feature, permissions,
                        consent.featureRules[dependency.feature], storageRequirement, activeGeneration);
                    storageGranted = storageGranted && storageDecision.storage.read && dependency.requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                });
                if ((definition.type === 'storage' || required.length > 0) && !storageGranted) {
                    granted = false;
                }
                const profile = granted && definition.userData.profile !== null &&
                    this.permits(permissions, definition.userData.profile);
                const identifiers = granted && definition.userData.identifiers !== null &&
                    this.permits(permissions, definition.userData.identifiers);
                const fields = definition.userData.profile === null
                    ? {allowedFields: [], deniedFields: []} : this.dataPermissions(permissions, activeGeneration);
                return Object.freeze({
                    feature: feature,
                    granted: granted,
                    userData: Object.freeze({
                        identifiers: identifiers,
                        profile: profile,
                        allowedFields: fields.allowedFields,
                        deniedFields: fields.deniedFields
                    }),
                    storage: Object.freeze({read: granted && storageGranted, write: granted && storageGranted})
                });
            },

            readPermissions: function (callback) {
                const consent = _private.consent;
                if (typeof callback !== 'function') {
                    throw new TypeError('Consent evaluation requires a callback.');
                } else if (!consent.configured) {
                    consent.invoke(callback, consent.denied);
                    return;
                } else if (consent.pending !== null) {
                    consent.pending.callbacks.push(callback);
                    return;
                }

                const activeGeneration = consent.generation;
                const activeRevision = ++consent.revision;
                const request = {callbacks: [callback], timer: null};
                consent.pending = request;
                request.timer = scope.setTimeout(function () {
                    if (consent.pending === request) {
                        consent.complete(consent.denied);
                    }
                }, consent.timeoutInMs);

                if (consent.provider !== null) {
                    try {
                        consent.provider.evaluate(function (value) {
                            if (activeGeneration !== consent.generation || activeRevision !== consent.revision) {
                                return;
                            }
                            const snapshot = consent.normalize(value);
                            if (snapshot !== null) {
                                consent.revision++;
                                consent.complete(snapshot);
                            }
                        });
                    } catch (error) {
                        // an unavailable provider follows the same timeout as unknown consent
                        scope.console.error('Breinify consent evaluation failed.', error);
                    }
                }
            },

            invoke: function (callback, value) {
                try {
                    callback(value);
                } catch (error) {
                    // consent errors must not generate tracking activities
                    scope.console.error('Breinify consent callback failed.', error);
                }
            },

            normalize: function (value) {
                if (!$.isPlainObject(value)) {
                    return null;
                }

                const result = {};
                const keys = Object.keys(value);
                for (let i = 0; i < keys.length; i++) {
                    const key = keys[i];
                    if (typeof value[key] !== 'boolean') {
                        return null;
                    }
                    const granted = key === this.levels.PERSONALIZATION
                        ? value[key] && Object.prototype.hasOwnProperty.call(value, this.levels.ANALYTICS) &&
                            value[this.levels.ANALYTICS] === true
                        : value[key];
                    Object.defineProperty(result, key, {value: granted, enumerable: true});
                }
                return Object.freeze(result);
            },

            publish: function (value) {
                const consent = _private.consent;
                const keys = Object.keys(value);
                const previous = consent.current;
                const unchanged = previous !== null && keys.length === Object.keys(previous).length &&
                    keys.every(function (key) {
                        return Object.prototype.hasOwnProperty.call(previous, key) && previous[key] === value[key];
                    });
                if (unchanged) {
                    return;
                }

                consent.current = value;
                consent.clearRestrictedData();
                const activeGeneration = consent.generation;
                const activeRevision = consent.revision;
                consent.publishing = true;
                try {
                    consent.listeners.slice().forEach(function (listener) {
                        if (activeGeneration === consent.generation && activeRevision === consent.revision) {
                            consent.invoke(listener, value);
                        }
                    });
                } finally {
                    consent.publishing = false;
                }
            },

            complete: function (value, notify) {
                const consent = _private.consent;
                const request = consent.pending;
                consent.pending = null;
                if (request !== null) {
                    scope.clearTimeout(request.timer);
                }

                const activeGeneration = consent.generation;
                const activeRevision = consent.revision;
                if (notify !== false) {
                    consent.publish(value);
                }
                if (request !== null) {
                    request.callbacks.forEach(function (callback) {
                        const unchanged = activeGeneration === consent.generation && activeRevision === consent.revision;
                        consent.invoke(callback, unchanged ? value : consent.denied);
                    });
                }
            }
        },

        /**
         * Validates only the options owned by a formatter; never mutates the caller's options.
         */
        validateFormatOptions: function (formatter, options) {
            let allowed;
            if (formatter === 'number' || formatter === 'percent') {
                allowed = ['locale', 'decimalPlaces'];
            } else if (formatter === 'currency') {
                allowed = ['locale', 'decimalPlaces', 'currency'];
            } else if (formatter === 'upper' || formatter === 'lower') {
                allowed = ['locale'];
            } else if (formatter === 'join') {
                allowed = ['separator'];
            } else {
                throw new RangeError('Unknown value formatter: ' + formatter);
            }

            if (!$.isPlainObject(options)) {
                throw new TypeError('Formatting options must be a plain object.');
            }
            Object.keys(options).forEach(function (key) {
                if (allowed.indexOf(key) === -1) {
                    throw new RangeError('Unsupported option for ' + formatter + ': ' + key);
                }
            });

            if (typeof options.locale !== 'undefined') {
                const locale = BreinifyUtil.isNonEmptyString(options.locale);
                if (locale === null || locale !== options.locale) {
                    throw new TypeError('Formatting locale must be a nonempty language tag without surrounding spaces.');
                }
                // validate locale syntax even for missing values and string formatters
                new Intl.NumberFormat(locale);
            }

            if (typeof options.decimalPlaces !== 'undefined') {
                const places = options.decimalPlaces;
                if (typeof places !== 'number' || !Number.isInteger(places) || places < 0 || places > 20) {
                    throw new RangeError('decimalPlaces must be an integer between 0 and 20.');
                }
            }
            if (formatter === 'currency' &&
                (typeof options.currency !== 'string' || !/^[A-Za-z]{3}$/.test(options.currency))) {
                throw new TypeError('Currency formatting requires an explicit three-letter currency code.');
            } else if (formatter === 'join' && typeof options.separator !== 'string') {
                throw new TypeError('Joining values requires an explicit string separator.');
            }
        },

        /**
         * Formats finite numeric values without coercing strings, booleans, or absent values into numbers.
         */
        formatNumericValue: function (value, formatter, options) {
            if (typeof value !== 'number' || !Number.isFinite(value)) {
                throw new TypeError('Numeric formatting requires a finite number.');
            }

            const settings = {style: formatter === 'number' ? 'decimal' : formatter};
            if (formatter === 'currency') {
                settings.currency = options.currency.toUpperCase();
            }
            if (typeof options.decimalPlaces !== 'undefined') {
                settings.minimumFractionDigits = options.decimalPlaces;
                settings.maximumFractionDigits = options.decimalPlaces;
            } else if (formatter === 'number') {
                settings.minimumFractionDigits = 0;
                settings.maximumFractionDigits = 3;
            } else if (formatter === 'percent') {
                settings.minimumFractionDigits = 0;
                settings.maximumFractionDigits = 0;
            }

            // omitted currency precision uses the currency's Intl minor-unit defaults
            const numberFormat = new Intl.NumberFormat(options.locale, settings);
            return numberFormat.format(value);
        },

        /**
         * Joins only scalar values; objects, missing entries, and nested arrays are not silently stringified.
         */
        formatJoinedValue: function (value, separator) {
            if (!Array.isArray(value)) {
                throw new TypeError('Joining values requires an array.');
            }
            for (let i = 0; i < value.length; i++) {
                const entry = value[i];
                const scalar = typeof entry === 'string' || typeof entry === 'boolean' ||
                    typeof entry === 'number' && Number.isFinite(entry);
                if (!Object.prototype.hasOwnProperty.call(value, i) || !scalar) {
                    throw new TypeError('Joined arrays must contain only strings, booleans, or finite numbers.');
                }
            }
            return value.join(separator);
        },

        parseNumber: function (value) {
            if (/^[-+]?(?:\d+(?:\.\d+)?|Infinity)$/.test(value)) {
                return Number(value);
            } else {
                return NaN;
            }
        },

        parseBoolean: function (value) {
            return (/^true$/i).test(value);
        },

        append: function (str, val) {
            if (typeof val === 'string') {
                return str === null ? val : str + val;
            } else if ($.isArray(val)) {
                if (val.length === 0) {
                    return str;
                } else {
                    return val.join('');
                }
            } else {
                return str;
            }
        },

        isNodeType: function (el, nodeTypes) {
            if (el == null) {
                return false;
            }

            const types = Array.isArray(nodeTypes) ? nodeTypes : [nodeTypes];

            // resolve nodes to check
            let nodes;
            try {
                if (el.jquery) {
                    if (el.length === 0) {
                        return false;
                    }

                    nodes = el.get(); // all elements
                } else {
                    nodes = [el];
                }
            } catch (e) {
                return false;
            }

            // ALL nodes must match
            for (let i = 0; i < nodes.length; i++) {
                const node = nodes[i];

                let nodeType;
                try {
                    nodeType = node.nodeType;
                } catch (e) {
                    return false;
                }

                if (typeof nodeType !== 'number' || types.indexOf(nodeType) === -1) {
                    return false;
                }
            }

            return true;
        },

        determineText: function (el, onlyInline) {
            onlyInline = typeof onlyInline === 'boolean' ? onlyInline : false;

            let content = null;
            if (this.isNodeType(el, 1)) {
                let $el = $(el);
                let display = $el.css('display');

                if ($el.is('br')) {
                    content = this.append(content, '\n');
                } else if ($el.is('input')) {
                    let type = $el.attr('type');
                    type = typeof type === 'string' ? type.toLowerCase() : null;

                    if ('radio' === type) {
                        if (el.checked) {
                            content = this.append(content, $el.val());
                        }
                    } else if ('checkbox' === type) {
                        if (el.checked) {
                            content = this.append(content, $el.val());
                        }
                    } else {
                        // text, password
                        content = this.append(content, $el.val());
                    }
                } else if ($el.contents().length === 0) {
                    // do nothing
                } else if (display.indexOf('inline') > -1) {
                    content = this.append(content, BreinifyUtil.texts($el, true));
                } else if (!onlyInline) {
                    content = this.append(content, BreinifyUtil.texts($el, true));
                    content = this.append(content, '\n');
                }
            } else if (this.isNodeType(el, 3)) {
                content = this.append(content, el.nodeValue);
            }

            return content;
        },

        isDomEl: function (el) {
            return _private.isNodeType(el, 1);
        },

        clickObserver: {
            clickObservers: {},
            defaultSettings: {
                allowMultiFire: false,
                useCapture: false
            },

            _delegatedRegistry: {},

            _addDelegatedEvent(type, selector, data, handler, useCapture) {
                const key = `${type}_${selector}_${useCapture === true ? "capture" : "bubble"}`;
                if (this._delegatedRegistry[key]) return;

                if (!Event.prototype.composedPath) {
                    Event.prototype.composedPath = function () {
                        let path = [], el = this.target;
                        while (el) {
                            path.push(el);
                            el = el.parentNode || el.host;
                        }
                        path.push(document, window);
                        return path;
                    };
                }

                const listener = (event) => {
                    const match = event.composedPath?.().find(el => el.matches?.(selector));
                    if (match) {
                        event.data = $.extend(true, {
                            actualTarget: match,
                            selector: selector
                        }, data);

                        handler.call(match, event);
                    }
                };

                this._delegatedRegistry[key] = listener;
                document.addEventListener(type, listener, useCapture === true);
            },

            add: function (selector, name, settings, callback) {
                const _self = this;

                // we allow only three parameters, so adapt with default settings
                if ($.isFunction(settings)) {
                    callback = settings;
                    settings = $.extend(true, {}, this.defaultSettings);
                } else if (!$.isPlainObject(settings)) {
                    settings = $.extend(true, {}, this.defaultSettings);
                } else {
                    settings = $.extend(true, {}, this.defaultSettings, settings);
                }

                if (typeof settings.allowMultiFire !== 'boolean') {
                    settings.allowMultiFire = false;
                }
                if (typeof settings.useCapture !== 'boolean') {
                    settings.useCapture = false;
                }

                let existingClickObserver = this.clickObservers[selector];
                if ($.isPlainObject(existingClickObserver)) {

                    // Note: any existing callback would be overridden
                    existingClickObserver.callbacks[name] = callback;
                    return;
                }

                // create the new click observer
                existingClickObserver = {
                    callbacks: {}
                };
                this.clickObservers[selector] = existingClickObserver;

                // create a handler for this selector
                existingClickObserver.callbacks[name] = callback;
                existingClickObserver.handler = function (event) {
                    let clickObserver = _self.clickObservers[event.data.selector];
                    if (!$.isPlainObject(clickObserver) || !$.isPlainObject(clickObserver.callbacks)) {
                        return;
                    }

                    const el = this;
                    $.each(clickObserver.callbacks, function (name, callback) {
                        if (!$.isFunction(callback)) {
                            return;
                        } else if (!$.isPlainObject(event.data)) {
                            return;
                        }

                        /*
                         * If we change the event data at this point (the first time), we have to clone the
                         * object, otherwise we modify the initial object defined within the .on event
                         * definition
                         */
                        if (!$.isPlainObject(event.brDataTriggered)) {
                            event.brDataTriggered = {};
                            event.brDataTriggered[name] = [new Date().getTime()];
                        } else if (settings.allowMultiFire === false) {
                            // it was already fired, so return
                            return;
                        } else {
                            event.brDataTriggered[name].push(new Date().getTime());
                        }

                        callback.call(el, event, {
                            triggered: event.brDataTriggered[name],
                            selector: selector,
                            name: name
                        });
                    });
                };

                // and bind it
                // $(document).on('click', selector, {selector: selector}, existingClickObserver.handler);
                this._addDelegatedEvent('click', selector, {selector}, existingClickObserver.handler, settings.useCapture === true);
            }
        },

        domObserver: {
            isInitialized: false,
            mutationObserver: null,
            modifications: {},

            init: function () {
                const _self = this;

                this.mutationObserver = new MutationObserver(function (mutations) {
                    for (let i = 0; i < mutations.length; i++) {
                        const nodesAdded = mutations[i].addedNodes;

                        for (let k = 0; k < nodesAdded.length; k++) {
                            const nodeAdded = nodesAdded[k];
                            if (!_private.isNodeType(nodeAdded, 1)) {
                                continue;
                            }

                            _self.checkModifications($(nodeAdded));
                        }
                    }
                });
                this.mutationObserver.observe(document, {
                    childList: true,
                    subtree: true
                });

                // if we have the html already, let's check the modifications
                let $html = $('html');
                if ($html.length > 0) {
                    this.checkModifications($html);
                }

                this.isInitialized = true;
            },

            addModification: function (name, modification) {

                /**
                 * A modification should have the following structure:
                 * {
                 *     'selector': '.fp-create-account-label',
                 *     'preCondition': function ($el) {
                 *         return window.location.hash.match(/#!\/login(?:$|\?)/) !== null &&
                 *             $el.closest('#account').length > 0;
                 *     },
                 *     'modifier': function ($el) {
                 *         $el.css('borderBottom', 'unset');
                 *         $el.after('<div><img src="https://www.bevmo.com/wp-content/uploads/003630_ClubBev_874x96_2A.png"></div>');
                 *         return true;
                 *     },
                 * }
                 */
                if (typeof name === 'string' && name.trim() !== '' &&
                    $.isPlainObject(modification) && typeof modification.selector === 'string' && modification.selector.trim() !== '') {
                    this.modifications[name] = modification;

                    // if the system is already initialized we trigger a check for this modification
                    if (this.isInitialized === true) {
                        this.checkModification($('body'), name, modification);
                    }
                }
            },

            checkModifications: function ($modifiedNode) {
                const _self = this;
                $.each(this.modifications, function (name, modification) {
                    _self.checkModification($modifiedNode, name, modification);
                });
            },

            checkModification: function ($modifiedNode, name, modification) {

                let $els = $modifiedNode
                    .find(modification.selector)
                    .addBack(modification.selector);

                if ($els.length === 0) {
                    return;
                } else if ($.isFunction(modification.preCondition) && !modification.preCondition($els)) {
                    return;
                } else if (!$.isFunction(modification.modifier)) {
                    return;
                }

                // get the current applied modifiers
                let appliedModifier = $els.attr('data-applied-modifier');
                appliedModifier = typeof appliedModifier === 'string' ? JSON.parse(appliedModifier) : [];
                if ($.inArray(name, appliedModifier) !== -1) {
                    return;
                }

                if (modification.modifier($els) === true) {
                    appliedModifier.push(name);
                    $els.attr('data-applied-modifier', JSON.stringify(appliedModifier));
                }
            },

            parseClasses: function (classes) {
                let classList = classes.split(/\s+/);

                let normalizedClasses = [];
                for (let i = 0; i < classList.length; i++) {
                    let classEntry = classList[i].trim();
                    if (classEntry === '') {
                        continue;
                    } else if ($.inArray(classEntry, normalizedClasses) > -1) {
                        continue;
                    }

                    normalizedClasses.push(classEntry);
                }

                return normalizedClasses;
            },

            diffClasses: function (cl1, cl2) {

                let diff = [];
                for (let i = 0; i < cl1.length; i++) {
                    if ($.inArray(cl1[i], cl2) > -1) {
                        continue;
                    }

                    diff.push(cl1[i]);
                }

                return diff;
            },

            addClassChangeObserver: function ($el, callback) {
                const _self = this;

                $el.each(function () {

                    new MutationObserver(function (mutations) {

                        for (let i = 0; i < mutations.length; i++) {
                            let mutation = mutations[i];
                            let newClasses = _self.parseClasses(mutation.target.className);
                            let oldClasses = _self.parseClasses(mutation.oldValue);

                            let addedClasses = _self.diffClasses(newClasses, oldClasses);
                            let removedClasses = _self.diffClasses(oldClasses, newClasses);

                            callback(null, {
                                el: $(mutation.target),
                                modified: true,
                                addedClasses: addedClasses,
                                removedClasses: removedClasses
                            });
                        }
                    }).observe(this, {
                        attributes: true,
                        attributeOldValue: true,
                        attributeFilter: ['class']
                    });

                    // we extract the info once all as added classes
                    callback(null, {
                        el: $(this),
                        modified: false,
                        addedClasses: _self.parseClasses(this.className),
                        removedClasses: []
                    });
                });
            }
        }
    };

    const BreinifyUtil = {

        /**
         * Core consent lifecycle, available before setConfig and utility initialization.
         * See documentation/consent.md for the provider and consumer contracts.
         */
        consent: {
            levels: _private.consent.levels,
            features: _private.consent.features,
            definitionVersion: 1,
            integrations: {},

            // shared adapter mechanics; CMP readiness, reads and event wiring stay in each integration
            utils: {
                mappings: function (settings, defaults) {
                    if (typeof settings !== 'undefined' &&
                        (!settings || typeof settings !== 'object' || Array.isArray(settings))) {
                        throw new TypeError('Consent mappings must be an object.');
                    }
                    const result = {};
                    Object.keys(settings || {}).forEach(function (level) {
                        if (!Object.prototype.hasOwnProperty.call(defaults, level)) {
                            throw new RangeError('Unknown consent mapping level: ' + level);
                        }
                    });
                    Object.keys(defaults).forEach(function (level) {
                        const value = settings && Object.prototype.hasOwnProperty.call(settings, level)
                            ? settings[level] : defaults[level];
                        const purposes = Array.isArray(value) ? value.slice() : [value];
                        if (purposes.length === 0 || purposes.some(function (purpose) {
                            return typeof purpose !== 'string' || purpose.trim() === '';
                        })) {
                            throw new TypeError('Consent mappings require one or more purpose names.');
                        }
                        result[level] = purposes;
                    });
                    return result;
                },

                createObserver: function (onEmpty) {
                    const state = {listeners: [], pending: null};
                    return {
                        hasListeners: function () {
                            return state.listeners.length > 0;
                        },

                        isIdle: function () {
                            return state.listeners.length === 0 && state.pending === null;
                        },

                        wait: function (callback) {
                            // the core combines concurrent operations; keep only its latest pending query
                            state.pending = callback;
                        },

                        subscribe: function (callback) {
                            const entry = {callback: callback};
                            state.listeners.push(entry);
                            return function () {
                                const index = state.listeners.indexOf(entry);
                                if (index === -1) {
                                    return;
                                }
                                state.listeners.splice(index, 1);
                                if (state.listeners.length === 0) {
                                    state.pending = null;
                                    onEmpty();
                                }
                            };
                        },

                        publish: function (snapshot) {
                            if (snapshot === null) {
                                return;
                            }
                            const callback = state.pending;
                            state.pending = null;
                            state.listeners.slice().forEach(function (entry) {
                                if (state.listeners.indexOf(entry) !== -1) {
                                    _private.consent.invoke(entry.callback, Object.assign({}, snapshot));
                                }
                            });
                            if (typeof callback === 'function') {
                                _private.consent.invoke(callback, Object.assign({}, snapshot));
                            }
                            // callbacks may have started another evaluation; callers check isIdle before cleanup
                        }
                    };
                }
            },

            /**
             * Installs a provider and starts the initial consent evaluation.
             */
            configure: function (settings) {
                const consent = _private.consent;
                if (!$.isPlainObject(settings)) {
                    throw new TypeError('Consent settings must be a plain object.');
                }

                const wait = typeof settings.timeoutInMs === 'undefined' ? 2500 : settings.timeoutInMs;
                const nextProvider = settings.provider;
                if (typeof wait !== 'number' || !Number.isFinite(wait) || wait < 0 || wait > 2147483647) {
                    throw new RangeError('Consent timeoutInMs must be between 0 and 2147483647.');
                } else if (nextProvider != null && (typeof nextProvider.evaluate !== 'function' ||
                    (typeof nextProvider.onChange !== 'undefined' && typeof nextProvider.onChange !== 'function'))) {
                    throw new TypeError('A consent provider needs evaluate and an optional onChange function.');
                }

                const nextDefinitions = consent.parseDefinitions(settings.definitions);
                const nextFeatureRules = consent.parseFeatureRules(settings.features, nextDefinitions || consent.definitions);
                const nextStorageRequirement = consent.parseStorageRequirement(settings.storage);
                const nextDataRules = consent.parseDataRules(settings.data);

                consent.generation++;
                consent.revision++;
                consent.configured = false;
                consent.provider = null;
                const previousUnsubscribe = consent.unsubscribe;
                consent.unsubscribe = null;
                if (typeof previousUnsubscribe === 'function') {
                    consent.invoke(previousUnsubscribe);
                }
                consent.complete(consent.denied, consent.current !== null);
                consent.current = null;

                consent.provider = nextProvider || null;
                consent.timeoutInMs = wait;
                consent.injectedDefinitions = nextDefinitions;
                consent.featureRules = nextFeatureRules;
                consent.storageRequirement = nextStorageRequirement;
                consent.dataRules = nextDataRules;
                consent.configured = settings.enabled !== false;
                if (!consent.configured) {
                    return;
                }

                const activeGeneration = consent.generation;
                if (consent.provider !== null && typeof consent.provider.onChange === 'function') {
                    try {
                        consent.unsubscribe = consent.provider.onChange(function (value) {
                            if (activeGeneration !== consent.generation) {
                                return;
                            }
                            const snapshot = consent.normalize(value);
                            if (snapshot !== null) {
                                consent.revision++;
                                consent.complete(snapshot);
                            }
                        });
                    } catch (error) {
                        scope.console.error('Breinify consent observer failed.', error);
                    }
                }
                consent.readPermissions(function () {});
            },

            isEnabled: function () {
                return _private.consent.configured;
            },

            /**
             * Returns diagnostic copies without refreshing the CMP or accessing user data and storage.
             */
            inspect: function () {
                const consent = _private.consent;
                const permissions = consent.current || consent.denied;
                const levels = {};
                Object.keys(consent.levels).forEach(function (key) {
                    const level = consent.levels[key];
                    levels[level] = consent.permits(permissions, level);
                });
                const provider = consent.provider;
                const providerSettings = provider && typeof provider.getSettings === 'function'
                    ? provider.getSettings() : {provider: provider === null ? null : 'custom'};
                const features = Object.keys(consent.getDefinitions()).map(function (feature) {
                    const definition = consent.getDefinitions()[feature];
                    const rule = consent.featureRules[feature];
                    const decision = consent.configured ? consent.snapshot(feature, false) : null;
                    return {
                        feature: feature,
                        requires: [definition.requires].concat(rule ? rule.requires : [])
                            .filter(function (level, index, values) { return values.indexOf(level) === index; }),
                        storageDependencies: consent.inspectStorage(feature, decision),
                        decision: decision === null ? null : {
                            feature: decision.feature,
                            granted: decision.granted,
                            userData: decision.userData
                        }
                    };
                });
                return $.extend(true, {}, {
                    enabled: consent.configured,
                    definitions: consent.getDefinitions(),
                    definitionSource: consent.injectedDefinitions === null ? 'standalone' : 'injected',
                    status: !consent.configured ? 'disabled' : consent.current === null ? 'waiting'
                        : consent.current === consent.denied ? 'timeout' : 'known',
                    pending: consent.pending !== null,
                    settings: {
                        provider: providerSettings.provider,
                        mappings: providerSettings.mappings || {},
                        timeoutInMs: consent.timeoutInMs,
                        features: consent.featureRules,
                        storage: {requires: consent.storageRequirement},
                        data: consent.dataRules
                    },
                    permissions: permissions,
                    levels: levels,
                    features: features
                });
            },

            /**
             * Synchronous consumers use the latest provider snapshot, denying unknown permissions.
             * Operations that can wait must use evaluateOperation instead.
             */
            getDecision: function (feature) {
                return _private.consent.snapshot(feature);
            },

            /**
             * A null decision preserves legacy behavior when consent was not enabled.
             */
            evaluateOperation: function (feature, callback) {
                _private.consent.validateFeature(feature);
                if (this.isEnabled()) {
                    this.evaluate(feature, callback);
                } else {
                    callback(null);
                }
            },

            /**
             * Customer collectors consult the operation's user-data permissions before reading a field.
             * Null permissions preserve legacy collection when consent is disabled.
             */
            isFieldAllowed: function (path, permissions) {
                if (typeof path !== 'string' || path === '') {
                    return false;
                } else if (permissions === null) {
                    return true;
                } else if (!$.isPlainObject(permissions)) {
                    return false;
                }
                const consent = _private.consent;
                path = consent.normalizeDataPath(path);
                const denied = permissions.deniedFields || [];
                if (denied.some(function (field) {
                    const normalized = consent.normalizeDataPath(field);
                    return path === normalized || path.indexOf(normalized + '.') === 0;
                })) {
                    return false;
                } else if ((permissions.allowedFields || []).some(function (field) {
                    return consent.normalizeDataPath(field) === path;
                })) {
                    return true;
                } else if (path === 'sessionId' || path === 'additional.identifiers.browserId') {
                    return permissions.identifiers === true;
                } else if (/^(additional\.(identifiers|splitTests|journey))(\.|$)/.test(path)) {
                    return permissions.profile === true && permissions.identifiers === true;
                } else {
                    return permissions.profile === true;
                }
            },

            createDeniedError: function (feature) {
                const error = new Error('Consent denied for ' + feature + '.');
                error.code = 'CONSENT_DENIED';
                return error;
            },

            /**
             * Returns a copy containing only permitted user fields. Unlinked requests get fresh IDs.
             */
            filterUser: function (user, decision) {
                const value = $.isPlainObject(user) ? user : {};
                if (decision === null) {
                    return $.extend(true, {}, value);
                }
                const ids = decision.userData.identifiers;
                const profile = decision.userData.profile;
                const allowed = _private.consent.copyAllowedUserFields(value, decision.userData.allowedFields || []);
                const result = profile ? $.extend(true, {}, value) : {};
                if (ids) {
                    if (typeof value.sessionId === 'string') {
                        result.sessionId = value.sessionId;
                    }
                    if (Array.isArray(value.sessionIds) && value.sessionIds.every(function (id) {
                        return typeof id === 'string';
                    })) {
                        result.sessionIds = value.sessionIds.slice();
                    }
                    const browserId = value.additional && value.additional.identifiers &&
                        value.additional.identifiers.browserId;
                    result.additional = $.extend(true, {}, result.additional, {
                        identifiers: typeof browserId === 'string' ? {browserId: browserId} : {}
                    });
                } else {
                    delete result.sessionIds;
                    result.sessionId = BreinifyUtil.uuid();
                    result.additional = $.extend(true, {}, result.additional);
                    // replace, rather than merge, identifier aliases supplied by integrations
                    result.additional.identifiers = {browserId: BreinifyUtil.uuid()};
                    delete result.additional.splitTests;
                    delete result.additional.journey;
                }
                return _private.consent.removeDeniedUserFields($.extend(true, result, allowed),
                    decision.userData.deniedFields || []);
            },

            /**
             * Strips recognized identity fields from content payloads, including nested user overrides.
             * Preference-management payloads are explicit visitor instructions and are not enriched.
             */
            filterPayload: function (payload, decision) {
                if (decision === null || decision.feature === this.features.PREFERENCE_MANAGEMENT) {
                    return $.extend(true, {}, payload);
                }
                const consent = this;
                const identity = /^(browserId|sessionId|sessionIds|deviceId|userId|userIds|email|emails|md5Email|phone|firstName|lastName|dateOfBirth|twitterId|ipAddress|location|latitude|longitude|identifiers|profile|journey|splitTests|msid|markerSessionId|userAgent|referrer)$/i;
                const visit = function (value) {
                    if (Array.isArray(value)) {
                        return value.map(visit);
                    } else if (!$.isPlainObject(value)) {
                        return value;
                    }
                    const result = {};
                    Object.keys(value).forEach(function (key) {
                        if (key === 'user') {
                            result[key] = consent.filterUser(value[key], decision);
                        } else if (/^(browserId|sessionId)$/i.test(key)) {
                            result[key] = decision.userData.identifiers ? value[key] : BreinifyUtil.uuid();
                        } else if (/^sessionIds$/i.test(key)) {
                            if (consent.isFieldAllowed('sessionIds', decision.userData) && Array.isArray(value[key]) &&
                                value[key].every(function (id) { return typeof id === 'string'; })) {
                                result[key] = value[key].slice();
                            }
                        } else if (identity.test(key) && !decision.userData.profile) {
                            // content context survives; recognized personal data does not
                        } else {
                            result[key] = visit(value[key]);
                        }
                    });
                    return result;
                };
                return visit(payload);
            },

            /**
             * Evaluates a registered feature; concurrent callers share the pending permission query.
             */
            evaluate: function (feature, callback) {
                const consent = _private.consent;
                consent.validateFeature(feature);
                if (typeof callback !== 'function') {
                    throw new TypeError('Consent evaluation requires a callback.');
                }
                const activeGeneration = consent.generation;
                const rule = consent.featureRules[feature];
                const storageRequirement = consent.storageRequirement;
                consent.readPermissions(function (permissions) {
                    const decision = consent.createDecision(feature, permissions, rule, storageRequirement, activeGeneration);
                    callback(decision);
                });
            },

            /**
             * Evaluates a registered feature and supplies the decision to the matching callback.
             */
            isGranted: function (feature, onGranted, onDenied) {
                _private.consent.validateFeature(feature);
                if (typeof onGranted !== 'function') {
                    throw new TypeError('A consent check requires an onGranted callback.');
                } else if (typeof onDenied !== 'undefined' && typeof onDenied !== 'function') {
                    throw new TypeError('The onDenied callback must be a function when supplied.');
                }

                this.evaluate(feature, function (decision) {
                    if (decision.granted) {
                        onGranted(decision);
                    } else if (typeof onDenied === 'function') {
                        onDenied(decision);
                    }
                });
            },

            /**
             * Observes permission changes and returns an unsubscribe function.
             */
            onChange: function (listener) {
                const consent = _private.consent;
                if (typeof listener !== 'function') {
                    throw new TypeError('A consent observer must be a function.');
                }
                const subscription = function (value) {
                    listener(value);
                };
                consent.listeners.push(subscription);
                return function () {
                    const index = consent.listeners.indexOf(subscription);
                    if (index !== -1) {
                        consent.listeners.splice(index, 1);
                    }
                };
            }
        },

        _init: function () {
            _private.domObserver.init();
        },

        cookies: {
            sessionId: 'x-breinify-uuid',
            browserId: 'x-breinify-bid',
            referrerKey: 'x-breinify-rfr',
            delayedActivities: 'x-breinify-delayed'
        },

        constants: {
            errors: {
                prefix: {
                    validation: '[VALIDATION] ',
                    api: '[API] ',
                    assets: '[ASSETS] '
                }
            }
        },

        out: {
            console: window.console,
            supportsLogging: typeof window.console === 'object' && typeof window.console.log === 'function',
            supportsGroup: typeof window.console === 'object' && typeof window.console.log === 'function',

            normalizeErrorMessage(error) {

                if (error == null) {
                    return 'Unknown error';
                }
                // Native Error or subclass
                else if (error instanceof Error) {
                    return error.stack || error.message || error.toString();
                }
                // Plain string
                else if (typeof error === 'string') {
                    return error;
                }
                // Objects with a message
                else if (typeof error === 'object' && typeof error.message === 'string') {
                    try {
                        return JSON.stringify(error);
                    } catch (e) {
                        return error.message;
                    }
                }
                // Anything else (number, boolean, symbol, etc.)
                else {
                    try {
                        return JSON.stringify(error);
                    } catch (e) {
                        return String(error);
                    }
                }
            },

            log: function (logLevel, message) {

                if (!BreinifyUtil.internal.isDevMode()) {
                    // do nothing, we are not in dev mode
                    return;
                }

                // determine if we have passed parameters with the message, or we should check the unknowns
                let params;
                if (typeof message === 'string') {
                    params = [].slice.call(arguments, 1);
                } else {
                    params = message;
                }

                params[0] = '[Breinify] ' + params[0];

                if (!this.supportsLogging) {
                    // do nothing, we cannot do anything
                } else if (logLevel === 'error') {
                    if (typeof this.console.error === 'function') {
                        this.console.error.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'warn') {
                    if (typeof this.console.warn === 'function') {
                        this.console.warn.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'info') {
                    if (typeof this.console.info === 'function') {
                        this.console.info.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'debug') {
                    if (typeof this.console.debug === 'function') {
                        this.console.debug.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'trace') {
                    this.console.log.apply(this.console, params);
                }
            },

            error: function (message) {
                this.log('error', arguments);
            },

            warn: function (message) {
                this.log('warn', arguments);
            },

            info: function (message) {
                this.log('info', arguments);
            },

            debug: function (message) {
                this.log('debug', arguments);
            },

            trace: function (message) {
                this.log('trace', arguments);
            }
        },

        dataSanitizer: {
            /**
             * Applies an optional customer sanitizer to a copy of the completed data object.
             * Missing methods preserve existing behavior. Invalid results and exceptions reject the data.
             */
            apply: function (method, value) {
                try {
                    const customization = scope.Breinify.plugins._getCustomization(
                        dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER);
                    if (customization === null || typeof customization[method] === 'undefined') {
                        return value;
                    } else if (typeof customization[method] !== 'function' || !$.isPlainObject(value)) {
                        return null;
                    }
                    const copy = $.extend(true, {}, value);
                    const result = customization[method](copy);
                    return $.isPlainObject(result) ? result : null;
                } catch (error) {
                    // never fall back to unsanitized data or log potentially sensitive exception details
                    return null;
                }
            },

            hasReferrerSanitizer: function () {
                try {
                    const customization = scope.Breinify.plugins._getCustomization(
                        dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER);
                    return customization !== null && typeof customization.sanitizeReferrerHistory !== 'undefined';
                } catch (error) {
                    return true;
                }
            },

            sanitizeActivityTags: function (tags, decision) {
                const sanitized = this.apply('sanitizeActivityTags', tags);
                return sanitized === null ? null : BreinifyUtil.consent.filterPayload(sanitized, decision);
            },

            sanitizeReferrerHistory: function (history) {
                return this.apply('sanitizeReferrerHistory', history);
            }
        },

        loc: {

            createGetParameter: function (value) {
                try {
                    value = btoa(JSON.stringify(value));

                    return '.' + value
                        .replace(/\+/g, '~')
                        .replace(/\//g, '-')
                        .replace(/=/g, '_');
                } catch (e) {
                    return null;
                }
            },

            parseGetParameter: function (name, value) {

                let base64;
                if (typeof value !== 'string') {
                    return null;
                } else if (value.charAt(0) === '.') {
                    base64 = value.substr(1)
                        .replace(/~/g, '+')
                        .replace(/-/g, '/')
                        .replace(/_/g, '=');
                } else {
                    base64 = decodeURIComponent(value);
                }

                try {
                    return JSON.parse(atob(base64));
                } catch (e) {
                    return null;
                }
            },

            params: function (paramListSeparator, paramSeparator, paramSplit, url) {
                const currentQuery = typeof url !== 'string' &&
                    (typeof paramListSeparator !== 'string' || paramListSeparator === '?') &&
                    (typeof paramSeparator !== 'string' || paramSeparator === '&') &&
                    (typeof paramSplit !== 'string' || paramSplit === '=');
                if (currentQuery) {
                    try {
                        const urlSearchParams = new URLSearchParams(window.location.search);
                        const result = {};
                        urlSearchParams.forEach(function (value, key) {
                            result[key] = value;
                        });
                        return result;
                    } catch (e) {
                        // use the legacy parser when URLSearchParams is unavailable
                    }
                }

                // explicit URLs and custom separators must not be replaced with the current page query
                // if the url is not passed in we use a special decoding for HTML entities
                // to avoid this, just pass in the url
                if (typeof url !== 'string') {
                    let decoder = document.createElement('textarea');
                    decoder.innerHTML = this.url();
                    url = decoder.value;
                }

                paramListSeparator = typeof paramListSeparator === 'string' ? paramListSeparator : '?';
                paramSeparator = typeof paramSeparator === 'string' ? paramSeparator : '&';
                paramSplit = typeof paramSplit === 'string' ? paramSplit : '=';

                let paramListSeparatorPos = url.indexOf(paramListSeparator);
                if (paramListSeparatorPos < 0) {
                    return {};
                }

                let paramsUrl = url.substring(paramListSeparatorPos + 1);
                let paramStrs = paramsUrl.split(paramSeparator);
                if (paramStrs.length === 0) {
                    return {};
                }

                let result = {};
                for (let i = 0; i < paramStrs.length; i++) {
                    let paramStr = paramStrs[i];
                    let paramVals = paramStr.split(paramSplit);

                    let paramName = decodeURIComponent(paramVals[0]);

                    if (paramVals.length === 2) {
                        result[paramName] = decodeURIComponent(paramVals[1]);
                    } else {
                        result[paramName] = null;
                    }
                }

                return result;
            },

            hasParam: function (param, paramListSeparator, paramSeparator, paramSplit, url) {
                let params = this.params(paramListSeparator, paramSeparator, paramSplit, url);

                return this.isParam(param, params);
            },

            isParam: function (param, params) {
                return $.isPlainObject(params) && params !== null && params.hasOwnProperty(param) && typeof params[param] === 'string';
            },

            paramIs: function (expected, param, paramListSeparator, paramSeparator, paramSplit, url) {
                let parsedParam = this.parsedParam(typeof expected, param, paramListSeparator, paramSeparator, paramSplit, url);
                return parsedParam === expected;
            },

            parsedParam: function (expectedType, param, paramListSeparator, paramSeparator, paramSplit, url) {
                let value = this.param(param, paramListSeparator, paramSeparator, paramSplit, url);

                if (value === null) {
                    return null;
                } else {
                    let parsed;
                    if (expectedType === 'string') {
                        parsed = value;
                    } else if (expectedType === 'number') {
                        parsed = _private.parseNumber(value);
                    } else if (expectedType === 'boolean') {
                        parsed = _private.parseBoolean(value);
                    } else if (expectedType === 'json') {
                        try {
                            parsed = JSON.parse(value);
                        } catch (e) {
                            return null;
                        }
                    } else {
                        return null;
                    }

                    return parsed;
                }
            },

            param: function (param, paramListSeparator, paramSeparator, paramSplit, url) {
                let params = this.params(paramListSeparator, paramSeparator, paramSplit, url);

                if (this.isParam(param, params)) {
                    return params[param];
                } else {
                    return null;
                }
            },

            url: function () {
                return window.location.href;
            },

            extract: function (url) {
                let urlRegEx = /^(?:(https?):\/)?\/?(?:([\-\w]+):([\-\w]+)@)?([^:\/\s]+)(?::(\d+))?((?:\/[\-\w]+)*\/(?:[\w()\-.]+[^#?\s]?)?)?((?:.*)?(?:#[\w\-]+)?)$/g;
                let match = urlRegEx.exec(url);

                if (match === null) {
                    return null;
                } else {
                    return {
                        full: match[0] === '' || typeof match[0] === 'undefined' ? null : match[0],
                        protocol: match[1] === '' || typeof match[1] === 'undefined' ? null : match[1],
                        username: match[2] === '' || typeof match[2] === 'undefined' ? null : match[2],
                        password: match[3] === '' || typeof match[3] === 'undefined' ? null : match[3],
                        domain: match[4] === '' || typeof match[4] === 'undefined' ? null : match[4],
                        port: match[5] === '' || typeof match[5] === 'undefined' ? null : parseInt(match[5], 10),
                        path: match[6] === '' || typeof match[6] === 'undefined' ? null : match[6],
                        parameters: match[7] === '' || typeof match[7] === 'undefined' ? null : match[7]
                    }
                }
            },

            matches: function (regEx) {
                regEx = typeof regEx === 'string' ? new RegExp(regEx) : regEx;

                return this.url().match(regEx);
            }
        },

        cookie: {
            cookieDomain: null,

            /**
             * Gets all the cookies currently defined and accessible or an empty object if there aren't any.
             * @returns {object} the found cookies
             */
            all: function () {
                let strCookie = document.cookie;

                let result = {};
                if ('' !== strCookie.trim()) {
                    let cookies = strCookie.split(';');

                    for (let i = 0; i < cookies.length; i++) {
                        let cookie = cookies[i];

                        while (cookie.charAt(0) === ' ') {
                            cookie = cookie.substring(1);
                        }

                        let sepPosition = cookie.indexOf('=');
                        if (sepPosition < 0) {
                            result[cookie] = null;
                        } else {
                            let name = cookie.substring(0, sepPosition);
                            result[name] = cookie.substring(sepPosition + 1, cookie.length);
                        }
                    }
                }

                Object.keys(result).forEach(function (name) {
                    if (!_private.consent.storageAllowed(name, 'read')) {
                        delete result[name];
                    }
                });
                return result;
            },

            reset: function (name, specDomain) {
                this.set(name, '', -1, false, specDomain);
                this.set(name, '', -1, true, specDomain);
            },

            setJson: function (name, json, expiresInDays, global, specDomain, httpsOnly) {
                if ($.isPlainObject(json)) {
                    try {
                        let strJson = JSON.stringify(json);

                        // the stringified JSON may contain invalid characters, so lets replace these
                        let replacedJson = strJson.replace(/[\u00A0-\u2666]/g, function (c) {
                            return '&#' + c.charCodeAt(0) + ';';
                        });

                        // finally let's encode it to a base64 encoded string
                        let encJson = btoa(replacedJson);
                        this.set(name, encJson, expiresInDays, global, specDomain, httpsOnly);
                    } catch (e) {
                        this.reset(name, specDomain);
                    }
                } else {
                    this.reset(name, specDomain);
                }
            },

            getJson: function (name) {
                if (this.check(name)) {
                    try {
                        return JSON.parse(atob(this.get(name)));
                    } catch (e) {
                        return null;
                    }
                } else {
                    return null;
                }
            },

            set: function (name, value, expiresInDays, global, specDomain, httpsOnly, specSamesite) {
                if (!(expiresInDays < 0) && !_private.consent.storageAllowed(name, 'write')) {
                    return;
                }

                let expires;
                if (typeof expiresInDays === 'number') {
                    let d = new Date();
                    d.setTime(d.getTime() + (expiresInDays * 24 * 60 * 60 * 1000));
                    expires = '; expires=' + d.toUTCString();
                } else {
                    expires = '';
                }

                let domain;
                if (typeof specDomain === 'string') {
                    domain = '; domain=' + specDomain;
                } else {
                    domain = '';
                }

                let secure;
                if (httpsOnly === false) {
                    secure = '';
                } else if (httpsOnly === true || scope.Breinify.config()['cookieHttpsOnly'] === true) {
                    secure = '; secure';
                } else {
                    secure = '';
                }

                let samesite;
                if (typeof specSamesite === 'string' && specSamesite.trim() !== '') {
                    samesite = specSamesite;
                } else {
                    samesite = scope.Breinify.config()['cookieSameSite'];
                }
                if (typeof samesite === 'string' && samesite.trim() !== '') {
                    samesite = '; samesite=' + samesite;
                } else {
                    samesite = '';
                }

                let path = global === true ? '; path=/' : '';
                document.cookie = name + '=' + value + expires + domain + path + secure + samesite;
            },

            get: function (name) {
                if (!_private.consent.storageAllowed(name, 'read')) {
                    return null;
                }
                let cookies = this.all();

                if (cookies.hasOwnProperty(name)) {
                    return cookies[name];
                } else {
                    return null;
                }
            },

            check: function (cookie) {
                return this.get(cookie) !== null;
            },

            domain: function () {

                if (this.cookieDomain !== null) {
                    return this.cookieDomain;
                }

                // check if one is configured
                let configuredDomain = scope.Breinify.config()['cookieDomain'];
                if (typeof configuredDomain === 'string' && configuredDomain.trim() !== '') {
                    this.cookieDomain = '.' + configuredDomain;
                    return this.cookieDomain;
                }

                let url = BreinifyUtil.loc.extract(BreinifyUtil.loc.url());

                let domParts = url !== null && typeof url.domain === 'string' ? url.domain.split('.') : [];
                let domPartsLen = domParts.length;

                // local domain
                if (domPartsLen === 0) {
                    this.cookieDomain = null;
                }
                // any domain like localhost or just a server's name
                else if (domPartsLen === 1) {
                    if (domParts[0] === 'localhost') {
                        return null;
                    } else {
                        this.cookieDomain = '.' + domParts[0];
                    }
                }
                    // even if this is the most common case it gets tricky (because of all the co.uk)
                // we have two or more parts (so keep the last two), i.e., .[toplevel].[ending]
                else {
                    let possibleEnding = domParts[domPartsLen - 2] + '.' + domParts[domPartsLen - 1];

                    // there are possible domain-endings with larger 6, but honestly when this is the case
                    // use the configuration (cookieDomain)
                    if (domPartsLen === 2 || possibleEnding.length > 6) {
                        this.cookieDomain = '.' + possibleEnding;
                    } else {
                        this.cookieDomain = '.' + domParts[domPartsLen - 3] + '.' + possibleEnding;
                    }
                }

                // there are some special domains to handle
                // 1. .pantheonsite.io: https://pantheon.io/docs/cookies#setting-cookies-for-platform-domains
                if ('.pantheonsite.io' === this.cookieDomain) {
                    if (domPartsLen >= 3) {
                        this.cookieDomain = '.' + domParts[domPartsLen - 3] + this.cookieDomain;
                    }
                }

                return this.cookieDomain;
            }
        },

        internal: {
            errors: {
                /*
                 * Reserves one of at most 20 reporting attempts for the supplied state and page key.
                 * Repeated errors are identified by context, message, and first stack frame. A state with an
                 * errors WeakSet also deduplicates the same error object across different execution boundaries.
                 * Use separate states for independent budgets. A changed page key resets the supplied state.
                 * Reserve before mapping or sending so declined and failed reports also consume an attempt.
                 * Returns false for a duplicate or exhausted budget; it does not suppress execution itself.
                 */
                reserveReport: function (state, page, error, contextKey) {
                    if (state.page !== page) {
                        state.page = page;
                        state.keys.clear();
                        if (state.errors) state.errors = new WeakSet();
                    }
                    if (state.keys.size >= 20 || state.errors?.has(error)) return false;

                    const stack = error?.stack;
                    const origin = typeof stack === 'string'
                        ? stack.split('\n', 2).join('\n') : String(error);
                    const key = contextKey + ':' + origin;
                    // remember duplicates too, so an outer catch cannot report them under a different context
                    if (state.errors) state.errors.add(error);
                    if (state.keys.has(key)) return false;

                    state.keys.add(key);
                    return true;
                },

                /*
                 * Calls the execution-error reporter from a catch handler while preserving normal recovery.
                 * Use only for unexpected execution failures; expected service and validation failures belong
                 * to the caller's normal error handling. Returns false if reporting is unavailable or throws.
                 */
                reportExecutionError: function (error, context) {
                    try {
                        if (typeof scope.Breinify?.reportExecutionError !== 'function') return false;
                        return scope.Breinify.reportExecutionError(error, context);
                    } catch (reportingError) {
                        return false;
                    }
                }
            },
            isDevMode: function () {

                // we just assume that there is a variable set in the sessionStorage in Dev-Mode
                try {
                    return BreinifyUtil.storage.getItem('session', 'breinify') === 'true';
                } catch (e) {
                    return false;
                }
            },

            segment: function (apiToken, payload, cb, timeout) {

                this.token(apiToken, payload, function (error, data) {
                    if (error != null) {
                        cb(error);
                    } else if (typeof data.group !== 'string' || data.group.trim() === '') {
                        cb(new Error('Unexpected group information.'));
                    } else {
                        cb(null, {
                            group: data.group,
                            attachedData: $.isPlainObject(data.attachedData) ? data.attachedData : {}
                        });
                    }
                }, timeout);
            },

            token: function (apiToken, payload, cb, timeout, feature) {
                const consent = BreinifyUtil.consent;
                feature = typeof feature === 'string' ? feature : consent.features.CONTENT_TOKENS;
                consent.evaluateOperation(feature, function (decision) {
                    if (decision !== null && !decision.granted) {
                        cb(consent.createDeniedError(feature));
                        return;
                    }
                    BreinifyUtil.internal._token(apiToken, consent.filterPayload(payload, decision), cb, timeout);
                });
            },

            _token: function (apiToken, payload, cb, timeout) {
                $.ajax({
                    'url': 'https://api.breinify.com/res/' + apiToken,
                    'type': 'GET',
                    'crossDomain': true,
                    'data': payload,
                    'success': function (data) {

                        if (!$.isPlainObject(data)) {
                            cb(new Error('Unexpected data response.'));
                        } else if (typeof data.responseCode !== 'number' || data.responseCode !== 200) {
                            cb(new Error('Failed response (code: ' + data.responseCode + '): ' + JSON.stringify(data)));
                        } else if (!$.isPlainObject(data.payload)) {
                            cb(new Error('Unexpected payload.'));
                        } else {
                            cb(null, data.payload);
                        }
                    },
                    'error': function (jqXHR, text) {

                        let err;
                        try {
                            err = new Error(text + ' (status: ' + jqXHR.status + ', error: ' + jqXHR.statusText + ', details: ' + jqXHR.responseText + ')');
                        } catch (e) {
                            err = e;
                        }

                        cb(err);
                    },
                    'timeout': typeof timeout === 'number' ? timeout : 15000
                });
            },

            cbCollector: function (collection) {
                return $.extend({
                    _expectedCounter: null,
                    _errorCounter: 0,
                    _resultCounter: 0,
                    _errors: {},
                    _results: {},
                    _callback: function (errors, results) {
                    },
                    _check: function () {
                        if (this._expectedCounter === null) {
                            this._expectedCounter = 0;
                            for (let key in this) {
                                if (key.indexOf('_') !== 0 && this.hasOwnProperty(key)) {
                                    this._expectedCounter++;
                                }
                            }
                        }

                        // check if we are done
                        if (this._errorCounter + this._resultCounter === this._expectedCounter) {
                            this._callback(this._errorCounter > 0 ? this._errors : null, this._resultCounter > 0 ? this._results : {});
                        }
                    },
                    _set: function (property, error, data) {
                        if (error === null) {
                            this._results[property] = data;
                            this._resultCounter++;
                        } else {
                            this._errors[property] = error;
                            this._errorCounter++;
                        }

                        this._check();
                    }
                }, collection);
            },

            runExternaljQuery: function (plugin, func) {
                const _self = this;

                let executed = false;
                if ($.isFunction(window.$)) {
                    if (plugin === 'jquery') {
                        func();
                        executed = true;
                    } else if ($.isFunction(window.$.fn[plugin])) {
                        func();
                        executed = true;
                    }
                }

                if (executed === false) {
                    setTimeout(function () {
                        _self.runExternaljQuery(plugin, func);
                    }, 25);
                }
            }
        },

        dom: {

            isNodeType: function (el, nodeTypes) {
                return _private.isNodeType(el, nodeTypes);
            },

            getTagName: function ($el) {
                let tagName = $el === null ? null : BreinifyUtil.isNonEmptyString($el.prop('tagName'));
                return tagName === null ? 'no tag' : tagName.toLowerCase();
            },

            determineElementType: function ($el, mapper) {
                const tagName = this.getTagName($el);

                // apply any mapper first if one is specified
                if ($.isFunction(mapper)) {
                    const elementType = BreinifyUtil.isNonEmptyString(mapper(tagName, $el));
                    if (elementType !== null) {
                        return elementType;
                    }
                }

                switch (tagName) {
                    case 'a':
                        return 'anchor (' + tagName + ')';
                    case 'img':
                        return 'image (' + tagName + ')';
                    case 'div':
                        return 'block (' + tagName + ')';
                    case 'span':
                        return 'inline (' + tagName + ')';
                    default:
                        return 'miscellaneous (' + tagName + ')';
                }
            },

            addModification: function (modificationId, modification) {
                _private.domObserver.addModification(modificationId, modification);
            },

            removeModification: function (modificationId) {
                delete _private.domObserver.modifications[modificationId];
            },

            addClassChangeObserver: function ($el, callback) {
                _private.domObserver.addClassChangeObserver($el, callback);
            },

            addClickObserver: function (selector, name, settings, callback) {
                _private.clickObserver.add(selector, name, settings, callback);
            },

            attachByOperation: function (operation, $anchor, $el) {
                operation = BreinifyUtil.isNonEmptyString(operation);
                if (operation === null) {
                    return false;
                } else if (!($anchor instanceof $) || $anchor.length === 0) {
                    return false;
                } else {
                    operation = operation.trim().toLowerCase()
                }

                // determine the operation
                if (operation === 'replace') {
                    operation = 'replaceWith';
                } else if ($.inArray(operation, ['before', 'after', 'prepend', 'append']) === -1) {
                    return false;
                } else {
                    // we have an operation which is valid and does not need renaming
                }

                // if we made it here, we have a valid operator and can execute it on the anchor, if available
                if ($.isFunction($anchor[operation])) {
                    $anchor[operation]($el);
                    return true;
                } else {
                    return false;
                }
            },

            /**
             * Applies content at an anchor using the standard DOM operation
             * vocabulary. This extends {@link #attachByOperation} with the
             * `replaceContent` operation and the choice between HTML and text
             * content, while keeping all structural operations in one place.
             *
             * Supported operations:
             * - replace
             * - replaceContent
             * - before
             * - after
             * - prepend
             * - append
             *
             * @param {string} operation the operation to apply
             * @param {jQuery} $anchor the single anchor element
             * @param {string|Node|jQuery} content the content to apply
             * @param {boolean} allowHtml true to interpret string content as HTML
             * @returns {boolean} true if the operation was applied
             */
            applyContentByOperation: function (operation, $anchor, content, allowHtml) {
                operation = BreinifyUtil.isNonEmptyString(operation);
                if (operation === null || !($anchor instanceof $) || $anchor.length !== 1 ||
                    content === null || typeof content === "undefined") {
                    return false;
                }

                operation = operation.trim().toLowerCase();
                const isNode = typeof content === "object" &&
                    typeof content.nodeType === "number";
                const anchor = $anchor.get(0);
                const insertHtml = function (position) {
                    if (BreinifyUtil.dom.isNodeType(anchor, 1) !== true ||
                        typeof anchor.insertAdjacentHTML !== "function") {
                        return false;
                    }

                    anchor.insertAdjacentHTML(position, String(content));
                    return true;
                };
                try {
                    if (operation === "replacecontent") {
                        if (isNode || content instanceof $) {
                            return false;
                        } else if (BreinifyUtil.dom.isNodeType(anchor, 1) !== true) {
                            return false;
                        } else if (allowHtml === true) {
                            anchor.innerHTML = String(content);
                        } else {
                            anchor.textContent = String(content);
                        }

                        return true;
                    }

                    if (isNode || content instanceof $) {
                        return this.attachByOperation(operation, $anchor, content);
                    } else if (allowHtml === true) {
                        if (operation === "replace") {
                            if (!anchor.parentNode || insertHtml("beforebegin") !== true) {
                                return false;
                            }

                            anchor.parentNode.removeChild(anchor);
                            return true;
                        } else if (operation === "before") {
                            return insertHtml("beforebegin");
                        } else if (operation === "after") {
                            return insertHtml("afterend");
                        } else if (operation === "prepend") {
                            return insertHtml("afterbegin");
                        } else if (operation === "append") {
                            return insertHtml("beforeend");
                        }

                        return false;
                    } else if (typeof document !== "object" ||
                        typeof document.createTextNode !== "function") {
                        return false;
                    }

                    return this.attachByOperation(
                        operation,
                        $anchor,
                        document.createTextNode(String(content))
                    );
                } catch (e) {
                    return false;
                }
            }
        },

        user: {
            /**
             * Sanitizes the final assembled user and reapplies the operation's consent restrictions.
             */
            sanitize: function (user, decision) {
                decision = typeof decision === 'undefined'
                    ? BreinifyUtil.consent.getDecision('activities') : decision;
                const sanitized = BreinifyUtil.dataSanitizer.apply('sanitizeUser', user);
                return sanitized === null ? null : BreinifyUtil.consent.filterUser(sanitized, decision);
            },

            browserId: null,
            sessionId: null,
            splitTestData: null,
            referrerData: null,
            referrerDataResolved: false,
            referrerSessionId: null,
            referrerUrl: null,

            /**
             * Use when only the activity's splitTest label is needed; use applySplitTestTags for all attribution tags.
             * The backend requires "test name (instance)": omitting the instance can exclude valid clicks from metrics.
             * Always pass the assignment that rendered the experience, not a newer stored assignment.
             * Does not read storage or change the assignment. Returns null without a test name,
             * or the bare name without an instance, matching legacy activity-tag behavior.
             * Backend instance attribution requires a nonempty selectedInstance.
             *
             * @param assignment the splitTestData object containing testName and selectedInstance
             * @returns {string|null} the test name followed by the assigned instance in parentheses
             */
            createSplitTestActivityTag: function (assignment) {
                if (!$.isPlainObject(assignment)) {
                    return null;
                }

                const test = BreinifyUtil.isNonEmptyString(assignment.testName);
                const instance = BreinifyUtil.isNonEmptyString(assignment.selectedInstance);
                return test === null ? null : test + (instance === null ? '' : ' (' + instance + ')');
            },

            /**
             * Sets splitTest, group and groupType together, preserving unrelated tags and returning the same object.
             * Pass response.splitTestData or explicit testName, selectedInstance, groupDecision and isControlGroup values
             * in an assignment object. The legacy isControl flag is supported when isControlGroup is absent.
             * Missing or invalid assignments leave tags unchanged unless a defaults object is supplied.
             * Inactive assignments use the default group; named groups are never assumed to be controls.
             * Neither the assignment nor stored user data is modified.
             *
             * @param tags the activity tags object to update
             * @param assignment the explicit assignment snapshot, or null when no assignment exists
             * @param defaults optional defaultGroup, defaultControlGroup, defaultTestGroup and their group-type values
             * @returns {Object} the supplied tags object
             */
            applySplitTestTags: function (tags, assignment, defaults) {
                if (!$.isPlainObject(tags)) {
                    throw new TypeError('Activity tags must be a plain object.');
                }

                const data = $.isPlainObject(assignment) ? assignment : null;
                if (data === null && !$.isPlainObject(defaults)) {
                    return tags;
                }

                const settings = $.extend({}, {
                    defaultGroup: null,
                    defaultControlGroup: null,
                    defaultTestGroup: null,
                    defaultGroupType: 'none',
                    controlGroupType: 'control',
                    testGroupType: 'test'
                }, $.isPlainObject(defaults) ? defaults : {});

                tags.splitTest = this.createSplitTestActivityTag(data);
                if (data === null || data.active === false) {
                    tags.group = settings.defaultGroup;
                    tags.groupType = settings.defaultGroupType;
                } else {
                    const isControl = typeof data.isControlGroup === 'boolean' ? data.isControlGroup : data.isControl === true;
                    const group = BreinifyUtil.isNonEmptyString(data.groupDecision);
                    tags.group = group === null ? (isControl ? settings.defaultControlGroup : settings.defaultTestGroup) : group;
                    tags.groupType = isControl ? settings.controlGroupType : settings.testGroupType;
                }

                return tags;
            },

            /**
             * Returns current assignments, removing expired entries from memory and storage on every read.
             * Preview assignments also honor expiresAt (epoch milliseconds); reads never extend their lifetime.
             */
            getSplitTestData: function () {
                if (!$.isPlainObject(this.splitTestData)) {
                    BreinifyUtil.storage.init({});
                    this.splitTestData = BreinifyUtil.storage.get(BreinifyUtil.storage.splitTestDataInstanceName);
                    if (!$.isPlainObject(this.splitTestData)) {
                        this.splitTestData = {};
                    }
                }

                // check each read without renewing assignment timestamps, including while the tab stays open
                const now = Date.now();
                const testExpiration = now - (24 * 60 * 60 * 1000);
                let deletedInformation = false;
                for (let key in this.splitTestData) {
                    if (!this.splitTestData.hasOwnProperty(key)) {
                        continue;
                    }

                    const assignment = this.splitTestData[key];
                    const lastUpdated = $.isPlainObject(assignment) ? assignment.lastUpdated : null;
                    const previewExpired = $.isPlainObject(assignment) && assignment.preview === true &&
                        (!Number.isFinite(assignment.expiresAt) || assignment.expiresAt <= now);
                    if (!Number.isFinite(lastUpdated) || lastUpdated < testExpiration || previewExpired) {
                        delete this.splitTestData[key];
                        deletedInformation = true;
                    }
                }

                if (deletedInformation === true) {
                    this.updateSplitTestData(this.splitTestData);
                }

                return this.splitTestData;
            },

            /**
             * This method is used to replace the split-test information of the named split-test. The data looks like:
             * <pre>
             * {
             *   "lastUpdated": <unixTimestamp>, // not needed, will be set by method
             *   "testName": "myTestName",       // not needed, will be set by method
             *   "groupDecision": "Breinify",
             *   "selectedInstance": "theInstance",
             *   "usedEnforcedGroup": false
             * }
             * </pre>
             * Preview assignments additionally include preview: true and expiresAt in epoch milliseconds.
             * The caller supplies their expiry when recording a new assignment, not when inspecting it.
             *
             * @param name the name of the test to replace the data for
             * @param splitTestData the data to replace with
             */
            replaceSplitTestData: function (name, splitTestData) {

                // we allow to pass in the split-test name with the splitTestData
                if ($.isPlainObject(name) && (typeof splitTestData === 'undefined' || splitTestData === null)) {
                    splitTestData = name;
                    name = splitTestData.testName;
                }

                // check if we have valid information at this point
                if (typeof name !== 'string' || !$.isPlainObject(splitTestData)) {
                    return;
                }

                // get the currently stored data, and remove the split-test that is updated
                let currentData = this.getSplitTestData();
                currentData = $.isPlainObject(currentData) ? currentData : {};
                delete currentData[name];

                // if there is no data we just remove the split-test information completely, which already happened
                const newSplitTestData = {};
                if ($.isPlainObject(splitTestData)) {

                    // add the data for the new split-test in as an object with the name of the split-test
                    newSplitTestData[name] = $.extend(true, {}, splitTestData, {
                        testName: name,
                        lastUpdated: new Date().getTime()
                    });
                }

                this.updateSplitTestData($.extend(true, newSplitTestData, currentData));
            },

            /**
             * This method is used to override <b>ALL</b> split-test data with the one provided.
             */
            updateSplitTestData: function (splitTestData) {
                try {
                    BreinifyUtil.storage.update(BreinifyUtil.storage.splitTestDataInstanceName, 30 * 24 * 60, splitTestData);
                    this.splitTestData = splitTestData;
                } catch (e) {
                    // ignore if storage issues arise
                }
            },

            determineApiVersion: function () {
                if ($.isPlainObject(scope.Breinify) &&
                    $.isPlainObject(scope.Breinify.plugins) &&
                    $.isPlainObject(scope.Breinify.plugins.api) &&
                    typeof scope.Breinify.plugins.api.version === 'string' &&
                    scope.Breinify.plugins.api.version.trim() !== '') {
                    return scope.Breinify.plugins.api.version.trim();
                } else {
                    return 'n/a';
                }
            },

            create: function (user, decision) {
                decision = typeof decision === 'undefined'
                    ? BreinifyUtil.consent.getDecision('activities') : decision;
                if (decision !== null && !decision.userData.profile) {
                    const identifiers = decision.userData.identifiers ? {
                        sessionId: this.getSessionId(),
                        additional: {identifiers: {browserId: this.getBrowserId()}}
                    } : {};
                    const fields = decision.userData.allowedFields || [];
                    let allowedUser = {};
                    if (fields.length > 0) {
                        const createUser = scope.Breinify.config()['createUser'];
                        if ($.isFunction(createUser)) {
                            allowedUser = _private.consent.copyAllowedUserFields(createUser(decision.userData), fields);
                        }
                        const lookup = scope.Breinify.plugins._getCustomization(
                            dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_USER_LOOKUP);
                        if (lookup !== null && $.isFunction(lookup.get)) {
                            const lookupUser = _private.consent.copyAllowedUserFields(lookup.get(decision.userData), fields);
                            allowedUser = $.extend(true, {}, allowedUser, lookupUser);
                        }
                        const providedUser = _private.consent.copyAllowedUserFields(user, fields);
                        allowedUser = $.extend(true, {}, allowedUser, providedUser);
                    }
                    const suppliedIds = decision.userData.identifiers
                        ? _private.consent.copyAllowedUserFields(user, ['sessionId', 'additional.identifiers.browserId']) : {};
                    return BreinifyUtil.consent.filterUser($.extend(true, {}, identifiers, suppliedIds, allowedUser), decision);
                }
                const sessionId = decision === null || decision.userData.identifiers ? this.getSessionId() : null;

                let splitTestData;
                try {
                    splitTestData = this.getSplitTestData();
                } catch (e) {
                    splitTestData = null;
                }
                splitTestData = $.isEmptyObject(splitTestData) ? null : splitTestData;

                let referrerData;
                try {
                    referrerData = this.getReferrerData(sessionId);
                } catch (e) {
                    referrerData = null;
                }

                // get the default user
                let defaultUser = {
                    'sessionId': sessionId,
                    'additional': {
                        'apiVersion': this.determineApiVersion(),
                        'splitTests': splitTestData,
                        'journey': referrerData,
                        'identifiers': {
                            'browserId': decision === null || decision.userData.identifiers ? this.getBrowserId() : null
                        }
                    }
                };

                // check for any markers
                let markerSessionId = this.getMarkerSessionId();
                if (markerSessionId !== null) {
                    defaultUser.sessionIds = [markerSessionId];
                }

                // get the create user from the configuration
                let createUser = scope.Breinify.config()['createUser'];
                let createdUser;
                if ($.isFunction(createUser)) {
                    createdUser = decision === null ? createUser() : createUser(decision.userData);
                    createdUser = $.isPlainObject(createdUser) ? createdUser : {};
                } else {
                    createdUser = {};
                }

                // check if we have a Breinify userLookup module
                let userLookUpPlugIn = scope.Breinify.plugins._getCustomization(dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_USER_LOOKUP);
                let userLookupResult;
                if (userLookUpPlugIn === null || !$.isFunction(userLookUpPlugIn.get)) {
                    userLookupResult = {};
                } else {
                    userLookupResult = decision === null ? userLookUpPlugIn.get() : userLookUpPlugIn.get(decision.userData);
                    userLookupResult = $.isPlainObject(userLookupResult) ? userLookupResult : {};
                }

                return BreinifyUtil.consent.filterUser(
                    $.extend(true, {}, createdUser, defaultUser, userLookupResult, user), decision);
            },

            /**
             * Returns the session-entry referrer information for the current page.
             *
             * The entry URL and referrer remain unchanged for the lifetime of the
             * session. The distance increases whenever a different page URL is observed
             * and does not increase when multiple requests create a user while the URL
             * remains unchanged.
             *
             * @param {string} sessionId current Breinify session identifier
             * @returns {Object|null}
             */
            getReferrerData: function (sessionId) {
                if (!_private.consent.storageAllowed('x-breinify-rfr', 'read') ||
                    scope.Breinify.config()['handleReferrer'] !== true) {
                    return null;
                }

                const referrerKey = BreinifyUtil.cookies.referrerKey;
                const currentReferrer = BreinifyUtil.isNonEmptyString(document.referrer);
                const currentHistory = BreinifyUtil.dataSanitizer.sanitizeReferrerHistory({
                    sessionId: sessionId,
                    entryUrl: window.location.href,
                    entryReferrer: currentReferrer,
                    lastUrl: window.location.href,
                    distance: 0
                });
                if (currentHistory === null) {
                    this.referrerData = null;
                    this.referrerDataResolved = false;
                    this.referrerUrl = null;
                    ['local', 'session', 'memory'].forEach(function (type) {
                        try {
                            BreinifyUtil.storage.removeItem(type, referrerKey);
                        } catch (error) {
                            // an unavailable store must not prevent cleanup of the other stores
                        }
                    });
                    try {
                        BreinifyUtil.cookie.reset(referrerKey);
                    } catch (error) {
                        // blocked cookies must not restore rejected history
                    }
                    return null;
                }
                const currentUrl = currentHistory.lastUrl;
                if (!BreinifyUtil.dataSanitizer.hasReferrerSanitizer() && this.referrerDataResolved === true &&
                    this.referrerSessionId === sessionId && this.referrerUrl === currentUrl) {
                    return this.referrerData;
                }

                let storedReferrerData = null;
                let storedValue = null;
                if (_private.storage.getIdentifierStorage().check(referrerKey, true)) {
                    storedValue = BreinifyUtil.isNonEmptyString(_private.storage.getIdentifierStorage().get(referrerKey, true));
                    if (storedValue !== null) {
                        try {
                            const parsed = JSON.parse(storedValue);
                            storedReferrerData = BreinifyUtil.dataSanitizer.sanitizeReferrerHistory(parsed);
                        } catch (error) {
                            storedReferrerData = null;
                        }
                    }
                }

                /*
                 * Sanitize saved history before reusing it, including records written before this
                 * customization was registered. Compare sanitized URLs to avoid counting a stripped
                 * tracking parameter as a new page on every request.
                 */
                if (!$.isPlainObject(storedReferrerData) || storedReferrerData.sessionId !== sessionId ||
                    BreinifyUtil.isNonEmptyString(storedReferrerData.entryUrl) === null ||
                    BreinifyUtil.isNonEmptyString(storedReferrerData.lastUrl) === null ||
                    (storedReferrerData.entryReferrer !== null &&
                        BreinifyUtil.isNonEmptyString(storedReferrerData.entryReferrer) === null) ||
                    !Number.isInteger(storedReferrerData.distance) || storedReferrerData.distance < 0) {
                    storedReferrerData = currentHistory;
                } else if (storedReferrerData.lastUrl !== currentUrl) {
                    storedReferrerData.lastUrl = currentUrl;
                    storedReferrerData.distance++;
                }

                const sanitizedJson = JSON.stringify(storedReferrerData);
                if (storedValue !== sanitizedJson) {
                    const domain = BreinifyUtil.cookie.domain();
                    _private.storage.getIdentifierStorage().set(referrerKey, sanitizedJson, null, true, domain);
                }
                this.referrerData = {
                    entryUrl: storedReferrerData.entryUrl,
                    entryReferrer: storedReferrerData.entryReferrer,
                    distance: storedReferrerData.distance
                };
                this.referrerDataResolved = true;
                this.referrerSessionId = sessionId;
                this.referrerUrl = currentUrl;
                return this.referrerData;
            },

            getBrowserId: function () {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                let cookie = BreinifyUtil.cookies.browserId;
                if (this.browserId !== null) {
                    // nothing to do
                } else if (_private.storage.getIdentifierStorage().check(cookie, false)) {
                    this.browserId = _private.storage.getIdentifierStorage().get(cookie, false);
                } else {
                    this.browserId = BreinifyUtil.uuid();
                    _private.storage.getIdentifierStorage().set(cookie, this.browserId, 10 * 365, true, BreinifyUtil.cookie.domain());
                }

                return this.browserId;
            },

            getSessionId: function () {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                let cookie = BreinifyUtil.cookies.sessionId;

                if (this.sessionId !== null) {
                    // nothing to do
                } else if (_private.storage.getIdentifierStorage().check(cookie, true)) {
                    this.sessionId = _private.storage.getIdentifierStorage().get(cookie, true);
                } else {
                    this.resetSessionId(false);
                }

                return this.sessionId;
            },

            getMarkerSessionId: function () {
                const decision = BreinifyUtil.consent.getDecision('activities');
                if (decision !== null && !decision.userData.profile) {
                    return null;
                }

                let markerSessionId = BreinifyUtil.loc.param('br-msid');
                if (typeof markerSessionId === 'string' && markerSessionId.trim() !== '') {
                    return markerSessionId;
                } else {
                    return null;
                }
            },

            resetSessionId: function (reset) {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                if (reset === true || BreinifyUtil.isEmpty(this.sessionId)) {
                    this.sessionId = BreinifyUtil.uuid();
                }

                let cookie = BreinifyUtil.cookies.sessionId;
                _private.storage.getIdentifierStorage().set(cookie, this.sessionId, null, true, BreinifyUtil.cookie.domain());

                return this.sessionId;
            }
        },

        google: {
            checkAgainDurationInMs: 100,
            checkMaxDurationInMs: 10000,
            _initialPush: null,
            dataLayerEventListener: {},

            addDataLayerEventListener: function (name, listener, replayExisting, checkTime) {
                const _self = this;

                // check if we have a dataLayer available
                if (!$.isArray(window.dataLayer) || !$.isFunction(window.dataLayer.push)) {
                    checkTime = typeof checkTime === 'number' ? checkTime : 0;

                    // we are done and give up
                    if (checkTime > _self.checkMaxDurationInMs) {
                        return;
                    }

                    // if we do not have it yet, we try again in a bit
                    setTimeout(function () {
                        _self.addDataLayerEventListener(name, listener, replayExisting, checkTime + _self.checkAgainDurationInMs);
                    }, _self.checkAgainDurationInMs);

                    return;
                }

                // override the existing listener (next event will be sent to this name)
                _self.dataLayerEventListener[name] = listener;

                // we added the listener but existing events are not pushed, so let's do it, if requested
                if (replayExisting === true) {
                    for (let i = 0; i < window.dataLayer.length; i++) {
                        let oldEvent = window.dataLayer[i];
                        _self._handleEvent(name, listener, oldEvent);
                    }
                }

                // if we already are initialized we can stop, the listener will be handled in the loop
                if (_self._initialPush !== null) {
                    return;
                }

                // keep the original push function
                _self._initialPush = window.dataLayer.push;

                // set a proxy push method
                window.dataLayer.push = function (event) {

                    // trigger the current implementation
                    try {
                        _self._initialPush.call(window.dataLayer, event);
                    } catch (e) {
                        // we ignore any error on the inital push
                    }

                    // trigger the event listeners
                    for (let name in _self.dataLayerEventListener) {
                        if (!_self.dataLayerEventListener.hasOwnProperty(name)) {
                            continue;
                        }

                        // trigger the listening
                        let instance = _self.dataLayerEventListener[name];
                        _self._handleEvent(name, instance, event);
                    }
                };
            },

            _handleEvent: function (name, instance, event) {

                try {
                    if ($.isFunction(instance)) {
                        instance.call(event, name, event);
                    } else if ($.isPlainObject(instance) && $.isFunction(instance.handle)) {
                        if (!$.isFunction(instance.filter) || instance.filter.call(event, name, event) === true) {
                            instance.handle.call(event, name, event);
                        }
                    }
                } catch (e) {
                    console.error('failed to handle event: ' + event, e);
                }
            }
        },

        events: {
            observerInterval: null,
            observables: {},

            click: function (selector, func, onlyOnce) {
                if ($.isFunction(func)) {
                    onlyOnce = typeof onlyOnce === 'boolean' ? onlyOnce : false;

                    if (onlyOnce) {
                        $(selector).one('click', func);
                    } else {
                        $(selector).click(func);
                    }
                }
            },

            pageloaded: function (func) {
                if ($.isFunction(func)) {
                    $(document).ready(func);
                }
            },

            observeDomChange: function (selector, callback) {
                const _self = this;

                let id = BreinifyUtil.uuid();
                this.observables[id] = {
                    selector: selector,
                    callback: typeof callback === 'function' ? callback : null
                };

                if (this.observerInterval === null) {
                    this.observerInterval = setInterval(function () {
                        $.each(_self.observables, function (elId, elParams) {
                            let elSelector = elParams.selector;
                            let elCallback = elParams.callback;

                            $(elSelector).each(function () {
                                let $el = $(this);

                                if ($el.attr('data-brnfy-observation-triggered') !== 'true') {
                                    $el.attr('data-brnfy-observation-triggered', 'true');

                                    if (elCallback !== null) {
                                        elCallback($el);
                                    }
                                }
                            });
                        });
                    }, 50);
                }

                return id;
            },

            removeAllDomObserver: function () {
                this.observables = {};
                clearInterval(this.observerInterval);
                this.observerInterval = null;
            },

            removeDomObserver: function (id) {
                delete this.observables[id];

                // if empty let's clean up
                if ($.isEmptyObject(this.observables)) {
                    clearInterval(this.observerInterval);
                    this.observerInterval = null;
                }
            }
        },

        select: function (cssSelector, childSelector, directChild) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);
            directChild = typeof directChild === 'boolean' ? directChild : false;

            if (directChild) {
                return $el.children(childSelector);
            } else {
                return $el.find(childSelector);
            }
        },

        texts: function (cssSelector, excludeChildren) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);
            excludeChildren = typeof excludeChildren === 'boolean' ? excludeChildren : true;

            let result = [];
            if ($el.length !== 0) {

                $el.each(function () {
                    let content = null;
                    let contentEls = $(this).contents();

                    if (contentEls.length === 0) {
                        content = _private.append(content, _private.determineText(this, excludeChildren));
                    } else {
                        contentEls.each(function () {
                            content = _private.append(content, _private.determineText(this, excludeChildren));
                        });
                    }

                    if (typeof content === 'string') {

                        // remove any multiple spaces
                        content = content.replace(/ ( )+/g, ' ');
                        // remove whitespaces at the start or the end of a line
                        content = content.replace(/(^ +)|( +$)/gm, '');
                        // remove any multiple newlines
                        content = content.replace(/\n(\n)+/g, '\n');
                        content = content.trim();

                        // add the modified result
                        result.push(content);
                    }
                });
            }

            return result;
        },

        text: function (cssSelector, excludeChildren) {
            let texts = this.texts(cssSelector, excludeChildren);
            if (texts.length === 0) {
                return '';
            } else {
                return texts.join('');
            }
        },

        setText: function (cssSelector, text) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);

            if ($el.is('input')) {
                $el.val(text);
            } else {
                $el.text(text);
            }
        },

        /**
         * Creates an MD5 hash for general-purpose uses such as activity deduplication.
         * MD5 email is no longer a supported user identifier.
         *
         * @param value the value to be hashed
         * @returns {string|null} the hashed value, or null if the value was null
         */
        md5: function (value) {
            if (value === null) {
                return null;
            }

            //noinspection JSUnresolvedVariable,JSUnresolvedFunction
            return CryptoJS.MD5(value).toString();
        },

        /**
         * Generates a uuid, thanks to
         * http://stackoverflow.com/questions/105034/create-guid-uuid-in-javascript
         *
         * @returns {string} a generated UUID
         */
        uuid: function () {
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                let r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        },

        /**
         * Checks if the passed value is empty, i.e., is an empty string (trimmed), an empty object, undefined or null.
         * @param val {*} the value to be checked
         * @returns {boolean} true if the value is empty, otherwise false
         */
        isEmpty: function (val) {
            if (val === null) {
                return true;
            }

            let type = typeof val;
            if ('undefined' === type) {
                return true;
            } else if ('object' === type && $.isEmptyObject(val)) {
                return true;
            } else {
                return 'string' === type && '' === val.trim();
            }
        },

        /**
         * Removes quotes from a string, e.g., "Test" => Test
         * @param str the string to remove the quotes from
         * @param {boolean} inclSingle can be true if also single quotes like ' should be removed, be careful something like "Test' would end up to be Test
         * @returns {*} if the passed value is not a string, this value will be returned, otherwise the trimmed str, without any surrounding quotes will be returned
         */
        trimQuotes: function (str, inclSingle) {
            if (str === null || typeof str !== 'string') {
                return str;
            }

            let quotes = inclSingle === true ? '["\']' : '["]';
            let regEx = '^' + quotes + '(.*)' + quotes + '$';
            return str.replace(new RegExp(regEx), '$1');
        },

        ensureSimpleObject: function (obj) {
            if (obj == null) {
                return {};
            } else if (!$.isPlainObject(obj)) {
                return {};
            }

            let cleanedObj = {};
            $.each(obj, function (key, value) {
                let type = typeof value;

                if (value === null || type === 'boolean' || type === 'string' || type === 'number') {
                    cleanedObj[key] = value;
                } else if ($.isArray(value)) {

                    let globalArrType = null;
                    let cleanedArr = [];
                    for (let i = 0; i < value.length; i++) {
                        let arrValue = value[i];
                        let arrType = typeof arrValue;

                        if (
                            // we have a null value
                            arrValue === null ||
                            // or we have an invalid value
                            (arrType !== 'boolean' && arrType !== 'string' && arrType !== 'number') ||
                            // or we have a type that does not match
                            (globalArrType !== null && globalArrType !== arrType)
                        ) {

                            // replace or use the existing null
                            cleanedArr.push(null);
                        } else {

                            // otherwise we have a valid value
                            globalArrType = arrType;
                            cleanedArr.push(arrValue);
                        }
                    }

                    cleanedObj[key] = cleanedArr;
                } else {
                    cleanedObj[key] = null;
                }
            });

            return cleanedObj;
        },

        isSimpleObject: function (obj) {
            if (obj == null) {
                return true;
            } else if (!$.isPlainObject(obj)) {
                return false;
            }

            // check the values of the object
            let result = true;
            $.each(obj, function (key, value) {
                let type = typeof value;
                if (value === null || type === 'boolean' || type === 'string' || type === 'number') {
                    return true;
                } else if ($.isArray(value)) {

                    let globalArrayType = null;
                    $.each(value, function (idx, arrayValue) {
                        let arrayType = typeof arrayValue;

                        if (arrayValue === null) {
                            return true;
                        } else if (arrayType !== 'boolean' && arrayType !== 'string' && arrayType !== 'number') {
                            result = false;
                        } else if (globalArrayType === null) {
                            globalArrayType = arrayType;
                        } else if (globalArrayType !== arrayType) {
                            result = false;
                        }
                        return result;
                    });
                } else {
                    result = false;
                }

                return result;
            });

            return result;
        },

        /**
         * Method to create a valid current unix timestamp.
         * @returns {number} the current unix timestamp (based on the system time)
         */
        unixTimestamp: function () {
            return Math.floor(new Date().getTime() / 1000);
        },

        /**
         * Method to get the current timezone of the user.
         *
         * @returns {string|null} the current timezone or null if it cannot be determined
         */
        timezone: function () {
            try {
                const intlTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
                if (typeof intlTimezone === 'string' && intlTimezone.trim() !== '') {
                    return intlTimezone;
                }
            } catch (e) {
                // ignore and try fallback
            }

            try {
                const timezone = jstz();
                return timezone && typeof timezone.timezone_name === 'string' && timezone.timezone_name.trim() !== '' ? timezone.timezone_name : null;
            } catch (e) {
                return null;
            }
        },

        /**
         * Gets the local date and time of the user. The method is based on the toString method of the Date instance.
         * @returns {string} the current local date and time
         */
        localDateTime: function () {
            return new Date().toString();
        },

        /**
         * Method wrapping up the toLocaleString functionality from JavaScript utilizing by default and fallback the
         * `UTC` timezone.
         * @param date {Date} the date to format
         * @param additional additional parameters passed to the toLocaleString method
         * @returns {string} by default a formatted MM/dd/yyyy is returned, which can be modified by the passed
         * additional parameters
         */
        localString: function (date, additional) {
            let defaultPayload = {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour12: false,
                timeZone: 'UTC'
            };

            // some browser don't support other timeZones
            try {
                return date.toLocaleString('en-US', $.extend(defaultPayload, additional));
            } catch (e) {
                return date.toLocaleString('en-US', defaultPayload);
            }
        },

        deleteNullProperties: function (input) {
            if (!$.isPlainObject(input)) {
                return input;
            }

            for (let property in input) {
                if (input.hasOwnProperty(property)) {
                    if (input[property] === null) {
                        delete input[property];
                    } else if ($.isPlainObject(input[property])) {
                        this.deleteNullProperties(input[property]);
                        if ($.isEmptyObject(input[property])) {
                            delete input[property];
                        }
                    } else {
                        // nothing to do
                    }
                }
            }
        },

        getNestedByPath: function (obj, path) {
            let paths = typeof path === 'string' ? path.split('.') : [];
            for (let pos = 0; pos < paths.length; pos++) {
                if (!$.isPlainObject(obj) || obj === null || typeof obj === 'undefined') {
                    return null;
                }

                let property = paths[pos];
                if (!obj.hasOwnProperty(property)) {
                    return null;
                } else {
                    obj = obj[property];
                }
            }

            if (typeof obj === 'undefined') {
                return null;
            } else {
                return obj;
            }
        },

        getNested: function (obj /*, level1, level2, ... levelN*/) {
            for (let pos = 1; pos < arguments.length; pos++) {
                if (!$.isPlainObject(obj) || obj === null || typeof obj === 'undefined') {
                    return null;
                }

                let property = arguments[pos];
                if (!obj.hasOwnProperty(property)) {
                    return null;
                } else {
                    obj = obj[property];
                }
            }

            if (typeof obj === 'undefined') {
                return null;
            } else {
                return obj;
            }
        },

        endsWith: function (str, suffix) {
            if (str === null && suffix === null) {
                return true;
            } else if (typeof str === 'undefined' && typeof suffix === 'undefined') {
                return true;
            } else if (typeof str !== 'string' || typeof suffix !== 'string') {
                return false;
            } else {
                return str.indexOf(suffix, str.length - suffix.length) !== -1;
            }
        },

        bindjQueryPlugins: function (plugins, jQuery) {
            if (!$.isPlainObject(plugins)) {
                return;
            } else if (typeof jQuery === 'undefined') {
                jQuery = $;
            }

            // first we take the windows jQuery
            let wndjQuery = window.jQuery;
            window.jQuery = jQuery;

            $.each(plugins, function (key, plugin) {
                if ($.isFunction(plugin)) {

                    // the https://learn.jquery.com/plugins/basic-plugin-creation/ indicates that jQuery should
                    // be the expected parameter
                    plugin(jQuery);
                } else {
                    console.error('Unable to load plugin: ' + key);
                }
            });

            window.jQuery = wndjQuery;
        },

        capitalize: function (str) {
            return this.firstLetter(str, false);
        },

        lowerize: function (str) {
            return this.firstLetter(str, true);
        },

        firstLetter: function (str, toLowerCase) {
            if (typeof str !== 'string') {
                return str;
            } else if (str.length === 0) {
                return '';
            } else if (str.length === 1) {
                return toLowerCase === true ? str.toLowerCase() : str.toUpperCase();
            } else {
                let firstLetter = str.charAt(0);
                return (toLowerCase === true ? firstLetter.toLowerCase() : firstLetter.toUpperCase()) + str.substring(1, str.length);
            }
        },

        toNumber: function (value) {
            if (typeof value === 'string') {
                return _private.parseNumber(value);
            } else if (typeof value === 'number') {
                return value;
            } else {
                return NaN;
            }
        },

        isNonEmptyString: function (value) {
            return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
        },

        toPrice: function (price) {
            const nrPrice = this.toNumber(price);
            return typeof nrPrice !== 'number' || isNaN(nrPrice) ? null : +(nrPrice.toFixed(2));
        },

        /**
         * Formats an integer duration using the flat settings supported by the SpEL duration formatter.
         * Defaults: hours through seconds, d/h/min/s/ms labels, a space between components, omitted zero
         * components, and en_US locale. Labels are literal suffixes, including any leading spaces.
         * Optional labelDay/Hour/Minute/Second/Millisecond suffixes apply to components of magnitude one;
         * omitted or null singular labels fall back to the existing plural-named labels.
         * Input units range from days through nanoseconds; output bounds range from days through milliseconds.
         * Remainders below the smallest unit are truncated toward zero. Zero uses the smallest unit;
         * negative values use one leading minus sign unless truncation produces zero.
         * Returns null for invalid inputs/settings or unsafe integer conversion. Does not mutate settings.
         *
         * @param {number} value A safe integer in the supplied unit.
         * @param {string} unit A case-insensitive plural unit name, e.g. minutes.
         * @param {Object} [settings] Flat overrides; null uses defaults. Null/empty locale uses the browser locale.
         * @returns {string|null} Plain text, without HTML or recipe-specific zero handling.
         */
        formatDuration: function (value, unit, settings) {
            if (!Number.isSafeInteger(value) || typeof unit !== 'string' ||
                (settings != null && !$.isPlainObject(settings))) {
                return null;
            }

            const cfg = Object.assign({
                largestUnit: 'hours',
                smallestUnit: 'seconds',
                labelDays: 'd',
                labelHours: 'h',
                labelMinutes: 'min',
                labelSeconds: 's',
                labelMilliseconds: 'ms',
                unitSeparator: ' ',
                omitZeroUnits: true,
                locale: 'en_US'
            }, settings);
            const units = ['days', 'hours', 'minutes', 'seconds', 'milliseconds', 'microseconds', 'nanoseconds'];
            const factors = [86400000000000, 3600000000000, 60000000000, 1000000000, 1000000, 1000, 1];
            const labels = [cfg.labelDays, cfg.labelHours, cfg.labelMinutes, cfg.labelSeconds, cfg.labelMilliseconds];
            const singularLabels = [cfg.labelDay, cfg.labelHour, cfg.labelMinute, cfg.labelSecond, cfg.labelMillisecond];
            const input = units.indexOf(unit.trim().toLowerCase());
            const first = typeof cfg.largestUnit === 'string' ? units.indexOf(cfg.largestUnit.trim().toLowerCase()) : -1;
            const last = typeof cfg.smallestUnit === 'string' ? units.indexOf(cfg.smallestUnit.trim().toLowerCase()) : -1;
            if (input < 0 || first < 0 || last < first || last > 4 ||
                typeof cfg.unitSeparator !== 'string' || typeof cfg.omitZeroUnits !== 'boolean') {
                return null;
            }
            for (let i = first; i <= last; i++) {
                if (typeof labels[i] !== 'string' ||
                    (singularLabels[i] != null && typeof singularLabels[i] !== 'string')) {
                    return null;
                }
            }

            let locale;
            if (cfg.locale !== null && cfg.locale !== '') {
                if (typeof cfg.locale !== 'string') {
                    return null;
                }
                locale = cfg.locale.replace(/_/g, '-');
            }
            let numberFormat;
            try {
                numberFormat = new Intl.NumberFormat(locale, {maximumFractionDigits: 0});
            } catch (e) {
                return null;
            }

            // convert directly to the smallest output unit to avoid unnecessary intermediate overflow
            const magnitude = Math.abs(value);
            let remaining;
            if (input <= last) {
                remaining = magnitude * (factors[input] / factors[last]);
            } else {
                const divisor = factors[last] / factors[input];
                remaining = (magnitude - magnitude % divisor) / divisor;
            }
            if (!Number.isSafeInteger(remaining)) {
                return null;
            }
            const negative = value < 0 && remaining > 0;
            const parts = [];
            for (let i = first; i <= last; i++) {
                const factor = factors[i] / factors[last];
                const remainder = remaining % factor;
                const amount = (remaining - remainder) / factor;
                remaining = remainder;
                if (amount > 0 || !cfg.omitZeroUnits || (i === last && parts.length === 0)) {
                    const label = amount === 1 && singularLabels[i] != null ? singularLabels[i] : labels[i];
                    parts.push(numberFormat.format(amount) + label);
                }
            }
            return (negative ? '-' : '') + parts.join(cfg.unitSeparator);
        },

        /**
         * Formats a typed value as plain text, independently of any placeholder or rendering plugin.
         * Supports number, percent, currency, upper, lower, and join. Options are formatter-specific:
         * locale, decimalPlaces (0-20), currency (explicit three-letter code), or separator (explicit string).
         * Valid options with a null/undefined value return null. Invalid inputs/options throw TypeError or
         * RangeError. No coercion, HTML escaping, token parsing, or mutation of the input is performed.
         *
         * @param {*} value The original typed value.
         * @param {string} formatter The formatter name.
         * @param {Object} [options] Formatting options; omitted locale uses the browser's default locale.
         * @returns {string|null} Plain text, or null for an absent value.
         */
        formatValue: function (value, formatter, options) {
            if (typeof formatter !== 'string') {
                throw new TypeError('The value formatter must be a string.');
            }
            const settings = typeof options === 'undefined' ? {} : options;
            _private.validateFormatOptions(formatter, settings);

            if (value === null || typeof value === 'undefined') {
                return null;
            } else if (formatter === 'number' || formatter === 'percent' || formatter === 'currency') {
                return _private.formatNumericValue(value, formatter, settings);
            } else if (formatter === 'join') {
                return _private.formatJoinedValue(value, settings.separator);
            } else if (typeof value !== 'string') {
                throw new TypeError('Case formatting requires a string.');
            } else if (formatter === 'upper') {
                return value.toLocaleUpperCase(settings.locale);
            } else {
                return value.toLocaleLowerCase(settings.locale);
            }
        },

        /**
         * Safe, own-property-only placeholder resolution. Rendering is plain text and never evaluates code.
         * Unqualified tokens such as the recommendation renderer's %%name%% are deliberately left untouched.
         */
        placeholders: {
            /**
             * Copies and freezes JSON-shaped data so later observations cannot change an execution's values.
             */
            snapshot: function (value, depth) {
                depth = depth || 0;
                if (depth > 16) throw new Error('Placeholder data exceeds the supported nesting depth.');
                if (value === null || typeof value === 'string' || typeof value === 'boolean' ||
                    typeof value === 'number' && Number.isFinite(value)) return value;
                const array = Array.isArray(value);
                if (!array && !$.isPlainObject(value)) throw new Error('Placeholder data must be JSON-shaped.');
                const copy = array ? [] : Object.create(null);
                Object.keys(value).forEach(function (key) {
                    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                        throw new Error('Forbidden placeholder property.');
                    }
                    copy[key] = this.snapshot(value[key], depth + 1);
                }, this);
                return Object.freeze(copy);
            },

            has: function (text) {
                return typeof text === 'string' && /%%\s*[A-Za-z_$][\w$]*\./.test(text);
            },

            read: function (context, path) {
                if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z0-9_$]+)+$/.test(path)) {
                    throw new Error('Invalid placeholder path: ' + path);
                }
                const parts = path.split('.');
                let value = context;
                for (let i = 0; i < parts.length; i++) {
                    const key = parts[i];
                    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                        throw new Error('Forbidden placeholder path: ' + path);
                    } else if (value === null || typeof value !== 'object' ||
                        !Object.prototype.hasOwnProperty.call(value, key)) {
                        return undefined;
                    }
                    value = value[key];
                }
                return value;
            },

            /**
             * Parses a single formatter without expression evaluation or implicit coercion of its arguments.
             */
            format: function (value, expression) {
                const match = /^(number|percent)(?::([0-9]+))?$/.exec(expression);
                if (match) {
                    const options = match[2] === undefined ? {} : {decimalPlaces: Number(match[2])};
                    return BreinifyUtil.formatValue(value, match[1], options);
                }
                const currency = /^currency:([A-Za-z]{3})(?::([0-9]+))?$/.exec(expression);
                if (currency) {
                    const options = {currency: currency[1]};
                    if (currency[2] !== undefined) options.decimalPlaces = Number(currency[2]);
                    return BreinifyUtil.formatValue(value, 'currency', options);
                } else if (expression === 'upper' || expression === 'lower') {
                    return BreinifyUtil.formatValue(value, expression);
                } else if (expression.indexOf('join:') === 0) {
                    const separator = JSON.parse(expression.substring(5));
                    return BreinifyUtil.formatValue(value, 'join', {separator: separator});
                }
                throw new Error('Invalid placeholder formatter: ' + expression);
            },

            render: function (text, context) {
                if (!this.has(text)) return text;
                const rendered = text.replace(/%%([\s\S]*?)%%/g, function (token, expression) {
                    if (!/^\s*[A-Za-z_$][\w$]*\./.test(expression)) return token;
                    const separator = expression.indexOf('|');
                    const path = (separator === -1 ? expression : expression.substring(0, separator)).trim();
                    const value = this.read(context, path);
                    if (value === null || value === undefined) {
                        const error = new Error('Unavailable placeholder: ' + path);
                        error.placeholderPath = path;
                        throw error;
                    }
                    if (separator !== -1) {
                        return this.format(value, expression.substring(separator + 1).trim());
                    } else if (typeof value === 'string' || typeof value === 'boolean' ||
                        typeof value === 'number' && Number.isFinite(value)) {
                        return String(value);
                    }
                    throw new Error('Placeholder requires an explicit formatter: ' + path);
                }.bind(this));
                // do not inspect replacement values: they may themselves legitimately contain token-like text
                if (/%%\s*[A-Za-z_$][\w$]*\.[^%]*$/.test(text)) {
                    throw new Error('Unterminated placeholder.');
                }
                return rendered;
            }
        },

        formatPrice: function (price, settings) {
            settings = !$.isPlainObject(settings) ? {} : settings;
            settings.locales = typeof settings.locales === 'string' ? settings.locales : 'en-US';
            settings.symbol = typeof settings.symbol === 'string' ? settings.symbol : '$';
            settings.symbolPosition = typeof settings.symbolPosition === 'string' ? settings.symbolPosition : 'prefix';

            let value;
            try {
                if (price === null) {
                    return null;
                } else if (typeof price === 'number') {
                    value = price;
                } else if (/\d+(?:\.\d+)?/.test(price)) {
                    value = parseFloat(price);
                } else {
                    value = Number(price);
                    if (isNaN(value)) {
                        return null;
                    }
                }

                value = value.toLocaleString(settings.locales, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            } catch (e) {
                value = this.toPrice(price);
            }

            if (settings.symbolPosition === 'prefix') {
                return settings.symbol + value;
            } else if (settings.symbolPosition === 'suffix') {
                return value + settings.symbol;
            } else {
                return value;
            }
        },

        toInteger: function (integer) {
            const nrInteger = this.toNumber(integer);
            return typeof nrInteger !== 'number' || isNaN(nrInteger) ? null : +(nrInteger.toFixed(0));
        },

        extend: function () {
            for (let i = 1; i < arguments.length; i++) {
                for (let key in arguments[i]) {
                    if (arguments[i].hasOwnProperty(key)) {
                        let val = arguments[i][key];
                        if (val === null || typeof val === 'undefined') {
                            // do nothing
                        } else if ($.isPlainObject(val)) {
                            arguments[0][key] = this.extend({}, arguments[0][key], val);
                        } else {
                            arguments[0][key] = val;
                        }
                    }
                }
            }
            return arguments[0];
        },

        /**
         * Checks if two objects/variables are equal. The equality is a deep comparison and
         * assumes that arrays do not have to be equally sorted (i.e., [1, 2, 3] == [2, 1, 3]).
         *
         * @param o1 the first object
         * @param o2 the second object
         * @returns {boolean} returns true if o1 == o2, otherwise false
         */
        equals: function (o1, o2) {

            // check if they are the same reference, both undefined, or both null
            if (o1 === o2) {
                return true;
            } else if ($.isArray(o1) && $.isArray(o2)) {
                if (o1.length !== o2.length) {
                    return false;
                }

                // create a copy of obj2 to avoid modifying the original
                const obj2Copy = [...o2];

                // iterate over the arrays to search for an equal entry
                for (let i = 0; i < o1.length; i++) {
                    const obj1 = o1[i];

                    let index = -1;
                    for (let k = 0; k < obj2Copy.length; k++) {
                        const obj2 = obj2Copy[k];
                        if (this.equals(obj1, obj2)) {
                            index = k;
                        }
                    }

                    // if we could not find the item, the arrays are not equal
                    if (index === -1) {
                        return false;
                    } else {
                        // remove the found element from p2Copy
                        obj2Copy.splice(index, 1);
                    }
                }

                // if we reached this point, the obj2Copy must be empty and the arrays are equal
                return obj2Copy.length === 0;
            } else if ($.isPlainObject(o1) && $.isPlainObject(o2)) {
                const keys1 = Object.keys(o1);
                const keys2 = Object.keys(o2);
                if (keys1.length !== keys2.length) {
                    return false;
                }

                // recursively check each key-value pair
                for (const key of keys1) {
                    if ($.inArray(key, keys2) === -1 || !this.equals(o1[key], o2[key])) {
                        return false;
                    }
                }

                return true;
            } else {
                return false;
            }
        },

        storage: {
            isPurpose: function (feature) {
                return _private.consent.isStoragePurpose(feature);
            },

            register: function (name, feature) {
                _private.consent.validateFeature(feature);
                _private.consent.storageFeatures[String(name)] = feature;
            },

            isAllowed: function (name, mode) {
                return _private.consent.storageAllowed(name, mode === 'write' ? 'write' : 'read');
            },

            splitTestDataInstanceName: 'split-test-data',
            instance: null,

            /**
             * Returns a synchronous storage handle whose operations use the shared access methods.
             * Accepts one type or an ordered preference of local, session, and memory backends.
             * Preferences select one available backend; later operation failures are propagated without fallback.
             */
            getStorage: function (type) {
                const state = _private.storage;
                type = state.select(type);
                state.resolve(type);
                if (!Object.prototype.hasOwnProperty.call(state.handles, type)) {
                    state.handles[type] = {
                        get length() {
                            return BreinifyUtil.storage.keys(type).length;
                        },
                        key: function (index) {
                            return BreinifyUtil.storage.keys(type)[index] || null;
                        },
                        getItem: function (name) {
                            return BreinifyUtil.storage.getItem(type, name);
                        },
                        setItem: function (name, value) {
                            BreinifyUtil.storage.setItem(type, name, value);
                        },
                        getJson: function (name, fallback) {
                            return arguments.length >= 2
                                ? BreinifyUtil.storage.getJson(type, name, fallback)
                                : BreinifyUtil.storage.getJson(type, name);
                        },
                        setJson: function (name, value) {
                            BreinifyUtil.storage.setJson(type, name, value);
                        },
                        removeItem: function (name) {
                            BreinifyUtil.storage.removeItem(type, name);
                        },
                        clear: function () {
                            const store = state.resolve(type);
                            store.clear();
                        }
                    };
                }
                return state.handles[type];
            },

            getItem: function (type, name) {
                if (!_private.consent.storageAllowed(name, 'read')) {
                    return null;
                }
                const store = _private.storage.resolve(type);
                return store.getItem(name);
            },

            setItem: function (type, name, value) {
                if (!_private.consent.storageAllowed(name, 'write')) {
                    return;
                }
                const store = _private.storage.resolve(type);
                store.setItem(name, value);
            },

            /**
             * Reads JSON without changing valid values. Missing entries return the supplied fallback or null.
             * Read and parse errors are thrown unless a third argument supplies an explicit fallback.
             */
            getJson: function (type, name, fallback) {
                const hasFallback = arguments.length >= 3;
                try {
                    const json = this.getItem(type, name);
                    return json === null ? (hasFallback ? fallback : null) : JSON.parse(json);
                } catch (error) {
                    if (hasFallback) {
                        return fallback;
                    } else {
                        throw error;
                    }
                }
            },

            /**
             * Serializes a value before writing. Serialization and storage errors are propagated.
             */
            setJson: function (type, name, value) {
                const json = JSON.stringify(value);
                if (typeof json !== 'string') {
                    throw new TypeError('The storage value cannot be serialized as JSON.');
                }
                this.setItem(type, name, json);
            },

            removeItem: function (type, name) {
                const store = _private.storage.resolve(type);
                store.removeItem(name);
            },

            keys: function (type) {
                const store = _private.storage.resolve(type);
                const keys = [];
                for (let i = 0; i < store.length; i++) {
                    const key = store.key(i);
                    if (key !== null && _private.consent.storageAllowed(key, 'read')) {
                        keys.push(key);
                    }
                }
                return keys;
            },

            /**
             * Returns a snapshot of key/value pairs, optionally filtered by prefix and decoded as JSON.
             * The optional filter receives each matching key before its value is read.
             * JSON read errors use options.fallback only when that property is explicitly supplied.
             */
            entries: function (type, options, filter) {
                const settings = typeof options === 'undefined' ? {} : options;
                if (!$.isPlainObject(settings) ||
                    (typeof settings.prefix !== 'undefined' && typeof settings.prefix !== 'string') ||
                    (typeof settings.json !== 'undefined' && typeof settings.json !== 'boolean')) {
                    throw new TypeError('Storage entries options require a string prefix and a boolean json flag.');
                }
                if (typeof filter !== 'undefined' && typeof filter !== 'function') {
                    throw new TypeError('Storage entries filter must be a function.');
                }

                const _self = this;
                const prefix = typeof settings.prefix === 'string' ? settings.prefix : '';
                const hasFallback = Object.prototype.hasOwnProperty.call(settings, 'fallback');
                return this.keys(type).filter(function (key) {
                    return key.indexOf(prefix) === 0 && (typeof filter === 'undefined' || filter(key));
                }).map(function (key) {
                    let value;
                    if (settings.json === true && hasFallback) {
                        value = _self.getJson(type, key, settings.fallback);
                    } else if (settings.json === true) {
                        value = _self.getJson(type, key);
                    } else {
                        value = _self.getItem(type, key);
                    }
                    return [key, value];
                });
            },

            /**
             * Checks read/write availability on demand without replacing an existing entry.
             * A failed check never selects a different storage location implicitly.
             */
            isAvailable: function (type) {
                const key = 'br-storage-test-' + Date.now() + '-' + Math.random().toString(36).substring(2);
                let written = false;
                let available = false;
                try {
                    this.setItem(type, key, key);
                    written = true;
                    available = this.getItem(type, key) === key;
                } catch (e) {
                    // restricted or full storage is reported as unavailable
                } finally {
                    if (written) {
                        try {
                            this.removeItem(type, key);
                        } catch (e) {
                            available = false;
                        }
                    }
                }
                return available;
            },

            init: function (entries, callback) {
                if (!$.isPlainObject(entries)) {
                    entries = {};
                }

                // check if we already have an instance (init may be called multiple times)
                if (this.instance === null) {

                    try {
                        this.instance = this.getStorage('local');
                    } catch (e) {
                        // preserve the cache's existing in-memory fallback when local storage is inaccessible
                        this.instance = this.getStorage('memory');
                    }
                }

                const _self = this;
                let toBeLoaded = {};
                let loadingStatus = [];
                let counter = 0;
                $.each(entries, function (key, entry) {
                    if (_self.get(key) === null || _self.isExpired(key)) {
                        toBeLoaded[key] = entry;
                        loadingStatus.push(key);
                        counter++;
                    }
                });

                let loaded = [];
                let failed = [];
                $.each(toBeLoaded, function (key, entry) {
                    _self.load(key, entry, function (error, name) {
                        loadingStatus.splice($.inArray(name, loadingStatus), 1);

                        if (error === null) {
                            loaded.push(name);
                        } else {
                            failed.push(name);
                        }

                        if (loadingStatus.length === 0 && $.isFunction(callback)) {
                            callback(null, {
                                loaded: loaded,
                                failed: failed
                            });
                        }
                    });
                });

                // if nothing was loaded still trigger
                if (counter === 0 && loadingStatus.length === 0 && $.isFunction(callback)) {
                    callback(null, {
                        loaded: [],
                        failed: []
                    });
                }
            },

            load: function (name, entry, callback) {
                if (!$.isPlainObject(entry) || typeof name !== 'string' || name.trim() === '') {
                    callback(new Error("Invalid type(s): " + JSON.stringify({
                        'name': name,
                        'entry': entry
                    })));
                    return;
                }

                const _self = this;
                let loader = entry.loader;
                let expiresInSec = $.isNumeric(entry.expiresInSec) ? entry.expiresInSec : -1;
                if ($.isFunction(loader)) {
                    loader(function (error, data) {
                        if (error === null) {
                            _self.update(name, expiresInSec, data);
                        }
                        callback(error, name);
                    });
                } else if (typeof entry.values !== 'undefined') {
                    _self.update(name, expiresInSec, entry.values);
                    callback(null, name);
                } else {
                    callback(new Error('No values or loader specified.'));
                }
            },

            createStorableData: function (expiresInSec, data) {
                let now = new Date().getTime();
                return JSON.stringify({
                    'expires': expiresInSec <= 0 ? -1 : now + (expiresInSec * 1000),
                    'created': now,
                    'data': data
                });
            },

            isExpired: function (name) {
                if (this.instance === null || !$.isFunction(this.instance.getItem)) {
                    return true;
                }

                let json = this.instance.getItem('breinify-' + name);
                if (typeof json === 'string') {
                    let storableData = JSON.parse(json);
                    if ($.isPlainObject(storableData)) {
                        return new Date().getTime() > storableData.expires;
                    } else {
                        return true;
                    }
                } else {
                    return true;
                }
            },

            update: function (name, expiresInSec, data) {
                if (this.instance === null || !$.isFunction(this.instance.setItem)) {
                    return;
                }

                this.instance.setItem('breinify-' + name, this.createStorableData(expiresInSec, data));
            },

            getOrWait: function (name, callback, timeout, waitedFor) {
                const _self = this;
                let res = this.get(name);

                if (res !== null) {
                    callback(null, res);
                } else if (waitedFor > timeout) {
                    callback(new Error('Timed Out'), null);
                } else {
                    setTimeout(function () {
                        let newWaitedFor = (typeof waitedFor === 'number' ? waitedFor : 0) + 50;
                        _self.getOrWait(name, callback, timeout, newWaitedFor);
                    }, 50);
                }
            },

            get: function (name) {
                if (this.instance === null || !$.isFunction(this.instance.getItem)) {
                    return null;
                }

                let json = this.instance.getItem('breinify-' + name);
                if (typeof json === 'string') {
                    let storableData = JSON.parse(json);
                    return $.isPlainObject(storableData) ? storableData.data : null;
                } else {
                    return null;
                }
            }
        },

        _jquery: function () {
            return $;
        }
    };

    // preserve identifier formats and select the storage location on first use
    const anonymousIdStorage = {
        cookieStorage: {
            check: function (cookie) {
                return BreinifyUtil.cookie.check(cookie);
            },
            get: function (cookie) {
                return BreinifyUtil.cookie.get(cookie);
            },
            set: function (cookie, value, expiration, secure, domain) {
                BreinifyUtil.cookie.set(cookie, value, expiration, secure, domain);
            }
        },
        browserStorage: {
            check: function (name, session) {
                return this._extractValue(name, session) !== null;
            },
            get: function (name, session) {
                return this._extractValue(name, session);
            },
            set: function (name, value, expiration) {
                if (value === null || typeof value === 'undefined') {
                    BreinifyUtil.storage.removeItem('local', name);
                } else if (expiration === null) {
                    BreinifyUtil.storage.setItem('session', name, value);
                } else if (typeof expiration === 'number' && expiration > 0) {

                    const json = JSON.stringify({
                        v: value,
                        exp: new Date().getTime() + (expiration * 24 * 60 * 60 * 1000)
                    });

                    BreinifyUtil.storage.setItem('local', name, json);
                } else {
                    BreinifyUtil.storage.removeItem('local', name);
                }
            },
            _extractValue: function (name, session) {
                if (session === true) {
                    return BreinifyUtil.storage.getItem('session', name);
                } else {

                    const json = BreinifyUtil.storage.getItem('local', name);
                    try {
                        const obj = JSON.parse(json);

                        if (obj.exp < new Date().getTime() || typeof obj.v === 'undefined' || obj.v === null) {
                            BreinifyUtil.storage.removeItem('local', name);
                            return null;
                        } else {
                            return obj.v;
                        }
                    } catch (e) {
                        return null;
                    }
                }
            }
        }
    };

    // keep the established cookie API and the central storage namespace on the same instance
    BreinifyUtil.storage.cookie = BreinifyUtil.cookie;

    //noinspection JSUnresolvedFunction
    misc.export(dependencyScope, 'BreinifyUtil', BreinifyUtil, true);
}(window, dependencyScope);
;
"use strict";

/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
!function (scope, dependencyScope) {

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(window, 'BreinifyConfig', true)) {
        return;
    }

    //noinspection JSUnresolvedVariable
    const AttributeCollection = dependencyScope.AttributeCollection;

    /*
     * Overview of all the different properties available in the configuration.
     */
    const attributes = new AttributeCollection();
    attributes.add('URL', {
        name: 'url',
        defaultValue: 'https://api.breinify.com',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim();
        }
    });
    attributes.add('SERVICE_URL', {
        name: 'serviceUrl',
        defaultValue: 'https://aps.breinify.com',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim();
        }
    });
    attributes.add('ACTIVITY_ENDPOINT', {
        name: 'activityEndpoint',
        defaultValue: '/activity',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim() && value.charAt(0) === '/';
        }
    });
    attributes.add('TEMPORAL_DATA_ENDPOINT', {
        name: 'temporaldataEndpoint',
        defaultValue: '/temporaldata',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim() && value.charAt(0) === '/';
        }
    });
    attributes.add('RECOMMENDATION_ENDPOINT', {
        name: 'recommendationEndpoint',
        defaultValue: '/recommendation',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim() && value.charAt(0) === '/';
        }
    });
    attributes.add('SERVICE_ENDPOINT', {
        name: 'serviceEndpoint',
        defaultValue: '/services/request',
        validate: function (value) {
            return value !== null && typeof value === 'string' && '' !== value.trim() && value.charAt(0) === '/';
        }
    });
    attributes.add('CATEGORY', {
        name: 'category',
        defaultValue: 'other',
        validate: function (value) {
            return value === null || (typeof value === 'string' && '' !== value.trim());
        }
    });
    attributes.add('API_KEY', {
        name: 'apiKey',
        defaultValue: '0000-0000-0000-0000-0000-0000-0000-0000',
        validate: function (value) {

            if (value !== null && typeof value === 'string') {
                return value.match(/([A-Z0-9]{4}-){7}([A-Z0-9]{4})/);
            } else {
                return false;
            }
        }
    });
    attributes.add('SECRET', {
        name: 'secret',
        defaultValue: null,
        validate: function (value) {
            return value === null || typeof value === 'string';
        }
    });
    attributes.add('VALIDATE', {
        name: 'validate',
        defaultValue: true,
        validate: function (value) {
            return value === true || value === false;
        }
    });
    attributes.add('HANDLE_PARAMETERS', {
        name: 'handleParameters',
        defaultValue: false,
        validate: function (value) {
            return value === true || value === false;
        }
    });
    attributes.add('PARAMETERS_MAPPER', {
        name: 'parametersMapper',
        defaultValue: function (parametersData) {
            return parametersData;
        },
        validate: function (value) {
            return value === null || typeof (value) === 'function';
        }
    });
    attributes.add('HANDLE_UTM', {
        name: 'handleUtm',
        defaultValue: false,
        validate: function (value) {
            return value === true || value === false;
        }
    });
    attributes.add('HANDLE_REFERRER', {
        name: 'handleReferrer',
        defaultValue: true,
        validate: function (value) {
            return value === true || value === false;
        }
    });
    attributes.add('UTM_MAPPER', {
        name: 'utmMapper',
        defaultValue: function (utmData, user) {
            return {
                'utmData': utmData,
                'user': user
            };
        },
        validate: function (value) {
            return value === null || typeof (value) === 'function';
        }
    });
    attributes.add('ERROR_TAGS_MAPPER', {
        name: 'errorTagsMapper',
        defaultValue: function (e, scriptSourceRegEx, scriptSettings) {

            // we need to have a valid "source"
            if (typeof e.filename !== 'string') {
                return null;
            }
            // we may have defined (deprecated) a `scriptSourceRegEx`, and it matches, so we can move one
            else if (scriptSourceRegEx instanceof RegExp && e.filename.match(scriptSourceRegEx) !== null) {
                // nothing to do, we are good the specified regular expression matches
            }
            // otherwise we may have script settings
            else if ($.isPlainObject(scriptSettings) &&
                $.isArray(scriptSettings.regExps) &&
                scriptSettings.regExps.some(function (val) {
                    return e.filename.match(val) !== null;
                })) {
                // nothing to do, we are good we found at least one matching entry (using the new approach)
            } else {
                return null;
            }

            let handle = true;

            /*
             * Check if we have a script error being handled,
             * we normally don't want to send these since we somehow are blocked
             * but for some percentage we still send it to learn about a "why".
             */
            const msg = typeof e.message === 'string' ? e.message.toLowerCase() : '';
            if (msg.indexOf('script error') > -1) {
                handle = Math.random() > 0.99;
            }

            if (handle === true) {
                const error = typeof e.error === 'undefined' ? null : e.error;
                return {
                    'message': e.message,
                    'type': error === null ? null : error.name,
                    'error': error === null ? null : error.toString(),
                    'stack': error === null ? null : e.error.stack,
                    'source': e.filename,
                    'line': e.lineno,
                    'column': e.colno
                };
            } else {
                return null;
            }
        },
        validate: function (value) {
            return value === null || typeof (value) === 'function';
        }
    });
    attributes.add('CREATE_USER', {
        name: 'createUser',
        defaultValue: function () {
            return {};
        },
        validate: function (value) {
            return value === null || typeof (value) === 'function';
        }
    });
    attributes.add('AJAX_TIMEOUT', {
        name: 'timeout',
        defaultValue: 4000,
        validate: function (value) {
            return $.isNumeric(value);
        }
    });
    attributes.add('AJAX_WITH_CREDENTIALS', {
        name: 'withCredentials',
        defaultValue: false,
        validate: function (value) {
            return value === true || value === false;
        }
    });
    attributes.add('COOKIE_DOMAIN', {
        name: 'cookieDomain',
        defaultValue: null,
        validate: function (value) {
            return value === null || typeof (value) === 'string';
        }
    });
    attributes.add('COOKIE_HTTPS_ONLY', {
        name: 'cookieHttpsOnly',
        defaultValue: true,
        validate: function (value) {
            return value === null || typeof (value) === 'boolean';
        }
    });
    attributes.add('COOKIE_SAME_SITE', {
        name: 'cookieSameSite',
        defaultValue: 'none',
        validate: function (value) {
            return value === null || typeof (value) === 'string';
        }
    });

    const BreinifyConfig = function (config) {
        this.version = '1.0.25';

        /*
         * Validate the passed config-parameters.
         */
        if (typeof config === 'undefined' || config == null) {
            this._config = $.extend({}, attributes.defaults());
        } else if (config instanceof BreinifyConfig) {
            this._config = $.extend({}, attributes.defaults(), config._config);
        } else if ($.isPlainObject(config)) {
            this._config = $.extend({}, attributes.defaults(), config);
        } else {
            throw new Error('The passed parameter "config" is invalid.');
        }

        /*
         * Validate the set configuration.
         */
        this.validate();
    };

    /*
     * Static attributes, someone may change these, so we use
     * a copy for the outer world, internally we evaluate everything
     * against the _attributes_enum.
     */
    BreinifyConfig.ATTRIBUTES = $.extend({}, attributes.all());

    /*
     * Constants used within the library
     */
    BreinifyConfig.CONSTANTS = {
        CUSTOMER_PLUGIN: 'customization',
        CUSTOMER_PLUGIN_USER_LOOKUP: 'userLookUp',
        CUSTOMER_PLUGIN_DATA_SANITIZER: 'dataSanitizer',
        CUSTOMER_PLUGIN_UTM_MAPPER: 'utmMapper',
        CUSTOMER_PLUGIN_ERROR_TAGS_MAPPER: 'errorTagsMapper',
        CUSTOMER_PLUGIN_PARAMETER_MAPPER: 'parametersMapper',
        CUSTOMER_RECOMMENDATION_REQUEST_WRAPPER: 'recommendationRequestWrapper'
    };

    /*
     * The prototype of the configuration.
     */
    BreinifyConfig.prototype = {

        get: function (attribute) {
            return this._config[attribute];
        },

        all: function () {
            return this._config;
        },

        default: function (attribute) {
            const defaults = attributes.defaults();
            return defaults[attribute];
        },

        set: function (attribute, value) {
            this._config[attribute] = value;
            this.validate();
        },

        validate: function (force) {
            if (force === true || this._config.validate === true) {
                return attributes.validateProperties(this._config);
            } else {
                return true;
            }
        }
    };

    //noinspection JSUnresolvedFunction
    misc.export(dependencyScope, 'BreinifyConfig', BreinifyConfig, true);
}(window, dependencyScope);
;
//noinspection JSUnresolvedVariable
/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
!function (scope, dependencyScope) {
    "use strict";

    const misc = dependencyScope.misc;
    if (misc.check(window, 'BreinifyUser', true)) {
        return;
    }

    const AttributeCollection = dependencyScope.AttributeCollection;
    const BreinifyUtil = dependencyScope.BreinifyUtil;

    /*
     * Overview of all the different properties available in the configuration.
     */
    const attributes = new AttributeCollection();

    /*
     * Overview of all the different properties available for a user.
     */
    attributes.add('EMAIL', {
        name: 'email',
        group: 1,
        optional: false
    });
    attributes.add('EMAILS', {
        name: 'emails',
        group: 2,
        optional: false
    });
    attributes.add('FIRSTNAME', {
        name: 'firstName',
        group: 3,
        optional: true
    });
    attributes.add('LASTNAME', {
        name: 'lastName',
        group: 3,
        optional: true
    });
    attributes.add('DATEOFBIRTH', {
        name: 'dateOfBirth',
        group: 3,
        optional: true
    });
    attributes.add('DEVICEID', {
        name: 'deviceId',
        group: 4,
        optional: false
    });
    attributes.add('SESSIONID', {
        name: 'sessionId',
        group: 6,
        optional: false
    });
    attributes.add('SESSIONIDS', {
        name: 'sessionIds',
        group: 7,
        optional: false
    });
    attributes.add('PHONE', {
        name: 'phone',
        group: 8,
        optional: false
    });
    attributes.add('USERID', {
        name: 'userId',
        group: 9,
        optional: false
    });
    attributes.add('USERIDS', {
        name: 'userIds',
        group: 10,
        optional: false
    });
    attributes.add('additional', {
        validate: function (value) {
            return typeof value === 'undefined' || $.isPlainObject(value);
        }
    });

    const _privates = {
        resolvedGeoLocation: false,
        geoLocation: null,

        resolveGeoLocation: function (callback) {
            const _self = this;

            if (_self.resolvedGeoLocation) {
                callback(_self.geoLocation);
                return;
            }

            const geo = navigator.geolocation;
            const permissions = navigator.permissions;

            // make sure we have a geolocation implementation
            if (typeof geo !== 'object') {
                _self.resolvedGeoLocation = true;
                callback(null);

                return;
            } else if (typeof permissions !== 'object') {
                _self.resolvedGeoLocation = true;
                callback(null);

                return;
            }

            // any error should be caught here
            try {

                // check if the permission is already granted
                permissions.query({name: 'geolocation'}).then(function (permission) {
                    const decision = BreinifyUtil.consent.getDecision('temporalData');
                    if (permission.state !== 'granted' || decision !== null && !decision.userData.profile) {
                        _self.resolvedGeoLocation = true;
                        callback(null);

                        return;
                    }

                    geo.getCurrentPosition(function (position) {
                        const current = BreinifyUtil.consent.getDecision('temporalData');
                        if (current !== null && !current.userData.profile) {
                            _self.geoLocation = null;
                            _self.resolvedGeoLocation = false;
                            callback(null);
                            return;
                        }
                        _self.resolvedGeoLocation = true;
                        _self.geoLocation = {
                            'accuracy': position.coords.accuracy,
                            'latitude': position.coords.latitude,
                            'longitude': position.coords.longitude,
                            'speed': position.coords.speed
                        };

                        callback(_self.geoLocation);
                    }, function () {
                        _self.resolvedGeoLocation = true;
                        callback(null)
                    }, {
                        'timeout': 150
                    });
                }).catch(function(e) {
                    _self.resolvedGeoLocation = true;
                    callback(null);
                });
            } catch (e) {
                _self.resolvedGeoLocation = true;
                callback(null);
            }
        }
    };

    BreinifyUtil.consent.onChange(function () {
        _privates.geoLocation = null;
        _privates.resolvedGeoLocation = false;
    });

    const BreinifyUser = function (user, onReady, decision) {
        const instance = this;
        instance.version = '1.0.25';

        decision = typeof decision === 'undefined' ? BreinifyUtil.consent.getDecision('activities') : decision;
        if (decision !== null) {
            user = BreinifyUtil.consent.filterUser(user instanceof BreinifyUser ? user.all() : user, decision);
        }
        // set the values provided
        instance.setAll(user);
        if (decision !== null && !decision.userData.profile) {
            if ($.isFunction(onReady)) {
                onReady(instance);
            }
            return;
        }

        // set the user-agent to a default value if there isn't one yet
        if (instance.read('userAgent') === null) {
            const userAgent = navigator.userAgent;

            if (!BreinifyUtil.isEmpty(userAgent)) {
                instance.add('userAgent', userAgent);
            }
        }

        // set the referrer to a default value if there isn't one yet
        if (instance.read('referrer') === null) {
            const referrer = document.referrer;

            if (!BreinifyUtil.isEmpty(referrer)) {
                instance.add('referrer', referrer);
            }
        }

        // also add the current URL if not provided
        if (instance.read('url') === null) {
            const url = window.location.href;

            if (!BreinifyUtil.isEmpty(url)) {
                instance.add('url', url);
            }
        }

        // add the timezone
        if (instance.read('timezone') === null) {
            const timezone = BreinifyUtil.timezone();

            if (!BreinifyUtil.isEmpty(timezone)) {
                instance.add('timezone', timezone);
            }
        }

        // add the localDateTime
        if (instance.read('localDateTime') === null) {
            const localDateTime = BreinifyUtil.localDateTime();

            if (!BreinifyUtil.isEmpty(localDateTime)) {
                instance.add('localDateTime', localDateTime);
            }
        }

        // try to set the location if there isn't one yet
        const location = instance.read('location');
        const hasLocation = $.isPlainObject(location) && typeof location.latitude === 'number' && typeof location.longitude === 'number';
        if (!hasLocation && $.isFunction(onReady)) {
            instance.addGeoLocation(onReady);
        } else if ($.isFunction(onReady)) {
            onReady(instance);
        }
    };

    /*
     * Static attributes, someone may change these, so we use
     * a copy for the outer world, internally we evaluate everything
     * against the _attributes_enum.
     */
    BreinifyUser.ATTRIBUTES = $.extend({}, attributes.all());

    /*
     * The prototype of the user.
     */
    BreinifyUser.prototype = {

        addGeoLocation: function (onReady) {
            const instance = this;

            const decision = BreinifyUtil.consent.getDecision('temporalData');
            if (decision !== null && !decision.userData.profile) {
                if ($.isFunction(onReady)) {
                    onReady(instance);
                }
                return;
            }
            _privates.resolveGeoLocation(function (location) {
                const current = BreinifyUtil.consent.getDecision('temporalData');
                if ((current === null || current.userData.profile) && !BreinifyUtil.isEmpty(location)) {
                    instance.add('location', location);
                }

                if ($.isFunction(onReady)) {
                    onReady(instance);
                }
            });
        },

        add: function (additional, value) {

            if (!$.isPlainObject(this._user)) {
                this._user = {
                    'additional': {}
                };
            } else if (!$.isPlainObject(this._user.additional)) {
                this._user['additional'] = {};
            }

            if ($.isPlainObject(additional) && typeof value === 'undefined') {
                $.extend(this._user.additional, additional)
            } else if (typeof additional === 'string' && typeof value !== 'undefined') {
                const additionalValue = {};
                additionalValue[additional] = value;

                this._user.additional = $.extend(true, {}, this._user.additional, additionalValue);
            } else {
                throw new Error('The additional must be a plain object');
            }
        },

        read: function (additional) {
            if (!$.isPlainObject(this._user) || !$.isPlainObject(this._user.additional)) {
                return null;
            } else if (this._user.additional.hasOwnProperty(additional)) {
                return this._user.additional[additional];
            } else {
                return null;
            }
        },

        get: function (attribute) {
            if (!$.isPlainObject(this._user) || !attributes.is(attribute)) {
                return null;
            } else if (this._user.hasOwnProperty(attribute)) {
                return this._user[attribute];
            } else {
                return null;
            }
        },

        all: function () {
            return this._user;
        },

        set: function (attribute, value) {

            // ignore retired identity fields from older integrations
            if (attribute === 'md5Email' || attribute === 'twitterId') {
                this.reset(attribute);
                return;
            } else if (!attributes.is(attribute)) {
                throw new Error('The attribute "' + attribute + '" is not supported by a user.');
            }

            // make sure we have a user instance
            if (!$.isPlainObject(this._user)) {
                this._user = {};
            }

            // if the attribute is an empty value, we reset it
            if (BreinifyUtil.isEmpty(value)) {
                this.reset(attribute);
            } else {
                this._user[attribute] = value;
            }
        },

        reset: function (attribute) {
            if ($.isPlainObject(this._user)) {
                delete this._user[attribute];
            }
        },

        setAll: function (user) {

            let plainUser = {};
            if (typeof user === 'undefined' || user == null) {
                // nothing to do
            } else if (user instanceof BreinifyUser) {
                plainUser = user._user;
            } else if ($.isPlainObject(user)) {
                plainUser = user;
            } else {
                throw new Error('The passed parameter "user" is invalid.');
            }

            let instance = this;
            $.each(plainUser, function (attribute, value) {
                if (attribute === 'additional') {
                    instance.add(value);
                } else {
                    instance.set(attribute, value);
                }
            });
        },

        validate: function () {
            return attributes.validateProperties(this._user);
        }
    };

    //noinspection JSUnresolvedFunction
    misc.export(dependencyScope, 'BreinifyUser', BreinifyUser, true);
}(window, dependencyScope);;
//noinspection JSUnresolvedVariable
/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
//noinspection JSUnresolvedVariable
!function (scope, dependencyScope) {
    "use strict";

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(scope, 'Breinify', true)) {
        return;
    }

    const $ = dependencyScope.jQuery;
    const AttributeCollection = dependencyScope.AttributeCollection;
    const BreinifyUser = dependencyScope.BreinifyUser;
    const BreinifyConfig = dependencyScope.BreinifyConfig;
    const BreinifyUtil = dependencyScope.BreinifyUtil;

    const ATTR_CONFIG = BreinifyConfig.ATTRIBUTES;

    /**
     * As JS does not support data types, implements an overload method. This implementation is inspired by
     * https://github.com/myfingersarebroken/aer
     */
    function Wrapper() {
        this.excludeNullType = function (type) {
            return false;
        };

        this.toString = function (pointer) {
            let output = '';

            let keys = Object.keys(pointer);
            keys.forEach(function (key) {
                output += '[' + key + '] ';
            });

            return output;
        };
    }

    //noinspection JSUnusedGlobalSymbols
    Wrapper.prototype = {
        setExcludeNullType: function (func) {
            if (typeof func === 'function') {
                this.excludeNullType = func;
            }
        },

        overload: function (o, args, context) {
            return this._$overload(o, args, context, this);
        },

        _$overload: function (pointer, args, context, wrapper) {
            let regex = /function\s+(\w+)\s*/;
            let types = [];

            // create a string to identify the structure of the signature
            let containsRegEx = false;
            for (let i = 0; i < args.length; i++) {
                let arg = args[i];

                let type;
                if (typeof arg === 'undefined' || arg === null) {
                    type = '([A-Za-z0-9_\\-]+)';
                    containsRegEx = true;
                } else {

                    let ctor = arg.constructor;
                    let name = 'Object';

                    if (typeof ctor === 'function') {
                        if (ctor.name && typeof ctor.name === 'string' && ctor.name.length > 0) {
                            // preferred: use the constructor's name directly
                            name = ctor.name;
                        } else {
                            // fallback: parse from function source, but guarded
                            try {
                                let match = regex.exec(ctor.toString());
                                if (match && match[1]) {
                                    name = match[1];
                                }
                            } catch (e) {
                                // ignore and keep 'Object'
                            }
                        }
                    } else {
                        // non-function or weird constructor – treat it as a generic Object
                        name = 'Object';
                    }

                    type = name;
                }

                types.push(type);
            }

            // check which one of the functions can be used
            let func = null;
            if (containsRegEx) {
                let typeRegEx = new RegExp('^' + types.toString() + '$', 'i');

                Object.keys(pointer).forEach(function (key) {
                    let matches = typeRegEx.exec(key);
                    if (matches != null) {
                        let exclude = false;
                        for (let i = 1; i < matches.length; i++) {
                            if (wrapper.excludeNullType(matches[i])) {
                                exclude = true;
                                break;
                            }
                        }

                        if (exclude) {
                            // nothing to do
                        } else if (func === null) {
                            func = pointer[key];
                        } else {
                            throw new SyntaxError('Multiple signatures for  (' + types.toString() + ') found in: ' + JSON.stringify(pointer));
                        }
                    }
                });
            } else {
                func = pointer[types.toString()];
            }
            if (typeof func !== 'function') {
                throw new SyntaxError('Invalid signature (' + types.toString() + ') found, use one of: ' + JSON.stringify(pointer));
            }

            return func.apply(context, args);
        }
    };

    const overload = new Wrapper();

    /*
     * The internally used configuration used for all calls.
     */
    let _config = null;

    const _privates = {
        ready: false,

        storeAdditionalData: function (data) {
            let additionalData;
            if (!$.isPlainObject(data)) {
                return;
            } else if ($.isArray(data.results)) {
                additionalData = [];
                for (let i = 0; i < data.results.length; i++) {
                    let result = data.results[i];
                    if ($.isPlainObject(result.additionalData)) {
                        additionalData.push(result.additionalData);
                    }
                }
            } else if ($.isPlainObject(data.additionalData)) {
                additionalData = [data.additionalData];
            } else {
                return;
            }

            // iterate over the additionalData instances and collect the split-test information
            let splitTestData = Breinify.UTL.user.getSplitTestData(false);
            if (!$.isPlainObject(splitTestData)) {
                splitTestData = {};
            }

            // add the new split-test information
            for (let k = 0; k < additionalData.length; k++) {
                let ad = additionalData[k];
                if (!$.isPlainObject(ad) || !$.isPlainObject(ad.splitTestData) ||
                    Breinify.UTL.isEmpty(ad.splitTestData.groupDecision) ||
                    Breinify.UTL.isEmpty(ad.splitTestData.testName)) {
                    continue;
                } else if (!$.isPlainObject(ad.splitTestData)) {
                    continue;
                }

                splitTestData[ad.splitTestData.testName] = $.extend({}, ad.splitTestData, {
                    'lastUpdated': new Date().getTime()
                });
            }

            /*
             * Store the updated information and set it, it can only be modified here -
             * must be initialized we called `getSplitTestData` previously.
             */
            Breinify.UTL.user.updateSplitTestData(splitTestData);
        },

        handleRecommendationResponse: function (meta, data, errorText, callback) {

            // we check for split-tests and store the results in the localStorage
            try {
                this.storeAdditionalData(data);
            } catch (e) {
                // ignore the exception, we still want to handle the response
            }

            /*
             * We also check if the recommendation plugin is loaded, for legacy purposes
             * to send rendered activities for system not yet using the plugin.
             */
            if (meta.isRecommendationPlugin !== false || Breinify.plugins._isAdded('recommendations') !== true) {
                // nothing to do, we have a recommendation call from the plugin (or no plugin available)
            }
            // handle error now, we have a plugin but no call from the plugin
            else if (typeof errorText === 'string') {
                const mappedError = Breinify.plugins.recommendations._mapError(data, errorText);
                Breinify.plugins.recommendations._handleRender(mappedError, {}, null);
            }
            /*
             * There is a plugin available (Breinify.plugins._isAdded('recommendations') === true),
             * and we fired outside the plugin (meta.isRecommendationPlugin === false).
             */
            else {
                const recResults = $.isPlainObject(data) && $.isArray(data.results) ? data.results : [];

                let payload;
                if (!$.isPlainObject(meta.payload)) {
                    payload = [];
                } else if ($.isPlainObject(meta.payload.recommendation)) {
                    payload = [meta.payload.recommendation];
                } else if ($.isArray(meta.payload.recommendations)) {
                    payload = meta.payload.recommendations;
                } else {
                    payload = [];
                }

                const mappedResults = Breinify.plugins.recommendations._mapResults(payload, recResults);
                Object.keys(mappedResults).forEach(key => {
                    Breinify.plugins.recommendations._handleRender(mappedResults[key], {}, null);
                });
            }

            callback(data, errorText);
        },

        determineConsentFeature: function (url, data) {
            const features = BreinifyUtil.consent.features;
            if (data.activity) {
                return features.ACTIVITIES;
            } else if (data.service || data.jobId) {
                return features.MODIFY_CONTENT;
            } else if (url === _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.TEMPORAL_DATA_ENDPOINT)) {
                return features.TEMPORAL_DATA;
            } else {
                return features.RECOMMENDATIONS;
            }
        },

        ajax: function (url, data, success, error) {
            const consent = BreinifyUtil.consent;
            if (data === null) {
                if ($.isFunction(error)) {
                    error(null, 'Consent denied or request could not be created.');
                }
                return;
            }

            const feature = this.determineConsentFeature(url, data);
            const send = function (decision) {
                if (decision !== null && !decision.granted) {
                    if ($.isFunction(error)) {
                        error(consent.createDeniedError(feature), 'Consent denied for ' + feature + '.');
                    }
                    return;
                }
                let request = consent.filterPayload(data, decision);
                if ($.isPlainObject(data.user)) {
                    request.user = consent.filterUser(data.user, decision);
                    request.user = BreinifyUtil.user.sanitize(request.user, decision);
                    if (request.user === null) {
                        if ($.isFunction(error)) {
                            error(null, 'User data sanitizer rejected the request.');
                        }
                        return;
                    }
                }
                if ($.isPlainObject(request.activity)) {
                    request.activity = $.extend({}, request.activity, {
                        tags: BreinifyUtil.dataSanitizer.sanitizeActivityTags(request.activity.tags, decision)
                    });
                    if (request.activity.tags === null) {
                        if ($.isFunction(error)) {
                            error(null, 'Activity data sanitizer rejected the request.');
                        }
                        return;
                    }
                }
                if (decision !== null && request.service) {
                    request.checksum = _privates.createServiceChecksum(request.apiKey, request.service, request.payload);
                }
                _privates.sendAjax(url, request, success, error);
            };
            send(consent.getDecision(feature));
        },

        sendAjax: function (url, data, success, error) {
            $.ajax({

                // set some general stuff regarding communication
                'url': url,
                'type': 'POST',
                'crossDomain': true,

                // send also the credentials
                'xhrFields': {
                    'withCredentials': _config.get(ATTR_CONFIG.AJAX_WITH_CREDENTIALS)
                },

                // set the data
                'dataType': 'json',
                'contentType': 'application/json; charset=utf-8',
                'data': JSON.stringify(data),

                // let's hope it worked
                'success': function (data) {
                    if ($.isFunction(success)) {
                        success(data);
                    }
                },

                // let's ignore any error
                'error': function (jqXHR, text, exception) {
                    if ($.isFunction(error)) {
                        const data = {
                            httpStatus: jqXHR.status || null,
                            statusText: jqXHR.statusText || null,
                            textStatus: text || null,
                            errorThrown: exception || null,
                            responseText: jqXHR.responseText || null,
                            url: jqXHR.responseURL || null,
                            readyState: jqXHR.readyState || null,
                            timestamp: Date.now(),

                            isNetworkError: jqXHR.status === 0,
                            isServerError: jqXHR.status >= 500,
                            isClientError: jqXHR.status >= 400 && jqXHR.status < 500
                        };

                        error(data, text + ' (' + exception + ')');
                    }
                },

                'timeout': _config.get(ATTR_CONFIG.AJAX_TIMEOUT)
            });
        },

        determineSignature: function (message, secret) {

            //noinspection JSUnresolvedFunction
            return CryptoJS.HmacSHA256(message, secret).toString(CryptoJS.enc.Base64);
        },

        generateActivityMessage: function (amount, unixTimestamp, type) {
            return type + unixTimestamp + amount;
        },

        generateRecommendationMessage: function (recommendation, unixTimestamp) {
            return '' + unixTimestamp;
        },

        generateTemporalDataMessage: function (unixTimestamp, localDateTime, timezone) {
            let paraLocalDateTime = typeof localDateTime === 'undefined' || localDateTime === null ? "" : localDateTime;
            let paraTimezone = typeof timezone === 'undefined' || timezone === null ? "" : timezone;

            return unixTimestamp + "-" + paraLocalDateTime + "-" + paraTimezone;
        },

        shortHash: function (input, maxLength) {
            const hash = CryptoJS.SHA256(input).toString(CryptoJS.enc.Base64)
                .replace(/\+/g, '-')
                .replace(/\//g, '_')
                .replace(/=+$/g, '');
            return hash.substring(0, maxLength);
        },

        normalizeServicePayload: function (payload) {
            const normalizedPayload = {};
            $.each(payload, function (key, value) {
                if (value !== null && typeof value !== 'undefined') {
                    normalizedPayload[key] = value;
                }
            });

            return normalizedPayload;
        },

        createServiceChecksum: function (apiKey, serviceName, payload) {
            const prefix = Math.floor(Math.random() * 1000000000).toString();
            const normalizedPayload = this.normalizeServicePayload(payload);
            const payloadKeys = Object.keys(normalizedPayload).sort().join('|');
            const input = [prefix, serviceName, apiKey, payloadKeys].join('|');

            return prefix + '|' + this.shortHash(input, 32);
        },

        createServiceJobState: function (payload) {
            return {
                status: typeof payload.status === 'string' ? payload.status : null,
                jobId: typeof payload.jobId === 'string' ? payload.jobId : null,
                serviceUrl: typeof payload.serviceUrl === 'string' ? payload.serviceUrl : null,
                backOffInMs: $.isNumeric(payload.backOffInMs) ? Number(payload.backOffInMs) : null,
                progress: $.isArray(payload.progress) ? payload.progress : [],
                additionalData: $.isPlainObject(payload.additionalData) ? payload.additionalData : {}
            };
        },

        createServiceProgress: function (payload) {
            return {
                progress: $.isArray(payload.progress) ? payload.progress : [],
                additionalData: $.isPlainObject(payload.additionalData) ? payload.additionalData : {}
            };
        },

        determineServicePollUrl: function (progress) {
            if ($.isPlainObject(progress) && typeof progress.serviceUrl === 'string' && progress.serviceUrl.trim() !== '') {
                return progress.serviceUrl;
            }

            return _config.get(ATTR_CONFIG.SERVICE_URL);
        },

        createServiceClientError: function (message, details) {
            const error = new Error(message);
            if ($.isPlainObject(details)) {
                // jQuery mutates the target object in place, so the returned reference can be ignored here.
                // We use the Error instance as the target to attach structured debugging details onto it.
                $.extend(true, error, details);
            }

            return error;
        },

        createServiceApiError: function (response) {
            if ($.isPlainObject(response)) {
                const error = $.extend(true, {}, response);
                if (typeof error.message !== 'string' && typeof error.payload === 'string') {
                    error.message = error.payload;
                }
                return error;
            } else {
                return this.createServiceClientError('Unexpected service error response.');
            }
        },

        handleServiceResponse: function (url, requestData, servicePayload, callback, response, initialConsent) {
            if (!$.isPlainObject(response)) {
                callback(this.createServiceClientError('Unexpected service response.', {
                    response: response
                }), null, null);
                return;
            } else if (typeof response.responseCode !== 'number') {
                callback(this.createServiceClientError('Service response is missing a valid responseCode.', {
                    response: response
                }), null, null);
                return;
            } else if (response.responseCode !== 200) {
                callback(this.createServiceApiError(response), null, null);
                return;
            } else if (!$.isPlainObject(response.payload)) {
                callback(this.createServiceClientError('Service response is missing a payload.', {
                    response: response
                }), null, null);
                return;
            }

            const payload = response.payload;
            const status = typeof payload.status === 'string' ? payload.status.toUpperCase() : null;
            if (status === 'RUNNING') {
                const jobState = this.createServiceJobState(payload);
                if (BreinifyUtil.isEmpty(jobState.jobId)) {
                    callback(this.createServiceClientError('Service response indicated a running job without a jobId.', {
                        response: response
                    }), null, null);
                    return;
                }

                callback(null, this.createServiceProgress(payload), null);

                const nextRequest = {
                    apiKey: requestData.apiKey,
                    jobId: jobState.jobId,
                    payload: servicePayload
                };
                const backOffInMs = jobState.backOffInMs === null ? 250 : Math.max(0, jobState.backOffInMs);

                setTimeout(function () {
                    _privates.sendServiceRequest(
                        _privates.determineServicePollUrl(jobState) + _config.get(ATTR_CONFIG.SERVICE_ENDPOINT),
                        nextRequest,
                        servicePayload,
                        callback,
                        initialConsent
                    );
                }, backOffInMs);
            } else if (status === 'SUCCEEDED') {
                callback(null, null, payload.response);
            } else if (status === 'FAILED') {
                if (typeof payload.response !== 'undefined') {
                    callback(payload.response, null, null);
                } else {
                    callback(this.createServiceClientError('Service request failed without an error payload.', {
                        response: response
                    }), null, null);
                }
            } else if (typeof payload.response !== 'undefined') {
                callback(null, null, payload.response);
            } else {
                callback(this.createServiceClientError('Unexpected service status received.', {
                    response: response
                }), null, null);
            }
        },

        sendServiceRequest: function (url, requestData, servicePayload, callback, initialConsent) {
            const decision = BreinifyUtil.consent.getDecision('modifyContent');
            initialConsent = typeof initialConsent === 'undefined' ? decision : initialConsent;
            const isRestricted = function () {
                const current = BreinifyUtil.consent.getDecision('modifyContent');
                if (current === null) {
                    return false;
                }
                const previous = initialConsent === null ? {identifiers: true, profile: true} : initialConsent.userData;
                return !current.granted || previous.identifiers && !current.userData.identifiers ||
                    previous.profile && !current.userData.profile;
            };
            if (isRestricted()) {
                callback(BreinifyUtil.consent.createDeniedError('modifyContent'), null, null);
                return;
            }
            this.ajax(url, requestData, function (response) {
                if (isRestricted()) {
                    callback(BreinifyUtil.consent.createDeniedError('modifyContent'), null, null);
                    return;
                }
                _privates.handleServiceResponse(url, requestData, servicePayload, callback, response, initialConsent);
            }, function (errorData, errorText) {
                const error = $.isPlainObject(errorData) ? errorData : {};
                error.message = typeof errorText === 'string' && errorText.trim() !== '' ? errorText : 'Service request failed.';

                callback(error, null, null);
            });
        },

        handleUtmParameters: function () {

            // check if we have a plugin defined
            let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_UTM_MAPPER);
            if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
                mapper = mapper.map;
            }
            // use the configured one
            else {
                mapper = _config.get(ATTR_CONFIG.UTM_MAPPER);
            }

            // make sure we have a mapper
            if (!$.isFunction(mapper)) {
                return;
            }

            // see https://en.wikipedia.org/wiki/UTM_parameters
            let params = BreinifyUtil.loc.params();

            let utmSource = Breinify.UTL.isEmpty(params['utm_source']) ? null : params['utm_source'];
            let utmMedium = Breinify.UTL.isEmpty(params['utm_medium']) ? null : params['utm_medium'];
            let utmCampaign = Breinify.UTL.isEmpty(params['utm_campaign']) ? null : params['utm_campaign'];
            let utmTerm = Breinify.UTL.isEmpty(params['utm_term']) ? null : params['utm_term'];
            let utmContent = Breinify.UTL.isEmpty(params['utm_content']) ? null : params['utm_content'];

            // check if we even have parameters, otherwise return
            if (Breinify.UTL.isEmpty(utmSource) && Breinify.UTL.isEmpty(utmMedium) && Breinify.UTL.isEmpty(utmCampaign) &&
                Breinify.UTL.isEmpty(utmTerm) && Breinify.UTL.isEmpty(utmContent)) {
                return;
            }

            // create the data
            let result = mapper({
                'utmSource': utmSource,
                'utmMedium': utmMedium,
                'utmCampaign': utmCampaign,
                'utmTerm': utmTerm,
                'utmContent': utmContent
            }, Breinify.UTL.user.create());

            // make sure we have a result and send the activity
            if ($.isPlainObject(result) && $.isPlainObject(result.user) && $.isPlainObject(result.utmData)) {
                Breinify.activity(result.user, 'utmData', null, null, result.utmData);
            }
        },

        handleGetParameters: function () {
            let knownParams = {
                'brec': {
                    'activity': {
                        'type': 'clickedRecommendation'
                    }
                },
                'btrk': {
                    'activity': {
                        'type': 'clickedTracking'
                    }
                }
            };

            let params = BreinifyUtil.loc.params();

            // check for known types
            for (let knownParam in knownParams) {

                // skip if there are no own properties
                if (!knownParams.hasOwnProperty(knownParam)) {
                    continue;
                }
                // check if the parameter is set
                else if (!params.hasOwnProperty(knownParam)) {
                    continue;
                }

                // handle the parameter
                _privates.handleGetParameter(knownParam, params[knownParam], knownParams[knownParam]);
            }
        },

        handleGetParameter: function (name, value, overrides) {

            // parse it and make sure it was parseable
            let parsedValue = BreinifyUtil.loc.parseGetParameter(name, value);
            if (parsedValue === null) {
                return;
            }

            // check if we have a plugin defined
            let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_PARAMETER_MAPPER);
            if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
                mapper = mapper.map;
            }
            // use the configured one
            else {
                mapper = _config.get(ATTR_CONFIG.PARAMETERS_MAPPER);
            }

            // define a default mapper (if there isn't one yet)
            if (!$.isFunction(mapper)) {
                mapper = function (data) {
                    return data;
                };
            }

            let combinedValue = mapper($.extend(true, {
                'user': Breinify.UTL.user.create(),
                'activity': {
                    'category': null,
                    'description': null,
                    'tags': {}
                }
            }, parsedValue, overrides));

            // calculate a hash as unique identifier
            let hashId = BreinifyUtil.md5(combinedValue.type + '|' + JSON.stringify(combinedValue.tags));

            // ensure initialization of the storage to keep information about the handling of this activity
            BreinifyUtil.storage.init({});

            // check if the handling already happened to avoid duplicate handling
            let handledData = BreinifyUtil.storage.get('gp-data');
            if ($.isPlainObject(handledData) &&
                $.isPlainObject(handledData[hashId]) &&
                handledData[hashId].handled === true) {
                return;
            } else {
                const addedData = {};
                addedData[hashId] = true;
                handledData = $.extend(true, handledData, addedData);
            }

            BreinifyUtil.storage.update('gp-data', 60, handledData);

            let user = combinedValue.user;
            let activity = combinedValue.activity;
            Breinify.activity(user, activity.type, activity.category, activity.description, activity.tags);
        },

        createUser: function (user, onSuccess, feature) {
            BreinifyUtil.consent.evaluateOperation(feature, function (decision) {
                if (decision !== null && !decision.granted) {
                    onSuccess(null);
                    return;
                }
                new BreinifyUser(BreinifyUtil.user.create(user, decision), function (createdUser) {
                    const current = BreinifyUtil.consent.getDecision(feature);
                    if (current !== null && !current.granted) {
                        onSuccess(null);
                    } else {
                        const filtered = BreinifyUtil.consent.filterUser(createdUser.all(), current);
                        const sanitized = BreinifyUtil.user.sanitize(filtered, current);
                        createdUser._user = sanitized;
                        onSuccess(sanitized === null ? null : createdUser);
                    }
                }, decision);
            });
        },

        triggerEvent: function (eventName, data, origin) {

            // trigger the Breinify ready event on both jQuery instances
            $(document).trigger(eventName, data);
            if (typeof window.$ === 'function' && typeof window.$.fn === 'function' && $ !== window.$) {
                window.$(document).trigger(eventName, data);
            }

            // Trigger a native DOM event.
            if (typeof window.CustomEvent === 'function') {
                const nativeEventName = typeof origin === 'string'
                    ? 'breinify:' + origin + ':' + eventName
                    : 'breinify:' + eventName;

                document.dispatchEvent(new CustomEvent(nativeEventName, {
                    detail: data,
                    bubbles: false,
                    cancelable: false
                }));
            }
        },

        markReady: function () {
            if (this.isReady()) {
                return;
            }

            this.ready = true;
            this.triggerEvent('breinifyReady');
        },

        isReady: function () {
            return this.ready;
        }
    };

    /**
     * The one and only instance of the library.
     */
    const Breinify = {
        version: '1.0.25',
        jQueryVersion: $.fn.jquery
    };

    Breinify.BreinifyConfig = BreinifyConfig;
    Breinify.BreinifyUser = BreinifyUser;
    Breinify.AttributeCollection = AttributeCollection;

    /**
     * Modify the configuration to the specified configuration.
     *
     * @param c the new configuration to be used, can be a plain object,
     * an instance of BreinifyConfig, or null
     */
    Breinify.setConfig = function (c) {

        //noinspection JSUnresolvedFunction
        _config = new BreinifyConfig(c);

        // trigger the Breinify ready event on both jQuery instances
        _privates.markReady();

        // if the parameters should be handled it's done directly after the configuration is set
        if (_config.get(ATTR_CONFIG.HANDLE_PARAMETERS) === true) {
            _privates.handleGetParameters();
        }

        // check if UTM should be handled
        if (_config.get(ATTR_CONFIG.HANDLE_UTM) === true) {
            _privates.handleUtmParameters();
        }

        // initialize util
        BreinifyUtil._init();
    };

    /**
     * Gets the current configuration.
     *
     * @returns {BreinifyConfig} the current configuration
     */
    Breinify.config = function () {

        if (_config === null) {
            //noinspection JSUnresolvedFunction
            _config = new BreinifyConfig();
        }

        return _config.all();
    };

    Breinify.onReady = function (cb) {
        if (_privates.isReady()) {
            setTimeout(function () {
                cb()
            }, 0);
        } else {
            $(document).on('breinifyReady', cb);
        }
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends a recommendation request to the Breinify server.
     *
     * @param user {object} the user-information
     * @param nrOfRecommendations {number|null} the amount of recommendations to get
     * @param category {string|null} contains an optional category for the recommendation
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} unction to be executed after triggering the recommendation request
     */
    Breinify.recommendation = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.RECOMMENDATION_ENDPOINT);

        const wrapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_RECOMMENDATION_REQUEST_WRAPPER);
        const preFunction = $.isPlainObject(wrapper) && $.isFunction(wrapper.pre) ? wrapper.pre : null;
        const postFunction = $.isPlainObject(wrapper) && $.isFunction(wrapper.post) ? wrapper.post : null;

        const recHandler = function (url, data, callback) {
            const meta = {
                payload: data,
                isRecommendationPlugin: false
            };

            // add some infos to the meta instance
            if ($.isPlainObject(data)) {
                // Case 1: recommendation is a single object
                if ($.isPlainObject(data.recommendation)) {
                    meta.isRecommendationPlugin = data.recommendation.recommendationPlugin === true;
                }
                // Case 2: recommendations is an array
                if (meta.isRecommendationPlugin === false && $.isArray(data.recommendations)) {
                    meta.isRecommendationPlugin = data.recommendations.some(rec => rec && rec.recommendationPlugin === true);
                }
            }

            // we utilize an internal callback to do some internal data-handling with the response
            let internalCallback = function (data, errorText) {
                if (postFunction === null) {
                    _privates.handleRecommendationResponse(meta, data, errorText, callback);
                } else {
                    postFunction(data, errorText, function (execute) {
                        if (execute !== false) {
                            _privates.handleRecommendationResponse(meta, data, errorText, callback);
                        }
                    });
                }
            };

            _privates.ajax(url, data, internalCallback, internalCallback);
        };

        overload.overload({
            'Object,Function': function (user, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': 3
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,Function': function (user, nrOfRecommendations, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,String,Function': function (user, nrOfRecommendations, category, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations,
                    'recommendationCategories': [category]
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,Boolean,Function': function (user, nrOfRecommendations, sign, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations
                }, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,String,Boolean,Function': function (user, nrOfRecommendations, category, sign, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations,
                    'recommendationCategories': [category]
                }, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Object,Function': function (user, recommendation, callback) {
                Breinify.recommendationUser(user, recommendation, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Array,Function': function (user, recommendation, callback) {
                Breinify.recommendationUser(user, recommendation, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Object,Boolean,Function': function (user, recommendation, sign, callback) {
                Breinify.recommendationUser(user, recommendation, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Array,Boolean,Function': function (user, recommendation, sign, callback) {
                Breinify.recommendationUser(user, recommendation, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param recommendation the instance of the recommendations settings
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     * @param preFunction {function} a function that is executed before any user and on-ready is resolved, if this method does not return {@code true} the execution is stopped
     */
    Breinify.recommendationUser = function (user, recommendation, sign, onReady, preFunction) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        const onSuccess = function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            sign = typeof sign === 'boolean' ? sign : false;

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const message = _privates.generateRecommendationMessage(recommendation, unixTimestamp);
                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            const data = {
                'user': user.all(),
                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isArray(recommendation)) {
                data.recommendations = recommendation;
            } else {
                data.recommendation = recommendation;
            }

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        };

        if ($.isFunction(preFunction)) {
            preFunction(function (execute) {
                if (execute !== false) {
                    // get the user information if the execution should happen
                    _privates.createUser(user, onSuccess, 'recommendations');
                }
            });
        } else {
            // get the user information
            _privates.createUser(user, onSuccess, 'recommendations');
        }
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends an activity to the Breinify server.
     *
     * @param user {object} the user-information
     * @param type {string|null} the type of activity
     * @param category {string|null} the category (can be null or undefined)
     * @param description {string|null} the description for the activity
     * @param tags {object} added the change to pass in tags
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after triggering the activity
     */
    Breinify.activity = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.ACTIVITY_ENDPOINT);

        overload.overload({
            'Object,String': function (user, type) {
                Breinify.activityUser(user, type, null, null, null, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,Object': function (user, type, tags) {
                Breinify.activityUser(user, type, null, null, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,Object': function (user, type, description, tags) {
                Breinify.activityUser(user, type, null, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,String,Object': function (user, type, category, description, tags) {
                Breinify.activityUser(user, type, category, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,String,Object,Function': function (user, type, category, description, tags, callback) {
                Breinify.activityUser(user, type, category, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,String,String,String,Object,Boolean,Function': function (user, type, category, description, tags, sign, callback) {
                Breinify.activityUser(user, type, category, description, tags, sign, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data, callback, callback);
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param type {string|null} the type of activity
     * @param category {string|null} the category (can be null or undefined)
     * @param description {string|null} the description for the activity
     * @param tags {object} added the change to pass in tags
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     */
    Breinify.activityUser = function (user, type, category, description, tags, sign, onReady) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        // get the user information
        _privates.createUser(user, function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            type = typeof type === 'undefined' || type === null ? null : type;
            category = typeof category === 'undefined' || category === null ? _config.get(ATTR_CONFIG.CATEGORY) : category;
            description = typeof description === 'undefined' || description === null ? null : description;
            tags = BreinifyUtil.ensureSimpleObject(tags);
            const decision = BreinifyUtil.consent.getDecision('activities');
            tags = BreinifyUtil.dataSanitizer.sanitizeActivityTags(tags, decision);
            if (tags === null) {
                _onReady(null);
                return;
            }
            sign = typeof sign === 'boolean' ? sign : (sign === null ? !BreinifyUtil.isEmpty(_config.get(ATTR_CONFIG.SECRET)) : false);

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const message = _privates.generateActivityMessage(1, unixTimestamp, type);
                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            let data = {
                'user': user.all(),

                'activity': {
                    'type': type,
                    'category': category,
                    'description': description,
                    'tags': tags
                },

                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        }, 'activities');
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends an temporalData request to the Breinify backend.
     *
     * @param user {object} the user-information
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after triggering the temporalData request
     */
    Breinify.temporalData = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.TEMPORAL_DATA_ENDPOINT);

        overload.overload({
            'Function': function (callback) {
                Breinify.temporalDataUser({}, false, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Boolean,Function': function (sign, callback) {
                Breinify.temporalDataUser({}, sign, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,Function': function (user, callback) {
                Breinify.temporalDataUser(user, false, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,Boolean,Function': function (user, sign, callback) {
                Breinify.temporalDataUser(user, sign, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     */
    Breinify.temporalDataUser = function (user, sign, onReady) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        // get the user information
        _privates.createUser(user, function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            sign = typeof sign === 'boolean' ? sign : false;

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {

                // might be a different secret
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const localDateTime = user.read('localDateTime');
                    const timezone = user.read('timezone');
                    const message = _privates.generateTemporalDataMessage(unixTimestamp, localDateTime, timezone);

                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            const data = {
                'user': user.all(),
                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        }, 'temporalData');
    };

    /**
     * Sends a service request to the Breinify service gateway.
     *
     * <p>The service token is passed as the first argument. The payload object is forwarded to the gateway under the
     * inner {@code payload} field. The callback receives {@code (error, progress, result)}.</p>
     */
    Breinify.service = function () {
        const url = _config.get(ATTR_CONFIG.SERVICE_URL) + _config.get(ATTR_CONFIG.SERVICE_ENDPOINT);

        overload.overload({
            'String,Object,Function': function (service, payload, callback) {
                Breinify.serviceUser(service, payload, {}, function (data, error) {
                    if (error != null) {
                        callback(error, null, null);
                    } else {
                        _privates.sendServiceRequest(url, data.requestData, data.servicePayload, callback);
                    }
                });
            },
            'String,Object,Object,Function': function (service, payload, user, callback) {
                Breinify.serviceUser(service, payload, user, function (data, error) {
                    if (error != null) {
                        callback(error, null, null);
                    } else {
                        _privates.sendServiceRequest(url, data.requestData, data.servicePayload, callback);
                    }
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a validated service gateway request and enriches the inner payload with the resolved Breinify user.
     *
     * <p>The final service user is merged in the following precedence:
     * {@code createdUser -> passedUser -> payload.user}.</p>
     */
    Breinify.serviceUser = function (service, payload, user, onReady) {

        const _onReady = function (data, error) {
            if ($.isFunction(onReady)) {
                onReady(data, error);
            }
        };

        const serviceName = typeof service === 'string' ? service.trim() : '';
        if (serviceName === '') {
            _onReady(null, _privates.createServiceClientError('The service must be a non-empty string.'));
            return;
        }

        if (!$.isPlainObject(payload)) {
            _onReady(null, _privates.createServiceClientError('The payload must be a plain object.'));
            return;
        }

        const requestPayload = $.extend(true, {}, payload);
        const passedUser = $.isPlainObject(user) ? user : {};
        _privates.createUser(passedUser, function (createdUser) {

            if (createdUser === null || !createdUser.validate()) {
                _onReady(null, _privates.createServiceClientError('Failed to create a valid user for the service request.'));
                return;
            }

            const createdUserData = createdUser.all();
            const payloadUser = $.isPlainObject(requestPayload.user) ? requestPayload.user : {};
            const decision = BreinifyUtil.consent.getDecision('modifyContent');
            requestPayload.user = BreinifyUtil.consent.filterUser(
                $.extend(true, {}, createdUserData, passedUser, payloadUser), decision);
            requestPayload.user = BreinifyUtil.user.sanitize(requestPayload.user, decision);
            if (requestPayload.user === null) {
                _onReady(null, _privates.createServiceClientError('User data sanitizer rejected the service request.'));
                return;
            }

            const apiKey = _config.get(ATTR_CONFIG.API_KEY);
            _onReady({
                servicePayload: requestPayload,
                requestData: {
                    apiKey: apiKey,
                    service: serviceName,
                    payload: requestPayload,
                    checksum: _privates.createServiceChecksum(apiKey, serviceName, requestPayload)
                }
            }, null);
        }, 'modifyContent');
    };

    /*
     * Maps a caught error's first eligible stack frame to source coordinates and submits it to handleError.
     * Use when the caller already classifies execution failures and owns its reporting budget.
     * Returns false when no eligible source exists, the configured mapper declines, or reporting fails.
     * Use reportExecutionError when page-wide deduplication and operational-error filtering are needed.
     */
    Breinify.handleCaughtError = function (error, context) {
        // without a stack we cannot supply genuine source coordinates to the existing error mapper
        if (!error || typeof error.stack !== 'string') return false;

        /*
         * Accept only HTTPS sources on a single Breinify subdomain, including customer and cdns-script hosts.
         * The anchored host and trailing slash reject lookalikes such as breinify.com.example.org.
         * Local files, customer-hosted SDK copies, and unrelated hosts deliberately fall back to the caller's log.
         * A matching frame identifies our execution path; it does not prove the original bug is in our code.
         */
        const sourcePattern = /^https:\/\/[a-z0-9-]+\.breinify\.com\//i;
        const frames = error.stack.split('\n');
        for (let i = 0; i < frames.length; i++) {
            // extract URL:line:column from Chrome-style "at ..." or Firefox-style "function@..." frames
            const frame = frames[i].match(/(https?:\/\/[^\s()]+):(\d+):(\d+)/);

            // skip frames without usable coordinates or outside the allowed Breinify sources
            if (!frame || !sourcePattern.test(frame[1])) continue;
            try {
                /*
                 * Adapt the first eligible frame to the ErrorEvent shape expected by handleError.
                 * Keep the original error/stack and honor the configured mapper's filtering or sampling.
                 * Return immediately even if the mapper declines: at most one activity attempt per call.
                 */
                return Breinify.handleError({
                    message: typeof error.message === 'string' ? error.message : String(error),
                    error: error,
                    filename: frame[1],
                    lineno: Number(frame[2]),
                    colno: Number(frame[3])
                }, sourcePattern, {caught: true}, context);
            } catch (reportingError) {
                // telemetry must not interrupt the error handler or recursively report its own failure
                return false;
            }
        }

        // no attributable source was found; the caller may retain its normal console fallback
        return false;
    };

    const executionReports = {page: null, errors: new WeakSet(), keys: new Set()};

    /*
     * Reports unexpected errors caught while executing application code, callbacks, or snippets.
     * Filters operational failures, retains supported context fields, and limits reporting to 20 distinct
     * attempts per page URL. Repeated catches of the same error object share one attempt.
     * Returns false when an error is filtered, already reported, over budget, or cannot be submitted.
     * Callers must still distinguish execution defects from expected service or validation failures.
     */
    Breinify.reportExecutionError = function (error, context) {
        try {
            // accept real JS errors (including another realm), not rejected response objects or DOMExceptions
            if (Object.prototype.toString.call(error) !== '[object Error]') {
                return false;
            }

            // these explicit operational signals remain diagnostics, not script defects
            if (['AbortError', 'TimeoutError', 'NetworkError', 'SecurityError', 'QuotaExceededError'].includes(error.name) ||
                error.isNetworkError === true || typeof error.httpStatus === 'number' ||
                typeof error.textStatus === 'string' || error.breinifyErrorCategory === 'configuration') {
                return false;
            }

            const tags = {};
            ['plugin', 'phase', 'webExperienceId', 'campaignWebExId', 'module', 'snippetId'].forEach(function (key) {
                if (typeof context?.[key] === 'string') tags[key] = context[key];
            });

            const contextKey = JSON.stringify(tags);
            const reserved = BreinifyUtil.internal.errors.reserveReport(
                executionReports, window.location.href, error, contextKey);
            if (!reserved) return false;

            // consume the attempt even when source attribution or the configured mapper declines reporting
            return Breinify.handleCaughtError(error, tags);
        } catch (reportingError) {
            // telemetry must not change fallback behavior, subscriber delivery, or promise settlement
            return false;
        }
    };

    Breinify.handleError = function (e, scriptSourceRegEx, scriptSettings, context) {

        let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_ERROR_TAGS_MAPPER);
        if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
            mapper = mapper.map;
        } else if (_config === null) {
            return false;
        } else {
            mapper = _config.get(ATTR_CONFIG.ERROR_TAGS_MAPPER);
        }

        if (!$.isFunction(mapper)) {
            return false;
        }

        const tags = mapper(e, scriptSourceRegEx, scriptSettings);
        if (!$.isPlainObject(tags)) {
            return false;
        }

        // send the activity with the error details
        Breinify.activity({}, 'scriptError', $.extend({}, tags, context ? {execution: context} : {}));
        return true;
    };

    // bind the utilities to be available through Breinify
    Breinify.UTL = BreinifyUtil;

    // also set a plug-ins instance, with the needed accessible stuff
    Breinify.plugins = {
        _overload: function () {
            return overload;
        },

        _setConfig: function (name, config) {
            if ($.isPlainObject(this[name])) {
                this[name].setConfig(config);
            } else {
                $(document).on('breinifyPlugInBound[' + name + ']', function (event, name, plugIn) {
                    plugIn.setConfig(config);
                });
            }
        },

        _addCustomization: function (name, customization) {

            let customizations = this[BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN];
            if (!$.isPlainObject(customizations)) {
                customizations = this._add(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN, {});
            }

            // add the customization if there isn't one
            if (typeof customizations[name] === 'undefined') {
                customizations[name] = customization;
            }
        },

        _triggerEvent: function (pluginName, eventName, data) {
            _privates.triggerEvent(eventName, data, pluginName);
        },

        _getCustomization: function (name) {
            let customerPlugIn = this[BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN];
            if (!$.isPlainObject(customerPlugIn)) {
                return null;
            }

            const plugIn = customerPlugIn[name];
            if (!$.isPlainObject(plugIn)) {
                return null;
            }

            return plugIn;
        },

        _isAdded: function (name) {
            return $.isPlainObject(this[name]);
        },

        _add: function (name, plugIn, def) {

            // make sure we don't have a plugin loaded already
            if (this._isAdded(name)) {
                return this[name];
            }

            let defConfig = $.isPlainObject(def) ? def : {};

            this[name] = $.extend({
                config: defConfig,
                _setupDeferred: false,
                _setupDone: false,

                setConfig: function (key, value) {
                    if ($.isPlainObject(key) && (typeof value === 'undefined' || value == null)) {
                        this.config = $.extend(this.config, key);
                    } else if (typeof key === 'string') {
                        this.config[key] = value;
                    } else {
                        // ignore
                    }

                    if (this._setupDeferred === true && this._setupDone === false && $.isFunction(this.setup)) {
                        this.setup();
                        _privates.triggerEvent('breinifyPlugInSetup[' + name + ']', [name, this]);
                        this._setupDone = true;
                    }

                    // trigger an onConfigChange
                    if (typeof this['_onConfigChange'] === 'function') {
                        this['_onConfigChange']();
                    }
                },

                getConfig: function (key, def) {
                    let current = this.config[key];
                    if (typeof current === 'undefined') {
                        return typeof def === 'undefined' ? null : def;
                    } else {
                        return current;
                    }
                }
            }, plugIn);

            const enhancedPlugIn = this[name];

            /*
             * Trigger some events for the plugin life-cycle:
             * 1. bound - the plugin is actually bound to the `plugins` instance
             * 2. setup - the plugin is set up (setup method executed); only triggered if setup method is available
             * 3. added - the plugin is successfully added to the Breinify library stack
             */
            _privates.triggerEvent('breinifyPlugInBound[' + name + ']', [name, enhancedPlugIn]);

            // if there is a setup we set up the plug-in now and trigger the event
            if ($.isFunction(enhancedPlugIn.setup)) {

                // check if a deferred setup is requested, which means we wait until the configuration is changed
                let defer = false;
                if ($.isFunction(enhancedPlugIn.deferSetup)) {
                    defer = enhancedPlugIn.deferSetup() === true;
                }

                if (defer === true) {
                    enhancedPlugIn._setupDeferred = true;
                    enhancedPlugIn._setupDone = false;
                } else {
                    enhancedPlugIn.setup();
                    _privates.triggerEvent('breinifyPlugInSetup[' + name + ']', [name, enhancedPlugIn]);
                    enhancedPlugIn._setupDone = true;
                }
            } else {
                enhancedPlugIn._setupDone = true;
            }

            _privates.triggerEvent('breinifyPlugInAdded[' + name + ']', [name, enhancedPlugIn]);
            return enhancedPlugIn;
        }
    };

    //noinspection JSUnresolvedFunction
    misc.export(scope, 'Breinify', Breinify, true);
}(window, dependencyScope);
;

} catch (e) {

    /*
     * If we have a console write the error.
     */
    if (typeof console === 'object' && typeof console.error === 'function') {
        console.error('Error detected while loading Breinify', e);
    }

    /*
     * We just create a simple wrapper, which makes sure every code works.
     */
    const Breinify = {};
    const emptyStorage = {
        length: 0,
        key: function () { return null; },
        getItem: function () { return null; },
        setItem: function () {},
        getJson: function (name, fallback) { return arguments.length >= 2 ? fallback : null; },
        setJson: function () {},
        removeItem: function () {},
        clear: function () {}
    };

    // things that shouldn't be used anyways (not documented)
    Breinify.BreinifyConfig = function() {};
    Breinify.BreinifyUser = function() {};
    Breinify.AttributeCollection = function() {};

    // now all the stuff to ensure save usage
    Breinify.version = 'FALLBACK';
    Breinify.jQueryVersion = 'FALLBACK';
    Breinify.setConfig = function () {};
    Breinify.config = function () { return {} };
    Breinify.onReady = function () {};
    Breinify.activityUser = function (user, type, category, description, sign, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.activity = function (user, type, category, description, sign, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.temporalDataUser = function (user, timezone, localDateTime, sign, onReady) {
         if (typeof onReady === 'function') {
            onReady();
         }
    }
    Breinify.temporalData = function (user, timezone, localDateTime, sign, onReady) {
         if (typeof onReady === 'function') {
            onReady();
         }
    };
    Breinify.service = function (payload, user, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.serviceUser = function (payload, user, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.recommendation = function (user, nr, sign, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.recommendationUser = function (user, nr, sign, onReady) {
        if (typeof onReady === 'function') {
            onReady();
        }
    };
    Breinify.handleError = function(e, scriptSourceRegEx) {};
    Breinify.UTL = {
        storage: {
            isPurpose: function (feature) {
                return ['contentStorage', 'presentationStorage', 'identifierStorage', 'profileStorage',
                    'splitTestStorage', 'continuityStorage'].indexOf(feature) !== -1;
            },
            instance: emptyStorage,
            register: function () {},
            isAllowed: function () { return false; },
            splitTestDataInstanceName: 'split-test-data',
            getStorage: function () { return emptyStorage; },
            getItem: function () { return null; },
            setItem: function () {},
            getJson: function (type, name, fallback) { return arguments.length >= 3 ? fallback : null; },
            setJson: function () {},
            removeItem: function () {},
            keys: function () { return []; },
            entries: function () { return []; },
            isAvailable: function () { return false; },
            init: function (entries, callback) {
                if (typeof callback === 'function') {
                    callback(null, {loaded: [], failed: Object.keys(entries || {})});
                }
            },
            get: function () { return null; },
            update: function () {},
            isExpired: function () { return true; },
            getOrWait: function (name, callback) {
                if (typeof callback === 'function') {
                    callback(new Error('Breinify not available.'), null);
                }
            }
        },
        consent: {
            integrations: {},
            utils: {
                mappings: function () { return {}; },
                createObserver: function () {
                    return {
                        hasListeners: function () { return false; },
                        isIdle: function () { return true; },
                        wait: function () {},
                        subscribe: function () { return function () {}; },
                        publish: function () {}
                    };
                }
            },
            levels: Object.freeze({
                CONTENT: 'content',
                FUNCTIONAL: 'functional',
                ANALYTICS: 'analytics',
                PERSONALIZATION: 'personalization'
            }),
            features: Object.freeze({
                RECOMMENDATIONS: 'recommendations',
                MODIFY_CONTENT: 'modifyContent',
                TEMPORAL_DATA: 'temporalData',
                ACTIVITIES: 'activities',
                DELAYED_ACTIVITIES: 'delayedActivities',
                CONTENT_STORAGE: 'contentStorage',
                CONTINUITY_STORAGE: 'continuityStorage',
                PRESENTATION_STORAGE: 'presentationStorage',
                IDENTIFIER_STORAGE: 'identifierStorage',
                PROFILE_STORAGE: 'profileStorage',
                SPLIT_TEST_STORAGE: 'splitTestStorage',
                CONTENT_TOKENS: 'contentTokens',
                PREFERENCE_MANAGEMENT: 'preferenceManagement'
            }),
            configure: function () {},
            isEnabled: function () { return true; },
            getDecision: function (feature) {
                return {feature: feature, granted: false,
                    userData: {identifiers: false, profile: false, allowedFields: [], deniedFields: []}, storage: {read: false, write: false}};
            },
            evaluateOperation: function (feature, callback) {
                this.evaluate(feature, callback);
            },
            isFieldAllowed: function () { return false; },
            filterUser: function () { return {}; },
            filterPayload: function () { return {}; },
            createDeniedError: function () { return new Error('Breinify not available.'); },
            evaluate: function (feature, callback) {
                if (typeof callback === 'function') {
                    callback({
                        feature: feature,
                        granted: false,
                        userData: {identifiers: false, profile: false, allowedFields: [], deniedFields: []},
                        storage: {read: false, write: false}
                    });
                }
            },
            isGranted: function (feature, onGranted, onDenied) {
                if (typeof onDenied === 'function') {
                    onDenied();
                }
            },
            onChange: function () { return function () {}; }
        },
        out: {
            normalizeErrorMessage: function(error) { console.error(error); },
            log: function (logLevel, message) { console.log(message); },
            error: function (logLevel, message) { console.log(message); },
            warn: function (logLevel, message) { console.log(message); },
            info: function (logLevel, message) { console.log(message); },
            debug: function (logLevel, message) { console.log(message); },
            trace: function (logLevel, message) { console.log(message); }
        },
        constants: {
            errors: {
                prefix: {
                    validation: '[VALIDATION] ',
                    api: '[API] '
                }
            }
        },
        dom: {
            isNodeType: function(el, nodeTypes) { return false; },
            getTagName: function($el) { return 'no tag'; },
            determineElementType: function() { return null; },
            addModification: function() {},
            removeModification: function() {},
            addClassChangeObserver: function() {},
            attachByOperation: function() { return false; },
            applyContentByOperation: function() { return false; },
        },
        google: {
            addDataLayerEventListener: function() { return; }
        },
        loc: {
            createGetParameter: function() { return null; },
            parseGetParameter: function() { return null; },
            params: function () { return []; },
            hasParam: function() { return false; },
            isParam: function() { return false; },
            paramIs: function() { return false; },
            parsedParam: function() { return null; },
            param: function() { return null; },
            url: function() { return window.location.href; },
            extract: function() { return {}; },
            matches: function() { return false; }
        },
        cookie: {
            cookieDomain: null,
            all: function () { return []; },
            setJson: function() {},
            getJson: function() { return null; },
            set: function() {},
            reset: function() {},
            get: function() { return null; },
            check: function() { return false; },
            domain: function () { return null; }
        },
        cookies: {
            sessionId: 'x-breinify-uuid',
            browserId: 'x-breinify-bid',
            delayedActivities: 'x-breinify-delayed'
        },
        user: {
            sessionId: null,
            browserId: null,
            create: function() { return {}; },
            getBrowserId: function() { return null; },
            getSessionId: function() { return null; },
            getMarkerSessionId: function() { return null; },
            resetSessionId: function() { return null; },
            getSplitTestData: function() { return null; },
            replaceSplitTestData: function() {},
            updateSplitTestData: function() {},
            determineApiVersion: function() { return 'snippet'; }
        },
        events: {
            observerInterval: null,
            observables: {},
            click: function() {},
            pageloaded: function() {},
            observeDomChange: function() { return null; },
            removeAllDomObserver: function() {},
            removeDomObserver: function() {}
        },
        internal: {
            isDevMode: function() { return false; },
            cbCollector: function(collection) { return collection; },
            runExternaljQuery: function(plugin, func) { return false; },
            token: function(apiToken, payload, cb, timeout) { cb(new Error('Breinify not available.')) }
        },
        select: function() { return null; },
        texts: function() { return []; },
        text: function() { return null; },
        unixTimestamp: function () {
            return Math.floor(new Date().getTime() / 1000);
        },
        trimQuotes: function(str) { return str; },
        setText: function() {},
        md5: function () { return null; },
        isEmpty: function() { return false; },
        ensureSimpleObject: function() { return {}; },
        isSimpleObject: function() { return false; },
        timezone: function() { return null; },
        localDateTime: function() { return new Date().toString(); },
        localString: function(date) { return date.toLocaleString(); },
        uuid: function() { return null; },
        getNestedByPath: function() { return null; },
        getNested: function() { return null; },
        deleteNullProperties: function(data) { return data; },
        endsWith: function() { return false; },
        bindjQueryPlugins: function() {},
        capitalize: function(str) {return str; },
        lowerize: function(str) { return str; },
        firstLetter: function(str, lowerCase) { return str; },
        toNumber: function(str) { return NaN; },
        isNonEmptyString: function(str) { return null; },
        equals: function(o1, o2) { return o1 === o2; },
        toPrice: function(str) { return null; },
        formatPrice: function(str) { return null; },
        toInteger: function(str) { return null; },
        extend: function(str) { return {}; },
        _jquery: function() { return null; }
    };

    Breinify.UTL.storage.cookie = Breinify.UTL.cookie;

    // no additional plugins available
    Breinify.plugins = {
        _overload: function() { return { overload: function() {} } },
        _add: function() {}
    };

    window['Breinify'] = Breinify;
}

}(window));
