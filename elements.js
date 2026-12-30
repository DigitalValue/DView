import { config } from "./config.js"
import { bottomDialog } from "./dialogs.js"
import { Box, Div, FlexCol, FlexRow, Tappable } from "./layout.js"
import { SmallText, Text } from "./texts.js"


export {
    Segment, Span, RippleEffect,
    Button, Icon, Img, IconButton,
    Sidebar, Label,
    Message, Card, Spinner,
    BreadCrumb,
    Table, TableHead, TableBody, TableRow, TableCell, TableFooter, SecondaryMenu,
    TabBar,
    SVGIcon
}



// cachea la imagen al mostrarse
function Img() {
    let image = new Image()


    return {
        oninit: (vnode) => {
            image.src = vnode.attrs.src
        },
        view: (vnode) => {
            return [
                m("img", {
                    src: image.src,
                    id: vnode.attrs.id,
                    style: vnode.attrs.style,
                    onload: vnode.attrs.onload,
                    alt: vnode.attrs.alt
                })
            ]
        }
    }
}


function SecondaryMenu(){
    let activeIndex= 0;
    let activeColor = 'white'
    let borderColor = config.colors?.border
    let activeTextColor = 'black'
    let maxWidth, minWidth; // POR HACER

    let children, onclick;

    return {
        oninit:(vnode)=>{
            if(vnode.attrs.startingIndex){
                activeIndex = vnode.attrs.startingIndex
            }

            if(vnode.attrs.activeColor){ 
                activeColor = vnode.attrs.activeColor
            }

            if(vnode.attrs.borderColor){ 
                borderColor = vnode.attrs.borderColor
            }

            if(vnode.attrs.activeTextColor){
                activeTextColor = vnode.attrs.activeTextColor
            }
        },
        view:(vnode)=>{

            if(vnode.attrs.activeIndex != undefined){
                activeIndex = vnode.attrs.activeIndex
            }

            onclick = vnode.attrs.onclick
            children = vnode.children

            
            return m(FlexRow, { 
                border: `1px solid ${config.colors?.border || 'rgb(204 204 204 / 21%)'}`, 
                background: config.colors.secondaryBackground,
                gap: '0.5em',
                padding: '0.2em', 
                flexWrap:'wrap',
                borderRadius: config.borderRadius ,
                ...vnode.attrs.style
            },

            vnode.children.map((child, i)=> {
                if(vnode.attrs.resizable && window.innerWidth < 768 && activeIndex != i){
                    return;
                }

                return Item({
                    text: child.text || child.label || child,
                    onclick: (e) => {
                        activeIndex = i;
                        if(onclick){
                            onclick(child, i)
                        }
                    },
                    icon: child?.icon,
                    active: activeIndex == i,
                    minWidth: vnode.attrs.minWidth,
                    // Estilo de la opción activa: el de la app (config.elements.secondaryMenu) y encima el del menú
                    ...activeIndex == i ? {
                        activeStyle: { ...config.elements?.secondaryMenu?.activeChildStyle, ...vnode.attrs.activeChildStyle }
                    }: {},
                    style: child.style || vnode.attrs.childStyle || {}
                })
            }),

            vnode.attrs.resizable && window.innerWidth < 768
            ? m(IconButton, {
                style: {
                    background: 'white',
                    borderRadius: config.borderRadius,
                    padding: '0.5rem',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                    border:`1px solid ${config.colors.border}`
                },
                onclick:(e)=>{
                    bottomDialog(
                        BottomMenu
                    )
                },
                icon:'ellipsis',  })
            : null
          )
        }
    }


    function BottomMenu(){
        return {
            view:(vnode)=>{
                return m(FlexCol, 
                    children.map((child, i)=> {
                        return Item({
                            text: child.text || child.label || child,
                            onclick: (e) => {
                                activeIndex = i;
                                if(onclick){
                                    onclick(child, i)
                                }
                                vnode.attrs.close()
                            },
                            icon: child?.icon,
                            active: activeIndex == i,
                            minWidth: vnode.attrs.minWidth
                        })
                    })
                )
            }
        }
    }
    

    function Item({ text, active, onclick, icon, minWidth ='80px', style = {}, activeStyle = {}}) {
      return m(Tappable, {
        style: {
          padding: '0.5rem',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          textAlign: 'center',
          minWidth:  minWidth || '80px',
          display: 'flex',
          gap:'0.5em',
          alignItems: 'center',
          justifyContent: 'center',
          flex: `1 1  ${minWidth}`,
          borderRadius: config.borderRadius,
          ...active ? {
            background: activeColor,
            color: activeTextColor,
            //fontWeight: 'bold',
            border:`1px solid ${borderColor}`,
            ...activeStyle
          } : {
            color:'black'
          },

          ...style 
        },
        hover: !active ? {
          //filter:'brightness(90%)',
          color: 'black',
          background: config.colors.hoverBackground || '#ffffff'
        }: null,
        onclick: () => {
          onclick()
        }
      },
        icon ? m(SVGIcon,{ 
            size:'small', 
            style: {
                opacity: active ? 1 : 0.8,
                minWidth: "14px"
            }, 
            icon:icon, 
            color: 'black' 
        }): null,

        m(Text, text ),

      )
    }
}



