/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../bpl-tools/Components/Badge/index.js"
/*!**********************************************!*\
  !*** ../bpl-tools/Components/Badge/index.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Badge: () => (/* binding */ Badge),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Badge/style.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Badge Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): 'NEW' (String)
 * @props icon (optional): null (Element)
 * @props size (optional): 'small' | 'regular' | 'medium' (String)
 * @props color (optional): '#ff7a00' (String)
 * @props background (optional): '#ff7a0020' (String)
 * @props borderColor (optional): '#ff7a0030' (String)
 */



const Badge = ({
  className = '',
  label = 'NEW',
  icon = null,
  size = 'small',
  color = '#ff7a00',
  background = '#ff7a0020',
  borderColor = '#ff7a0030'
}) => {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("span", {
    className: `bPlBadge ${className} ${size}`,
    style: {
      color,
      background,
      borderColor
    },
    children: [icon, " ", label]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Badge);

/***/ },

/***/ "../bpl-tools/Components/Button/Button.js"
/*!************************************************!*\
  !*** ../bpl-tools/Components/Button/Button.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Button/style.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
	* Button Component
	* Renders a button or anchor element based on the presence of an onClick/href.
	*
	* @props type (optional): 'button' (String)
	* @props href (optional): Anchor href; renders an <a> when set (String)
	* @props target (optional): Anchor target (String)
	* @props onClick (optional): Button click handler (Function)
	* @props className (optional): Additional CSS classes (String)
	* @props variant (optional): 'primary' Button style variant (String)
	* @props size (optional): '' Button size (String)
	* @props children (optional): Button content (Node)
	* @props disabled (optional): false (Boolean)
	*/



const Button = ({
  type = 'button',
  href = '',
  target = '',
  onClick = null,
  className,
  variant = 'primary',
  size = '',
  children,
  disabled = false,
  ...props
}) => {
  const cls = `bPlButton ${variant ? `variant-${variant}` : ''} ${size ? `size-${size}` : ''} ${className ? className : ''} ${disabled ? 'bPlButton-disabled' : ''}`;
  return 'function' === typeof onClick || !href ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("button", {
    type: type,
    className: cls,
    ...props,
    onClick: onClick,
    children: children
  }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("a", {
    href: href,
    target: target,
    className: cls,
    ...props,
    children: children
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Button);

/***/ },

/***/ "../bpl-tools/Components/Label/Label.js"
/*!**********************************************!*\
  !*** ../bpl-tools/Components/Label/Label.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

/**
	* Label Component
	*
	* @props className (optional): 'mt20 mb5' (String)
	* @props htmlFor (optional): The id of the associated form element (String)
	* @props children (required): Label content (Node)
	*/

const Label = props => {
  const {
    className = 'mt20 mb5',
    htmlFor,
    children
  } = props;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
    className: `bPlLabel ${className}`,
    htmlFor: htmlFor,
    children: children
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Label);

/***/ },

/***/ "../bpl-tools/Components/SafeHTML/SafeHTML.js"
/*!****************************************************!*\
  !*** ../bpl-tools/Components/SafeHTML/SafeHTML.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SAFE_HTML_TAGS: () => (/* binding */ SAFE_HTML_TAGS),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   htmlToReact: () => (/* binding */ htmlToReact)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);
/**
	* SafeHTML Component
	*
	* Renders an HTML string from another server (api.bplugins.com, api.wordpress.org, the template
	* server…) as React elements, without dangerouslySetInnerHTML or innerHTML.
	*
	* The string is parsed in an inert DOMParser document (nothing in it runs or loads), and only the
	* allowed elements are turned into React elements; text is rendered as text, so React escapes it.
	*  - Elements not in `tags` are unwrapped: their text stays, the element goes.
	*  - script, style, iframe, svg, form fields and the like are dropped together with their content.
	*  - Attributes: only class, href (http, https, mailto, tel or relative) and target="_blank", which
	*    gets rel="noopener noreferrer". Everything else (on*, style, src, id…) is dropped.
	*
	* @props html (required): The HTML string (String)
	* @props as (optional): 'span' - the wrapping element (String)
	* @props tags (optional): b, strong, i, em, span, a, br - the elements kept (Array)
	* @props …rest (optional): Passed to the wrapping element (className etc.)
	*
	* @example <SafeHTML html={feature.title} />
	* @example <SafeHTML as='p' className='desc' html={plugin.short_description} />
	*/




const SAFE_HTML_TAGS = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];

// Dropped with everything inside them, so their content doesn't show up as page text either
const DROP_TAGS = ['script', 'style', 'template', 'noscript', 'iframe', 'frame', 'frameset', 'object', 'embed', 'svg', 'math', 'title', 'head', 'textarea', 'select', 'option', 'button', 'input', 'form'];
const VOID_TAGS = ['br', 'hr', 'wbr'];
const toProps = (node, key) => {
  const props = {
    key
  };
  const className = node.getAttribute('class');
  if (className) {
    props.className = className;
  }
  if ('a' === node.tagName.toLowerCase()) {
    const href = (0,_utils_common__WEBPACK_IMPORTED_MODULE_1__.sanitizeURL)(node.getAttribute('href'));
    if (href) {
      props.href = href;
    }

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      props.target = '_blank';
      props.rel = 'noopener noreferrer';
    }
  }
  return props;
};
const toReact = (node, tags, key) => {
  if (Node.TEXT_NODE === node.nodeType) {
    return node.nodeValue;
  }
  if (Node.ELEMENT_NODE !== node.nodeType) {
    return null; // Comments, processing instructions
  }
  const tag = node.tagName.toLowerCase();
  if (DROP_TAGS.includes(tag)) {
    return null;
  }
  const children = [...node.childNodes].map((child, i) => toReact(child, tags, i));
  if (!tags.includes(tag)) {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
      key
    }, ...children);
  }
  return VOID_TAGS.includes(tag) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, {
    key
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, toProps(node, key), ...children);
};

/**
 * The React elements for an HTML string, as SafeHTML renders them.
 */
const htmlToReact = (html, tags = SAFE_HTML_TAGS) => {
  const input = String(html ?? '');
  if (!input || 'undefined' === typeof DOMParser) {
    return input;
  }
  const doc = new DOMParser().parseFromString(input, 'text/html');
  return [...doc.body.childNodes].map((child, i) => toReact(child, tags, i));
};
const SafeHTML = ({
  html,
  as: Tag = 'span',
  tags = SAFE_HTML_TAGS,
  ...props
}) => {
  const content = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => htmlToReact(html, tags), [html, tags]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Tag, {
    ...props,
    children: content
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SafeHTML);

/***/ },

/***/ "../bpl-tools/ProControls/AboutProModal/AboutProModal.js"
/*!***************************************************************!*\
  !*** ../bpl-tools/ProControls/AboutProModal/AboutProModal.js ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _AboutProModal_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AboutProModal.scss */ "../bpl-tools/ProControls/AboutProModal/AboutProModal.scss");
/* harmony import */ var _Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Components/Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
	* AboutProModal Component
	*
	* @props isProModalOpen (required): Controls modal visibility (Boolean)
	* @props setIsProModalOpen (required): Modal open state setter (Function)
	* @props link (required): Upgrade link URL (String)
	* @props children (optional): Feature list items rendered inside the modal (Node)
	*/






const AboutProModal = ({
  isProModalOpen,
  setIsProModalOpen,
  link,
  children
}) => isProModalOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Modal, {
  className: "bplAboutProModal",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Upgrade to PRO'),
  onRequestClose: () => setIsProModalOpen(false),
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Explore new features in Pro')
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("ul", {
    className: "features",
    children: children
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h4", {
    className: "text",
    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('To unlock those features! Upgrade to Pro')
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("br", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__["default"], {
    href: link,
    target: "_blank",
    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Upgrade Now')
  })]
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AboutProModal);

/***/ },

/***/ "../bpl-tools/ProControls/AdvertiseCard/index.js"
/*!*******************************************************!*\
  !*** ../bpl-tools/ProControls/AdvertiseCard/index.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdvertiseCard: () => (/* binding */ AdvertiseCard),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Components_Button_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Components/Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/ProControls/AdvertiseCard/style.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
/**
	* AdvertiseCard Component
	*
	* @props className (optional): '' (String)
	* @props isPremium (optional): false (Boolean)
	* @props planLink (optional): 'https://bplugins.com/pricing/' (String)
	* @props supportLink (optional): 'https://bplugins.com/support/' (String)
	*/





const AdvertiseCard = ({
  className = '',
  isPremium = false,
  planLink = 'https://bplugins.com/pricing/',
  supportLink = 'https://bplugins.com/support/'
}) => {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
    className: `bPlAdvertiseCard ${className} ${isPremium ? 'support' : 'getPro'}`,
    children: isPremium ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h4", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Stuck!! Get Support')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('If you are facing any issues, please contact us.')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_1__["default"], {
        variant: "primary",
        href: supportLink,
        target: "_blank",
        rel: "noopener noreferrer",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Get Support')
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "badge",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Recommended')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h4", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Go for Pro Plan')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Remove barriers and unlock premium features.')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_1__["default"], {
        variant: "primary",
        href: planLink,
        target: "_blank",
        rel: "noopener noreferrer",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Get Pro Access')
      })]
    })
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AdvertiseCard);

/***/ },

/***/ "../bpl-tools/ProControls/BControlPro/BControlPro.js"
/*!***********************************************************!*\
  !*** ../bpl-tools/ProControls/BControlPro/BControlPro.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _BControlPro_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BControlPro.scss */ "../bpl-tools/ProControls/BControlPro/BControlPro.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);


/**
 * BControlPro Component
 * 
 * @props label (required): (String|Node)
 * @props className (optional): '' (String)
 * @props onChange (required): (Function)
 * @props isPremium (optional): false (Boolean)
 * @props Component (required): (Component)
 * @props setIsProModalOpen (optional): (Function)
 */



const BControlPro = ({
  label,
  className,
  onChange,
  isPremium = false,
  Component,
  setIsProModalOpen = () => {},
  ...restProps
}) => {
  const labelMiddleWare = label => isPremium ? label : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "bplOpacity75",
      children: label
    }), " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "labelPro",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pro')
    })]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Component, {
    className: `${className} ${isPremium ? '' : 'bplProIdentifier'}`,
    label: labelMiddleWare(label),
    onChange: val => isPremium ? onChange(val) : setIsProModalOpen(true)
    // isPremium={isPremium}
    ,
    ...restProps
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BControlPro);

/***/ },

/***/ "../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.js"
/*!***********************************************************!*\
  !*** ../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _BtnGroupPro_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BtnGroupPro.scss */ "../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.scss");
/* harmony import */ var _Components_Label_Label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Components/Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
/**
 * @props className (optional): 'mt20' (String)
 * @props value (String)
 * @props onChange: (Function)
 * @return Value (String)
 */





const BtnGroupPro = props => {
  const {
    className,
    label,
    value,
    onChange,
    options,
    isIcon = false,
    isTextIcon = false,
    size = 'compact',
    isPremium = false,
    setIsProModalOpen = () => {},
    proValues
  } = props;
  const newOptions = options.map(o => ({
    ...o,
    className: proValues?.includes(o.value) && !isPremium ? 'bplProGroupBtn' : ''
  }));
  const Buttons = ({
    className = ''
  }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
    role: "group",
    className: `components-button-group bPlBtnGroup ${className || ''}`,
    children: newOptions?.map(obj => {
      const {
        className = '',
        value: val,
        icon = '',
        label = '',
        def = ''
      } = obj;
      const isActive = value === val;
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: className,
        label: label,
        showTooltip: true,
        tooltipPosition: "top",
        icon: isIcon ? icon : null,
        variant: isActive ? 'primary' : '',
        "aria-pressed": isActive,
        size: size,
        onClick: () => isPremium ? onChange(val, def && def) : proValues?.includes(val) ? setIsProModalOpen(true) : onChange(val, def && def),
        children: isTextIcon ? icon : isIcon ? '' : label
      }, val);
    })
  });
  return label ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.PanelRow, {
    className: className,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Components_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], {
      className: "",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Buttons, {})]
  }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Buttons, {
    className: className
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BtnGroupPro);

/***/ },

/***/ "../bpl-tools/ProControls/FrontShortCode/FrontShortCode.js"
/*!*****************************************************************!*\
  !*** ../bpl-tools/ProControls/FrontShortCode/FrontShortCode.js ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _FrontShortCode_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./FrontShortCode.scss */ "../bpl-tools/ProControls/FrontShortCode/FrontShortCode.scss");
/* harmony import */ var _Components_Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Components/Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
	* FrontShortCode Component
	*
	* @props postType (required): Post type this shortcode belongs to (String)
	* @props shortCode (required): Shortcode string to display and copy (String)
	* @props currentPostType (required): Current editor post type, injected via withSelect (String)
	*/







const FrontShortCode = ({
  postType,
  shortCode,
  currentPostType
}) => {
  const tooltip = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const handleCopyShortCode = e => {
    const input = e.target;
    input.select();
    input.setSelectionRange(0, 30);
    document.execCommand('copy');
    tooltip.current.innerHTML = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Copied Successfully!');
    setTimeout(() => {
      tooltip.current.innerHTML = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Copy To Clipboard');
    }, 1500);
  };
  return postType === currentPostType && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "bPlFrontShortCode",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Components_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: "mb5",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Copy the shortcode and use it anywhere.')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "bPlFrontShortCodeInput",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
        onClick: handleCopyShortCode,
        value: shortCode
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        ref: tooltip,
        className: "tooltip",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Copy To Clipboard')
      })]
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  return {
    currentPostType: select('core/editor').getCurrentPostType()
  };
})(FrontShortCode));

/***/ },

/***/ "../bpl-tools/ProControls/PremiumPanel/PremiumBadge.js"
/*!*************************************************************!*\
  !*** ../bpl-tools/ProControls/PremiumPanel/PremiumBadge.js ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Components_Badge__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Components/Badge */ "../bpl-tools/Components/Badge/index.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
/**
 * PremiumBadge Component
 * 
 * @props label (optional): 'Pro' (String)
 * @props className (optional): (String)
 */





const PremiumBadge = ({
  label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pro'),
  className = ''
}) => {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Components_Badge__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: className,
    label: label,
    icon: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.crownIcon,
    size: "medium",
    color: "#fff",
    background: "#FF7A00",
    borderColor: "#FF7A00"
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PremiumBadge);

/***/ },

/***/ "../bpl-tools/ProControls/PremiumPanel/index.js"
/*!******************************************************!*\
  !*** ../bpl-tools/ProControls/PremiumPanel/index.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Components_Button_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Components/Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/ProControls/PremiumPanel/style.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
 * PremiumPanel Component
 * 
 * @props title (optional): (String)
 * @props description (optional): (String)
 * @props pricingUrl (required): (String)
 * @props demoUrl (optional): (String)
 * @props buttonLabel (optional): 'Get Pro' (String)
 */






const PremiumPanel = ({
  title,
  description,
  pricingUrl,
  demoUrl = '',
  buttonLabel = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Get Pro'),
  children
}) => {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "bPlPremiumPanel",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "icon",
      children: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.crownIcon
    }), title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
      className: demoUrl ? 'hasDemo' : '',
      children: demoUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("a", {
          href: demoUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [title, _utils_icons__WEBPACK_IMPORTED_MODULE_2__.externalIcon]
        })
      }) : title
    }), description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      children: description
    }), children, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_1__["default"], {
      href: pricingUrl,
      variant: "secondary",
      size: "medium",
      target: "_blank",
      rel: "noopener noreferrer",
      children: [_utils_icons__WEBPACK_IMPORTED_MODULE_2__.crownIcon, " ", buttonLabel]
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PremiumPanel);

/***/ },

/***/ "../bpl-tools/ProControls/ProAds/index.js"
/*!************************************************!*\
  !*** ../bpl-tools/ProControls/ProAds/index.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/ProControls/ProAds/style.scss");
/* harmony import */ var _Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Components/Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
	* ProAds Component
	*
	* @props isPremium (required): Hides the ads when true (Boolean)
	* @props list (optional): Feature list rendered by the membership ad variant (Array)
	* @props link (required): Upgrade link URL (String)
	*/







const ProAds = ({
  isPremium,
  list,
  link
}) => {
  if (isPremium) return null;
  const ads = [{
    type: 'lifetime',
    badge: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Premium Deal'),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Go Professional'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Remove barriers and unlock premium features.'),
    buttonText: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Get Pro Access'),
    link
  }, {
    type: 'powerup',
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 448 448",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("path", {
        d: "m445.6 6.3c-0.4-1.8-1.8-3.2-3.5-3.7-58.6-14.3-193.9 36.7-267.2 110-13.1 13-25 27.1-35.6 42.1-22.6-2-45.2-0.3-64.5 8.1-54.4 23.9-70.2 86.4-74.7 113.2-0.9 5.2 2.6 10.2 7.9 11.1 0.9 0.1 1.8 0.2 2.7 0.1l87.3-9.6c0.1 6.6 0.5 13.2 1.2 19.7 0.4 4.5 2.5 8.8 5.7 12l33.8 33.7c3.2 3.2 7.5 5.3 12 5.7 6.5 0.7 13 1.1 19.6 1.2l-9.6 87.2c-0.6 5.3 3.3 10.1 8.6 10.6 0.9 0.1 1.8 0.1 2.6-0.1 26.8-4.3 89.4-20.1 113.2-74.5 8.4-19.3 10.1-41.8 8.2-64.3 15.1-10.6 29.2-22.6 42.2-35.6 73.5-73.1 124.2-205.4 110.1-266.9zm-115.7 179.6c-18.7 18.7-49.1 18.8-67.8 0-18.8-18.7-18.8-49.1 0-67.9 18.7-18.8 49.1-18.8 67.9 0 18.7 18.8 18.7 49.2-0.1 67.9z"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("path", {
        d: "m136.4 367.4c-5.5 5.5-14.3 7.6-24.9 9.5-23.8 4-44.8-16.5-40.5-40.5 1.6-9.1 6.5-21.9 9.5-24.9 1.7-1.7 1.8-4.5 0.1-6.2-1-1-2.3-1.5-3.7-1.3-13.3 1.6-25.7 7.7-35.1 17.1-23.6 23.6-25.8 110.9-25.8 110.9 0 0 87.4-2.2 110.9-25.8 9.5-9.5 15.5-21.8 17.1-35.2 0.4-4.1-4.7-6.6-7.6-3.6z"
      })]
    }),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Power Up The Site'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Get access to premium features and enhance your website.'),
    buttonText: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Unlock Now'),
    link
  }, {
    type: 'agency',
    badge: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('RECOMMENDED'),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Premium Plan'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Use every premium features.'),
    buttonText: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Go Premium'),
    link
  }, {
    type: 'membership',
    header: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('PRO SUBSCRIPTION'),
    list,
    buttonText: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Upgrade Now'),
    link
  }];
  const ad = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ads[Math.floor(Math.random() * ads.length)], []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
    className: `bPlProAds ad-type-${ad.type}`,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "bPlProAds-content",
      children: [ad.badge && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "ad-badge",
        children: ad.badge
      }), ad.icon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "ad-icon-wrapper",
        children: ad.icon
      }), ad.header && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h4", {
        className: "ad-header",
        children: ad.header
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        className: "ad-title",
        children: ad.title
      }), ad.description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "ad-description",
        children: ad.description
      }), ad.list && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ul", {
        className: "ad-list",
        children: ad.list.map((item, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
            className: "list-icon",
            children: _utils_icons__WEBPACK_IMPORTED_MODULE_4__.checkIcon
          }), item]
        }, index))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "ad-action",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__["default"], {
          variant: "primary",
          href: ad.link,
          target: "_blank",
          rel: "noopener noreferrer",
          children: ad.buttonText
        })
      })]
    })
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ProAds);

/***/ },

/***/ "../bpl-tools/ProControls/ProModal/index.js"
/*!**************************************************!*\
  !*** ../bpl-tools/ProControls/ProModal/index.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/ProControls/ProModal/style.scss");
/* harmony import */ var _Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Components/Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
	* ProModal Component
	*
	* @props isProModalOpen (required): Controls modal visibility (Boolean)
	* @props setIsProModalOpen (required): Modal open state setter (Function)
	* @props link (optional): '' Upgrade link URL (String)
	* @props title (optional): Modal title, supports HTML (String)
	* @props description (optional): Modal description, supports HTML (String)
	* @props features (optional): List of feature strings (max 6 shown) (Array)
	*/