function Segment() {
    let types = {
        primary: {
            backgroundColor: 'white',
            border: `1px solid ${config.colors.border ||  '#e5e7eb'}`,
            color: '#1b1c1d',
            ...config.elements?.segment?.primary,
        },
        secondary: {
            background: config.colors?.secondaryBackground || '#f0f0f0',
            border: `1px solid ${config.colors.border ||  '#e5e7eb'}`,
            color: '#4b5563',
            ...config.elements?.segment?.secondary,
        },
        tertiary: {
            backgroundColor: '#f5f5f5',
            border: '1px solid #d1d5db',
            color: '#6b7280'
        },
        inverted: {
            backgroundColor: '#374151',
            border: '1px solid #374151',
            color: 'white'
        },
        warning: {

        },
        dotted: {
            background: config.colors?.lightgrey || '#f0f0f0',
            border: '1px dotted #e5e7eb',
            color: '#4b5563',
        }
    }

    let attach = {
        'topAttached': { borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px', borderBottom: '0px' },
        'bottomAttached': { borderTopLeftRadius: '0px', borderTopRightRadius: '0px' },
        'leftAttached': { borderBottomRightRadius: '0px', borderTopRightRadius: '0px', borderRight: '0px' },
        'rightAttached': { borderTopLeftRadius: '0px', borderBottomLeftRadius: '0px' },
        'attached': { borderRadius: '0px' },
    }

    return {
        view: (vnode) => {
            let { type = 'default' } = vnode.attrs || {}


            return m(Div, {
                padding: '1rem',
                borderRadius: config.borderRadius || '1em',
                position: 'relative',
                transition: 'all .2s ease',
                ...types[type] || types.primary,
                ...(vnode.attrs?.basic && { border: 'none' }),
                ...(vnode.attrs?.attach && attach[vnode.attrs.attach]),
                ...(vnode.attrs?.raised && {
                    boxShadow: '0 2px 4px rgba(34, 36, 38, .12), 0 2px 10px rgba(34, 36, 38, .15)'
                }),
                ...(config.elements?.segment || {}),
                ...(vnode.attrs?.style || vnode.attrs)
            },
                vnode.children)
        }
    }
}


function Table() {
    let tableStyle = {
        width: "100%",
        background: "#fff",
        //margin: "1em 0", quitado
        border: "1px solid rgba(34,36,38,.15)",
        boxShadow: "none",
        borderRadius: "0.28571429rem",
        textAlign: "left",
        tableLayout: "auto",
        color: "rgba(0,0,0,.87)",
        borderCollapse: "separate",
        borderSpacing: "0",
        borderRadius: '1em'
    }

    return {
        view: (vnode) => {
            return m("table", {
                "data-keep-last-row-borders": vnode.attrs.keepLastRowBorders ? "true" : undefined,
                style: {
                    ...tableStyle,
                    ...config.elements?.table?.table || {},
                    ...vnode.attrs.style
                },
            },
                // use rows and
                vnode.attrs.header ? m(TableHead,
                    vnode.attrs.header.map((cell) => {
                        return m(TableCell, {
                            header: true,
                            colspan: cell.colspan || 1,
                            style: cell.style || {},
                            onclick: cell.onclick || null,
                        }, cell.label || cell)
                    })
                ) : null,

                vnode.attrs.body ? m(TableBody, vnode.attrs.body.map((row) =>
                    m(TableRow,
                        row.map((cell) =>
                            m(TableCell, {
                                header: cell.header || false,
                                colspan: cell.colspan || 1,
                                style: cell.style || {},
                                onclick: cell.onclick || null,
                            }, cell.content || cell.text || cell.label || cell.value || cell)
                        )
                    )
                )) : null,

                vnode.children

            )
        }
    }
}

function TableHead() {
    let style = {
        boxShadow: "none",
        padding: '1em',
        cursor: "auto",
        background: "#24303f",
        textAlign: "inherit",
        lineHeight: 2,
        color: "white",
        borderTopRadius: '1em',
        verticalAlign: "middle",
        fontWeight: 700,
        textTransform: "none",
        borderBottom: "1px solid rgba(34,36,38,.1)",
        borderLeft: "none",
        // add borderRadius top
        borderTopLeftRadius: '1em',
        borderTopRightRadius: '1em',
        position: 'sticky',
        top: 0,
        zIndex: 2
    }


    return {
        view: (vnode) => {
            return m("thead", {
                style: {
                    ...style,
                    ...config.elements?.table?.head || {},
                    ...vnode.attrs.style
                }
            }, vnode.children
            )
        }
    }
}

function TableBody() {

    return {
        view: (vnode) => {
            return m("tbody", {
                style: {
                    ...config.elements?.table?.body || {},
                    ...(vnode.attrs.style || vnode.attrs),
                }
            }, vnode.children)
        }
    }
}

function TableFooter() {
    return {
        view: (vnode) => {
            return m("tfoot", {
                style: {
                    ...config.elements?.table?.footer || {},
                    ...vnode.attrs
                }
            }, vnode.children)
        }
    }
}

function TableRow() {
    return {
        view: (vnode) => {
            return m("tr", {
                style: {
                    ...(vnode.attrs.style || vnode.attrs)
                },
                onclick: vnode.attrs.onclick ? vnode.attrs.onclick : null,
                onmouseenter: vnode.attrs.onmouseenter ? vnode.attrs.onmouseenter : null,
                onmouseleave: vnode.attrs.onmouseleave ? vnode.attrs.onmouseleave : null,
            }, vnode.children)
        }

    }
}

// crear componente tablecell y tableCellheader ??
function TableCell() {

    return {
        view: (vnode) => {
            let { header = false } = vnode.attrs

            return m(header ? "th" : "td", {
                colspan: vnode.attrs.colspan,
                onclick: vnode.attrs.onclick ? vnode.attrs.onclick : null,
                oncreate:(vnode)=>{
                    if (vnode.attrs.header) return

                    // guarrada, repasaar
                    const tr = vnode.dom.parentElement
                    const section = tr?.parentElement
                    const table = section?.parentElement
                    if (!tr || section?.tagName !== "TBODY" || !table) return

                    if (table.dataset.keepLastRowBorders === "true") return

                    // No quitar bordes si hay pie de tabla: la última fila de datos debe mantener línea inferior.
                    if (table.querySelector("tfoot")) return

                    const isLastRow = section.lastElementChild === tr
                    if (isLastRow) vnode.dom.style.borderBottom = "none"
                },
                style: {
                    textAlign: 'left',
                    padding: '1em',
                    fontFamily: config.fontFamily,
                    ...config.elements?.table?.cell || {},
                    ...header ? {
                        ...config.elements?.table?.headerCell
                    } : {},
                    ...(vnode.attrs.style || vnode.attrs)
                }
            }, vnode.children)
        }
    }
}



// Div y Tappable son intercambiables ??
// mouseover, mouseout, clickout...
function RippleEffect() {
    let rippleEffect = false
    let x, y
    let type = 'dark'
    let touchHandled = false

    let background = {
        dark: 'rgb(0,0,0,0.2)',
        light: 'rgba(255,255,255,0.3)'
    }

    let time1, time2;

    function showRippleAt(target, clientX, clientY) {
        const item = target.getBoundingClientRect()
        x = `${clientX - item.left}px`
        y = `${clientY - item.top}px`
        rippleEffect = true
        time1 = new Date().getTime()
        setTimeout(() => {
            rippleEffect = false
            m.redraw()
        }, 1000)
    }

    function RippleSpan() {

        return {
            oncreate: (vnode) => {
                setTimeout(() => {
                    vnode.dom.style.transform = "scale(100)"
                    vnode.dom.style.opacity = "0"
                }, 1)
            },
            view: ({ attrs }) => {
                return m("span.ripple", {
                    style: {
                        borderRadius: "50%",
                        tranform: "scale(0)",
                        position: "absolute",
                        transition: "1s",
                        backgroundColor: background[type],
                        width: "10px",
                        height: "10px",
                        top: attrs.y,
                        left: attrs.x
                    }
                })
            }
        }
    }

    return {
        view: (vnode) => {
            type = vnode.attrs.type || 'dark'

            return m("div", {
                id: vnode.attrs.id || null,
                style: {
                    position: "relative",
                    overflow: "hidden",
                    touchAction: "manipulation",
                    WebkitTapHighlightColor: "transparent",
                    ...vnode.attrs.style
                },
                ontouchstart: (e) => {
                    if (vnode.attrs.disabled) return

                    // Evita que el input pierda el foco antes de ejecutar la acción.
                    if (vnode.attrs.onclick) e.preventDefault()

                    const touch = e.changedTouches[0]
                    showRippleAt(e.currentTarget, touch.clientX, touch.clientY)
                },
                ontouchend: (e) => {
                    if (vnode.attrs.disabled || !vnode.attrs.onclick) return

                    e.preventDefault()
                    touchHandled = true
                    vnode.attrs.onclick(e)
                    m.redraw()
                    setTimeout(() => { touchHandled = false }, 400)
                },
                onmousedown: (e) => {
                    if (e.pointerType === 'touch') return

                    showRippleAt(e.currentTarget, e.clientX, e.clientY)
                },
                //onmouseout:(e)=> rippleEffect = false,
                onmouseup: (e) => {
                    if (touchHandled || e.pointerType === 'touch') return

                    time2 = new Date().getTime()

                    if (vnode.attrs.onclick) {
                        setTimeout(() => {
                            vnode.attrs.onclick(e)
                            m.redraw()
                        }, time2 - time1 > 500 ? 0 : 500 - (time2 - time1))
                    }
                }
            },
                vnode.children,
                //Efecto ripple
                rippleEffect
                    ? [m(RippleSpan, { x, y, key: rippleEffect })]
                    : null
            )
        }
    }
}




/*
* type: primary, secondary, danger
*/
function Button() {
    let hover = {
        filter: 'brightness(80%)',
    }

    let onmousedown = {
        filter: 'brightness(70%)',
    }

    let types = {
        primary: {
            color: 'white',
            //border: '1px solid white',
            background: '#1b1c1d',
            hover,
            onmousedown,
            ...config.elements?.button?.primary
        },
        secondary: {
            color: '#4b4b4b',
            border: '1px solid #4b4b4b',
            background: 'white',
            hover,
            onmousedown,
            ...config.elements?.button?.secondary
        },
        positive: {
            color: 'white',
            border: `1px solid ${config.colors.green || '#00c853'}`,
            background: config.colors.green || '#00c853',
            hover,
            onmousedown,
            ...config.elements?.button?.positive
        },

        negative: {
            color: '#db2828',
            border: '1px solid #db2828',
            background: 'transparent',
            hover,
            onmousedown
        },
        default: {
            background:  config.colors.lightgrey,
            border: `1px solid ${config.colors.border}`,
            hover,
            onmousedown
        },

        blue: {
            color: 'white',
            border: '1px solid #2185d0',
            background: '#2185d0',
            hover,
            onmousedown
        },
        
        grey: {
            background:  config.colors.grey,
            border: `1px solid ${config.colors.border}`,
            hover,
            onmousedown,
            ...config.elements?.button?.grey
        },
        brown: {
            color: 'white',
            border: `1px solid ${config.colors?.brown}`,
            background: config.colors?.brown,
            hover,
            onmousedown
        },

        danger: {
            color: 'red',
            border: '1px solid red',
            background: 'white',
            hover,
            onmousedown
        },

        ghost: {
            color: 'black',
            border: 'none',
            background: 'transparent',
            padding: '0.2em',
            hover,
            onmousedown
        },
        glass: {
            color: '#1a1a1a',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            background: 'rgba(255, 255, 255, 0.25)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
            hover,
            onmousedown
        }
    }
    
    

    let sizes = {
        small: {
            paddingLeft: '0.3em',
            paddingRight: '0.3em',
            fontSize: '0.875em',
            minHeight: '30px',
            minWidth: '30px'
        },
        default: {
            paddingLeft:`1.5em`,
            paddingRight:'1.5em',
            fontSize:'1em',
            minHeight:'40px',
            minWidth:'40px'
        },
        large: {
            paddingLeft:`1.5em`,
            paddingRight:'1.5em',
            fontSize:'1.2em',
            minHeight:'55px',
            minWidth:'55px'
        },
    }
    
    /*
    const sizes = {
       small: {
            fontSize: '0.875em',      // 14px
            height: '1.5rem',         // 24px
            paddingInline: '0.5rem',  // 8px
            minWidth: '3.5rem',       // 56px
            gap: '0.25rem',
            iconSize: '0.875rem',     // 14px
        },
        default: {
            fontSize: '1em',            // 16px
            height: '2.5rem',           // 40px
            paddingLeft: '1.25rem',     // 20px (mitad del alto, regla Spectrum)
            paddingRight: '1.25rem',
            minWidth: '5.625rem',       // 90px
            gap: '0.5rem',
            iconSize: '1.25rem',        // 20px
        },
        large: {
            fontSize: '1.25em',         // 20px
            height: '3rem',             // 48px
            paddingLeft: '1.5rem',      // 24px
            paddingRight: '1.5rem',
            minWidth: '6.75rem',        // 108px
            gap: '0.5rem',
            iconSize: '1.5rem',         // 24px
        },
    };*/




    return {

        view: (vnode) => {
            let { type = 'primary', onclick, disabled, fluid, icon, size, tabindex } = vnode.attrs

            // REPASAR ESTO, MUCHAS CONDICIONES
            return m(Tappable, {
                style: {
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'normal',
                    fontFamily: config.fontFamily,
                    minHeight:'40px',
                    width: fluid ? '100%': 'auto',
                    userSelect:'none',
                    //userSelect:'none',
                    filter:`brightness(100%)`,
                    borderRadius:config.borderRadius || '1em',
                    gap: "5px",
                    ...disabled && {
                        opacity: '0.5',
                        cursor: 'not-allowed',
                        boxShadow: 'none'
                    },
                    ...config.elements?.button,
                    ...types[type] || types.primary,
                    ...sizes[vnode.attrs.size || 'default'],
                    ...config.elements?.button?.sizes?.[vnode.attrs.size || 'default'],
                    ...vnode.attrs.style
                },
                role:'button',
                onclick: !disabled && onclick,
                hover: !disabled && !vnode.attrs.removeHover && {
                    ...config.elements?.button?.hover,
                    ...types[type]?.hover,
                    ...vnode.attrs.hover
                },
                onhover: vnode.attrs.onhover,
                onmousedown: !disabled && {
                    ...config.elements?.button?.onmousedown,
                    ...types[type]?.onmousedown
                },
                tabindex: tabindex,
                id: vnode.attrs.id
            },
                icon ? [
                m(Icon, { 
                    icon: icon, size: size || 'small', color: "inherit" || types[type].color || "black" }), // PASAR esto a svgicon
                    // m(Box, { width:'5px' })
                ] : null,
                vnode.children
            )
        }
    }
}


/**
 * @attrs 
 * ICONOS DE GOOGLE
 * icon :(string)=> el nombre  del icono, ex: search
 *  
 * color:(string)=> color para el icono. black[default]
 * 
 * size:(string)=> small | medium[default] | large || huge
 * 
 * opacity:(double) => 1 [default]. Va de 0 a 1
 *   
 * El nombre del icono se saca de 
 * https://fonts.google.com/icons
 *
 **/
function Icon() {
    let sizes = {
        'mini': 'font-size:14px',
        'tiny': 'font-size:16px',
        'small': 'font-size:18px;',
        'medium': '',
        'large': 'font-size:28px',
        'huge': 'font-size:32px',
        'massive': 'font-size:50px'
    }

    return {
        /*oninit:(vnode)=>{
            
        },*/
        view: (vnode) => {
            let { onclick } = vnode.attrs

            return m("span", {
                class: 'material-icons',
                onclick: vnode.attrs.onclick,
                style: `${sizes[vnode.attrs.size || 'medium']}; user-select: none;color:${vnode.attrs.color || 'black'};opacity:${vnode.attrs.opacity || 1};${onclick ? 'cursor:pointer' : ''}`,

            }, vnode.attrs.icon)
        }
    }
}


function Span() {
    return {
        view: (vnode) => {
            const attrs = vnode.attrs || {}
            return m("span", {
                class: attrs.class || attrs.className,
                title: attrs.title,
                onclick: attrs.onclick,
                id: attrs.id,
                style: attrs.style || {}
            }, vnode.children)
        }
    }
}


function Message() {

    const types = {
        'error': {
            background: '#fef2f2',
            color: '#B91C1C',
            borderColor: '#fecaca',
            icon: 'shield_error'
        },
        'warning': {
            background: '#fffbeb',
            color: '#92400e',
            borderColor: '#fde68a',
            icon: 'warning'
        },
        'success': {
            background: '#f0fdf4',
            color: '#166534',
            borderColor: '#bbf7d0',
            icon: 'check_circle'
        },
        'neutral': {
            background: 'white',
            color: '#475569',
            borderColor: '#e2e8f0',
            icon: 'info'
        },
        'info': {
            color: 'black',
            background: config.colors.lightgrey,
            borderColor: config.colors.border,
            icon: 'info'
        }
    };

    return {
        view: (vnode) => {
            const { type = 'info', isHtml } = vnode.attrs;
            const { icon, ...messageStyle } = types[type] || types.info;

            return m(Segment, {
                style: {
                    minHeight: '40px',
                    padding: '0.75rem 1rem',
                    boxSizing: 'border-box',
                    border: '1px solid',
                    borderRadius: config.borderRadius,
                    ...messageStyle,
                    ...config.elements?.message?.baseStyle,
                    ...config.elements?.message?.[type],
                    ...vnode.attrs?.style,
                },
                type: 'secondary',
            },
                m(FlexRow, { alignItems: 'center', gap: '0.75rem', minWidth: 0 },
                    m(Div, { display: 'flex', flexShrink: 0 }, m(SVGIcon, {
                        icon: icon,
                        size: 'small',
                        color: 'currentColor'
                    })),

                    vnode.attrs.header || vnode.attrs.message ?
                    m(FlexCol, { minWidth: 0, overflowWrap: 'anywhere', gap: '0.25rem' },

                        vnode.attrs.header && m(Text, {
                            color: 'inherit',
                            lineHeight: '1.5',
                            fontWeight: 600,

                        }, vnode.attrs.header),

                        vnode.attrs.message &&
                        m(Text, {
                            color: 'inherit',
                            lineHeight: '1.5',
                        }, vnode.attrs.message)

                    ) :
                    isHtml ? 
                    vnode.children 
                    : m(Text, {
                        color: 'inherit',
                        lineHeight: '1.5',
                        minWidth: 0,
                        overflowWrap: 'anywhere',
                    }, vnode.children)
                )
            );
        }
    };
}


function Label() {

    let types = {
        default: {
            backgroundColor: "#1b1c1d",
            color: "white",
            border: "1px solid #e8e8e8",
            ...config.elements?.label?.default || {}
        },
        primary: {
            backgroundColor: "#1b1c1d",
            color: "white",
            border: "1px solid #1b1c1d",
            ...config.elements?.label?.primary || {}
        },
        secondary: {
            backgroundColor: "white",
            color: "black",
            border: '1px solid #e0e0e0',
            ...config.elements?.label?.secondary || {}
        },
        tertiary: {
            backgroundColor: config.colors.lightgrey,
            color: "black",
            border: `1px solid ${config.colors.border}`,
        },
        positive: {
            background: "#dcfce7",
            color: "#166534",
            border: "1px solid #dcfce7"
        },
        negative: {
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            border: "1px solid #fee2e2"
        },
        blue: {
            backgroundColor: "#2185d0",
            color: "white",
            border: "1px solid #2185d0"
        },
        warning: {
            backgroundColor: "#f39c12",
            color: "white",
            border: "1px solid #f39c12"
        },
        info: {
            backgroundColor: "#17a2b8",
            color: "white",
            border: "1px solid #17a2b8"
        },
        light: {
            backgroundColor: "#f8f9fa",
            color: "#495057",
            border: "1px solid #f8f9fa"
        },
        dark: {
            backgroundColor: "#343a40",
            color: "white",
            border: "1px solid #343a40"
        }
    }

    // follow the fontSizes of H2, Text and SmallText
    let sizes = {
        'tiny': {
            fontSize: '.71428571rem'
        },
        'small': {
            fontSize: '.78571429rem'
        },
        'default': {
            fontSize: '0.875em'
        },
        'large': {
            fontSize: '1em'
        }
    }

    return {
        view: (vnode) => {
            let { type = 'default', size = 'default' } = vnode.attrs


            return [
                m("div", {
                    style: {
                        lineHeight: "1",
                        backgroundImage: "none",
                        padding: ".5833em .833em",
                        textTransform: "none",
                        borderRadius: config.borderRadius || "2em",
                        width:'fit-content',
                        transition: "background .1s ease",
                        cursor: vnode.attrs.onclick ? 'pointer' : 'default',
                        ...(sizes[size] || sizes['default']),
                        ...config.elements?.label || {},
                        ...types[type],
                        ...(vnode.attrs.basic && {
                            backgroundColor: 'white',
                            color: types[type].backgroundColor || 'black'
                        }),
                        ...vnode.attrs.style
                    },
                    onclick: vnode.attrs.onclick
                },
                    vnode.attrs.icon || vnode.attrs.text ?
                    m(FlexRow, { gap: '0.5em', alignItems: 'center' },
                        vnode.attrs.icon && m(SVGIcon, { icon: vnode.attrs.icon, size: 'small', color: types[type]?.color || 'white' }),
                        vnode.attrs.text && m(SmallText, vnode.attrs.text),
                    ) : null,

                    vnode.children
                )
            ]
        }
    }
}


function Card(){

    let shadow = 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px'

    return {
        view: (vnode) => {
            let { photo, title, type, description, borderColor = 'lightgrey', labels, style } = vnode.attrs

            return [
                m("div", {
                    style: {
                        //height:'100%', width:'100%', // hay que meter la card siempre en un contenedor !!
                        border: '2px solid rgb(224, 224, 224)',
                        cursor: 'pointer', background: type == 'secondary' ? '#e0e0e0' : 'white', //border:'1px solid lightgrey',
                        borderRadius: '1em', position: 'relative', padding: !photo ? '1em' : '0em',
                        ...(style || vnode.attrs)
                    },
                    onclick: vnode.attrs.onclick,
                    onmouseenter: (e) => {
                        vnode.attrs.onclick ? shadow = 'rgba(0, 0, 0, 0.35) 0px 5px 15px' : null
                    },
                    onmouseleave: (e) => {
                        shadow = 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px'
                    },
                },

                    m(FlexCol, { height: '100%', width: '100%', justifyContent: 'center', position: 'relative' },
                        labels ? [
                            m(FlexRow, { gap: '0.5em', position: 'absolute', top: '0.5em', left: '0.5em', zIndex: 1 },
                                labels.map((label) =>
                                    m(Label, {
                                        ...label,
                                        size: 'small'
                                    })
                                )
                            ),
                            !photo && m(Div, { height: '2em' })
                        ] : null,

                        photo ?
                            [
                                m("img", {
                                    "src": photo + '?w=300',
                                    "style": {
                                        "width": "100%", "height": "auto", "max-height": '150px',
                                        "border-style": "none", "background": 'white',
                                        'border-top-left-radius': '1em', 'border-top-right-radius': '1em',
                                        willChange: 'transform',
                                        ...vnode.attrs.imgStyle
                                    }
                                }),

                                borderColor &&
                                m(Div, {
                                    height: '2px',
                                    background: `${borderColor}`,
                                    width: '90%',
                                    margin: '0 auto',
                                })
                            ]
                            : null,

                        description || title ?
                            m(FlexCol, { flex: 2, padding: '1em', justifyContent: 'center' },
                                m(Text, { fontWeight: 'bold', width: '90%', marginTop: '0.5em', marginBottom: '0.5em' }, title),

                                description ? m(SmallText, {
                                    display: "-webkit-box",
                                    "-webkit-box-orient": "vertical",
                                    "-webkit-line-clamp": 4,  // esto debe de ser configurable !!
                                    "overflow": "hidden",
                                    "text-overflow": "ellipsis",
                                    'color': 'grey'
                                }, m.trust(description)) : null,

                                m(Box, { height: '0.5em' }),
                            ) : null,


                        vnode.children
                    ),

                    // 

                )
            ]
        }
    }
}


function BreadCrumb() {

    return {
        view: (vnode) => {
            let { style, onclick } = vnode.attrs


            return [
                m(FlexRow, { gap: '1em', alignItems: 'center', ...style },
                    vnode.children.map((item, i) => {
                        let active = i == vnode.children.length - 1

                        return [
                            m(Tappable, {
                                onclick: (e) => {
                                    if (!active) onclick(i)
                                }
                            }, m(Text, {
                                fontWeight: active ? 'bold' : 'normal',
                                ...style
                            }, item.label || item)),

                            !active && m(Icon, { icon: 'chevron_right' })
                        ]
                    })
                )
            ]

        }
    }
}


function Spinner() {
    // can you create different sizes, only sizes
    let sizes = {
        small: 20,
        medium: 40,
        large: 80
    }

    let sizeStyle ={
        'small': {
            "margin": "4px",
            "border": "4px solid transparent",
            "border-top": "4px solid currentColor"    
        },
        'medium': {
            "margin": "6px",
            "border": "6px solid transparent",    
            "border-top": "6px solid currentColor"
        },
        'large': {
            "margin": "10px",
            "border": "10px solid transparent",
            "border-top": "10px solid currentColor"
        }
    }

    let spinStyle = {
        "box-sizing": "border-box",
        "display": "block",
        "position": "absolute",
        "border-radius": "50%",
        "animation": "lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
        
    }


    return {
        view:(vnode)=>{
            let { color = config.elements?.spinner?.color, size = 'small'}= vnode.attrs


            return [
                // código copiado de stackoverflow, habrá que pasarlo a nuestro modelo
                // cambia la clase por id
                m(`style`, `
                @keyframes lds-ring {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }`),
                  
                m(Div,{
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    width: `${sizes[size]*2}px`,
                    height: `${sizes[size]*2}px`,
                },

                    m(Div, {
                        style: {
                            ...spinStyle,
                            ...sizeStyle[size],
                            color: color || '#1c4c5b',
                            width: `${sizes[size]}px`,
                            height: `${sizes[size]}px`,
                            "animation-delay": "-0.45s"
                        }
                    }),

                    m(Div, {
                        style: {
                            ...spinStyle,
                            ...sizeStyle[size],
                            color: color || '#1c4c5b',
                            width: `${sizes[size]}px`,
                            height: `${sizes[size]}px`,
                            "animation-delay": "-0.3s"
                        }
                    })
                )

            ]
        }
    }
}


//FUNCIÓN DE SIDEBAR PARA UTILIZAR EN OTROS SITIOS
function Sidebar() {
    let transitions = { in: '.transition.animating.in.slide.left', out: '.transition.animating.out.slide.left' }

    let transition

    return {
        oninit: () => {
            transition = transitions.in
        },

        view: (vnode) => {
            //también podrías sarle tu la posición. Right,left,top...
            return m(`.ui.right.sidebar${transition}`, // quitar css de semantic
                {

                    tabindex: '0',
                    oncreate: ({ dom }) => {
                        dom.focus()
                    },
                    onkeyup: (e) => {
                        console.log('ONKEYUP')
                        if (e.key === 'Escape' && vnode.attrs.close) {
                            vnode.attrs.close()
                        }
                    },
                    style: vnode.attrs.style,
                    class: vnode.attrs.class
                },
                vnode.children
            )
        },

        onbeforeremove: (vnode) => {
            return new Promise(function (resolve) {
                vnode.dom.classList.add('transition', 'animating', 'out', 'slide', 'left')
                setTimeout(resolve, 300)
            })
        }
    }
}


function IconButton() {
    let hovered = false;

    return {
        view: (vnode) => {
            let { icon, color, hover, onclick, filled, size, hoverColor, width, title="", style={} } = vnode.attrs

            return m(Tappable, {
                title: title,
                onclick: onclick,
                onhover: (hover) => hovered = hover,
                hover: hover,
                style: {
                    display: "flex",
                    ...style
                }
            }, m(SVGIcon, { icon: icon, size:size, height:width, width:width, filled: filled, color: hovered ? hoverColor || color : color }))
        }
    }
}





function SVGIcon() {

    const Icons = {
        add: [
            m("path", {d:"M5 12h14"}),
            m("path", {d:"M12 5v14"})
        ],
        add_circle: [
            m("circle", { cx: 12, cy: 12, r: 10 }),
            m("path", { d: "M8 12h8" }),
            m("path", { d: "M12 8v8" }),
        ],
        arm_chair: [
            m("path", {d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}),
            m("path", {d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}),
            m("path", {d:"M5 18v2"}),
            m("path", {d:"M19 18v2"})
        ],
        arrow_down: [
            m("path", { d: "M12 5v14" }),
            m("path", { d: "m19 12-7 7-7-7" })
        ],
        arrow_left: [
            m("path", { d: "m12 19-7-7 7-7" }),
            m("path", { d: "M19 12H5" })
        ],
        arrow_right: [
            m("path", { d: "M5 12h14" }),
            m("path", { d: "m12 5 7 7-7 7" })
        ],
        arrow_up: [
            m("path", { d: "m5 12 7-7 7 7" }),
            m("path", { d: "M12 19V5" })
        ],
        banknote_arrow_up: [
            m("path", {d:"M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}),
            m("path", {d:"M18 12h.01"}),
            m("path", {d:"M19 22v-6"}),
            m("path", {d:"m22 19-3-3-3 3"}),
            m("path", {d:"M6 12h.01"}),
            m("circle", {cx:"12", cy:"12", r:"2"})
        ],
        bell: [
            m("path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }),
            m("path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }),
        ],
        building: [
            m("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }),
            m("path", { d: "M18 4.933V21" }),
            m("path", { d: "m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" }),
            m("path", { d: "m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" }),
            m("path", { d: "M6 4.933V21" }),
            m("circle", { cx: 12, cy: 9, r: 2 })
        ],
        calendar: [
            m("path", { d: "M8 2v4" }),
            m("path", { d: "M16 2v4" }),
            m("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }),
            m("path", { d: "M3 10h18" })
        ],
        calendar_settings: [
            m("path", {d:"m15.228 16.852-.923-.383"}),
            m("path", {d:"m15.228 19.148-.923.383"}),
            m("path", {d:"M16 2v3"}),
            m("path", {d:"m16.47 14.305.382.923"}),
            m("path", {d:"m16.852 20.772-.383.924"}),
            m("path", {d:"m19.148 15.228.383-.923"}),
            m("path", {d:"m19.53 21.696-.382-.924"}),
            m("path", {d:"m20.773 16.852.924-.383"}),
            m("path", {d:"m20.773 19.148.924.383"}),
            m("path", {d:"M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5"}),
            m("path", {d:"M3 9h18"}),
            m("path", {d:"M8 2v3"}),
            m("circle", {cx:"18", cy:"18", r:"3"})
        ],
        credit_card: [
            m("rect", { x: "2", y: "5", width: "20", height: "14", rx: "2" }),
            m("path", { d: "M2 10h20" }),
            m("path", { d: "M6 15h4" })
        ],
        camera: [
            m("path", { d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" }),
            m("circle", { cx: 12, cy: 13, r: 3 })
        ],
        card: [
            m("rect", { x: "4", y: "3", width: "16", height: "18", rx: "2" }),
            m("path", { d: "M4 13h16" }),
            m("circle", { cx: "9", cy: "8", r: "1.8" }),
            m("path", { d: "m20 13-4.2-4.2a2 2 0 0 0-2.8 0L9 13" }),
            m("path", { d: "M8 17h8" })
        ],
        case_sensitive: [
            m("path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" }),
            m("path", { d: "M22 9v7" }),
            m("path", { d: "M3.304 13h6.392" }),
            m("circle", { cx: 18.5, cy: 12.5, r: 3.5 }),
        ],
        check_circle: [
            m("path", {d:"M21.801 10A10 10 0 1 1 17 3.335"}),
            m("path", {d:"m9 11 3 3L22 4"})
        ],
        certificate: [
            m("path", {d:"M12 10H6"}),
            m("path", {d:"m20.69 15.479 1.29 4.88a.5.5 0 01-.698.591l-1.843-.849a1 1 0 00-.879.001l-1.846.85a.5.5 0 01-.692-.593l1.29-4.88"}),
            m("path", {d:"M22 6.675V6a2 2 0 00-2-2H4a2 2 0 00-2 2v12a2 2 0 002 2h8"}),
            m("path", {d:"M6 14h4"}),
            m("circle", {cx:"19", cy:"13", r:"3"})
        ],
        check: [
            m("path", {d:"M20 6 9 17l-5-5"})
        ],
        chevron_right: [
            m("path", { d: "m9 18 6-6-6-6" })
        ],
        chevron_left: [
            m("path", { d: "m15 18-6-6 6-6" })
        ],
        chevron_down: [
            m("path", { d: "m6 9 6 6 6-6" })
        ],
        chevron_up: [
            m("path", { d: "m18 15-6-6-6 6" })
        ],
        circle_check: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "m9 12 2 2 4-4" })
        ],
        circle_close: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "m15 9-6 6" }),
            m("path", { d: "m9 9 6 6" })
        ],
        circle: [
            m("circle", { cx: 12, cy: 12, r: 10 })
        ],
        csv: [
            m("path", {d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),
            m("path", {d: "M14 2v4a2 2 0 0 0 2 2h4"}),
            m("path", {d: "M8 12h8"}),
            m("path", {d: "M8 16h8"}),
            m("path", {d: "M11 12v6"}),
            m("path", {d: "M14 12v6"})
        ],
        clock: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "M12 6v6l4 2" })
        ],
        clipboard_clock: [
            m("path", { d: "M16 14v2.2l1.6 1" }),
            m("path", { d: "M16 4h2a2 2 0 0 1 2 2v.832" }),
            m("path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" }),
            m("circle", { cx: "16", cy: "16", r: "6" }),
            m("rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" })
        ],
        columns: [
            m("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
            m("path", { d: "M9 3v18" }),
            m("path", { d: "M15 3v18" })
        ],
        dumbbell: [
            m("path", { d: "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" }),
            m("path", { d: "m2.5 21.5 1.4-1.4" }),
            m("path", { d: "m20.1 3.9 1.4-1.4" }),
            m("path", { d: "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" }),
            m("path", { d: "m9.6 14.4 4.8-4.8" })
        ],
        more_horizontal: [
            m("circle", { cx: "5", cy: "12", r: "1.4", fill: "currentColor", stroke: "none" }),
            m("circle", { cx: "12", cy: "12", r: "1.4", fill: "currentColor", stroke: "none" }),
            m("circle", { cx: "19", cy: "12", r: "1.4", fill: "currentColor", stroke: "none" })
        ],
        list_checks: [
            m("path", { d: "M11 18H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8" }),
            m("path", { d: "m15 18 2 2 4-4" }),
            m("path", { d: "M21 18v2a2 2 0 0 1-2 2H7" }),
            m("path", { d: "M7 8h8" }),
            m("path", { d: "M7 12h5" })
        ],
        clone: [
            m("rect", {width:"14", height:"14", x:"8", y:"8", rx:"2", ry:"2"}),
            m("path", {d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})
        ],
        close: [
            m("path", { d: "M18 6 6 18" }),
            m("path", { d: "m6 6 12 12" })
        ],
        coffee: [
            m("path", { d: "M10 2v2" }),
            m("path", { d: "M14 2v2" }),
            m("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }),
            m("path", { d: "M6 2v2" })
        ],
        dashboard: [
            m("rect", { width: 7, height: 9, x: 3, y: 3, rx: 1 }),
            m("rect", { width: 7, height: 5, x: 14, y: 3, rx: 1 }),
            m("rect", { width: 7, height: 9, x: 14, y: 12, rx: 1 }),
            m("rect", { width: 7, height: 5, x: 3, y: 16, rx: 1 })
        ],
        database: [
            m("ellipse", {
                cx: 12,
                cy: 5,
                rx: 9,
                ry: 3
            }),
            m("path", {
                d: "M3 5V19A9 3 0 0 0 21 19V5"
            }),
            m("path", {
                d: "M3 12A9 3 0 0 0 21 12"
            })
        ],
        download: [
            m("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
            m("path", { d: "m7 10 5 5 5-5" }),
            m("path", { d: "M12 15V3" })
        ],
        edit: [
            m("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
            m("path", { d: "M18.375 2.625a1.5 1.5 0 1 1 2.121 2.121L12 13.243l-3 0.757 0.757-3Z" })
        ],
        edit_v2: [
            m("path", { d: "M12 20h9" }),
            m("path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" })
        ],
        error: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "M12 8v5" }),
            m("path", { d: "M12 16h.01" })
        ],
        ellipsis: [
            m("circle",{cx:"12", cy:"12", r:"1"}),
            m("circle", {cx:"19", cy:"12", r:"1"}),
            m("circle", {cx:"5", cy:"12", r:"1"})
        ],
        event_seat: [
            m("path", { d: "M5 10V7a2 2 0 0 1 4 0v3" }),
            m("path", { d: "M15 10V7a2 2 0 0 1 4 0v3" }),
            m("path", { d: "M4 10h16" }),
            m("path", { d: "M6 14v4" }),
            m("path", { d: "M18 14v4" }),
            m("path", { d: "M4 18h16" }),
        ],
        file: [
            m("path", {d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}),
            m("path", {d:"M14 2v5a1 1 0 0 0 1 1h5"})
        ],
        file_user: [
            m("path", {d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}),
            m("path", {d:"M14 2v5a1 1 0 0 0 1 1h5"}),
            m("path", {d:"M16 22a4 4 0 0 0-8 0"}),
            m("circle", {cx:"12", cy:"15", r:"3"})
        ],
        folder_add: [
            m("path", {d:"M12 10v6"}),
            m("path", {d:"M9 13h6"}),
            m("path", {d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"})
        ],
        file_users: [
            m("path", {d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}),
            m("path", {d:"M14 2v5a1 1 0 0 0 1 1h5"}),
            m("path", {d:"M14.75 22a2.75 2.75 0 0 0-5.5 0"}),
            m("circle", {cx:"12", cy:"14.5", r:"1.9"}),
            m("circle", {cx:"7", cy:"16.8", r:"1"}),
            m("circle", {cx:"17", cy:"16.8", r:"1"}),
            m("path", {d:"M6 22a2 2 0 0 1 1.5-1.94"}),
            m("path", {d:"M18 22a2 2 0 0 0-1.5-1.94"})
            
            /*m("path", {d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}),
            m("path", {d:"M14 2v5a1 1 0 0 0 1 1h5"}),
            m("path", {d:"M15.5 22a3.5 3.5 0 0 0-7 0"}),
            m("circle", {cx:"12", cy:"14", r:"2"}),
            m("circle", {cx:"7.5", cy:"17", r:"1.25"}),
            m("circle", {cx:"16.5", cy:"17", r:"1.25"})*/
        ],
        google: {
            viewBox: "0 0 256 262",
            nodes: [
                m("path", { d: "M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027", fill: "#4285F4", stroke: "none" }),
                m("path", { d: "M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1", fill: "#34A853", stroke: "none" }),
                m("path", { d: "M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782", fill: "#FBBC05", stroke: "none" }),
                m("path", { d: "M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251", fill: "#EB4335", stroke: "none" })
            ]
        },
        shield_error: [
            m("path", {
                d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
            }),
            m("path", { d: "M12 8v4" }),
            m("path", { d: "M12 16h.01" })
        ],
        euro: [
            m("path", { d: "M18 7a8 8 0 1 0 0 10" }),
            m("path", { d: "M4 10h9" }),
            m("path", { d: "M4 14h8" })
        ],
        eye: [
            m("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
            m("circle", { cx: "12", cy: "12", r: "3" })
        ],
        eye_open:[
            m("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
            m("circle", { cx: "12", cy: "12", r: "3" })
        ],
        eye_closed: [
            m("path", { d: "m4 4 16 16" }),
            m("path", { d: "M10.58 10.58a2 2 0 0 0 2.83 2.83" }),
            m("path", { d: "M9.88 5.09A10.94 10.94 0 0 1 12 5c4.5 0 8.27 2.94 9.54 7a10.66 10.66 0 0 1-2.38 3.88" }),
            m("path", { d: "M6.61 6.61A10.82 10.82 0 0 0 2.46 12a10.66 10.66 0 0 0 4.13 5.37" }),
            m("path", { d: "M14.12 14.12A3 3 0 0 1 9.88 9.88" })
        ],
        flag: [
           m("path", {d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"})
        ],
        filter: [
            m("path", { d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" })
        ],
        folder_search: [
            m("path", {
                d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1"
            }),
            m("path", {
                d: "m21 21-1.9-1.9"
            }),
            m("circle", {
                cx: 17,
                cy: 17,
                r: 3
            })        
        ],
        gallery: [
            m("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
            m("circle", { cx: "9", cy: "9", r: "1.5" }),
            m("path", { d: "m21 15-4-4a2 2 0 0 0-2.8 0L7 18" })
        ],
        group: [
            m("circle", { cx: "12", cy: "8", r: "3" }),
            m("path", { d: "M6 20c0-3.313 2.686-6 6-6s6 2.687 6 6" }),
            m("circle", { cx: "5", cy: "9", r: "2" }),
            m("path", { d: "M1.5 20c0-2.2 1.8-4 4-4" }),
            m("circle", { cx: "19", cy: "9", r: "2" }),
            m("path", { d: "M22.5 20c0-2.2-1.8-4-4-4" })
        ],
        grip: [
            m("circle", { cx: 12, cy: 5, r: 1 }),
            m("circle", { cx: 19, cy: 5, r: 1 }),
            m("circle", { cx: 5, cy: 5, r: 1 }),
            m("circle", { cx: 12, cy: 12, r: 1 }),
            m("circle", { cx: 19, cy: 12, r: 1 }),
            m("circle", { cx: 5, cy: 12, r: 1 }),
            m("circle", { cx: 12, cy: 19, r: 1 }),
            m("circle", { cx: 19, cy: 19, r: 1 }),
            m("circle", { cx: 5, cy: 19, r: 1 }),
        ],
        help: [
            //m("circle", {cx:"12", cy:"12", r:"10"}),
            m("path", {d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}),
            m("path", {d:"M12 17h.01"})
        ],
        house: [
            m("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }),
            m("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
        ],
        houses: [
            m("path", {d:"m12.681 4.24.834-.715a1.45 1.45 0 011.88 0l5.09 4.364A1.45 1.45 0 0121 9v6.546a1.45 1.45 0 01-1 1.381"}),
            m("path", {d:"M15.485 11.889A1.45 1.45 0 0116 13v6.546A1.454 1.454 0 0114.546 21H4.364a1.454 1.454 0 01-1.454-1.454V13a1.45 1.45 0 01.515-1.111l5.09-4.364a1.45 1.45 0 011.88 0z"}),
            m("path", {d:"M7.41 20.546v-4a1 1 0 011-1h2a1 1 0 011 1v4"})
        ],
        id_card: [
            m("path", {d:"M16 10h2"}),
            m("path", {d:"M16 14h2"}),
            m("path", {d:"M6.17 15a3 3 0 0 1 5.66 0"}),
            m("circle", {cx:"9", cy:"11", r:"2"}),
            m("rect", {x:"2", y:"5", width:"20", height:"14", rx:"2"})
        ],
        info: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "M12 16v-4" }),
            m("path", { d: "M12 8h.01" })
        ],
        kiosk: [
            m("rect", { x: "5", y: "2", width: "14", height: "20", rx: "2" }),
            m("rect", { x: "8", y: "5", width: "8", height: "5", rx: "1" }),
            m("path", { d: "M8 14h8" }),
            m("path", { d: "M8 17h8" }),
            m("path", { d: "M9 22v-2" }),
            m("path", { d: "M15 22v-2" }),
            m("path", { d: "M3 18h2" }),
            m("path", { d: "M19 18h2" })
        ],
        keyboard: [
           m("path", {d:"M12 12h.01"}),
           m("path", {d:"M14 8h.01"}),
           m("path", {d:"M16 12h.01"}),
           m("path", {d:"M18 8h.01"}),
           m("path", {d:"M6 8h.01"}),
           m("path", {d:"M7 16h10"}),
           m("path", {d:"M8 12h.01"}),
           m("rect", {width:"20", height:"16", x:"2", y:"4", rx:"2"})
        ],
        log_out: [
            m("path", { d: "m16 17 5-5-5-5" }),
            m("path", { d: "M21 12H9" }),
            m("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" })
        ],
        list: [
            m("path", { d: "M8 6h13" }),
            m("path", { d: "M8 12h13" }),
            m("path", { d: "M8 18h13" }),
            m("circle", { cx: "3", cy: "6", r: "1" }),
            m("circle", { cx: "3", cy: "12", r: "1" }),
            m("circle", { cx: "3", cy: "18", r: "1" })
        ],
        list_start: [
            m("path", {d:"M3 5h6"}),
            m("path", {d:"M3 12h13"}),
            m("path", {d:"M3 19h13"}),
            m("path", {d:"m16 8-3-3 3-3"}),
            m("path", {d:"M21 19V7a2 2 0 0 0-2-2h-6"})
        ],
        list_filter: [
            m("path", { d: "M2 5h20" }),
            m("path", { d: "M6 12h12" }),
            m("path", { d: "M9 19h6" })
        ],
        mail: [
            m("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
            m("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
        ],
        minus: [
            m("path", {d:"M5 12h14"})
        ],
        map: [
            m("path", { d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}),
            m("path", { d:"M15 5.764v15"}),
            m("path", { d:"M9 3.236v15"})
        ],
        map_pin: [
            m("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }),
            m("circle", { cx: "12", cy: "10", r: "3" })
        ],
        menu: [
            m("path", {d:"M4 5h16"}),
            m("path",{d:"M4 12h16"}),
            m("path", {d:"M4 19h16"})
        ],
        lock: [
            m("rect", { width:"18", height:"11", x:"3", y:"11", rx:"2", ry:"2"}),
            m("path",{ d:"M7 11V7a5 5 0 0 1 10 0v4" })
        ],

        messages: [
            m("path", {
                d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
            }),
            m("path", {
                d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"
            })
        ],
        megaphone: [
            m("path", { d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" }),
            m("path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" }),
            m("path", { d: "M8 6v8" }),
        ],
        mouse_pointer: [
            m("path", { d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" })
        ],
        notebook: [
            m("path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" }),
            m("path", { d: "M2 6h4" }),
            m("path", { d: "M2 10h4" }),
            m("path", { d: "M2 14h4" }),
            m("path", { d: "M2 18h4" }),
            m("path", { d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" })
        ],
        numbers: [
            m("path", { d: "m10 4 2.6-1.95a.25.25 0 0 1 .4.2V10" }),
            m("path", { d: "M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4 2 2 0 0 1 0 4 4 4 0 0 1-2-.535" }),
            m("path", { d: "M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" })
        ],
        sticky_note: [
           m("path", {d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}),
           m("path", {d:"M15 3v5a1 1 0 0 0 1 1h5"})
        ],
        party: [
            m("path", {d:"M5.8 11.3 2 22l10.7-3.79"}),
            m("path", {d:"M4 3h.01"}),
            m("path", {d:"M22 8h.01"}),
            m("path", {d:"M15 2h.01"}),
            m("path", {d:"M22 20h.01"}),
            m("path", {d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"}),
            m("path", {d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"}),
            m("path", {d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"}),
            m("path", {d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"})
        ],

        paste: [
            m("path", {d:"M11 14h10"}),
            m("path", {d:"M16 4h2a2 2 0 0 1 2 2v1.344"}),
            m("path", {d:"m17 18 4-4-4-4"}),
            m("path", {d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}),
            m("rect", {x:"8", y:"2", width:"8", height:"4", rx:"1"})
        ],

        phone: [
            m("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })
        ],
        print: [
            m("polyline", { points: "6 9 6 2 18 2 18 9" }),
            m("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
            m("rect", { x: "6", y: "14", width: "12", height: "8", rx: "1" }),
            m("circle", { cx: "18", cy: "12", r: "1" })
        ],
        qr: [
            m("rect", { x: "3", y: "3", width: "6", height: "6", rx: "1" }),
            m("rect", { x: "15", y: "3", width: "6", height: "6", rx: "1" }),
            m("rect", { x: "3", y: "15", width: "6", height: "6", rx: "1" }),
            m("path", { d: "M11 11h2" }),
            m("path", { d: "M15 11h2" }),
            m("path", { d: "M11 15h2" }),
            m("path", { d: "M13 13h2" }),
            m("path", { d: "M17 15h2" }),
            m("path", { d: "M15 17h2" }),
            m("path", { d: "M19 19h2" })
        ],

        reservations: [
            m("rect", { x: "4", y: "3", width: "16", height: "18", rx: "2" }),
            m("path", { d: "M8 7h8" }),
            m("path", { d: "M8 11h8" }),
            m("path", { d: "M8 15h5" }),
            m("circle", { cx: "17", cy: "15", r: "1" })
        ],
        receipt_euro: [
            m("path", {d:"M15.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"}),
            m("path", {d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}),
            m("path", {d:"M8 12h5"})
        ],
        reset: [
            m("path", {d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}),
            m("path", {d:"M3 3v5h5"})
        ],
        rotate: [
            m("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
            m("path", { d: "M21 3v5h-5" })
        ],
        router: [
            m("rect",{width:"20", height:"8", x:"2", y:"14", rx:"2"}),
            m("path", {d:"M6.01 18H6"}),
            m("path", {d:"M10.01 18H10"}),
            m("path", {d:"M15 10v4"}),
            m("path", {d:"M17.84 7.17a4 4 0 0 0-5.66 0"}),
            m("path", {d:"M20.66 4.34a8 8 0 0 0-11.31 0"})
        ],
        square: [ 
            m("rect", { width: 18, height: 18, x: 3, y: 3, rx: 2 })
        ],
        sticky_note: [
           m("path", {d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}),
           m("path", {d:"M15 3v5a1 1 0 0 0 1 1h5"})
        ],
        search: [
            m("path", { d: "m21 21-4.34-4.34" }),
            m("circle", { cx: "11", cy: "11", r: "8" })
        ],
        zoom_in: [
            m("circle", { cx: "11", cy: "11", r: "8" }),
            m("line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }),
            m("line", { x1: "11", x2: "11", y1: "8", y2: "14" }),
            m("line", { x1: "8", x2: "14", y1: "11", y2: "11" })
        ],
        zoom_out: [
            m("circle", { cx: "11", cy: "11", r: "8" }),
            m("line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }),
            m("line", { x1: "8", x2: "14", y1: "11", y2: "11" })
        ],
        save: [
            m("path", { d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" }),
            m("path", { d: "M17 21v-8H7v8" }),
            m("path", { d: "M7 3v5h8" })
        ],
        send: [
            m("path", { d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }),
            m("path", { d: "M6 12h16" })
        ],
        settings: [
            m("circle", { cx: "12", cy: "12", r: "3" }),
            m("path", { d: "M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.55V21a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-1.04-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1.04H3a2 2 0 0 1 0-4h.05A1.7 1.7 0 0 0 4.6 8.92a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9A1.7 1.7 0 0 0 10.04 3H10a2 2 0 0 1 4 0h-.04A1.7 1.7 0 0 0 15 4.56h.04a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9A1.7 1.7 0 0 0 20.95 10H21a2 2 0 0 1 0 4h-.05A1.7 1.7 0 0 0 19.4 15z" })
        ],
        stats: [
            m("path", { d: "M3 3v18h18" }),
            m("rect", { x: "7", y: "13", width: "3", height: "5", rx: "1" }),
            m("rect", { x: "12", y: "10", width: "3", height: "8", rx: "1" }),
            m("rect", { x: "17", y: "7", width: "3", height: "11", rx: "1" })
        ],
        sun: [
            m("circle", { cx: "12", cy: "12", r: "4" }),
            m("path", { d: "M12 2v2" }),
            m("path", { d: "M12 20v2" }),
            m("path", { d: "m4.93 4.93 1.41 1.41" }),
            m("path", { d: "m17.66 17.66 1.41 1.41" }),
            m("path", { d: "M2 12h2" }),
            m("path", { d: "M20 12h2" }),
            m("path", { d: "m6.34 17.66-1.41 1.41" }),
            m("path", { d: "m19.07 4.93-1.41 1.41" })
        ],
        sign_in: [
            m("path", { d: "m8 17-5-5 5-5" }),
            m("path", { d: "M3 12h12" }),
            m("path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" })
        ],
        square_menu: [
            m("rect", {
                width: 18,
                height: 18,
                x: 3,
                y: 3,
                rx: 2
            }),
            m("path", { d: "M7 8h10" }),
            m("path", { d: "M7 12h10" }),
            m("path", { d: "M7 16h10" })
        ],

        smartphone: [
            m('rect', { width: 14, height: 20, x: 5, y: 2, rx: 2, ry: 2 }),
            m('path', { d: 'M12 18h.01' })
        ],

        square_pen: [
            m("path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}),
            m("path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"})
        ],

        svg: [
            m("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
            m("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
            m("path", { d: "M8 13h2" }),
            m("path", { d: "M14 13h2" }),
            m("path", { d: "M8 17h2" }),
            m("path", { d: "M14 17h2" })
        ],

        tv: [
            m("rect", { x: "2", y: "5", width: "20", height: "14", rx: "2" }),
            m("path", { d: "M8 21h8" }),
            m("path", { d: "M12 19v2" }),
            m("path", { d: "m9 2 3 3 3-3" })
        ],
        ticket: [
            m("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }),
            m("path", { d: "M13 5v2" }),
            m("path", { d: "M13 17v2" }),
            m("path", { d: "M13 11v2" })
        ],
        ticket_percent: [
            m("path", { d: "M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }),
            m("path", { d: "M9 9h.01" }),
            m("path", { d: "m15 9-6 6" }),
            m("path", { d: "M15 15h.01" })
        ],
        theater: [
          m("path", {d:"M2 10s3-3 3-8"}),
          m("path", {d:"M22 10s-3-3-3-8"}),
          m("path", {d:"M10 2c0 4.4-3.6 8-8 8"}),
          m("path", {d:"M14 2c0 4.4 3.6 8 8 8"}),
          m("path", {d:"M2 10s2 2 2 5"}),
          m("path", {d:"M22 10s-2 2-2 5"}),
          m("path", {d:"M8 15h8"}),
          m("path", {d:"M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"}),
          m("path", {d:"M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"})
        ],
        trash: [
            m("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
            m("path", { d: "M3 6h18" }),
            m("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
        ],
        torus: [
            m("ellipse", { cx: "12", cy: "11", rx: "3", ry: "2" }),
            m("ellipse", { cx: "12", cy: "12.5", rx: "10", ry: "8.5" })
        ],
        lock: [
            m("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
            m("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
        ],
        undo: [
            m("path", { d: "M9 14 4 9l5-5" }),
            m("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 0 11H11" })
        ],
        user: [
            m("circle", { cx: "12", cy: "8", r: "4" }),
            m("path", { d: "M4 21c0-4.418 3.582-8 8-8s8 3.582 8 8" })
        ],
        user_group: [
            m("path", { d: "M17 21v-1a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v1" }),
            m("path", { d: "M19 10h1a2 2 0 0 1 2 2v1" }),
            m("path", { d: "M5 10H4a2 2 0 0 0-2 2v1" }),
            m("circle", { cx: "12", cy: "11", r: "3" }),
            m("circle", { cx: "18", cy: "4", r: "2" }),
            m("circle", { cx: "6", cy: "4", r: "2" })
        ],
        web: [
            m("circle", { cx: "12", cy: "12", r: "10" }),
            m("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
            m("path", { d: "M2 12h20" })
        ],
        wifi: [
            m("path", {d:"M12 20h.01"}),
            m("path", {d:"M2 8.82a15 15 0 0 1 20 0"}),
            m("path", {d:"M5 12.859a10 10 0 0 1 14 0"}),
            m("path", {d:"M8.5 16.429a5 5 0 0 1 7 0"})
        ],
        warning: [
            m("path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}),
            m("path", {d:"M12 9v4"}),
            m("path", {d:"M12 17h.01"})
        ],
        whatsapp: [
            m("path", { d: "M12 3a8.5 8.5 0 0 0-7.2 13l-1 4 4-1a8.5 8.5 0 1 0 4.2-16Z" }),
            m("path", { d: "M9.5 10.2c.2-.5.6-.7 1-.5l1.1.6c.3.2.4.5.3.8l-.3.7c-.1.2 0 .4.1.5.4.7 1 1.3 1.7 1.7.1.1.3.2.5.1l.7-.3c.3-.1.6 0 .8.3l.6 1.1c.2.4 0 .8-.5 1-1 .4-2.3.2-3.6-.6-1.3-.8-2.4-1.9-3.2-3.2-.8-1.3-1-2.6-.6-3.6Z" })
        ],
        X: [
            m("path", { d: "M18 6 6 18" }),
            m("path", { d: "m6 6 12 12" })
        ],
        zoom_in: [
            m("circle", { cx: 11, cy: 11, r: 8 }),
            m("line", { x1: 21, x2: 16.65, y1: 21, y2: 16.65 }),
            m("line", { x1: 11, x2: 11, y1: 8, y2: 14 }),
            m("line", { x1: 8, x2: 14, y1: 11, y2: 11 })
        ],
        zoom_out: [
            m("circle", { cx: 11, cy: 11, r: 8 }),
            m("line", { x1: 21, x2: 16.65, y1: 21, y2: 16.65 }),
            m("line", { x1: 8, x2: 14, y1: 11, y2: 11 })
        ]
    }

    let sizes = {
        'small': {
            height:14,
            width:14,
        },
        'large': {
            height:24,
            width:24,
            ...config.elements?.icon?.large
        }
    }


    return {
        view: ({ attrs }) => {
            const iconName = attrs.icon || "search"
            const iconData = Icons[iconName] || Icons.search
            const iconNodes = Array.isArray(iconData) ? iconData : iconData.nodes
            const iconViewBox = Array.isArray(iconData) ? "0 0 24 24" : (iconData.viewBox || "0 0 24 24")

            return m("svg", {
                width: sizes[attrs.size]?.width || attrs.width || 18,
                height:sizes[attrs.size]?.height || attrs.height || attrs.width || 18,
                viewBox: iconViewBox,
                xmlns: "http://www.w3.org/2000/svg",
                fill: attrs.filled ? attrs.filledColor || attrs.color : 'none',
                stroke: attrs.color || 'black',
                "stroke-width": attrs.strokeWidth || 2,
                "stroke-linecap": attrs.strokeLinecap || "round",
                "stroke-linejoin": attrs.strokeLinejoin || "round",
                style: attrs.style,
                onclick: attrs.onclick
            }, iconNodes)
        }
    }
}


/*
* Barra de pestañas con indicador animado.
* attrs: tabs [{ id, label, disabled }], active (id de la pestaña activa), onchange(id), style (de la barra), duration (ms)
* Se personaliza con setConfig: elements.tabs = { bar, tab, active, indicator }
*/
function TabBar() {
    let indicator = null
    let placed = false
    let onresize = null

    // Coloca el indicador bajo la pestaña activa. Sin animación en la primera colocación y al redimensionar.
    function placeIndicator(dom, duration, animate) {
        const tab = dom.querySelector('[aria-selected="true"]')

        if (!indicator) return

        if (!tab) {
            indicator.style.opacity = '0'
            return
        }

        indicator.style.transition = animate
            ? `left ${duration}ms ease, width ${duration}ms ease, top ${duration}ms ease`
            : 'none'
        indicator.style.opacity = '1'
        indicator.style.left = tab.offsetLeft + 'px'
        indicator.style.width = tab.offsetWidth + 'px'
        indicator.style.top = (tab.offsetTop + tab.offsetHeight - indicator.offsetHeight) + 'px'
    }

    return {
        oncreate: (vnode) => {
            const duration = vnode.attrs.duration || 250

            placeIndicator(vnode.dom, duration, false)
            placed = true

            // las fuentes pueden cambiar el ancho de las pestañas después del primer pintado
            requestAnimationFrame(() => vnode.dom && placeIndicator(vnode.dom, duration, false))

            onresize = () => placeIndicator(vnode.dom, vnode.attrs.duration || 250, false)
            window.addEventListener('resize', onresize)
        },
        onupdate: (vnode) => placeIndicator(vnode.dom, vnode.attrs.duration || 250, placed),
        onremove: () => window.removeEventListener('resize', onresize),
        view: (vnode) => {
            const { tabs = [], active, onchange, style = {} } = vnode.attrs

            return m("div", {
                role: "tablist",
                style: {
                    display: "flex",
                    flexWrap: "wrap",
                    position: "relative",
                    ...config.elements?.tabs?.bar,
                    ...style,
                },
            }, [
                tabs.map((tab) => {
                    const isActive = tab.id === active

                    return m("div", {
                        key: tab.id,
                        role: "tab",
                        tabindex: tab.disabled ? -1 : 0,
                        "aria-selected": isActive ? "true" : "false",
                        "aria-disabled": tab.disabled ? "true" : undefined,
                        onclick: () => { if (!tab.disabled && onchange) onchange(tab.id) },
                        onkeydown: (e) => {
                            if ((e.key === "Enter" || e.key === " ") && !tab.disabled && onchange) {
                                e.preventDefault()
                                onchange(tab.id)
                            }
                        },
                        style: {
                            padding: "0.75em 1.25em",
                            cursor: tab.disabled ? "not-allowed" : "pointer",
                            opacity: tab.disabled ? 0.5 : 1,
                            whiteSpace: "nowrap",
                            userSelect: "none",
                            fontFamily: config.fontFamily,
                            color: config.colors.inverted,
                            transition: "color 0.2s ease",
                            ...config.elements?.tabs?.tab,
                            ...(isActive ? {
                                color: config.colors.blue,
                                fontWeight: 600,
                                ...config.elements?.tabs?.active,
                            } : {}),
                        },
                    }, tab.label)
                }),

                m("div", {
                    "aria-hidden": "true",
                    oncreate: (v) => { indicator = v.dom },
                    style: {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        height: "2px",
                        width: 0,
                        opacity: 0,
                        pointerEvents: "none",
                        background: config.colors.blue,
                        ...config.elements?.tabs?.indicator,
                    },
                }),
            ])
        },
    }
}