const ProModal = ({
  isProModalOpen,
  setIsProModalOpen,
  link = '',
  title = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unlock More with Plugin Pro!'),
  description = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The free features of Plugin do a lot-still, without PRO, you\'re holding yourself back from getting more.'),
  features = [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Gain full access to all pro campaigns'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Create unlimited discount offers'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No campaign feature restrictions'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Fast support guaranteed'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Access New Pro features at launch'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Fluid experience ensured')]
}) => {
  if (!isProModalOpen) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Modal, {
    className: "bplProModal",
    onRequestClose: () => setIsProModalOpen(false),
    shouldCloseOnClickOutside: true,
    overlayClassName: "bplProModalOverlay",
    __experimentalHideHeader: true,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "left",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "illustration",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          fillRule: "evenodd",
          viewBox: "0 0 512 512",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "m320.9 491.64h-266.93c-29.74 0-53.94-24.2-53.94-53.94v-168.46c0-29.74 24.2-53.94 53.94-53.94h266.93c3.78 0 7.52.4 11.18 1.18.06 9.37 1.52 18.77 4.39 27.92l-3.99 6.93c-4.84 8.38-6.13 18.28-3.62 27.63 1.06 3.96 2.74 7.65 4.97 10.96l-66.83 115.75c-2.38 4.11-3.03 9.03-1.81 13.61l9.7 36.55c2.09 7.89 9.24 13.38 17.39 13.38 2.39 0 1.94.06 4.3-.52l32.59-8.01c4.7-1.16 8.74-4.16 11.2-8.32 2.33-3.94 3.06-8.63 2.07-13.07 4.17-1.39 7.69-4.26 9.9-8.08s2.93-8.33 2.04-12.63c4.17-1.38 7.71-4.25 9.92-8.08 2.21-3.82 2.93-8.33 2.04-12.63 3.37-1.12 6.32-3.2 8.5-5.98v45.81c0 29.74-24.2 53.94-53.94 53.94zm-133.46-49.19c-12.97 0-23.52-10.55-23.52-23.51v-64.84c-14.92-8.43-24.37-24.41-24.37-41.72 0-26.4 21.48-47.89 47.89-47.89 26.4 0 47.88 21.48 47.88 47.89 0 17.31-9.45 33.29-24.38 41.72v64.84c0 12.96-10.54 23.51-23.5 23.51zm0-165.95c-19.79 0-35.89 16.09-35.89 35.88 0 13.96 8.2 26.76 20.89 32.61 2.12.98 3.48 3.1 3.48 5.45v68.5c0 6.34 5.17 11.51 11.51 11.51 6.35 0 11.51-5.17 11.51-11.51v-68.5c0-2.35 1.37-4.47 3.49-5.45 12.69-5.85 20.89-18.65 20.89-32.61 0-19.79-16.1-35.88-35.88-35.88z"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "m250.57 203.3v-50.24c0-34.82-28.32-63.14-63.14-63.14-34.81 0-63.13 28.32-63.13 63.14v50.24h-69.57v-50.24c0-73.17 59.53-132.7 132.7-132.7h.01c73.17 0 132.7 59.53 132.7 132.7v50.24z"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "m413.54 322.58c-4.26 0-8.47-1.13-12.16-3.26l-49.57-28.62c-5.64-3.25-9.67-8.52-11.36-14.84s-.84-12.9 2.42-18.53l6.73-11.67c-9.01-23.7-6.96-49.69 5.78-71.75 14.95-25.89 42.83-41.98 72.76-41.98 14.64 0 29.13 3.89 41.88 11.26 40.08 23.14 53.86 74.57 30.72 114.64-12.73 22.06-34.21 36.84-59.25 40.88l-6.73 11.67c-4.35 7.53-12.48 12.2-21.22 12.2zm14.48-60.58c-8.05 0-16.01-2.13-23.02-6.18-22.03-12.72-29.6-40.98-16.88-63.01 8.21-14.23 23.53-23.07 39.98-23.07 8.05 0 16.01 2.14 23.02 6.18 10.67 6.17 18.31 16.11 21.5 28.01 3.18 11.91 1.55 24.34-4.61 35.01-8.22 14.22-23.54 23.06-39.99 23.06zm.08-80.26c-12.17 0-23.51 6.54-29.59 17.07-9.41 16.3-3.81 37.21 12.49 46.62 5.19 2.99 11.07 4.57 17.02 4.57 12.18 0 23.52-6.54 29.6-17.07 9.4-16.29 3.8-37.21-12.5-46.61-5.18-3-11.07-4.58-17.02-4.58z"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "m292.28 457.21c-2.66 0-5.08-1.77-5.79-4.46l-9.7-36.54c-.41-1.54-.2-3.17.6-4.54l64.98-112.56 56.45 32.59-5.64 9.76c-.79 1.38-2.1 2.38-3.64 2.79l-13.94 3.74 2.83 10.54c.41 1.53.19 3.17-.61 4.55-.79 1.38-2.1 2.38-3.64 2.8l-10.54 2.82 2.83 10.54c.41 1.54.19 3.17-.6 4.55-.8 1.38-2.11 2.38-3.65 2.8l-10.54 2.82 2.83 10.54c.41 1.53.2 3.17-.6 4.55s-2.11 2.38-3.64 2.79l-10.54 2.83 2.82 10.54c.41 1.53.2 3.17-.6 4.55-.79 1.38-2.1 2.38-3.64 2.79l-10.54 2.83 2.9 10.82c.42 1.56.19 3.22-.63 4.6-.82 1.39-2.17 2.39-3.73 2.78l-32.6 8.01c-.47.12-.96.17-1.43.17z"
          })]
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "right",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
        dangerouslySetInnerHTML: {
          __html: title
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        dangerouslySetInnerHTML: {
          __html: description
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('With PRO, You’ll Get:')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("ul", {
        children: features?.slice(0, 6).map((feature, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 15 15",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
              fillRule: "evenodd",
              d: "M7.5 15C8.48491 15 9.46018 14.806 10.3701 14.4291C11.2801 14.0522 12.1069 13.4997 12.8033 12.8033C13.4997 12.1069 14.0522 11.2801 14.4291 10.3701C14.806 9.46018 15 8.48491 15 7.5C15 6.51509 14.806 5.53982 14.4291 4.62987C14.0522 3.71993 13.4997 2.89314 12.8033 2.1967C12.1069 1.50026 11.2801 0.947814 10.3701 0.570903C9.46018 0.193993 8.48491 -1.46764e-08 7.5 0C5.51088 2.96403e-08 3.60322 0.790176 2.1967 2.1967C0.790176 3.60322 0 5.51088 0 7.5C0 9.48912 0.790176 11.3968 2.1967 12.8033C3.60322 14.2098 5.51088 15 7.5 15ZM7.30667 10.5333L11.4733 5.53333L10.1933 4.46667L6.61 8.76583L4.75583 6.91083L3.5775 8.08917L6.0775 10.5892L6.7225 11.2342L7.30667 10.5333Z"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            dangerouslySetInnerHTML: {
              __html: feature
            }
          })]
        }, index))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Components_Button_Button__WEBPACK_IMPORTED_MODULE_3__["default"], {
        href: link,
        target: "_blank",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Upgrade Now')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
      className: "close",
      onClick: () => setIsProModalOpen(false),
      "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Close modal'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 32 32",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          d: "M16 2C8.2 2 2 8.2 2 16C2 23.8 8.2 30 16 30C23.8 30 30 23.8 30 16C30 8.2 23.8 2 16 2ZM16 28C9.4 28 4 22.6 4 16C4 9.4 9.4 4 16 4C22.6 4 28 9.4 28 16C28 22.6 22.6 28 16 28Z"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          d: "M21.4 23L16 17.6L10.6 23L9 21.4L14.4 16L9 10.6L10.6 9L16 14.4L21.4 9L23 10.6L17.6 16L23 21.4L21.4 23Z"
        })]
      })
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ProModal);

/***/ },

/***/ "../bpl-tools/ProControls/RadioControlPro/RadioControlPro.js"
/*!*******************************************************************!*\
  !*** ../bpl-tools/ProControls/RadioControlPro/RadioControlPro.js ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Components_Label_Label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Components/Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _RadioControlPro_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./RadioControlPro.scss */ "../bpl-tools/ProControls/RadioControlPro/RadioControlPro.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
	* RadioControlPro Component
	*
	* @props label (required): Control label (Node)
	* @props onChange (required): Change handler invoked for premium users (Function)
	* @props className (optional): Additional CSS classes (String)
	* @props isPremium (optional): false (Boolean)
	* @props setIsProModalOpen (optional): Opens the pro modal for non-premium users (Function)
	* @props gap (optional): '130px' (String)
	* @props direction (optional): 'row' (String)
	*/






const prefix = "radioControl";
const RadioControlPro = ({
  label,
  onChange,
  className,
  isPremium = false,
  setIsProModalOpen,
  gap = "130px",
  direction = 'row',
  ...restProps
}) => {
  const labelMiddleWare = label => isPremium ? label : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: `${prefix}labelContainer`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: `${prefix}bplOpacity75`,
      children: label
    }), " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: `${prefix}labelPro`,
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pro')
    })]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Flex, {
    align: "start",
    direction: direction,
    gap: gap,
    className: `${prefix}RadioControlPro ${className}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Components_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], {
      children: labelMiddleWare(label)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.RadioControl, {
      className: `${className} ${isPremium ? '' : 'bplProIdentifier'}`,
      label: "",
      onChange: val => isPremium ? onChange(val) : setIsProModalOpen(true),
      isPremium: isPremium,
      ...restProps
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (RadioControlPro);

/***/ },

/***/ "../bpl-tools/ProControls/SelectControlPro/SelectControlPro.js"
/*!*********************************************************************!*\
  !*** ../bpl-tools/ProControls/SelectControlPro/SelectControlPro.js ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _SelectControlPro_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SelectControlPro.scss */ "../bpl-tools/ProControls/SelectControlPro/SelectControlPro.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
	* SelectControlPro Component
	*
	* @props className (optional): Additional CSS classes (String)
	* @props onChange (required): Change handler invoked for allowed selections (Function)
	* @props isPremium (optional): false (Boolean)
	* @props setIsProModalOpen (optional): () => {} Opens the pro modal for gated values (Function)
	* @props options (optional): [] Select options (Array)
	* @props proValues (optional): [] Option values that require pro access (Array)
	*/






const SelectControlPro = ({
  className,
  onChange,
  isPremium = false,
  setIsProModalOpen = () => {},
  options = [],
  proValues = [],
  ...restProps
}) => {
  const newOptions = options.map(o => ({
    ...o,
    label: proValues?.includes(o.value) && !isPremium ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s: Option label. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('%s - Pro'), o.label) : o.label
  }));
  const selectRef = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    const selectEl = selectRef?.current;
    if (selectEl && !isPremium) {
      const optEls = selectEl?.childNodes;
      optEls?.forEach(optEl => {
        if (proValues?.includes(optEl.value)) {
          optEl.classList.add('proOption');
        }
      });
    }
  }, [selectRef, proValues]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.SelectControl, {
    ref: selectRef,
    className: `${className} ${isPremium ? '' : 'bplPorSelect'}`,
    onChange: val => isPremium ? onChange(val) : proValues?.includes(val) ? setIsProModalOpen(true) : onChange(val),
    options: newOptions,
    ...restProps
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SelectControlPro);

/***/ },

/***/ "../bpl-tools/ProControls/index.js"
/*!*****************************************!*\
  !*** ../bpl-tools/ProControls/index.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutProModal: () => (/* reexport safe */ _AboutProModal_AboutProModal__WEBPACK_IMPORTED_MODULE_1__["default"]),
/* harmony export */   AdvertiseCard: () => (/* reexport safe */ _AdvertiseCard__WEBPACK_IMPORTED_MODULE_2__["default"]),
/* harmony export */   BControlPro: () => (/* reexport safe */ _BControlPro_BControlPro__WEBPACK_IMPORTED_MODULE_3__["default"]),
/* harmony export */   BtnGroupPro: () => (/* reexport safe */ _BtnGroupPro_BtnGroupPro__WEBPACK_IMPORTED_MODULE_4__["default"]),
/* harmony export */   FrontShortCode: () => (/* reexport safe */ _FrontShortCode_FrontShortCode__WEBPACK_IMPORTED_MODULE_5__["default"]),
/* harmony export */   PremiumBadge: () => (/* reexport safe */ _PremiumPanel_PremiumBadge__WEBPACK_IMPORTED_MODULE_8__["default"]),
/* harmony export */   PremiumPanel: () => (/* reexport safe */ _PremiumPanel__WEBPACK_IMPORTED_MODULE_9__["default"]),
/* harmony export */   ProAds: () => (/* reexport safe */ _ProAds__WEBPACK_IMPORTED_MODULE_6__["default"]),
/* harmony export */   ProModal: () => (/* reexport safe */ _ProModal__WEBPACK_IMPORTED_MODULE_7__["default"]),
/* harmony export */   RadioControlPro: () => (/* reexport safe */ _RadioControlPro_RadioControlPro__WEBPACK_IMPORTED_MODULE_10__["default"]),
/* harmony export */   SelectControlPro: () => (/* reexport safe */ _SelectControlPro_SelectControlPro__WEBPACK_IMPORTED_MODULE_11__["default"])
/* harmony export */ });
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/ProControls/style.scss");
/* harmony import */ var _AboutProModal_AboutProModal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AboutProModal/AboutProModal */ "../bpl-tools/ProControls/AboutProModal/AboutProModal.js");
/* harmony import */ var _AdvertiseCard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AdvertiseCard */ "../bpl-tools/ProControls/AdvertiseCard/index.js");
/* harmony import */ var _BControlPro_BControlPro__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BControlPro/BControlPro */ "../bpl-tools/ProControls/BControlPro/BControlPro.js");
/* harmony import */ var _BtnGroupPro_BtnGroupPro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BtnGroupPro/BtnGroupPro */ "../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.js");
/* harmony import */ var _FrontShortCode_FrontShortCode__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./FrontShortCode/FrontShortCode */ "../bpl-tools/ProControls/FrontShortCode/FrontShortCode.js");
/* harmony import */ var _ProAds__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./ProAds */ "../bpl-tools/ProControls/ProAds/index.js");
/* harmony import */ var _ProModal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ProModal */ "../bpl-tools/ProControls/ProModal/index.js");
/* harmony import */ var _PremiumPanel_PremiumBadge__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./PremiumPanel/PremiumBadge */ "../bpl-tools/ProControls/PremiumPanel/PremiumBadge.js");
/* harmony import */ var _PremiumPanel__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./PremiumPanel */ "../bpl-tools/ProControls/PremiumPanel/index.js");
/* harmony import */ var _RadioControlPro_RadioControlPro__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./RadioControlPro/RadioControlPro */ "../bpl-tools/ProControls/RadioControlPro/RadioControlPro.js");
/* harmony import */ var _SelectControlPro_SelectControlPro__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./SelectControlPro/SelectControlPro */ "../bpl-tools/ProControls/SelectControlPro/SelectControlPro.js");














/***/ },

/***/ "../bpl-tools/TemplateLibrary/Components/Consent.js"
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Consent.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);
/**
	* Consent Component — shown in place of the library until the site is connected to the template server.
	*
	* Nothing is requested from the server while this is on screen: every fetch in the library waits
	* for the connection (see `consent` in ../index.js). The icons are inline SVG for the same reason.
	*
	* @props consent (required): { host, canGrant, termsUrl, privacyUrl } (Object)
	* @props onConsent (required): Connects (true) or disconnects (false) (Function)
	* @props consentBusy (optional): Whether the choice is being saved (Boolean)
	* @props consentError (optional): Message when saving failed (String)
	*/




const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false'
};
const libraryIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "9",
    rx: "1.5"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "5",
    rx: "1.5"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "14",
    y: "12",
    width: "7",
    height: "9",
    rx: "1.5"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "3",
    y: "16",
    width: "7",
    height: "5",
    rx: "1.5"
  })]
});
const linkIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
  })]
});
const plugIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("svg", {
  ...svgProps,
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5"
  })
});
const layersIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m12 3 9 4.5-9 4.5-9-4.5L12 3z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m3 12 9 4.5 9-4.5"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m3 16.5 9 4.5 9-4.5"
  })]
});
const searchIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m20 20-3.5-3.5"
  })]
});
const heartIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("svg", {
  ...svgProps,
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"
  })
});
const imageIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("circle", {
    cx: "9",
    cy: "9",
    r: "2"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"
  })]
});
const shieldIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "m9 12 2 2 4-4"
  })]
});
const lockIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
  ...svgProps,
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
    x: "4",
    y: "11",
    width: "16",
    height: "10",
    rx: "2"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
    d: "M8 11V7a4 4 0 0 1 8 0v4"
  })]
});
const Consent = ({
  consent,
  onConsent,
  consentBusy,
  consentError
}) => {
  const {
    host = 'templates.bplugins.com',
    canGrant,
    termsUrl,
    privacyUrl
  } = consent;
  const sent = [{
    icon: plugIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Plugin name and version')
  }, {
    icon: layersIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Template type, category and results page')
  }, {
    icon: searchIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Your search keywords')
  }, {
    icon: heartIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Templates you import or favorite'),
    tag: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Only with usage tracking')
  }, {
    icon: imageIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Thumbnails, loaded in your browser'),
    note: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('The server sees your IP address, as any website does.')
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
    className: "modalBodyCanvas",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "templatesConsent",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "templatesConsentHead",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "templatesConsentBadge",
          children: libraryIcon
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Connect to the Template Library')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s: The template server's host name. */
          (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Ready-made templates are loaded from %s, a service run by bPlugins. Nothing is sent to it until you connect.'), host)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "templatesConsentBody",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          className: "templatesConsentList",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h3", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Shared while you browse')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("ul", {
            children: sent.map(({
              icon,
              label,
              tag,
              note
            }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("li", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
                className: "templatesConsentItemIcon",
                children: icon
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
                className: "templatesConsentItemText",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
                  className: "templatesConsentItemLabel",
                  children: [label, tag && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
                    className: "templatesConsentTag",
                    children: tag
                  })]
                }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
                  className: "templatesConsentItemNote",
                  children: note
                })]
              })]
            }, label))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("p", {
          className: "templatesConsentNever",
          children: [shieldIcon, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("strong", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Never shared:')
            }), " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('your site address or any of your content.')]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "templatesConsentActions",
        children: [canGrant ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("button", {
            type: "button",
            className: "templatesConsentBtn",
            disabled: consentBusy,
            "aria-busy": consentBusy || undefined,
            onClick: () => onConsent(true),
            children: consentBusy ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Spinner, {
              className: "bPlSpinner"
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
              children: [linkIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Connect')]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
            className: "templatesConsentNote",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('You can disconnect at any time from the bottom of the library\'s sidebar.')
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("p", {
          className: "templatesConsentNote isLocked",
          children: [lockIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Only an administrator can connect the Template Library.')]
        }), consentError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
          className: "templatesConsentError",
          role: "alert",
          children: consentError
        })]
      }), (termsUrl || privacyUrl) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("p", {
        className: "templatesConsentLinks",
        children: [termsUrl && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("a", {
          href: termsUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Terms of service')
        }), termsUrl && privacyUrl && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          "aria-hidden": "true",
          children: "\xB7"
        }), privacyUrl && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("a", {
          href: privacyUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Privacy policy')
        })]
      })]
    })
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Consent);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/Components/Modal.js"
/*!********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Modal.js ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Consent__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Consent */ "../bpl-tools/TemplateLibrary/Components/Consent.js");
/* harmony import */ var _Sidebar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Sidebar */ "../bpl-tools/TemplateLibrary/Components/Sidebar.js");
/* harmony import */ var _Templates__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Templates */ "../bpl-tools/TemplateLibrary/Components/Templates.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);
/**
	* Modal Component
	*
	* @props consent (optional): Consent settings; the library waits for the connection when set (Object)
	* @props granted (optional): Whether the library is connected (Boolean)
	* @props onConsent (optional): Connects (true) or disconnects (false) (Function)
	* @props show (required): Controls modal visibility (Boolean)
	* @props setShow (required): Modal visibility setter (Function)
	* @props setTemplates (required): Templates list setter (Function)
	* @props totalCount (required): Total number of available templates (Number)
	* @props templatesLoading (required): Whether templates are currently loading (Boolean)
	* @props setType (required): Template type setter (Function)
	* @props setCategory (required): Category setter (Function)
	* @props pageNumber (required): Current page number (Number)
	* @props setPageNumber (required): Page number setter (Function)
	* @props modalTitle (optional): 'Templates Library' (String)
	* @props types (optional): Array of tab names to display - ['patterns', 'pages'] (Array)
	*/









const Modal = props => {
  const {
    consent,
    granted = true,
    logo,
    show,
    setShow,
    setTemplates,
    totalCount,
    templatesLoading,
    types = ['patterns', 'pages'],
    type,
    setType,
    category,
    setCategory,
    access,
    pageNumber,
    setPageNumber,
    modalTitle = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Templates Library'),
    perPage = 9,
    accessCounts
  } = props;

  // Mobile-only: the sidebar collapses into an overlay behind a toggle bar
  const [sidebarOpen, setSidebarOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const closeSidebar = () => setSidebarOpen(false);
  const contentRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();

  // Total count matching the active category and access filters
  const getFilteredTotal = () => {
    if (!accessCounts) return totalCount;
    if ('all' !== category) {
      const catCounts = accessCounts.categories?.[category];
      if (!catCounts) return totalCount;
      return 'pro' === access ? catCounts.pro : 'free' === access ? catCounts.free : catCounts.total;
    }
    return 'pro' === access ? accessCounts.pro : 'free' === access ? accessCounts.free : accessCounts.all;
  };

  // Known tab names get a translated title; any other type falls back to its capitalized name
  const typeTitles = {
    patterns: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Patterns'),
    pages: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pages')
  };

  // Favorites tab always renders alongside the configured type tabs
  const tabs = [...types.map(tabName => ({
    name: tabName,
    title: typeTitles[tabName] || (tabName || '').charAt(0).toUpperCase() + (tabName || '').slice(1)
  })), {
    name: 'favorites',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Favorites')
  }];
  const initialTabName = types[0] || 'patterns';
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      setSidebarOpen(false);
      return undefined;
    }
    const onMouseDown = e => {
      if (!contentRef.current?.contains(e.target)) {
        setShow(false);
      }
    };
    const onKeyDown = e => {
      if ('Escape' === e.key) setShow(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [show, setShow]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "bPlTemplatesModal",
    style: {
      visibility: show ? 'visible' : 'hidden'
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      ref: contentRef,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": modalTitle,
      style: {
        marginTop: show ? '0' : '50px',
        transition: 'margin 0.5s ease-out'
      },
      className: "modalContainer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("header", {
        className: "modalHeader",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "modalHeaderBrand",
          children: [logo, " ", modalTitle]
        }), granted && tabs.length > 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "modalHeaderTypes",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TabPanel, {
            className: "tabPanel autoTab",
            activeClass: "activeTab",
            initialTabName: initialTabName,
            tabs: tabs,
            onSelect: tabName => {
              setType(tabName);
              setCategory('all');
              setPageNumber(1);
              setTemplates([]);
              closeSidebar();
            },
            children: () => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {})
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          onClick: () => setShow(false),
          className: "modalHeaderClose",
          role: "button",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Close'),
          tabIndex: 0,
          children: _utils_icons__WEBPACK_IMPORTED_MODULE_6__.closeIcon
        })]
      }), show && !granted && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "modalBody",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_Consent__WEBPACK_IMPORTED_MODULE_3__["default"], {
          ...props
        })
      }), show && granted && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "modalBody",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
          className: "sidebarToggle",
          onClick: () => setSidebarOpen(prev => !prev),
          "aria-expanded": sidebarOpen,
          children: [_utils_icons__WEBPACK_IMPORTED_MODULE_6__.filterIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filters & Categories')]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_Sidebar__WEBPACK_IMPORTED_MODULE_4__["default"], {
          ...props,
          sidebarOpen,
          closeSidebar
        }), sidebarOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "sidebarBackdrop",
          onClick: closeSidebar
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_Templates__WEBPACK_IMPORTED_MODULE_5__["default"], {
          ...props,
          setShow,
          perPage,
          children: 'favorites' !== type && (templatesLoading || perPage * pageNumber < getFilteredTotal()) ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "modalBodyBottom",
            children: templatesLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
              className: "bPlSpinner"
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              className: "templatesLoadMore",
              onClick: () => setPageNumber(prev => prev + 1),
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Load More')
            })
          }) : null
        })]
      })]
    })
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Modal);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/Components/Portal.js"
/*!*********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Portal.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);


const Portal = ({
  children,
  show
}) => {
  const [container, setContainer] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      // Clean up when modal closes
      const el = document.getElementById('bpl-template-library-portal');
      if (el && document.body.contains(el)) {
        document.body.removeChild(el);
      }
      setContainer(null);
      return;
    }

    // Create container only once when show is true
    let el = document.getElementById('bpl-template-library-portal');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bpl-template-library-portal';
      document.body.appendChild(el);
    }
    setContainer(el);

    // Cleanup function
    return () => {
      // Don't remove on unmount if still showing
      if (!show) return;
    };
  }, [show]);
  if (!container) {
    return null;
  }
  return (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(children, container);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Portal);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/Components/Sidebar.js"
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Sidebar.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Components_SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Components/SafeHTML/SafeHTML */ "../bpl-tools/Components/SafeHTML/SafeHTML.js");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/functions */ "../bpl-tools/utils/functions.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);
/**
	* Sidebar Component
	*
	* @props main (optional): Taxonomy/category data keyed by type (Object)
	* @props mainLoading (optional): Whether category data is loading (Boolean)
	* @props setTemplates (required): Templates list setter (Function)
	* @props type (optional): Active template type ('patterns' or 'pages') (String)
	* @props category (optional): Active category name (String)
	* @props setCategory (required): Category setter (Function)
	* @props access (optional): Active access filter ('all', 'free' or 'pro') (String)
	* @props setAccess (required): Access filter setter (Function)
	* @props accessCounts (optional): Precomputed counts by access and category (Object)
	* @props setPageNumber (required): Page number setter (Function)
	* @props setSearch (required): Search query setter (Function)
	* @props consent (optional): Consent settings; adds the service line and Disconnect (Object)
	* @props onConsent (optional): Connects (true) or disconnects (false) (Function)
	*/








const Sidebar = ({
  main,
  mainLoading,
  setTemplates,
  type,
  category,
  setCategory,
  access,
  setAccess,
  accessCounts,
  setPageNumber,
  setSearch,
  sidebarOpen,
  consent,
  onConsent,
  consentBusy
}) => {
  const handleSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_utils_functions__WEBPACK_IMPORTED_MODULE_4__.debounce)(sq => {
    setSearch(sq);
    setPageNumber(1);
    setTemplates([]);
  }, 600), []);
  const handleInputChange = e => handleSearch(e.target.value);
  const {
    'patterns-category': patternsCats = [],
    'pages-category': pagesCats = []
  } = main || {};
  const cats = 'pages' === type ? pagesCats : patternsCats;
  const ac = accessCounts;
  const taxPro = (cats || []).find(c => c.name === 'pro')?.count ?? 0;
  const contentCats = (cats || []).filter(c => 'free' !== c.name && 'pro' !== c.name);
  const taxTotal = contentCats.reduce((sum, cat) => sum + (cat.count ?? 0), 0) + taxPro;
  const taxFree = Number.isFinite(taxTotal) ? taxTotal - taxPro : undefined;
  const totalAll = ac ? ac.all : taxTotal;
  const totalFree = ac ? ac.free : taxFree;
  const totalPro = ac ? ac.pro : taxPro;
  const allCount = 'pro' === access ? totalPro : 'free' === access ? totalFree : totalAll;
  const catCount = name => {
    if (ac) {
      const c = ac.categories?.[name];
      if (!c) return undefined;
      return 'pro' === access ? c.pro : 'free' === access ? c.free : c.total;
    }
    return 'all' === access ? (cats || []).find(c => c.name === name)?.count : undefined;
  };
  const categories = [{
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All'),
    name: 'all'
  }, ...contentCats];
  const accessFilters = [{
    name: 'all',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All')
  }, {
    name: 'free',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Free')
  }, {
    name: 'pro',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pro')
  }];
  const pickCategory = name => {
    if (name === category) return; // already active — avoid clearing without a refetch

    setCategory(name);
    setPageNumber(1);
    setTemplates([]);
  };
  const toggleAccess = name => {
    const next = access === name ? 'all' : name;
    setAccess(next);
    if ('all' === category && 'pro' === access !== ('pro' === next)) {
      setPageNumber(1);
      setTemplates([]);
    }
  };
  const renderCount = count => Number.isFinite(count) && count > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
    className: "catCount",
    children: count
  }) : null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("aside", {
    className: `modalBodySidebar ${sidebarOpen ? 'isOpen' : ''}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "sidebarSearch",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        onClick: handleInputChange,
        className: "searchIconWrapper",
        children: _utils_icons__WEBPACK_IMPORTED_MODULE_5__.searchIcon
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("input", {
        type: "text",
        placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search templates…'),
        onChange: handleInputChange
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "sidebarAccess",
      children: accessFilters.map(({
        name,
        label
      }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
        className: `is-${name} ${access === name ? 'active' : ''}`,
        onClick: () => toggleAccess(name),
        "aria-pressed": access === name,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          className: "tick",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: label
        })]
      }, name))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "sidebarHeading",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Categories')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "sidebarCategories",
      children: mainLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "bPlPlaceCenter",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
          className: "bPlSpinner"
        })
      }) : categories.map(({
        name,
        label
      }, i) => {
        const count = renderCount(name === 'all' ? allCount : catCount(name));
        return count && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
          className: name === category ? 'active' : '',
          onClick: () => pickCategory(name),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_Components_SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "catLabel",
            html: label
          }), count]
        }, i);
      })
    }), consent && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "sidebarService",
      children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: The template server's host name. */
      (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Templates load from %s.'), consent.host || 'templates.bplugins.com'), consent.canGrant && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("button", {
        disabled: consentBusy,
        onClick: () => onConsent(false),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Disconnect')
      })]
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Sidebar);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/Components/Templates.js"
/*!************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Templates.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);
/**
	* Templates Component
	*
	* @props canImport (optional): (template) => boolean. Default: its content was sent (Function)
	* @props type (optional): Active template type ('patterns' or 'pages') (String)
	* @props setShow (required): Modal visibility setter (Function)
	* @props mainLoading (optional): Whether category data is loading (Boolean)
	* @props templates (optional): Templates list to render (Array)
	* @props templatesLoading (optional): Whether templates are currently loading (Boolean)
	* @props access (optional): 'all' Access filter applied to templates (String)
	* @props children (optional): Footer content rendered below the gallery (Node)
	* @props nonce (required): Nonce for the import AJAX request (String)
	* @props ajaxActionImport (optional): 'prefix_template_import' (String)
	* @props sendContent (optional): true. Whether the import request carries the template's markup (Boolean)
	* @props pricingUrl (optional): 'https://bplugins.com/pricing/' (String)
	*/









const isProItem = item => Array.isArray(item.category) && item.category.includes('pro');

// A template can be imported when the plugin's PHP sent its content. One without content is
// listed only: its button links to where the template is available.
const hasContent = item => !!item.original_content;
const Templates = ({
  canImport = hasContent,
  type,
  setShow,
  mainLoading,
  templates,
  templatesLoading,
  access = 'all',
  children,
  nonce,
  ajaxActionImport,
  sendContent = true,
  pricingUrl = 'https://bplugins.com/pricing/',
  favorites,
  toggleFavorite
}) => {
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const visible = (templates || []).filter(item => {
    if ('pro' === access) return isProItem(item);
    if ('free' === access) return !isProItem(item);
    return true;
  });

  // Show the spinner only while a fetch is in flight AND nothing is on screen
  // yet — never when items already exist (e.g. Load More), so the gallery
  // stays put, and never fall through to "Not Found" during that window.
  const isBusy = (templatesLoading || mainLoading) && !templates?.length;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "modalBodyCanvas",
    children: isBusy ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "bPlPlaceCenter",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, {
        className: "bPlSpinner"
      })
    }) : visible.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "bPlTemplatesGallery",
        children: visible.map(item => {
          const {
            ID,
            original_content,
            title
          } = item;

          // URLs come from the template server: only http(s) or relative, never javascript: or data:
          const preview_url = (0,_utils_common__WEBPACK_IMPORTED_MODULE_5__.sanitizeURL)(item.preview_url, ['http:', 'https:']);
          const thumbnail = (0,_utils_common__WEBPACK_IMPORTED_MODULE_5__.sanitizeURL)(item.thumbnail, ['http:', 'https:']);

          // On the Favorites tab items carry their own type via __type
          const itemType = item.__type || type;
          const isFav = (favorites?.[itemType] || []).includes(ID);
          const hasAccess = !!canImport(item);
          const linkProps = hasAccess ? {
            onClick: () => {
              setIsLoading(ID);
              wp.ajax
              // id and type let the plugin report the import to the pattern library. The markup is
              // sent only when the plugin's PHP works on it (e.g. copies its images to the media library)
              .post(ajaxActionImport, {
                _wpnonce: nonce,
                id: ID,
                type: itemType,
                ...(sendContent ? {
                  original_content
                } : {})
              }).done(res => {
                setIsLoading(false);

                // The PHP answers with the markup to insert; when it answers without any, the copy
                // already in the browser is inserted
                const markup = 'string' === typeof res && res ? res : original_content;
                if (markup) {
                  const content = markup.replaceAll('\\"', '"').replaceAll(`\\\\u003cbr\\\\u003e`, '<br/>').replaceAll(`\\\\u003cstrong\\\\u003e`, '<strong>').replaceAll(`\\\\u003c/strong\\\\u003e`, '</strong>').replaceAll(`\\\\u003cem\\\\u003e`, '<em>').replaceAll(`\\\\u003c/em\\\\u003e`, '</em>');
                  try {
                    const blocks = (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__.parse)(content);
                    wp.data.dispatch('core/block-editor').insertBlocks(blocks);
                    setShow(false);
                  } catch (error) {
                    // eslint-disable-next-line no-console
                    console.error(error);
                  }
                }
              }).fail(error => {
                // eslint-disable-next-line no-console
                console.error(error);
                setIsLoading(false);
              });
            }
          } : {
            href: pricingUrl,
            target: '_blank',
            rel: 'noreferrer'
          };
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: `template ${itemType === 'pages' ? 'isPages' : ''}`,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "templatePreview",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                className: "templateActions",
                children: [preview_url && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("a", {
                  className: "templatePreviewBtn",
                  href: preview_url,
                  target: "_blank",
                  rel: "noreferrer",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 640 640",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("path", {
                      d: "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z"
                    })
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  className: `templateFavoriteBtn ${isFav ? 'isFav' : ''}`,
                  "aria-pressed": isFav,
                  "aria-label": isFav ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove from favorites') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add to favorites'),
                  onClick: () => toggleFavorite(itemType, ID),
                  children: isFav ? _utils_icons__WEBPACK_IMPORTED_MODULE_6__.heartFillIcon : _utils_icons__WEBPACK_IMPORTED_MODULE_6__.heartIcon
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                className: "templateMedia",
                children: thumbnail ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("img", {
                  src: thumbnail,
                  alt: title,
                  className: "templateThumbnail",
                  referrerPolicy: "no-referrer"
                }) : original_content ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.BlockPreview, {
                  blocks: (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_3__.parse)(original_content),
                  viewportWidth: 1600
                }) : null
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "templateFooter",
              children: [title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
                children: preview_url ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("a", {
                  className: "templateTitle",
                  href: preview_url,
                  target: "_blank",
                  rel: "noreferrer",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                    children: title
                  }), _utils_icons__WEBPACK_IMPORTED_MODULE_6__.externalIcon]
                }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                  className: "templateTitle",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                    children: title
                  })
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("a", {
                className: `templateImportBtn ${hasAccess ? '' : 'toPricing'} ${isLoading === ID ? 'disabled' : ''}`,
                ...linkProps,
                children: isLoading === ID ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, {
                  className: "bPlSpinner"
                }) : hasAccess ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
                  children: [_utils_icons__WEBPACK_IMPORTED_MODULE_6__.plusIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Import')]
                }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
                  children: [_utils_icons__WEBPACK_IMPORTED_MODULE_6__.crownIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Get Access')]
                })
              })]
            })]
          }, `${itemType}-${ID}`);
        })
      }), children]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "bPlPlaceCenter templatesNotFound",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No Templates Found!!')
    })
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Templates);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js"
/*!*************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


// Accurate Free/Pro counts per category, computed server-side from the full
// catalog. Fetched once the modal is open, per type; the server caches it
// so repeat opens are instant.
//
// Shape: { all, free, pro, categories: { <cat>: { total, free, pro } } }
const useAccessCounts = (nonce, type, enabled, ajaxAction) => {
  const [counts, setCounts] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce) {
      return undefined;
    }
    let cancelled = false;
    setCounts(null);
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      type
    }).done(res => {
      if (!cancelled) setCounts(res);
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
    return () => {
      cancelled = true;
    };
  }, [nonce, type, enabled, ajaxAction]);
  return counts;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useAccessCounts);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js"
/*!******************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Resolves the full template objects for the favorited IDs.
 *
 * The catalog endpoint has no by-ID lookup, so each type is fetched once (up
 * to 100 items) and matched against the favorite IDs. Results are cached, so:
 *	- un-favoriting drops an item instantly (client-side filter, no request)
 *	- re-favoriting a previously seen item is free (cache hit)
 *	- a request only fires when a favorite ID hasn't been fetched yet
 *
 * Each item is tagged with `__type` so mixed patterns/pages render correctly.
 */
const useFavoriteTemplates = (nonce, ajaxAction, favorites, enabled) => {
  const [cache, setCache] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce) return undefined;
    const have = new Set(cache.map(i => `${i.__type}-${i.ID}`));
    const missing = ['patterns', 'pages'].some(t => (favorites[t] || []).some(id => !have.has(`${t}-${id}`)));
    if (!missing) return undefined;
    const types = ['patterns', 'pages'].filter(t => favorites[t]?.length);
    let cancelled = false;
    setIsLoading(true);
    Promise.all(types.map(t => new Promise(resolve => {
      wp.ajax.post(ajaxAction, {
        _wpnonce: nonce,
        type: t,
        category: 'all',
        pageNumber: 1,
        perPage: 100,
        search: ''
      }).done(res => resolve((res?.patterns || []).map(item => ({
        ...item,
        __type: t
      })))).fail(() => resolve([]));
    }))).then(lists => {
      if (cancelled) return;
      setCache(prev => {
        const seen = new Set(prev.map(i => `${i.__type}-${i.ID}`));
        const merged = [...prev];
        lists.flat().forEach(i => {
          const key = `${i.__type}-${i.ID}`;
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(i);
          }
        });
        return merged;
      });
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled, nonce, favorites]);

  // Expose only the currently-favorited items (drops unfavorited ones instantly)
  const favTemplates = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => cache.filter(i => (favorites[i.__type] || []).includes(i.ID)), [cache, favorites]);
  return {
    favTemplates,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useFavoriteTemplates);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/hooks/useFavorites.js"
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useFavorites.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Favorite template IDs, persisted in the `{prefix}FavoritesTemplates` option
 * via the `{prefix}_template_favorites` AJAX endpoint.
 *
 * Shape: { patterns: [...ids], pages: [...ids] }
 */
const useFavorites = (nonce, prefix, enabled) => {
  const [favorites, setFavorites] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    patterns: [],
    pages: []
  });
  const [loaded, setLoaded] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const ajaxAction = `${prefix}_template_favorites`;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce || !prefix || loaded) return;
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      prefix
    }).done(res => {
      setFavorites({
        patterns: res?.patterns || [],
        pages: res?.pages || []
      });
      setLoaded(true);
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
  }, [enabled, nonce, prefix]);
  const toggleFavorite = (type, id) => {
    const list = favorites[type] || [];
    const next = {
      ...favorites,
      [type]: list.includes(id) ? list.filter(x => x !== id) : [...list, id]
    };
    setFavorites(next);
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      prefix,
      favorites: JSON.stringify(next)
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
  };
  return {
    favorites,
    toggleFavorite
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useFavorites);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/hooks/useTemplates.js"
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useTemplates.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks */ "../bpl-tools/hooks/useWPAjax.js");



/**
 * Templates for the current tab, category, page and search.
 *
 * Nothing is fetched until `enabled` is true (the modal is open): every fetch
 * is a catalog request on the pattern library, and the library counts those
 * as someone browsing templates.
 */
const useTemplates = (nonce, type = 'patterns', category = 'all', pageNumber = 1, search = '', ajaxAction, perPage = 9, enabled = true) => {
  const src = search.split(' ').join(',');
  const {
    data = null,
    saveData,
    isLoading
  } = (0,_hooks__WEBPACK_IMPORTED_MODULE_1__["default"])(ajaxAction, {
    _wpnonce: nonce,
    type,
    category,
    pageNumber,
    search: src,
    perPage
  }, false);
  const [templates, setTemplates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [totalCount, setTotalCount] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);

  // Fetch when the modal opens and whenever a filter changes while it is
  // open ('favorites' is a client-side tab).
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (enabled && nonce && type && 'favorites' !== type && category !== undefined && pageNumber) {
      saveData({
        type,
        category,
        pageNumber,
        search: src,
        perPage
      });
    }
  }, [enabled, type, category, pageNumber, search, nonce, perPage]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (data) {
      setTemplates(data?.patterns || []);
      setTotalCount(parseInt(data?.count) || 0);
    }
  }, [data]);
  return {
    templates,
    totalCount,
    refetchTemplates: saveData,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useTemplates);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js"
/*!**************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks */ "../bpl-tools/hooks/useWPAjax.js");



/**
 * The library's categories for the current tab.
 *
 * Nothing is fetched until `enabled` is true (the modal is open and, where the plugin asks for
 * consent, the library is connected): every fetch is a request to the pattern library.
 */
const useTemplatesMain = (nonce, type, ajaxAction, enabled = true) => {
  const {
    data = null,
    saveData,
    isLoading
  } = (0,_hooks__WEBPACK_IMPORTED_MODULE_1__["default"])(ajaxAction, {
    _wpnonce: nonce
  }, false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (enabled && nonce && 'favorites' !== type) {
      saveData({
        type
      });
    }
  }, [enabled, nonce, type]);
  const [main, setMain] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (data) {
      setMain(data);
    }
  }, [data]);
  return {
    main,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useTemplatesMain);

/***/ },

/***/ "../bpl-tools/TemplateLibrary/index.js"
/*!*********************************************!*\
  !*** ../bpl-tools/TemplateLibrary/index.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/TemplateLibrary/style.scss");
/* harmony import */ var _Components_Modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Components/Modal */ "../bpl-tools/TemplateLibrary/Components/Modal.js");
/* harmony import */ var _Components_Portal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Components/Portal */ "../bpl-tools/TemplateLibrary/Components/Portal.js");
/* harmony import */ var _hooks_useTemplatesMain__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./hooks/useTemplatesMain */ "../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js");
/* harmony import */ var _hooks_useTemplates__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./hooks/useTemplates */ "../bpl-tools/TemplateLibrary/hooks/useTemplates.js");
/* harmony import */ var _hooks_useAccessCounts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./hooks/useAccessCounts */ "../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js");
/* harmony import */ var _hooks_useFavorites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./hooks/useFavorites */ "../bpl-tools/TemplateLibrary/hooks/useFavorites.js");
/* harmony import */ var _hooks_useFavoriteTemplates__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./hooks/useFavoriteTemplates */ "../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__);











/**
 * TemplateLibrary — Generic template library modal system for block plugins.
 *
 * Spread both `buttonConfig` and `ajaxConfig` as props:
 *	<TemplateLibrary {...buttonConfig} {...ajaxConfig} />
 *
 * @param {object}		props
 * @param {string}		props.prefix				- Plugin prefix — drives the favorites option name ({prefix}FavoritesTemplates) and AJAX action ({prefix}_template_favorites)
 * @param {ReactNode}	props.logo					- Logo to display in sevaral areas
 * @param {string}		props.buttonLabel			- Button text label
 * @param {string}		props.modalTitle			- Modal header title (e.g. "Templates Library")
 * @param {string}		props.nonce					- WordPress nonce for AJAX
 * @param {Function}		props.canImport				- (template) => boolean: whether the template can be imported. Default: the plugin's PHP sent its content (original_content). Otherwise its button links to pricingUrl
 * @param {object}		props.consent				- Makes the library wait for consent before it contacts the template server: { granted, canGrant, ajaxAction, host, termsUrl, privacyUrl }. `ajaxAction` receives { _wpnonce, allow: '1'|'0' } and answers { granted }. Omit to load without asking
 * @param {object}		props.textDomain			- i18n text domain
 * @param {string}		props.ajaxActionMain		- AJAX action for categories (default: 'prefix_templates_main')
 * @param {string}		props.ajaxActionTemplates	- AJAX action for templates (default: 'prefix_templates')
 * @param {string}		props.ajaxActionImport		- AJAX action for import (default: 'prefix_template_import')
 * @param {string}		props.ajaxActionCounts		- AJAX action for counts (default: 'prefix_template_counts')
 * @param {boolean}		props.sendContent			- Whether the import request carries the template's markup (default: true). Set false when the plugin's PHP only reports the import: it then answers without markup and the copy in the browser is inserted
 * @param {string}		props.pricingUrl			- URL for "Get Access" button
 * @param {string}		props.importButtonLabel		- Button text for import (default: 'Import')
 * @param {array}		props.types			- Array of tab names to display (default: ['patterns', 'pages'])
 */

const TemplateLibrary = ({
  prefix = 'prefix',
  logo,
  buttonLabel,
  modalTitle = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Templates Library'),
  nonce,
  canImport,
  consent = null,
  ajaxActionMain = 'prefix_templates_main',
  ajaxActionTemplates = 'prefix_templates',
  ajaxActionImport = 'prefix_template_import',
  ajaxActionCounts = 'prefix_template_counts',
  sendContent = true,
  pricingUrl = 'https://bplugins.com/pricing/',
  types = ['patterns', 'pages'],
  perPage = 9
}) => {
  const [show, setShow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [type, setType] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('patterns');
  const [category, setCategory] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [access, setAccess] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [pageNumber, setPageNumber] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [templates, setTemplates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);

  // Without `consent` the library loads as soon as it opens. With it, nothing is fetched until
  // the site is connected to the template server.
  const [granted, setGranted] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!consent || !!consent.granted);
  const [consentBusy, setConsentBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [consentError, setConsentError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const active = show && granted;
  const isFavorites = 'favorites' === type;
  const effectiveCategory = 'all' !== category ? category : 'pro' === access ? 'pro' : 'all';
  const {
    main,
    isLoading: mainLoading
  } = (0,_hooks_useTemplatesMain__WEBPACK_IMPORTED_MODULE_5__["default"])(nonce, type, ajaxActionMain, active);
  const {
    templates: fTemplates,
    totalCount,
    refetchTemplates,
    isLoading: templatesLoading
  } = (0,_hooks_useTemplates__WEBPACK_IMPORTED_MODULE_6__["default"])(nonce, type, effectiveCategory, pageNumber, search, ajaxActionTemplates, perPage, active && !isFavorites);
  const accessCounts = (0,_hooks_useAccessCounts__WEBPACK_IMPORTED_MODULE_7__["default"])(nonce, type, active && !isFavorites, ajaxActionCounts);
  const {
    favorites,
    toggleFavorite
  } = (0,_hooks_useFavorites__WEBPACK_IMPORTED_MODULE_8__["default"])(nonce, prefix, active);
  const {
    favTemplates,
    isLoading: favLoading
  } = (0,_hooks_useFavoriteTemplates__WEBPACK_IMPORTED_MODULE_9__["default"])(nonce, ajaxActionTemplates, favorites, active && isFavorites);

  // Connects or disconnects the library. The plugin's PHP stores the choice and answers { granted }.
  const onConsent = allow => {
    if (!consent?.ajaxAction || consentBusy) return;
    setConsentBusy(true);
    setConsentError('');
    wp.ajax.post(consent.ajaxAction, {
      _wpnonce: nonce,
      allow: allow ? '1' : '0'
    }).done(res => {
      setConsentBusy(false);
      setGranted(!!res?.granted);
      if (!res?.granted) {
        setTemplates([]);
        setPageNumber(1);
      }
    }).fail(err => {
      setConsentBusy(false);
      setConsentError('string' === typeof err && err ? err : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Could not save your choice. Please try again.'));
    });
  };

  // Favorites tab is filtered client-side (category & search); the access
  // filter is applied in the Templates component like everywhere else.
  const favVisible = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => favTemplates.filter(item => {
    if ('all' !== category && 'pro' !== category && !(item.category || []).includes(category)) return false;
    if (search) {
      const q = search.toLowerCase();
      const matches = (item.title || '').toLowerCase().includes(q) || (item.category || []).some(c => c.toLowerCase().includes(q)) || (item.keywords || []).some(k => k.toLowerCase().includes(q));
      if (!matches) return false;
    }
    return true;
  }), [favTemplates, category, search]);

  // Sidebar counts for the favorites tab, computed from the favorite items.
  const favCounts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const counts = {
      all: 0,
      free: 0,
      pro: 0,
      categories: {}
    };
    favTemplates.forEach(item => {
      const cats = item.category || [];
      const inProCategory = cats.includes('pro');
      counts.all++;
      counts[inProCategory ? 'pro' : 'free']++;
      cats.forEach(cat => {
        if ('free' === cat || 'pro' === cat) return;
        counts.categories[cat] = counts.categories[cat] || {
          total: 0,
          free: 0,
          pro: 0
        };
        counts.categories[cat].total++;
        counts.categories[cat][inProCategory ? 'pro' : 'free']++;
      });
    });
    return counts;
  }, [favTemplates]);

  // Category list for the favorites sidebar, derived from the favorite items
  // (so it isn't polluted with categories that have no favorites). Labels are
  // reused from the real taxonomy when available, else fall back to the slug.
  const favMain = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const labelOf = {};
    ['patterns-category', 'pages-category'].forEach(key => {
      (main?.[key] || []).forEach(c => {
        labelOf[c.name] = c.label;
      });
    });
    return {
      'patterns-category': Object.keys(favCounts.categories).map(name => ({
        name,
        label: labelOf[name] || name,
        count: favCounts.categories[name].total
      }))
    };
  }, [favCounts, main]);

  // useTemplates fetches on open by itself; closing resets the filters.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      // Reset all filter state when the modal closes so the next open is clean
      setTemplates([]);
      setPageNumber(1);
      setType(types[0] || 'patterns');
      setCategory('all');
      setAccess('all');
      setSearch('');
    }
  }, [show]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (pageNumber === 1) {
      setTemplates(fTemplates);
    } else if (fTemplates.length > 0) {
      setTemplates(prev => [...prev, ...fTemplates]);
    }
  }, [fTemplates]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("button", {
      className: "bPlTemplatesButton",
      onClick: () => setShow(true),
      children: [logo, buttonLabel]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_Components_Portal__WEBPACK_IMPORTED_MODULE_4__["default"], {
      show: show,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_Components_Modal__WEBPACK_IMPORTED_MODULE_3__["default"], {
        canImport,
        consent,
        granted,
        onConsent,
        consentBusy,
        consentError,
        logo,
        show,
        setShow,
        main: isFavorites ? favMain : main,
        mainLoading: isFavorites ? false : mainLoading,
        templates: isFavorites ? favVisible : templates,
        setTemplates,
        totalCount,
        templatesLoading: isFavorites ? favLoading : templatesLoading,
        types,
        type,
        refetchTemplates,
        setType,
        category,
        setCategory,
        access,
        setAccess,
        accessCounts: isFavorites ? favCounts : accessCounts,
        pageNumber,
        setPageNumber,
        search,
        setSearch,
        nonce,
        modalTitle,
        ajaxActionImport,
        sendContent,
        pricingUrl,
        perPage,
        favorites,
        toggleFavorite
      })
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TemplateLibrary);

/***/ },

/***/ "../bpl-tools/hooks/useWPAjax.js"
/*!***************************************!*\
  !*** ../bpl-tools/hooks/useWPAjax.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const useWPAjax = (action, params = {}, set = true) => {
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isError, setIsError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [data, setData] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!wp.ajax) {
    // eslint-disable-next-line no-console
    console.error('Please use wp-util as a dependency');
    return;
  }
  const sendRequest = (payload = {}) => {
    setIsLoading(true);
    setIsError(false);
    setError(null);
    wp.ajax.post(action, {
      ...params,
      ...payload
    }).done(res => {
      setIsLoading(false);
      setData(res);
    }).fail(error => {
      setIsLoading(false);
      setIsError(true);
      setError(error);
    });
  };
  const request = (payload = {}) => {
    sendRequest(payload);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (set) {
      sendRequest(params);
    }
  }, []);
  return {
    data,
    saveData: request,
    refetch: request,
    isLoading,
    isError,
    error
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useWPAjax);

/***/ },

/***/ "../bpl-tools/utils/common.js"
/*!************************************!*\
  !*** ../bpl-tools/utils/common.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SVGSanitizer: () => (/* binding */ SVGSanitizer),
/* harmony export */   escapeHTML: () => (/* binding */ escapeHTML),
/* harmony export */   isExist: () => (/* binding */ isExist),
/* harmony export */   sanitizeCSSValue: () => (/* binding */ sanitizeCSSValue),
/* harmony export */   sanitizeHTML: () => (/* binding */ sanitizeHTML),
/* harmony export */   sanitizeInput: () => (/* binding */ sanitizeInput),
/* harmony export */   sanitizeSVG: () => (/* binding */ sanitizeSVG),
/* harmony export */   sanitizeURL: () => (/* binding */ sanitizeURL),
/* harmony export */   svgSanitizer: () => (/* binding */ svgSanitizer)
/* harmony export */ });
const isExist = value => {
  if (value === undefined || value === null || value === '') {
    return false;
  }
  if (Array.isArray(value) && value.length === 0) {
    return false;
  }
  if (typeof value === 'object' && Object.keys(value).length === 0) {
    return false;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return false;
  }
  if (typeof value === 'number' && value === 0) {
    return false;
  }
  return true;
};
const escapeHTML = (input = '') => {
  if (!input) {
    return '';
  }

  // Regular expression to match all HTML tags and their attributes
  return input?.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (match, tagName, attrs) => {
    // List of allowed tags and their attributes
    const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
    const allowedAttrs = ['style', 'href', 'target', 'rel', 'class'];

    // If the tag is allowed, keep it, but sanitize its attributes
    if (allowedTags.includes(tagName.toLowerCase())) {
      // Process the tag's attributes
      const sanitizedAttrs = attrs.replace(/([a-z0-9-]+)=["'][^"']*["']/gi, (attrMatch, attrName) => {
        // Only keep allowed attributes
        if (allowedAttrs.includes(attrName.toLowerCase())) {
          return attrMatch; // Keep allowed attributes as they are
        }
        return ''; // Remove any other attributes
      });
      return `<${tagName}${sanitizedAttrs}>`;
    }
    return match?.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  });
};

/**
 * Returns a URL that is safe for href, src or CSS url(), or null.
 * Absolute URLs must use an allowed protocol; relative URLs (#section, ?query, /path, page.html) are kept as written.
 */
const sanitizeURL = (inputUrl, allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:']) => {
  if (typeof inputUrl !== 'string') {
    return null;
  }

  // Browsers ignore tabs/newlines inside URLs (java\nscript:), so drop control characters before checking
  // eslint-disable-next-line no-control-regex
  const value = inputUrl.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!value) {
    return null;
  }
  try {
    // Absolute URL (https://…, javascript:…, mailto:…)
    const url = new URL(value);
    return allowedProtocols.includes(url.protocol) ? url.toString() : null;
  } catch (err) {
    // No scheme, so it resolves against the current page and can't be javascript:, data:, etc.
    return value;
  }
};

/**
 * Returns a value that stays one CSS value: it can't end its declaration (;), its rule ({ }) or the
 * <style> element it is printed in (< >), can't hide characters behind CSS escapes (\) or comment
 * out what follows, and can't make the browser load anything. Control characters become spaces;
 * numbers are kept; a value that would load a resource, and anything that is not a string, becomes ''.
 * Images go through safeCSSUrl() in getCSS.js instead.
 */
const sanitizeCSSValue = value => {
  if ('number' === typeof value) {
    return Number.isFinite(value) ? String(value) : '';
  }
  if ('string' !== typeof value) {
    return '';
  }
  const clean = value
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\/\*|\*\//g, '').replace(/[{}<>;\\]/g, '').trim();
  return /(?:url|image|image-set|cross-fade|element|expression|paint)\s*\(|@import|javascript:/i.test(clean) ? '' : clean;
};

/**
 * Keeps only simple inline markup, for HTML rendered with dangerouslySetInnerHTML.
 *
 * Allowed: b, strong, i, em, span, a and br, with class, target, rel, href (http, https, mailto, tel
 * or relative) and, unless `style: false`, style. Any other element is removed together with its
 * content, and any other attribute (onerror, onclick, src…) is dropped. Links that open a new tab
 * get rel="noopener noreferrer".
 *
 * The input is parsed in an inert DOMParser document, so nothing in it runs or loads while it is
 * cleaned.
 *
 * HTML from another server (api.bplugins.com, api.wordpress.org, the template server) must not go
 * into dangerouslySetInnerHTML at all, even cleaned: render it with <SafeHTML> (Components/SafeHTML),
 * which builds React elements instead.
 */
const sanitizeHTML = (input, {
  style = true
} = {}) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(String(input ?? ''), 'text/html');
  const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
  const allowedAttrs = ['href', 'target', 'rel', 'class', ...(style ? ['style'] : [])];
  doc.body.querySelectorAll('*').forEach(node => {
    // Remove disallowed tags
    if (!allowedTags.includes(node.tagName.toLowerCase())) {
      node.remove();
      return;
    }

    // Loop through attributes and sanitize
    [...node.attributes].forEach(attr => {
      if (!allowedAttrs.includes(attr.name)) {
        node.removeAttribute(attr.name);
        return;
      }
      if (attr.name === 'href') {
        const sanitizeHref = sanitizeURL(attr.value);
        if (sanitizeHref) {
          node.setAttribute('href', sanitizeHref);
        } else {
          node.removeAttribute('href');
        }
      }
    });

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      const rel = new Set((node.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      node.setAttribute('rel', [...rel].join(' '));
    }
  });
  return doc.body.innerHTML;
};
const sanitizeInput = input => {
  return input.replace(/[<>]/g, '').replace(/javascript:/gi, '').replace(/on\w+=/gi, '').trim();
};

//-------- Sanitize SVG ----------//
class SVGSanitizer {
  constructor(options = {}) {
    this.defaultOptions = {
      allowedTags: ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'stop', 'style', 'title', 'desc'],
      allowedAttributes: [
      // Core
      'id', 'class', 'style', 'transform', 'xmlns', 'xmlns:xlink', 'version', 'baseProfile', 'xml:space',
      // Geometry
      'd', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'points', 'x1', 'y1', 'x2', 'y2', 'viewBox', 'preserveAspectRatio', 'overflow',
      // Paint
      'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit', 'opacity', 'color', 'paint-order', 'vector-effect', 'shape-rendering', 'display', 'visibility',
      // Clipping and masking
      'clip-path', 'clip-rule', 'clipPathUnits', 'mask', 'maskUnits', 'maskContentUnits',
      // Gradients
      'offset', 'stop-color', 'stop-opacity', 'gradientUnits', 'gradientTransform', 'spreadMethod', 'fx', 'fy', 'fr',
      // Text
      'dx', 'dy', 'text-anchor', 'dominant-baseline', 'alignment-baseline', 'font-family', 'font-size', 'font-style', 'font-weight', 'letter-spacing', 'word-spacing', 'textLength', 'lengthAdjust',
      // Accessibility
      'role', 'focusable', 'aria-hidden', 'aria-label', 'aria-labelledby', 'aria-describedby'],
      allowedProtocols: ['http', 'https', 'data'],
      removeScripts: true,
      removeEvents: true,
      removeExternalResources: true,
      sanitizeStyle: true
    };
    this.options = {
      ...this.defaultOptions,
      ...options
    };

    // The markup is parsed as XML, which is case sensitive, but the markup this
    // output is injected into (innerHTML) is not. Names are therefore matched
    // lower-cased, so `onLoad` is caught the same way `onload` is - it would
    // otherwise survive here and turn back into a live handler in the page.
    this.allowedTagSet = new Set(this.options.allowedTags.map(tag => tag.toLowerCase()));
    this.allowedAttributeSet = new Set(this.options.allowedAttributes.map(attr => attr.toLowerCase()));
  }
  sanitize(svgString) {
    if ('string' !== typeof svgString || '' === svgString.trim()) {
      return '';
    }
    const doc = new DOMParser().parseFromString(svgString, 'image/svg+xml');
    const root = doc.documentElement;

    // Malformed markup does not throw: the parser hands back a <parsererror>
    // tree, which would otherwise be serialised straight into the page.
    if (!root || 'svg' !== root.localName.toLowerCase() || doc.getElementsByTagName('parsererror').length) {
      return '';
    }
    this.removeScripts(doc);
    this.sanitizeElements(doc);
    return new XMLSerializer().serializeToString(doc.documentElement);
  }

  // Sanitize from a File object / URL
  async sanitizeFile(file) {
    const response = await fetch(file);
    const svgText = await response.text();
    return this.sanitize(`${svgText}`);
  }
  removeScripts(doc) {
    if (!this.options.removeScripts) {
      return;
    }
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      if (element.localName.toLowerCase().includes('script')) {
        element.remove();
      }
    });
  }
  sanitizeElements(doc) {
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      const tagName = element.localName.toLowerCase();
      if (!this.allowedTagSet.has(tagName)) {
        element.remove();
        return;
      }

      // A <style> element's CSS is never seen by sanitizeAttributes().
      if ('style' === tagName && this.options.sanitizeStyle) {
        element.textContent = this.sanitizeCss(element.textContent);
      }
      this.sanitizeAttributes(element);
    });
  }
  sanitizeAttributes(element) {
    Array.from(element.attributes).forEach(attr => {
      // The case-preserved name: removeAttribute() is case sensitive on an XML
      // document, so removing by a lower-cased name silently does nothing.
      const name = attr.name;
      const lowerName = name.toLowerCase();
      const value = attr.value;
      if (this.options.removeEvents && lowerName.startsWith('on')) {
        element.removeAttribute(name);
        return;
      }
      if (this.options.removeExternalResources && ('href' === lowerName || lowerName.endsWith(':href')) && !this.isAllowedUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      const baseName = lowerName.replace('xlink:', '');
      if (!this.allowedAttributeSet.has(lowerName) && !this.allowedAttributeSet.has(baseName)) {
        element.removeAttribute(name);
        return;
      }

      // url() may only reference a fragment of this same document; anything
      // else - fill, clip-path, mask, style - is an external reference.
      if (this.options.removeExternalResources && this.hasExternalUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      if ('style' === lowerName && this.options.sanitizeStyle) {
        element.setAttribute(name, this.sanitizeCss(value));
      }
    });
  }
  hasExternalUrl(value) {
    if ('string' !== typeof value || !/url\s*\(/i.test(value)) {
      return false;
    }
    return Array.from(value.matchAll(/url\s*\(\s*['"]?([^'")]*)/gi)).some(([, target]) => !target.trim().startsWith('#'));
  }
  isAllowedUrl(url) {
    const value = String(url || '').trim();
    if (value.startsWith('#')) {
      return true;
    }
    if (/^data:/i.test(value)) {
      // Inline images only - never data:text/html and friends.
      return this.options.allowedProtocols.includes('data') && /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(value);
    }
    try {
      return this.options.allowedProtocols.includes(new URL(value).protocol.replace(':', ''));
    } catch {
      return false;
    }
  }
  sanitizeCss(css) {
    return String(css || '').replace(/expression\s*\(/gi, '').replace(/javascript:/gi, '').replace(/behavior\s*:/gi, '').replace(/binding\s*:/gi, '').replace(/@import[^;]*;?/gi, '').replace(/url\s*\(\s*(['"]?)(?!#)[^)]*\)/gi, 'none');
  }
}

// Shared instance: rebuilding the allow lists on every render is wasted work,
// and a render sink can run this hundreds of times on one page. Memoise the
// result at the call site (useMemo on the raw markup) rather than re-sanitizing.
const svgSanitizer = new SVGSanitizer();
const sanitizeSVG = svg => svgSanitizer.sanitize(svg);

/***/ },

/***/ "../bpl-tools/utils/data.js"
/*!**********************************!*\
  !*** ../bpl-tools/utils/data.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   contentColor: () => (/* binding */ contentColor),
/* harmony export */   deskBreakpoint: () => (/* binding */ deskBreakpoint),
/* harmony export */   gradient: () => (/* binding */ gradient),
/* harmony export */   mobileBreakpoint: () => (/* binding */ mobileBreakpoint),
/* harmony export */   primaryColor: () => (/* binding */ primaryColor),
/* harmony export */   primaryColor100: () => (/* binding */ primaryColor100),
/* harmony export */   primaryColor1000: () => (/* binding */ primaryColor1000),
/* harmony export */   primaryColor200: () => (/* binding */ primaryColor200),
/* harmony export */   primaryColor300: () => (/* binding */ primaryColor300),
/* harmony export */   primaryColor400: () => (/* binding */ primaryColor400),
/* harmony export */   primaryColor500: () => (/* binding */ primaryColor500),
/* harmony export */   primaryColor600: () => (/* binding */ primaryColor600),
/* harmony export */   primaryColor700: () => (/* binding */ primaryColor700),
/* harmony export */   primaryColor800: () => (/* binding */ primaryColor800),
/* harmony export */   primaryColor900: () => (/* binding */ primaryColor900),
/* harmony export */   secondaryColor: () => (/* binding */ secondaryColor),
/* harmony export */   tabBreakpoint: () => (/* binding */ tabBreakpoint),
/* harmony export */   titleColor: () => (/* binding */ titleColor)
/* harmony export */ });
const deskBreakpoint = '@media only screen and (min-width: 1025px)';
const tabBreakpoint = '@media only screen and (max-width: 1024px)';
const mobileBreakpoint = '@media only screen and (max-width: 640px)';
const primaryColor = '#146EF5';
const primaryColor100 = '#e7f0fe';
const primaryColor200 = '#b6d2fc';
const primaryColor300 = '#85b4fa';
const primaryColor400 = '#5495f8';
const primaryColor500 = '#2377f6';
const primaryColor600 = '#095edc';
const primaryColor700 = '#0749ab';
const primaryColor800 = '#05347a';
const primaryColor900 = '#031f49';
const primaryColor1000 = '#010a18';
const secondaryColor = '#FF7A00';
const titleColor = '#070127';
const contentColor = '#485781';
const gradient = 'linear-gradient(135deg, #0040E3, #18D4FD)';

/***/ },

/***/ "../bpl-tools/utils/functions.js"
/*!***************************************!*\
  !*** ../bpl-tools/utils/functions.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MimeTypeChecker: () => (/* binding */ MimeTypeChecker),
/* harmony export */   debounce: () => (/* binding */ debounce),
/* harmony export */   getBoxValue: () => (/* binding */ getBoxValue),
/* harmony export */   getImageSizes: () => (/* binding */ getImageSizes),
/* harmony export */   getRandomColor: () => (/* binding */ getRandomColor),
/* harmony export */   randomNumber: () => (/* binding */ randomNumber),
/* harmony export */   tabController: () => (/* binding */ tabController),
/* harmony export */   updateAttributes: () => (/* binding */ updateAttributes),
/* harmony export */   updateData: () => (/* binding */ updateData)
/* harmony export */ });
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");

const getBoxValue = object => Object.values(object).join(' ');
const getImageSizes = (image, imageSizes) => {
  if (!image) return [];
  let options = [];
  const sizes = image.media_details.sizes;
  for (const key in sizes) {
    const imageSize = imageSizes.find(s => s.slug === key);
    if (imageSize) {
      options.push({
        label: imageSize.name,
        value: sizes[key].source_url
      });
    }
  }
  return options;
};
const tabController = () => {
  setTimeout(() => {
    const panelBodies = document.querySelectorAll('.bPlPanelBody:not(.itemPanelBody) > h2 > button');
    panelBodies.forEach(item => {
      item.addEventListener('click', clickEveryItem);
    });
    function clickEveryItem() {
      this.removeEventListener('click', clickEveryItem);
      panelBodies.forEach(item => {
        if (item.getAttribute('aria-expanded') === 'true' && !item.isEqualNode(this)) {
          item.click();
        }
      });
      setTimeout(() => {
        this.addEventListener('click', clickEveryItem);
      }, 500);
    }
  }, 500);
};
const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
      if (Array.isArray(draft[currentProp]) && (draft === null || draft === undefined)) {
        draft = {};
      }
      draft[currentProp] = value;
    });
  }
  return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
    if (draft === null || draft === undefined) {
      draft = {};
    }
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
  });
};
const updateAttributes = (attributes, setAttributes) => {
  return (object, val, ...props) => {
    setAttributes({
      [object]: updateData(attributes[object], val, ...props)
    });
  };
};
const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};
const getRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};
const randomNumber = number => parseInt(Math.random() * number);
class MimeTypeChecker {
  // Common MIME types mapping

  static get mimeTypes() {
    return {
      // Images
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp',
      'svg': 'image/svg+xml',
      'bmp': 'image/bmp',
      'ico': 'image/x-icon',
      // Documents
      'pdf': 'application/pdf',
      'doc': 'application/msword',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'xls': 'application/vnd.ms-excel',
      'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'ppt': 'application/vnd.ms-powerpoint',
      'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'txt': 'text/plain',
      'csv': 'text/csv',
      // Audio/Video
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'ogg': 'audio/ogg',
      'mp4': 'video/mp4',
      'webm': 'video/webm',
      'avi': 'video/x-msvideo',
      'mov': 'video/quicktime',
      // Archives
      'zip': 'application/zip',
      'rar': 'application/x-rar-compressed',
      'tar': 'application/x-tar',
      'gz': 'application/gzip',
      // Code
      'js': 'application/javascript',
      'css': 'text/css',
      'html': 'text/html',
      'json': 'application/json',
      'xml': 'application/xml'
    };
  }

  // Check if a file has a valid MIME type (now handles both string and array)
  static isValidMimeType(file, allowedTypes = []) {
    if (!file) return false;
    const fileType = this.getMimeTypeFromFile(file);
    if (!fileType) return false;

    // Convert single string to array for consistent processing
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];
    if (typesArray.length === 0) return true;
    return typesArray.some(allowedType => {
      if (allowedType.includes('*')) {
        // Handle wildcard types like 'image/*'
        const baseType = allowedType.split('/*')[0];
        return fileType.startsWith(baseType);
      }
      return fileType === allowedType;
    });
  }

  // Get MIME type from file extension
  static getMimeTypeFromExtension(filename) {
    if (!filename) return null;
    const extension = filename.split('.').pop().toLowerCase();
    return this.mimeTypes[extension] || null;
  }

  // Get MIME type from File object
  static getMimeTypeFromFile(file) {
    if (file instanceof File || file instanceof Blob) {
      return file.type || this.getMimeTypeFromExtension(file.name);
    }
    return this.getMimeTypeFromExtension(file);
  }

  // Check if file is an image
  static isImage(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('image/') : false;
  }

  // Check if file is a video
  static isVideo(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('video/') : false;
  }

  // Check if file is an audio file
  static isAudio(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('audio/') : false;
  }

  // Check if file is a document
  static isDocument(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('application/') || mimeType.startsWith('text/') || mimeType.includes('word') || mimeType.includes('excel') || mimeType.includes('powerpoint') || mimeType.includes('pdf') : false;
  }

  // Validate file against specific MIME types
  // Validate file against specific MIME types (updated to handle string/array)
  static validateFile(file, options = {}) {
    const {
      allowedTypes = [],
      maxSize = Infinity,
      minSize = 0
    } = options;
    const errors = [];

    // Convert allowedTypes to array if it's a string
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];

    // Check MIME type
    if (typesArray.length > 0 && !this.isValidMimeType(file, typesArray)) {
      const allowedTypesString = typesArray.join(', ');
      errors.push(`File type not allowed. Allowed types: ${allowedTypesString}`);
    }

    // Check file size (only if it's a File/Blob object)
    if (file instanceof File || file instanceof Blob) {
      if (file.size > maxSize) {
        errors.push(`File size too large. Maximum size: ${this.formatBytes(maxSize)}`);
      }
      if (file.size < minSize) {
        errors.push(`File size too small. Minimum size: ${this.formatBytes(minSize)}`);
      }
    }
    return {
      isValid: errors.length === 0,
      errors,
      mimeType: this.getMimeTypeFromFile(file),
      size: file instanceof File || file instanceof Blob ? file.size : null
    };
  }

  // Helper to format bytes
  static formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
  static addMimeType(extension, mimeType) {
    const types = this.mimeTypes;
    types[extension.toLowerCase()] = mimeType;
  }

  // Add an instance property that references the static methods
  static get helpers() {
    return {
      validateFile: this.validateFile.bind(this),
      isValidMimeType: this.isValidMimeType.bind(this),
      isImage: this.isImage.bind(this),
      isVideo: this.isVideo.bind(this),
      isAudio: this.isAudio.bind(this),
      isDocument: this.isDocument.bind(this),
      getMimeTypeFromFile: this.getMimeTypeFromFile.bind(this),
      getMimeTypeFromExtension: this.getMimeTypeFromExtension.bind(this),
      addMimeType: this.addMimeType.bind(this)
    };
  }
}

/***/ },

/***/ "../bpl-tools/utils/icons.js"
/*!***********************************!*\
  !*** ../bpl-tools/utils/icons.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bookIcon: () => (/* binding */ bookIcon),
/* harmony export */   checkIcon: () => (/* binding */ checkIcon),
/* harmony export */   circleCheckIcon: () => (/* binding */ circleCheckIcon),
/* harmony export */   closeIcon: () => (/* binding */ closeIcon),
/* harmony export */   copyIcon: () => (/* binding */ copyIcon),
/* harmony export */   crownIcon: () => (/* binding */ crownIcon),
/* harmony export */   demoIcon: () => (/* binding */ demoIcon),
/* harmony export */   desktopIcon: () => (/* binding */ desktopIcon),
/* harmony export */   docsIcon: () => (/* binding */ docsIcon),
/* harmony export */   externalIcon: () => (/* binding */ externalIcon),
/* harmony export */   filterIcon: () => (/* binding */ filterIcon),
/* harmony export */   gearIcon: () => (/* binding */ gearIcon),
/* harmony export */   gripIcon: () => (/* binding */ gripIcon),
/* harmony export */   headsetIcon: () => (/* binding */ headsetIcon),
/* harmony export */   heartFillIcon: () => (/* binding */ heartFillIcon),
/* harmony export */   heartIcon: () => (/* binding */ heartIcon),
/* harmony export */   linkIcon: () => (/* binding */ linkIcon),
/* harmony export */   listIcon: () => (/* binding */ listIcon),
/* harmony export */   minusIcon: () => (/* binding */ minusIcon),
/* harmony export */   mobileIcon: () => (/* binding */ mobileIcon),
/* harmony export */   nextIcon: () => (/* binding */ nextIcon),
/* harmony export */   playIcon: () => (/* binding */ playIcon),
/* harmony export */   pluginIcon: () => (/* binding */ pluginIcon),
/* harmony export */   plusIcon: () => (/* binding */ plusIcon),
/* harmony export */   prevIcon: () => (/* binding */ prevIcon),
/* harmony export */   questionIcon: () => (/* binding */ questionIcon),
/* harmony export */   rightArrowIcon: () => (/* binding */ rightArrowIcon),
/* harmony export */   scrollIcon: () => (/* binding */ scrollIcon),
/* harmony export */   searchIcon: () => (/* binding */ searchIcon),
/* harmony export */   starIcon: () => (/* binding */ starIcon),
/* harmony export */   tabletIcon: () => (/* binding */ tabletIcon)
/* harmony export */ });
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data */ "../bpl-tools/utils/data.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


const desktopIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 548.172 548.172",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    fill: _data__WEBPACK_IMPORTED_MODULE_0__.primaryColor,
    d: "M534.75 49.965c-8.945-8.945-19.694-13.422-32.261-13.422H45.681c-12.562 0-23.313 4.477-32.264 13.422C4.471 58.913 0 69.663 0 82.226v310.633c0 12.566 4.471 23.315 13.417 32.265 8.951 8.945 19.702 13.414 32.264 13.414h155.318c0 7.231-1.524 14.661-4.57 22.269-3.044 7.614-6.09 14.273-9.136 19.981-3.042 5.715-4.565 9.897-4.565 12.56 0 4.948 1.807 9.24 5.424 12.847 3.615 3.621 7.898 5.435 12.847 5.435h146.179c4.949 0 9.233-1.813 12.848-5.435 3.62-3.606 5.427-7.898 5.427-12.847 0-2.468-1.526-6.611-4.571-12.415-3.046-5.801-6.092-12.566-9.134-20.267-3.046-7.71-4.569-15.085-4.569-22.128h155.318c12.56 0 23.309-4.469 32.254-13.414 8.949-8.949 13.422-19.698 13.422-32.265V82.226c.003-12.563-4.474-23.313-13.423-32.261zm-23.123 269.803c0 2.475-.903 4.613-2.711 6.424-1.81 1.804-3.952 2.707-6.427 2.707H45.681c-2.473 0-4.615-.903-6.423-2.707-1.807-1.817-2.712-3.949-2.712-6.424V82.226c0-2.475.902-4.615 2.712-6.423 1.809-1.805 3.951-2.712 6.423-2.712h456.815c2.471 0 4.617.904 6.42 2.712 1.808 1.809 2.711 3.949 2.711 6.423v237.542z"
  })
});
const tabletIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 512 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    fill: _data__WEBPACK_IMPORTED_MODULE_0__.primaryColor,
    d: "M394.667 0H117.333C87.936 0 64 23.936 64 53.333v405.333C64 488.064 87.936 512 117.333 512h277.333C424.064 512 448 488.064 448 458.667V53.333C448 23.936 424.064 0 394.667 0zM256 480c-11.755 0-21.333-9.579-21.333-21.333s9.579-21.333 21.333-21.333 21.333 9.579 21.333 21.333S267.755 480 256 480zm149.333-64c0 5.888-4.779 10.667-10.667 10.667H117.333c-5.888 0-10.667-4.779-10.667-10.667V53.333c0-5.888 4.779-10.667 10.667-10.667h277.333c5.888 0 10.667 4.779 10.667 10.667V416z"
  })
});
const mobileIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 503.604 503.604",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    fill: _data__WEBPACK_IMPORTED_MODULE_0__.primaryColor,
    d: "M337.324 0H167.192c-28.924 0-53.5 23.584-53.5 52.5v398.664c0 28.916 24.056 52.44 52.98 52.44l170.412-.184c28.92 0 52.58-23.528 52.58-52.448l.248-398.5C389.908 23.452 366.364 0 337.324 0zM227.68 31.476h49.36c4.336 0 7.868 3.52 7.868 7.868 0 4.348-3.532 7.868-7.868 7.868h-49.36a7.865 7.865 0 01-7.868-7.868 7.865 7.865 0 017.868-7.868zm-29.66 2.504c2.916-2.912 8.224-2.952 11.136 0a7.973 7.973 0 012.324 5.588c0 2.048-.864 4.088-2.324 5.548-1.452 1.46-3.504 2.32-5.548 2.32-2.084 0-4.088-.86-5.588-2.32-1.452-1.456-2.28-3.5-2.28-5.548-.004-2.088.828-4.132 2.28-5.588zm52.752 454.028c-12.984 0-23.544-10.568-23.544-23.548 0-12.984 10.56-23.548 23.544-23.548s23.544 10.564 23.544 23.548c0 12.98-10.564 23.548-23.544 23.548zm114.716-63.1H141.232V74.756h224.256v350.152z"
  })
});
const scrollIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 14,
  height: 14,
  viewBox: "0 0 330 330",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M100.606 229.393c-5.857-5.857-15.355-5.857-21.213 0-5.858 5.857-5.858 15.355 0 21.213l75 75A14.954 14.954 0 00165 330a14.95 14.95 0 0010.606-4.394l75-75c5.858-5.857 5.858-15.355 0-21.213-5.857-5.857-15.355-5.857-21.213 0L180 278.787V51.212l49.394 49.394A14.95 14.95 0 00240 105a14.95 14.95 0 0010.606-4.394c5.858-5.857 5.858-15.355 0-21.213l-75-75c-5.857-5.858-15.355-5.858-21.213 0l-75 75c-5.858 5.857-5.858 15.355 0 21.213 5.857 5.857 15.355 5.857 21.213 0L150 51.212v227.574l-49.394-49.393z"
  })
});
const gearIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 16,
  height: 16,
  viewBox: "0 0 430.848 430.848",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M286.244,249.537l10.992-45.639c0.035-0.143,0.071-0.285,0.109-0.428c2.909-10.867,11.469-19.426,22.339-22.338 l33.347-8.936c-5.472-6.525-13.678-10.682-22.839-10.682h-9.837c-2.511-7.895-5.7-15.59-9.515-22.957l6.96-6.959 c11.622-11.623,11.622-30.535,0-42.156L296.76,68.4c-5.631-5.629-13.117-8.73-21.079-8.73c-7.961,0-15.447,3.102-21.078,8.732 l-6.96,6.959c-7.369-3.814-15.064-7.004-22.956-9.516V56.01c0-16.436-13.372-29.807-29.808-29.807h-29.758 c-16.436,0-29.808,13.371-29.808,29.807v9.836c-7.893,2.512-15.588,5.701-22.957,9.516l-6.96-6.961 c-5.631-5.629-13.117-8.73-21.078-8.73c-7.961,0-15.447,3.102-21.079,8.732L42.2,89.443c-11.622,11.621-11.622,30.533,0,42.156 l6.959,6.959c-3.815,7.367-7.004,15.063-9.515,22.957h-9.837C13.372,161.516,0,174.887,0,191.324v29.758 c0,16.436,13.372,29.807,29.808,29.807h9.837c2.511,7.895,5.7,15.588,9.515,22.957l-6.96,6.959 c-11.623,11.623-11.623,30.533,0,42.158l21.041,21.039c5.632,5.631,13.118,8.732,21.079,8.732s15.447-3.102,21.077-8.732 l6.96-6.959c7.366,3.815,15.061,7.002,22.957,9.514v9.838c0,16.436,13.372,29.809,29.808,29.809h25.809 c-2.388-5.691-3.644-11.852-3.645-18.209c-0.002-12.572,4.892-24.391,13.781-33.279L286.244,249.537z M180,286.201 c-44.112,0-80-35.887-80-79.998c0-44.113,35.888-80.002,80-80.002s80,35.889,80,80.002C260,250.314,224.112,286.201,180,286.201z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M425.267,218.734l-0.319-0.32c-0.939-0.941-2.189-1.428-3.541-1.469c-1.326,0-2.598,0.525-3.536,1.465l-21.596,21.596 c-3.304,3.305-7.699,5.125-12.375,5.125c-4.676,0-9.072-1.82-12.379-5.129c-3.307-3.305-5.128-7.701-5.128-12.377 c0.001-4.676,1.821-9.072,5.126-12.377l21.596-21.596c0.939-0.939,1.465-2.213,1.464-3.539c-0.001-1.328-0.53-2.6-1.47-3.537 l-0.314-0.313c-3.605-3.605-8.399-5.592-13.499-5.592c-1.665,0-3.325,0.219-4.936,0.65l-44.348,11.885 c-6.568,1.76-11.741,6.932-13.498,13.496c-0.011,0.041-0.021,0.08-0.031,0.121l-11.817,49.063l-87.667,87.666 c-6.528,6.527-10.122,15.207-10.121,24.44c0.002,9.232,3.598,17.91,10.126,24.439l2.088,2.088 c6.528,6.529,15.209,10.125,24.443,10.125h0c9.231,0,17.909-3.594,24.437-10.121l87.667-87.666l49.061-11.816 c0.041-0.01,0.082-0.022,0.122-0.031c6.563-1.758,11.735-6.928,13.497-13.496l11.883-44.352 C431.959,230.598,430.066,223.535,425.267,218.734z M257.26,368.406c-1.888,1.889-4.399,2.93-7.071,2.93 c-2.671,0-5.183-1.041-7.072-2.932c-1.887-1.885-2.928-4.397-2.928-7.068c-0.001-2.672,1.041-5.185,2.931-7.072 c1.886-1.887,4.398-2.928,7.069-2.928c2.672,0,5.184,1.041,7.072,2.93c1.887,1.885,2.928,4.396,2.928,7.068 C260.189,364.006,259.148,366.518,257.26,368.406z M316.194,305.935L274.82,347.31c-1.416,1.416-3.3,2.197-5.303,2.197 c-2.003,0-3.887-0.781-5.303-2.197c-1.417-1.416-2.197-3.299-2.197-5.303s0.78-3.887,2.197-5.303l41.374-41.375 c1.417-1.418,3.3-2.197,5.303-2.197s3.887,0.779,5.303,2.197c1.417,1.416,2.197,3.299,2.197,5.303S317.611,304.519,316.194,305.935 z"
  })]
});
const bookIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16zm16 48H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16s7.2-16 16-16z"
  })
});
const headsetIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 512 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M256 48C141.1 48 48 141.1 48 256v40c0 13.3-10.7 24-24 24s-24-10.7-24-24V256C0 114.6 114.6 0 256 0S512 114.6 512 256V400.1c0 48.6-39.4 88-88.1 88L313.6 488c-8.3 14.3-23.8 24-41.6 24H240c-26.5 0-48-21.5-48-48s21.5-48 48-48h32c17.8 0 33.3 9.7 41.6 24l110.4 .1c22.1 0 40-17.9 40-40V256c0-114.9-93.1-208-208-208zM144 208h16c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H144c-35.3 0-64-28.7-64-64V272c0-35.3 28.7-64 64-64zm224 0c35.3 0 64 28.7 64 64v48c0 35.3-28.7 64-64 64H352c-17.7 0-32-14.3-32-32V240c0-17.7 14.3-32 32-32h16z"
  })
});
const starIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 576 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"
  })
});
const rightArrowIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"
  })
});
const copyIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 18,
  height: 18,
  viewBox: "0 0 448 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M384 336H192c-8.8 0-16-7.2-16-16V64c0-8.8 7.2-16 16-16l140.1 0L400 115.9V320c0 8.8-7.2 16-16 16zM192 384H384c35.3 0 64-28.7 64-64V115.9c0-12.7-5.1-24.9-14.1-33.9L366.1 14.1c-9-9-21.2-14.1-33.9-14.1H192c-35.3 0-64 28.7-64 64V320c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H256c35.3 0 64-28.7 64-64V416H272v32c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192c0-8.8 7.2-16 16-16H96V128H64z"
  })
});
const closeIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z"
  })
});
const gripIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "currentColor",
  viewBox: "0 0 320 512",
  width: 16,
  height: 16,
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M40 352l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zm192 0l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 320c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 192l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 160c-22.1 0-40-17.9-40-40L0 72C0 49.9 17.9 32 40 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40z"
  })
});
const listIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  stroke: "currentColor",
  fill: "currentColor",
  strokeWidth: "0",
  viewBox: "0 0 512 512",
  height: "1em",
  width: "1em",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M80 368H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm0-320H16A16 16 0 0 0 0 64v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16zm0 160H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm416 176H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"
  })
});
const minusIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"
  })
});
const plusIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"
  })
});
const prevIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"
  })
});
const nextIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"
  })
});
const checkIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  className: "check",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"
  })
});
const circleCheckIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 282.9 440.5 289.9 440C296.9 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z"
  })
});
const searchIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "18px",
  height: "18px",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M10 2a8 8 0 105.29 13.71l5 5a1 1 0 001.42-1.42l-5-5A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"
  })
});
const demoIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M4.66667 12.25H11.9C11.9928 12.25 12.0818 12.2131 12.1475 12.1475C12.2131 12.0818 12.25 11.9928 12.25 11.9V2.1C12.25 2.00717 12.2131 1.91815 12.1475 1.85251C12.0818 1.78687 11.9928 1.75 11.9 1.75H2.1C2.00717 1.75 1.91815 1.78687 1.85251 1.85251C1.78687 1.91815 1.75 2.00717 1.75 2.1V9.33333M5.83333 3.5H10.5M3.5 3.5H4.08333M2.04167 11.9583L7 7M7 7V9.33333M7 7H4.66667",
    stroke: "#6A72A5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })
});
const docsIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M11.6667 6.99999V3.35357C11.6667 3.30753 11.6577 3.26193 11.6401 3.21939C11.6225 3.17684 11.5966 3.1382 11.564 3.10566L9.72771 1.26932C9.66213 1.20367 9.57317 1.16674 9.48037 1.16666H2.68337C2.59055 1.16666 2.50152 1.20353 2.43589 1.26917C2.37025 1.33481 2.33337 1.42383 2.33337 1.51666V12.4833C2.33337 12.5761 2.37025 12.6652 2.43589 12.7308C2.50152 12.7964 2.59055 12.8333 2.68337 12.8333H6.41671M4.66671 5.83332H9.33337M4.66671 3.49999H7.00004M4.66671 8.16666H6.41671",
    stroke: "#6A72A5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M9.33337 3.14999V1.37315C9.33345 1.33237 9.3456 1.29251 9.36829 1.25862C9.39099 1.22473 9.42321 1.19832 9.4609 1.18272C9.49859 1.16712 9.54005 1.16303 9.58006 1.17097C9.62007 1.17891 9.65683 1.19852 9.68571 1.22732L11.606 3.14765C11.6351 3.17642 11.655 3.21321 11.6631 3.25331C11.6712 3.29341 11.6672 3.33502 11.6515 3.37283C11.6359 3.41063 11.6093 3.44291 11.5752 3.46556C11.5412 3.48821 11.5011 3.5002 11.4602 3.49999H9.68337C9.59055 3.49999 9.50152 3.46311 9.43589 3.39748C9.37025 3.33184 9.33337 3.24281 9.33337 3.14999V3.14999Z",
    fill: "#6A72A5",
    stroke: "#6A72A5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M10.4731 9.88165L11.0565 9.29832C11.1172 9.23754 11.1893 9.18932 11.2687 9.15643C11.3481 9.12353 11.4331 9.1066 11.5191 9.1066C11.605 9.1066 11.6901 9.12353 11.7694 9.15643C11.8488 9.18932 11.9209 9.23754 11.9816 9.29832C12.1042 9.42095 12.1731 9.58723 12.1731 9.76061C12.1731 9.93399 12.1042 10.1003 11.9816 10.2229L11.3983 10.8062M10.4731 9.88107L8.7284 11.6258C8.64116 11.7133 8.58397 11.8263 8.56506 11.9484L8.42273 12.8567L9.33098 12.7149C9.45309 12.696 9.56605 12.6388 9.65356 12.5516L11.3977 10.8062M10.4731 9.88107L11.3983 10.8062",
    stroke: "#6A72A5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })]
});
const playIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"
  })
});
const questionIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z"
  })
});
const pluginIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M224 32C241.7 32 256 46.3 256 64L256 160L384 160L384 64C384 46.3 398.3 32 416 32C433.7 32 448 46.3 448 64L448 160L512 160C529.7 160 544 174.3 544 192C544 209.7 529.7 224 512 224L512 288C512 383.1 442.8 462.1 352 477.3L352 544C352 561.7 337.7 576 320 576C302.3 576 288 561.7 288 544L288 477.3C197.2 462.1 128 383.1 128 288L128 224C110.3 224 96 209.7 96 192C96 174.3 110.3 160 128 160L192 160L192 64C192 46.3 206.3 32 224 32z"
  })
});
const linkIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z"
  })
});
const crownIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 544 432",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "m297 71.2c9.2-7.3 15-18.6 15-31.2 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 12.6 5.9 23.9 15 31.2l-68.4 107.6c-10 15.7-31.3 19.6-46.2 8.4l-59.5-44.5c4.5-6.4 7.1-14.3 7.1-22.7 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 21.8 17.5 39.6 39.2 40l32.6 217.5c4.7 31.3 31.6 54.5 63.3 54.5h273.8c31.7 0 58.6-23.2 63.3-54.5l32.6-217.5c21.7-0.4 39.2-18.2 39.2-40 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 8.4 2.6 16.3 7.1 22.7l-59.4 44.6c-14.9 11.2-36.2 7.3-46.2-8.4z"
  })
});
const externalIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "m290.4 19.8c5-12 16.7-19.8 29.6-19.8h160c17.7 0 32 14.3 32 32v160c0 12.9-7.8 24.6-19.8 29.6-12 5-25.7 2.2-34.9-6.9l-57.3-57.4-153.4 153.3c-12.5 12.5-32.8 12.5-45.3 0-12.5-12.5-12.5-32.8 0-45.3l153.4-153.3-57.3-57.4c-9.2-9.2-11.9-22.9-6.9-34.9zm-290.4 156.2c0-44.2 35.8-80 80-80h80c17.7 0 32 14.3 32 32 0 17.7-14.3 32-32 32h-80c-8.8 0-16 7.2-16 16v256c0 8.8 7.2 16 16 16h256c8.8 0 16-7.2 16-16v-80c0-17.7 14.3-32 32-32 17.7 0 32 14.3 32 32v80c0 44.2-35.8 80-80 80h-256c-44.2 0-80-35.8-80-80z"
  })
});
const heartIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "m271 55.1c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1 0 68.6-42.9 128.9-79.1 172.8-44.1 53.6-97.3 100.1-133.8 127.9-12.3 9.4-27.5 14.1-43.1 14.1-15.6 0-30.8-4.7-43.1-14.1-36.5-27.8-89.7-74.3-133.8-127.8-36.2-43.9-79.1-104.3-79.1-172.9 0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1l15 20.7zm107.9-7.1c-27.3 0-53 13.1-69 35.2l-34.4 47.6c-4.5 6.2-11.7 9.9-19.4 9.9-7.7 0-14.9-3.7-19.4-9.9l-34.4-47.6c-16-22.1-41.7-35.2-69-35.2-47 0-85.1 38.1-85.1 85.1 0 49.9 32 98.4 68.1 142.3 41.1 50 91.4 94 125.9 120.3 3.2 2.4 7.9 4.2 14 4.2 6.1 0 10.8-1.8 14-4.2 34.5-26.3 84.8-70.4 125.9-120.3 36.2-43.9 68.1-92.4 68.1-142.3 0-47-38.1-85.1-85.1-85.1z"
  })
});
const heartFillIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "m241 55.1l15 20.7 15-20.7c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1v2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1-15.5 0-30.8-4.6-43.1-14.1-73-55.7-212.9-186-212.9-298.2v-2.6c0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1z"
  })
});
const filterIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  fill: "currentColor",
  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("path", {
    d: "M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z"
  })
});

/***/ },

/***/ "./src/template-library/TemplateLibrary.js"
/*!*************************************************!*\
  !*** ./src/template-library/TemplateLibrary.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bpl_tools_TemplateLibrary__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../bpl-tools/TemplateLibrary */ "../bpl-tools/TemplateLibrary/index.js");
/* harmony import */ var _bpl_tools_ProControls__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../bpl-tools/ProControls */ "../bpl-tools/ProControls/index.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/icons */ "./src/utils/icons.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);







/**
 * Wiring for bpl-tools TemplateLibrary; `prefix` must match the vbb_* AJAX actions and option in Templates.php.
 *
 * Free plugin: Pro is hard-locked. `isPremium` is always false here, so Pro templates show "Get Pro" instead of
 * "Import", and the server (Templates::lockPro) never sends their content. Clicking a Pro template opens the
 * AdvertiseCard instead of leaving the editor.
 */

const PLAN_LINK = '/wp-admin/admin.php?page=video-background-block-dashboard#/pricing';

/** A lookalike button until clicked: the shared component fetches on mount, so it only mounts on demand. */
const TemplateLibrary = () => {
  const [opened, setOpened] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  if (!opened) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
      className: "bPlTemplatesButton",
      onClick: () => setOpened(true),
      children: [_utils_icons__WEBPACK_IMPORTED_MODULE_5__.videoBGIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Video Background Templates', 'video-background')]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Library, {});
};

/** Mounts the real library and presses its button once (layout effect, so there is no flash). */
const Library = () => {
  // eslint-disable-next-line no-undef
  const nonce = 'undefined' !== typeof vbbtemplatenonce ? vbbtemplatenonce : '';
  // Printed by VBBPlugin::enqueueTemplateLibrary(): is the library connected, and may this user connect it?
  const {
    consent = {}
  } = window.vbbTemplateLibrary || {};
  const ref = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useRef)();
  const [showAd, setShowAd] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    ref.current?.querySelector('.bPlTemplatesButton')?.click();
  }, []);

  // A Pro template's "Get Pro" button (rendered by bpl-tools in a portal) opens the AdvertiseCard.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const onClick = e => {
      if (e.target.closest?.('.templateImportBtn.isPro')) {
        e.preventDefault();
        e.stopPropagation();
        setShowAd(true);
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    ref: ref,
    style: {
      display: 'contents'
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_bpl_tools_TemplateLibrary__WEBPACK_IMPORTED_MODULE_3__["default"], {
      prefix: "vbb",
      logo: _utils_icons__WEBPACK_IMPORTED_MODULE_5__.videoBGIcon,
      buttonLabel: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Video Background Templates', 'video-background'),
      modalTitle: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Video Background Templates', 'video-background')

      // One tab: each template is one Video Background section.
      ,
      types: ['patterns'],
      perPage: 9,
      pricingUrl: PLAN_LINK,
      ajaxActionMain: "vbb_templates_main",
      ajaxActionTemplates: "vbb_templates",
      ajaxActionImport: "vbb_template_import",
      ajaxActionCounts: "vbb_template_counts",
      nonce: nonce,
      isPremium: false

      // Connect screen: nothing is requested from the template server until an administrator connects.
      ,
      consent: {
        granted: !!consent.granted,
        canGrant: !!consent.canGrant,
        ajaxAction: 'vbb_template_consent',
        host: 'templates.bplugins.com',
        termsUrl: 'https://bplugins.com/terms-of-service/',
        privacyUrl: 'https://bplugins.com/privacy-policy/'
      }
    }), showAd && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Modal, {
      className: "vbbTemplateProModal",
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pro Template', 'video-background'),
      onRequestClose: () => setShowAd(false),
      size: "small",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_bpl_tools_ProControls__WEBPACK_IMPORTED_MODULE_4__.AdvertiseCard, {
        planLink: PLAN_LINK
      })
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TemplateLibrary);

/***/ },

/***/ "./src/utils/icons.js"
/*!****************************!*\
  !*** ./src/utils/icons.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   verticalBottomIcon: () => (/* binding */ verticalBottomIcon),
/* harmony export */   verticalCenterIcon: () => (/* binding */ verticalCenterIcon),
/* harmony export */   verticalTopIcon: () => (/* binding */ verticalTopIcon),
/* harmony export */   videoBGIcon: () => (/* binding */ videoBGIcon)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const videoBGIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  className: "bPlBlockIcon",
  viewBox: "0 0 401.207 401.207",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M328.898,0.001H72.308C32.435,0.001,0,32.435,0,72.308v256.589c0,39.873,32.435,72.309,72.308,72.309h256.59 c39.873,0,72.309-32.436,72.309-72.309V72.308C401.207,32.435,368.771,0.001,328.898,0.001z M381.924,328.897 c0,29.238-23.787,53.027-53.025,53.027H72.308c-29.238,0-53.025-23.789-53.025-53.027V72.308 c0-29.238,23.787-53.025,53.025-53.025h256.59c29.238,0,53.025,23.787,53.025,53.025V328.897z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M111.022,55.48H63.989c-5.324,0-9.641,4.316-9.641,9.641v47.033c0,5.324,4.316,9.641,9.641,9.641h47.033 c5.324,0,9.642-4.316,9.642-9.641V65.121C120.664,59.796,116.347,55.48,111.022,55.48z M101.382,102.513H73.631V74.761h27.751 V102.513L101.382,102.513z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M139.386,121.794h47.033c5.324,0,9.641-4.316,9.641-9.641V65.12c0-5.324-4.316-9.641-9.641-9.641h-47.033 c-5.324,0-9.642,4.316-9.642,9.641v47.033C129.744,117.478,134.061,121.794,139.386,121.794z M149.026,74.761h27.751v27.752 h-27.751V74.761z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M261.816,55.48h-47.033c-5.324,0-9.643,4.316-9.643,9.641v47.033c0,5.324,4.318,9.641,9.643,9.641h47.033 c5.324,0,9.641-4.316,9.641-9.641V65.121C271.457,59.796,267.141,55.48,261.816,55.48z M252.174,102.513h-27.75V74.761h27.75 V102.513z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M337.211,55.48h-47.033c-5.324,0-9.643,4.316-9.643,9.641v47.033c0,5.324,4.316,9.641,9.643,9.641h47.033 c5.322,0,9.643-4.316,9.643-9.641V65.121C346.854,59.796,342.535,55.48,337.211,55.48z M327.57,102.513h-27.75V74.761h27.75 V102.513z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M111.022,279.417H63.989c-5.324,0-9.641,4.316-9.641,9.641v47.033c0,5.324,4.316,9.641,9.641,9.641h47.033 c5.324,0,9.642-4.316,9.642-9.641v-47.033C120.664,283.733,116.347,279.417,111.022,279.417z M101.382,326.45H73.631v-27.752 h27.751V326.45L101.382,326.45z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M186.419,279.417h-47.033c-5.324,0-9.642,4.316-9.642,9.641v47.033c0,5.324,4.317,9.641,9.642,9.641h47.033 c5.324,0,9.641-4.316,9.641-9.641v-47.033C196.06,283.733,191.743,279.417,186.419,279.417z M176.777,326.45h-27.751v-27.752 h27.751V326.45z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M261.816,279.417h-47.033c-5.324,0-9.643,4.316-9.643,9.641v47.033c0,5.324,4.318,9.641,9.643,9.641h47.033 c5.324,0,9.641-4.316,9.641-9.641v-47.033C271.457,283.733,267.141,279.417,261.816,279.417z M252.174,326.45h-27.75v-27.752 h27.75V326.45z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M337.211,279.417h-47.033c-5.324,0-9.643,4.316-9.643,9.641v47.033c0,5.324,4.316,9.641,9.643,9.641h47.033 c5.322,0,9.643-4.316,9.643-9.641v-47.033C346.854,283.733,342.535,279.417,337.211,279.417z M327.57,326.45h-27.75v-27.752h27.75 V326.45z"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M163.634,160.505c-2.838,1.756-4.57,4.857-4.57,8.199v63.797c0,3.344,1.732,6.445,4.57,8.201 c1.549,0.955,3.31,1.439,5.07,1.439c1.474,0,2.952-0.338,4.312-1.017l63.796-31.897c3.266-1.633,5.328-4.972,5.328-8.625 c0-3.652-2.062-6.991-5.328-8.624l-63.796-31.898C170.027,158.593,166.482,158.75,163.634,160.505z M178.346,184.306 l32.599,16.296l-32.599,16.299V184.306z"
  })]
});
const verticalTopIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 512 512",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
    width: "480",
    height: "32",
    x: "16",
    y: "16"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("polygon", {
    points: "155.883 195.883 178.51 218.51 240 157.02 240 456 272 456 272 157.02 333.49 218.51 356.117 195.883 256 95.764 155.883 195.883"
  })]
});
const verticalCenterIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 512 512",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("polygon", {
    points: "240 16 240 162.177 186.509 108.687 163.882 131.313 256 223.431 348.118 131.313 325.491 108.687 272 162.177 272 16 240 16"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
    width: "480",
    height: "32",
    x: "16",
    y: "240"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("polygon", {
    points: "163.882 380.687 186.509 403.313 240 349.823 240 496 272 496 272 349.823 325.491 403.313 348.118 380.687 256 288.569 163.882 380.687"
  })]
});
const verticalBottomIcon = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 512 512",
  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("polygon", {
    points: "356.117 316.117 333.49 293.49 272 354.98 272 56 240 56 240 354.98 178.51 293.49 155.883 316.117 256 416.236 356.117 316.117"
  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
    width: "480",
    height: "32",
    x: "16",
    y: "464"
  })]
});

/***/ },

/***/ "../bpl-tools/Components/Badge/style.scss"
/*!************************************************!*\
  !*** ../bpl-tools/Components/Badge/style.scss ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/Components/Button/style.scss"
/*!*************************************************!*\
  !*** ../bpl-tools/Components/Button/style.scss ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/AboutProModal/AboutProModal.scss"
/*!*****************************************************************!*\
  !*** ../bpl-tools/ProControls/AboutProModal/AboutProModal.scss ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/AdvertiseCard/style.scss"
/*!*********************************************************!*\
  !*** ../bpl-tools/ProControls/AdvertiseCard/style.scss ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/BControlPro/BControlPro.scss"
/*!*************************************************************!*\
  !*** ../bpl-tools/ProControls/BControlPro/BControlPro.scss ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.scss"
/*!*************************************************************!*\
  !*** ../bpl-tools/ProControls/BtnGroupPro/BtnGroupPro.scss ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/FrontShortCode/FrontShortCode.scss"
/*!*******************************************************************!*\
  !*** ../bpl-tools/ProControls/FrontShortCode/FrontShortCode.scss ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/PremiumPanel/style.scss"
/*!********************************************************!*\
  !*** ../bpl-tools/ProControls/PremiumPanel/style.scss ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/ProAds/style.scss"
/*!**************************************************!*\
  !*** ../bpl-tools/ProControls/ProAds/style.scss ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/ProModal/style.scss"
/*!****************************************************!*\
  !*** ../bpl-tools/ProControls/ProModal/style.scss ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/RadioControlPro/RadioControlPro.scss"
/*!*********************************************************************!*\
  !*** ../bpl-tools/ProControls/RadioControlPro/RadioControlPro.scss ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/SelectControlPro/SelectControlPro.scss"
/*!***********************************************************************!*\
  !*** ../bpl-tools/ProControls/SelectControlPro/SelectControlPro.scss ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/ProControls/style.scss"
/*!*******************************************!*\
  !*** ../bpl-tools/ProControls/style.scss ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "../bpl-tools/TemplateLibrary/style.scss"
/*!***********************************************!*\
  !*** ../bpl-tools/TemplateLibrary/style.scss ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/template-library/style.scss"
/*!*****************************************!*\
  !*** ./src/template-library/style.scss ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react"
/*!************************!*\
  !*** external "React" ***!
  \************************/
(module) {

module.exports = window["React"];

/***/ },

/***/ "react-dom"
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
(module) {

module.exports = window["ReactDOM"];

/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/data"
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["data"];

/***/ },

/***/ "@wordpress/dom-ready"
/*!**********************************!*\
  !*** external ["wp","domReady"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["domReady"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "../bpl-tools/node_modules/immer/dist/immer.mjs"
/*!******************************************************!*\
  !*** ../bpl-tools/node_modules/immer/dist/immer.mjs ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Immer: () => (/* binding */ Immer2),
/* harmony export */   applyPatches: () => (/* binding */ applyPatches),
/* harmony export */   castDraft: () => (/* binding */ castDraft),
/* harmony export */   castImmutable: () => (/* binding */ castImmutable),
/* harmony export */   createDraft: () => (/* binding */ createDraft),
/* harmony export */   current: () => (/* binding */ current),
/* harmony export */   enableMapSet: () => (/* binding */ enableMapSet),
/* harmony export */   enablePatches: () => (/* binding */ enablePatches),
/* harmony export */   finishDraft: () => (/* binding */ finishDraft),
/* harmony export */   freeze: () => (/* binding */ freeze),
/* harmony export */   immerable: () => (/* binding */ DRAFTABLE),
/* harmony export */   isDraft: () => (/* binding */ isDraft),
/* harmony export */   isDraftable: () => (/* binding */ isDraftable),
/* harmony export */   nothing: () => (/* binding */ NOTHING),
/* harmony export */   original: () => (/* binding */ original),
/* harmony export */   produce: () => (/* binding */ produce),
/* harmony export */   produceWithPatches: () => (/* binding */ produceWithPatches),
/* harmony export */   setAutoFreeze: () => (/* binding */ setAutoFreeze),
/* harmony export */   setUseStrictShallowCopy: () => (/* binding */ setUseStrictShallowCopy)
/* harmony export */ });
// src/utils/env.ts
var NOTHING = Symbol.for("immer-nothing");
var DRAFTABLE = Symbol.for("immer-draftable");
var DRAFT_STATE = Symbol.for("immer-state");

// src/utils/errors.ts
var errors =  true ? [
  // All error codes, starting by 0:
  function(plugin) {
    return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
  },
  function(thing) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
  },
  "This object has been frozen and should not be mutated",
  function(data) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(thing) {
    return `'current' expects a draft, got: ${thing}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(thing) {
    return `'original' expects a draft, got: ${thing}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : 0;
function die(error, ...args) {
  if (true) {
    const e = errors[error];
    const msg = typeof e === "function" ? e.apply(null, args) : e;
    throw new Error(`[Immer] ${msg}`);
  }
  // removed by dead control flow

}

// src/utils/common.ts
var getPrototypeOf = Object.getPrototypeOf;
function isDraft(value) {
  return !!value && !!value[DRAFT_STATE];
}
function isDraftable(value) {
  if (!value)
    return false;
  return isPlainObject(value) || Array.isArray(value) || !!value[DRAFTABLE] || !!value.constructor?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = Object.prototype.constructor.toString();
function isPlainObject(value) {
  if (!value || typeof value !== "object")
    return false;
  const proto = getPrototypeOf(value);
  if (proto === null) {
    return true;
  }
  const Ctor = Object.hasOwnProperty.call(proto, "constructor") && proto.constructor;
  if (Ctor === Object)
    return true;
  return typeof Ctor == "function" && Function.toString.call(Ctor) === objectCtorString;
}
function original(value) {
  if (!isDraft(value))
    die(15, value);
  return value[DRAFT_STATE].base_;
}
function each(obj, iter) {
  if (getArchtype(obj) === 0 /* Object */) {
    Reflect.ownKeys(obj).forEach((key) => {
      iter(key, obj[key], obj);
    });
  } else {
    obj.forEach((entry, index) => iter(index, entry, obj));
  }
}
function getArchtype(thing) {
  const state = thing[DRAFT_STATE];
  return state ? state.type_ : Array.isArray(thing) ? 1 /* Array */ : isMap(thing) ? 2 /* Map */ : isSet(thing) ? 3 /* Set */ : 0 /* Object */;
}
function has(thing, prop) {
  return getArchtype(thing) === 2 /* Map */ ? thing.has(prop) : Object.prototype.hasOwnProperty.call(thing, prop);
}
function get(thing, prop) {
  return getArchtype(thing) === 2 /* Map */ ? thing.get(prop) : thing[prop];
}
function set(thing, propOrOldValue, value) {
  const t = getArchtype(thing);
  if (t === 2 /* Map */)
    thing.set(propOrOldValue, value);
  else if (t === 3 /* Set */) {
    thing.add(value);
  } else
    thing[propOrOldValue] = value;
}
function is(x, y) {
  if (x === y) {
    return x !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
function isMap(target) {
  return target instanceof Map;
}
function isSet(target) {
  return target instanceof Set;
}
function latest(state) {
  return state.copy_ || state.base_;
}
function shallowCopy(base, strict) {
  if (isMap(base)) {
    return new Map(base);
  }
  if (isSet(base)) {
    return new Set(base);
  }
  if (Array.isArray(base))
    return Array.prototype.slice.call(base);
  const isPlain = isPlainObject(base);
  if (strict === true || strict === "class_only" && !isPlain) {
    const descriptors = Object.getOwnPropertyDescriptors(base);
    delete descriptors[DRAFT_STATE];
    let keys = Reflect.ownKeys(descriptors);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const desc = descriptors[key];
      if (desc.writable === false) {
        desc.writable = true;
        desc.configurable = true;
      }
      if (desc.get || desc.set)
        descriptors[key] = {
          configurable: true,
          writable: true,
          // could live with !!desc.set as well here...
          enumerable: desc.enumerable,
          value: base[key]
        };
    }
    return Object.create(getPrototypeOf(base), descriptors);
  } else {
    const proto = getPrototypeOf(base);
    if (proto !== null && isPlain) {
      return { ...base };
    }
    const obj = Object.create(proto);
    return Object.assign(obj, base);
  }
}
function freeze(obj, deep = false) {
  if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
    return obj;
  if (getArchtype(obj) > 1) {
    obj.set = obj.add = obj.clear = obj.delete = dontMutateFrozenCollections;
  }
  Object.freeze(obj);
  if (deep)
    Object.entries(obj).forEach(([key, value]) => freeze(value, true));
  return obj;
}
function dontMutateFrozenCollections() {
  die(2);
}
function isFrozen(obj) {
  return Object.isFrozen(obj);
}

// src/utils/plugins.ts
var plugins = {};
function getPlugin(pluginKey) {
  const plugin = plugins[pluginKey];
  if (!plugin) {
    die(0, pluginKey);
  }
  return plugin;
}
function loadPlugin(pluginKey, implementation) {
  if (!plugins[pluginKey])
    plugins[pluginKey] = implementation;
}

// src/core/scope.ts
var currentScope;
function getCurrentScope() {
  return currentScope;
}
function createScope(parent_, immer_) {
  return {
    drafts_: [],
    parent_,
    immer_,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: true,
    unfinalizedDrafts_: 0
  };
}
function usePatchesInScope(scope, patchListener) {
  if (patchListener) {
    getPlugin("Patches");
    scope.patches_ = [];
    scope.inversePatches_ = [];
    scope.patchListener_ = patchListener;
  }
}
function revokeScope(scope) {
  leaveScope(scope);
  scope.drafts_.forEach(revokeDraft);
  scope.drafts_ = null;
}
function leaveScope(scope) {
  if (scope === currentScope) {
    currentScope = scope.parent_;
  }
}
function enterScope(immer2) {
  return currentScope = createScope(currentScope, immer2);
}
function revokeDraft(draft) {
  const state = draft[DRAFT_STATE];
  if (state.type_ === 0 /* Object */ || state.type_ === 1 /* Array */)
    state.revoke_();
  else
    state.revoked_ = true;
}

// src/core/finalize.ts
function processResult(result, scope) {
  scope.unfinalizedDrafts_ = scope.drafts_.length;
  const baseDraft = scope.drafts_[0];
  const isReplaced = result !== void 0 && result !== baseDraft;
  if (isReplaced) {
    if (baseDraft[DRAFT_STATE].modified_) {
      revokeScope(scope);
      die(4);
    }
    if (isDraftable(result)) {
      result = finalize(scope, result);
      if (!scope.parent_)
        maybeFreeze(scope, result);
    }
    if (scope.patches_) {
      getPlugin("Patches").generateReplacementPatches_(
        baseDraft[DRAFT_STATE].base_,
        result,
        scope.patches_,
        scope.inversePatches_
      );
    }
  } else {
    result = finalize(scope, baseDraft, []);
  }
  revokeScope(scope);
  if (scope.patches_) {
    scope.patchListener_(scope.patches_, scope.inversePatches_);
  }
  return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value, path) {
  if (isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  if (!state) {
    each(
      value,
      (key, childValue) => finalizeProperty(rootScope, state, value, key, childValue, path)
    );
    return value;
  }
  if (state.scope_ !== rootScope)
    return value;
  if (!state.modified_) {
    maybeFreeze(rootScope, state.base_, true);
    return state.base_;
  }
  if (!state.finalized_) {
    state.finalized_ = true;
    state.scope_.unfinalizedDrafts_--;
    const result = state.copy_;
    let resultEach = result;
    let isSet2 = false;
    if (state.type_ === 3 /* Set */) {
      resultEach = new Set(result);
      result.clear();
      isSet2 = true;
    }
    each(
      resultEach,
      (key, childValue) => finalizeProperty(rootScope, state, result, key, childValue, path, isSet2)
    );
    maybeFreeze(rootScope, result, false);
    if (path && rootScope.patches_) {
      getPlugin("Patches").generatePatches_(
        state,
        path,
        rootScope.patches_,
        rootScope.inversePatches_
      );
    }
  }
  return state.copy_;
}
function finalizeProperty(rootScope, parentState, targetObject, prop, childValue, rootPath, targetIsSet) {
  if ( true && childValue === targetObject)
    die(5);
  if (isDraft(childValue)) {
    const path = rootPath && parentState && parentState.type_ !== 3 /* Set */ && // Set objects are atomic since they have no keys.
    !has(parentState.assigned_, prop) ? rootPath.concat(prop) : void 0;
    const res = finalize(rootScope, childValue, path);
    set(targetObject, prop, res);
    if (isDraft(res)) {
      rootScope.canAutoFreeze_ = false;
    } else
      return;
  } else if (targetIsSet) {
    targetObject.add(childValue);
  }
  if (isDraftable(childValue) && !isFrozen(childValue)) {
    if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
      return;
    }
    finalize(rootScope, childValue);
    if ((!parentState || !parentState.scope_.parent_) && typeof prop !== "symbol" && Object.prototype.propertyIsEnumerable.call(targetObject, prop))
      maybeFreeze(rootScope, childValue);
  }
}
function maybeFreeze(scope, value, deep = false) {
  if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
    freeze(value, deep);
  }
}

// src/core/proxy.ts
function createProxyProxy(base, parent) {
  const isArray = Array.isArray(base);
  const state = {
    type_: isArray ? 1 /* Array */ : 0 /* Object */,
    // Track which produce call this is associated with.
    scope_: parent ? parent.scope_ : getCurrentScope(),
    // True for both shallow and deep changes.
    modified_: false,
    // Used during finalization.
    finalized_: false,
    // Track which properties have been assigned (true) or deleted (false).
    assigned_: {},
    // The parent draft state.
    parent_: parent,
    // The base state.
    base_: base,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: false
  };
  let target = state;
  let traps = objectTraps;
  if (isArray) {
    target = [state];
    traps = arrayTraps;
  }
  const { revoke, proxy } = Proxy.revocable(target, traps);
  state.draft_ = proxy;
  state.revoke_ = revoke;
  return proxy;
}
var objectTraps = {
  get(state, prop) {
    if (prop === DRAFT_STATE)
      return state;
    const source = latest(state);
    if (!has(source, prop)) {
      return readPropFromProto(state, source, prop);
    }
    const value = source[prop];
    if (state.finalized_ || !isDraftable(value)) {
      return value;
    }
    if (value === peek(state.base_, prop)) {
      prepareCopy(state);
      return state.copy_[prop] = createProxy(value, state);
    }
    return value;
  },
  has(state, prop) {
    return prop in latest(state);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state));
  },
  set(state, prop, value) {
    const desc = getDescriptorFromProto(latest(state), prop);
    if (desc?.set) {
      desc.set.call(state.draft_, value);
      return true;
    }
    if (!state.modified_) {
      const current2 = peek(latest(state), prop);
      const currentState = current2?.[DRAFT_STATE];
      if (currentState && currentState.base_ === value) {
        state.copy_[prop] = value;
        state.assigned_[prop] = false;
        return true;
      }
      if (is(value, current2) && (value !== void 0 || has(state.base_, prop)))
        return true;
      prepareCopy(state);
      markChanged(state);
    }
    if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
    (value !== void 0 || prop in state.copy_) || // special case: NaN
    Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
      return true;
    state.copy_[prop] = value;
    state.assigned_[prop] = true;
    return true;
  },
  deleteProperty(state, prop) {
    if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
      state.assigned_[prop] = false;
      prepareCopy(state);
      markChanged(state);
    } else {
      delete state.assigned_[prop];
    }
    if (state.copy_) {
      delete state.copy_[prop];
    }
    return true;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(state, prop) {
    const owner = latest(state);
    const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
    if (!desc)
      return desc;
    return {
      writable: true,
      configurable: state.type_ !== 1 /* Array */ || prop !== "length",
      enumerable: desc.enumerable,
      value: owner[prop]
    };
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state.base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
var arrayTraps = {};
each(objectTraps, (key, fn) => {
  arrayTraps[key] = function() {
    arguments[0] = arguments[0][0];
    return fn.apply(this, arguments);
  };
});
arrayTraps.deleteProperty = function(state, prop) {
  if ( true && isNaN(parseInt(prop)))
    die(13);
  return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
  if ( true && prop !== "length" && isNaN(parseInt(prop)))
    die(14);
  return objectTraps.set.call(this, state[0], prop, value, state[0]);
};
function peek(draft, prop) {
  const state = draft[DRAFT_STATE];
  const source = state ? latest(state) : draft;
  return source[prop];
}
function readPropFromProto(state, source, prop) {
  const desc = getDescriptorFromProto(source, prop);
  return desc ? `value` in desc ? desc.value : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    desc.get?.call(state.draft_)
  ) : void 0;
}
function getDescriptorFromProto(source, prop) {
  if (!(prop in source))
    return void 0;
  let proto = getPrototypeOf(source);
  while (proto) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc)
      return desc;
    proto = getPrototypeOf(proto);
  }
  return void 0;
}
function markChanged(state) {
  if (!state.modified_) {
    state.modified_ = true;
    if (state.parent_) {
      markChanged(state.parent_);
    }
  }
}
function prepareCopy(state) {
  if (!state.copy_) {
    state.copy_ = shallowCopy(
      state.base_,
      state.scope_.immer_.useStrictShallowCopy_
    );
  }
}

// src/core/immerClass.ts
var Immer2 = class {
  constructor(config) {
    this.autoFreeze_ = true;
    this.useStrictShallowCopy_ = false;
    /**
     * The `produce` function takes a value and a "recipe function" (whose
     * return value often depends on the base state). The recipe function is
     * free to mutate its first argument however it wants. All mutations are
     * only ever applied to a __copy__ of the base state.
     *
     * Pass only a function to create a "curried producer" which relieves you
     * from passing the recipe function every time.
     *
     * Only plain objects and arrays are made mutable. All other objects are
     * considered uncopyable.
     *
     * Note: This function is __bound__ to its `Immer` instance.
     *
     * @param {any} base - the initial state
     * @param {Function} recipe - function that receives a proxy of the base state as first argument and which can be freely modified
     * @param {Function} patchListener - optional function that will be called with all the patches produced here
     * @returns {any} a new state, or the initial state if nothing was modified
     */
    this.produce = (base, recipe, patchListener) => {
      if (typeof base === "function" && typeof recipe !== "function") {
        const defaultBase = recipe;
        recipe = base;
        const self = this;
        return function curriedProduce(base2 = defaultBase, ...args) {
          return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
        };
      }
      if (typeof recipe !== "function")
        die(6);
      if (patchListener !== void 0 && typeof patchListener !== "function")
        die(7);
      let result;
      if (isDraftable(base)) {
        const scope = enterScope(this);
        const proxy = createProxy(base, void 0);
        let hasError = true;
        try {
          result = recipe(proxy);
          hasError = false;
        } finally {
          if (hasError)
            revokeScope(scope);
          else
            leaveScope(scope);
        }
        usePatchesInScope(scope, patchListener);
        return processResult(result, scope);
      } else if (!base || typeof base !== "object") {
        result = recipe(base);
        if (result === void 0)
          result = base;
        if (result === NOTHING)
          result = void 0;
        if (this.autoFreeze_)
          freeze(result, true);
        if (patchListener) {
          const p = [];
          const ip = [];
          getPlugin("Patches").generateReplacementPatches_(base, result, p, ip);
          patchListener(p, ip);
        }
        return result;
      } else
        die(1, base);
    };
    this.produceWithPatches = (base, recipe) => {
      if (typeof base === "function") {
        return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
      }
      let patches, inversePatches;
      const result = this.produce(base, recipe, (p, ip) => {
        patches = p;
        inversePatches = ip;
      });
      return [result, patches, inversePatches];
    };
    if (typeof config?.autoFreeze === "boolean")
      this.setAutoFreeze(config.autoFreeze);
    if (typeof config?.useStrictShallowCopy === "boolean")
      this.setUseStrictShallowCopy(config.useStrictShallowCopy);
  }
  createDraft(base) {
    if (!isDraftable(base))
      die(8);
    if (isDraft(base))
      base = current(base);
    const scope = enterScope(this);
    const proxy = createProxy(base, void 0);
    proxy[DRAFT_STATE].isManual_ = true;
    leaveScope(scope);
    return proxy;
  }
  finishDraft(draft, patchListener) {
    const state = draft && draft[DRAFT_STATE];
    if (!state || !state.isManual_)
      die(9);
    const { scope_: scope } = state;
    usePatchesInScope(scope, patchListener);
    return processResult(void 0, scope);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(value) {
    this.autoFreeze_ = value;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(value) {
    this.useStrictShallowCopy_ = value;
  }
  applyPatches(base, patches) {
    let i;
    for (i = patches.length - 1; i >= 0; i--) {
      const patch = patches[i];
      if (patch.path.length === 0 && patch.op === "replace") {
        base = patch.value;
        break;
      }
    }
    if (i > -1) {
      patches = patches.slice(i + 1);
    }
    const applyPatchesImpl = getPlugin("Patches").applyPatches_;
    if (isDraft(base)) {
      return applyPatchesImpl(base, patches);
    }
    return this.produce(
      base,
      (draft) => applyPatchesImpl(draft, patches)
    );
  }
};
function createProxy(value, parent) {
  const draft = isMap(value) ? getPlugin("MapSet").proxyMap_(value, parent) : isSet(value) ? getPlugin("MapSet").proxySet_(value, parent) : createProxyProxy(value, parent);
  const scope = parent ? parent.scope_ : getCurrentScope();
  scope.drafts_.push(draft);
  return draft;
}

// src/core/current.ts
function current(value) {
  if (!isDraft(value))
    die(10, value);
  return currentImpl(value);
}
function currentImpl(value) {
  if (!isDraftable(value) || isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  let copy;
  if (state) {
    if (!state.modified_)
      return state.base_;
    state.finalized_ = true;
    copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
  } else {
    copy = shallowCopy(value, true);
  }
  each(copy, (key, childValue) => {
    set(copy, key, currentImpl(childValue));
  });
  if (state) {
    state.finalized_ = false;
  }
  return copy;
}

// src/plugins/patches.ts
function enablePatches() {
  const errorOffset = 16;
  if (true) {
    errors.push(
      'Sets cannot have "replace" patches.',
      function(op) {
        return "Unsupported patch operation: " + op;
      },
      function(path) {
        return "Cannot apply patch, path doesn't resolve: " + path;
      },
      "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
    );
  }
  const REPLACE = "replace";
  const ADD = "add";
  const REMOVE = "remove";
  function generatePatches_(state, basePath, patches, inversePatches) {
    switch (state.type_) {
      case 0 /* Object */:
      case 2 /* Map */:
        return generatePatchesFromAssigned(
          state,
          basePath,
          patches,
          inversePatches
        );
      case 1 /* Array */:
        return generateArrayPatches(state, basePath, patches, inversePatches);
      case 3 /* Set */:
        return generateSetPatches(
          state,
          basePath,
          patches,
          inversePatches
        );
    }
  }
  function generateArrayPatches(state, basePath, patches, inversePatches) {
    let { base_, assigned_ } = state;
    let copy_ = state.copy_;
    if (copy_.length < base_.length) {
      ;
      [base_, copy_] = [copy_, base_];
      [patches, inversePatches] = [inversePatches, patches];
    }
    for (let i = 0; i < base_.length; i++) {
      if (assigned_[i] && copy_[i] !== base_[i]) {
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copy_[i])
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(base_[i])
        });
      }
    }
    for (let i = base_.length; i < copy_.length; i++) {
      const path = basePath.concat([i]);
      patches.push({
        op: ADD,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copy_[i])
      });
    }
    for (let i = copy_.length - 1; base_.length <= i; --i) {
      const path = basePath.concat([i]);
      inversePatches.push({
        op: REMOVE,
        path
      });
    }
  }
  function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
    const { base_, copy_ } = state;
    each(state.assigned_, (key, assignedValue) => {
      const origValue = get(base_, key);
      const value = get(copy_, key);
      const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
      if (origValue === value && op === REPLACE)
        return;
      const path = basePath.concat(key);
      patches.push(op === REMOVE ? { op, path } : { op, path, value });
      inversePatches.push(
        op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
      );
    });
  }
  function generateSetPatches(state, basePath, patches, inversePatches) {
    let { base_, copy_ } = state;
    let i = 0;
    base_.forEach((value) => {
      if (!copy_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: REMOVE,
          path,
          value
        });
        inversePatches.unshift({
          op: ADD,
          path,
          value
        });
      }
      i++;
    });
    i = 0;
    copy_.forEach((value) => {
      if (!base_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          value
        });
        inversePatches.unshift({
          op: REMOVE,
          path,
          value
        });
      }
      i++;
    });
  }
  function generateReplacementPatches_(baseValue, replacement, patches, inversePatches) {
    patches.push({
      op: REPLACE,
      path: [],
      value: replacement === NOTHING ? void 0 : replacement
    });
    inversePatches.push({
      op: REPLACE,
      path: [],
      value: baseValue
    });
  }
  function applyPatches_(draft, patches) {
    patches.forEach((patch) => {
      const { path, op } = patch;
      let base = draft;
      for (let i = 0; i < path.length - 1; i++) {
        const parentType = getArchtype(base);
        let p = path[i];
        if (typeof p !== "string" && typeof p !== "number") {
          p = "" + p;
        }
        if ((parentType === 0 /* Object */ || parentType === 1 /* Array */) && (p === "__proto__" || p === "constructor"))
          die(errorOffset + 3);
        if (typeof base === "function" && p === "prototype")
          die(errorOffset + 3);
        base = get(base, p);
        if (typeof base !== "object")
          die(errorOffset + 2, path.join("/"));
      }
      const type = getArchtype(base);
      const value = deepClonePatchValue(patch.value);
      const key = path[path.length - 1];
      switch (op) {
        case REPLACE:
          switch (type) {
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              die(errorOffset);
            default:
              return base[key] = value;
          }
        case ADD:
          switch (type) {
            case 1 /* Array */:
              return key === "-" ? base.push(value) : base.splice(key, 0, value);
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              return base.add(value);
            default:
              return base[key] = value;
          }
        case REMOVE:
          switch (type) {
            case 1 /* Array */:
              return base.splice(key, 1);
            case 2 /* Map */:
              return base.delete(key);
            case 3 /* Set */:
              return base.delete(patch.value);
            default:
              return delete base[key];
          }
        default:
          die(errorOffset + 1, op);
      }
    });
    return draft;
  }
  function deepClonePatchValue(obj) {
    if (!isDraftable(obj))
      return obj;
    if (Array.isArray(obj))
      return obj.map(deepClonePatchValue);
    if (isMap(obj))
      return new Map(
        Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
      );
    if (isSet(obj))
      return new Set(Array.from(obj).map(deepClonePatchValue));
    const cloned = Object.create(getPrototypeOf(obj));
    for (const key in obj)
      cloned[key] = deepClonePatchValue(obj[key]);
    if (has(obj, DRAFTABLE))
      cloned[DRAFTABLE] = obj[DRAFTABLE];
    return cloned;
  }
  function clonePatchValueIfNeeded(obj) {
    if (isDraft(obj)) {
      return deepClonePatchValue(obj);
    } else
      return obj;
  }
  loadPlugin("Patches", {
    applyPatches_,
    generatePatches_,
    generateReplacementPatches_
  });
}

// src/plugins/mapset.ts
function enableMapSet() {
  class DraftMap extends Map {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 2 /* Map */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        assigned_: void 0,
        base_: target,
        draft_: this,
        isManual_: false,
        revoked_: false
      };
    }
    get size() {
      return latest(this[DRAFT_STATE]).size;
    }
    has(key) {
      return latest(this[DRAFT_STATE]).has(key);
    }
    set(key, value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!latest(state).has(key) || latest(state).get(key) !== value) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_.set(key, true);
        state.copy_.set(key, value);
        state.assigned_.set(key, true);
      }
      return this;
    }
    delete(key) {
      if (!this.has(key)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      markChanged(state);
      if (state.base_.has(key)) {
        state.assigned_.set(key, false);
      } else {
        state.assigned_.delete(key);
      }
      state.copy_.delete(key);
      return true;
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_ = /* @__PURE__ */ new Map();
        each(state.base_, (key) => {
          state.assigned_.set(key, false);
        });
        state.copy_.clear();
      }
    }
    forEach(cb, thisArg) {
      const state = this[DRAFT_STATE];
      latest(state).forEach((_value, key, _map) => {
        cb.call(thisArg, this.get(key), key, this);
      });
    }
    get(key) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      const value = latest(state).get(key);
      if (state.finalized_ || !isDraftable(value)) {
        return value;
      }
      if (value !== state.base_.get(key)) {
        return value;
      }
      const draft = createProxy(value, state);
      prepareMapCopy(state);
      state.copy_.set(key, draft);
      return draft;
    }
    keys() {
      return latest(this[DRAFT_STATE]).keys();
    }
    values() {
      const iterator = this.keys();
      return {
        [Symbol.iterator]: () => this.values(),
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value
          };
        }
      };
    }
    entries() {
      const iterator = this.keys();
      return {
        [Symbol.iterator]: () => this.entries(),
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value: [r.value, value]
          };
        }
      };
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.entries();
    }
  }
  function proxyMap_(target, parent) {
    return new DraftMap(target, parent);
  }
  function prepareMapCopy(state) {
    if (!state.copy_) {
      state.assigned_ = /* @__PURE__ */ new Map();
      state.copy_ = new Map(state.base_);
    }
  }
  class DraftSet extends Set {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 3 /* Set */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        base_: target,
        draft_: this,
        drafts_: /* @__PURE__ */ new Map(),
        revoked_: false,
        isManual_: false
      };
    }
    get size() {
      return latest(this[DRAFT_STATE]).size;
    }
    has(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!state.copy_) {
        return state.base_.has(value);
      }
      if (state.copy_.has(value))
        return true;
      if (state.drafts_.has(value) && state.copy_.has(state.drafts_.get(value)))
        return true;
      return false;
    }
    add(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!this.has(value)) {
        prepareSetCopy(state);
        markChanged(state);
        state.copy_.add(value);
      }
      return this;
    }
    delete(value) {
      if (!this.has(value)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      markChanged(state);
      return state.copy_.delete(value) || (state.drafts_.has(value) ? state.copy_.delete(state.drafts_.get(value)) : (
        /* istanbul ignore next */
        false
      ));
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        prepareSetCopy(state);
        markChanged(state);
        state.copy_.clear();
      }
    }
    values() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.values();
    }
    entries() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.entries();
    }
    keys() {
      return this.values();
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.values();
    }
    forEach(cb, thisArg) {
      const iterator = this.values();
      let result = iterator.next();
      while (!result.done) {
        cb.call(thisArg, result.value, result.value, this);
        result = iterator.next();
      }
    }
  }
  function proxySet_(target, parent) {
    return new DraftSet(target, parent);
  }
  function prepareSetCopy(state) {
    if (!state.copy_) {
      state.copy_ = /* @__PURE__ */ new Set();
      state.base_.forEach((value) => {
        if (isDraftable(value)) {
          const draft = createProxy(value, state);
          state.drafts_.set(value, draft);
          state.copy_.add(draft);
        } else {
          state.copy_.add(value);
        }
      });
    }
  }
  function assertUnrevoked(state) {
    if (state.revoked_)
      die(3, JSON.stringify(latest(state)));
  }
  loadPlugin("MapSet", { proxyMap_, proxySet_ });
}

// src/immer.ts
var immer = new Immer2();
var produce = immer.produce;
var produceWithPatches = immer.produceWithPatches.bind(
  immer
);
var setAutoFreeze = immer.setAutoFreeze.bind(immer);
var setUseStrictShallowCopy = immer.setUseStrictShallowCopy.bind(immer);
var applyPatches = immer.applyPatches.bind(immer);
var createDraft = immer.createDraft.bind(immer);
var finishDraft = immer.finishDraft.bind(immer);
function castDraft(value) {
  return value;
}
function castImmutable(value) {
  return value;
}

//# sourceMappingURL=immer.mjs.map

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***************************************!*\
  !*** ./src/template-library/index.js ***!
  \***************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./style.scss */ "./src/template-library/style.scss");
/* harmony import */ var _TemplateLibrary__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./TemplateLibrary */ "./src/template-library/TemplateLibrary.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
 * Template Library: a header-toolbar button that opens the shared bpl-tools library modal
 * (same setup as B Slider's src/template-library/index.js). Built as its own webpack entry (build/template-library.js)
 * and enqueued by VBBPlugin::enqueueTemplateLibrary() in index.php. Backend: includes/Templates/Templates.php.
 */


// `@wordpress/element`, not `react-dom/client`, which would bundle a second React.




/** Header toolbars across editor versions; the button is re-placed whenever the header re-renders. */

const TOOLBARS = ['.editor-document-tools', '.editor-header__toolbar', '.edit-post-header-toolbar', '.editor-header__center', '.editor-header', '.edit-post-header'];

/** The shared component needs the `wp.ajax` global (wp-util, enqueued by Templates.php). */
const whenAjaxReady = run => {
  if (window.wp?.ajax) {
    run();
    return;
  }
  let waited = 0;
  const timer = setInterval(() => {
    waited += 100;
    if (window.wp?.ajax || waited >= 10000) {
      clearInterval(timer);
      run();
    }
  }, 100);
};
const mountTemplateLibrary = () => {
  // Only in a full block editor with a header (not, for example, the widgets screen).
  if (!document.querySelector('#editor, .block-editor, .edit-post-layout, .editor-editor-interface') && !window.wp?.editPost && !window.wp?.editor) {
    return;
  }
  const wrap = document.createElement('div');
  wrap.classList.add('vbbTemplateLibrary');
  whenAjaxReady(() => (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createRoot)(wrap).render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_TemplateLibrary__WEBPACK_IMPORTED_MODULE_4__["default"], {})));
  const place = () => {
    if (wrap.isConnected) return;

    // The header toolbar is a WordPress "accessible toolbar": every focusable element in it must carry
    // data-toolbar-item, otherwise WordPress logs a deprecation warning and turns off arrow-key navigation for
    // the whole toolbar. WordPress checks only when elements are added, so the button is marked before insertion.
    const button = wrap.querySelector('.bPlTemplatesButton');
    if (!button) return;
    button.setAttribute('data-toolbar-item', 'true');
    for (const selector of TOOLBARS) {
      const toolbar = document.querySelector(selector);
      if (toolbar) {
        toolbar.appendChild(wrap);
        return;
      }
    }
  };
  new MutationObserver(place).observe(document.body, {
    childList: true,
    subtree: true
  });
  new MutationObserver(place).observe(wrap, {
    childList: true,
    subtree: true
  }); // the button is rendered while `wrap` is detached
  (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.subscribe)(place);
  place();
};
_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_1___default()(mountTemplateLibrary);
})();

/******/ })()
;
//# sourceMappingURL=template-library.js.map