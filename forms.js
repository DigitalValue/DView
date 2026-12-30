import { FlexCol, FlexRow, Box, Div, Tappable } from "./layout.js"
import { Text, SmallText } from "./texts.js"
import { Icon, Button, SVGIcon, IconButton } from './elements.js'
import { config } from "./config.js"
import { localize, translateSALT } from "./util.js"


export {
  FormLabel, Input, TranslationInput, Dropdown, CheckboxLabel, SwitchLabel,
  IntegerInput, Switch, InfoTooltip, Checkbox, RadioButtons, SwitchRow,
  HtmlIntegerInput, HtmlDropdown, DateSelector, DateInput
}




// repensar si añadir localize a estas funciones !!
function FormLabel() {
  let labelStyle = {
    fontWeight: 'normal',
    display: 'block',
    color: 'black',
    fontSize: '1em',
    fontFamily: config.fontFamily,
    marginBottom: '0.2em',
    whiteSpace: 'normal',
  }

  return {
    view: (vnode) => {
      let { required, description, info, style, disabled } = vnode.attrs

      return m(FlexCol, [

        m(FlexRow,
          // label debería ser Text ??
          m("label", {
            id: vnode.attrs.id,
            for: vnode.attrs.for,
            style: {
              userSelect:'none',
              fontFamily: config.fontFamily,
              ...(config.form?.formLabel || labelStyle),
              ...(disabled ? {opacity:0.6}: {}),
              ...style
            }
          },
            typeof vnode.children?.[0] == 'object' ? null : vnode.children
          ),

          required
            ? m("span", { style: "color:red; margin-left:0.5em; line-height: 1.21429em;" }, '*')
            : null,

          info
            ? m(InfoTooltip, { text: info })
            : null
        ),

        description
          ? m(SmallText, { paddingBottom: "5px", color: "gray" }, description)
          : null

      ])
    }
  }
}


function Checkbox(){

    let checkboxStyle = {
        
        cursor:'pointer',
        borderRadius: config.borderRadius
        //marginBottom: "5px"
    }

    let sizes = {
        'small': {
            width:'14px',
            height:'14px',
        },
        'normal': {
            width:'17px', 
            minWidth:'17px', 
            height:'17px',
            minHeight:'17px',
        },
        // para tocar con el dedo (quioscos)
        'large': {
            width:'40px',
            minWidth:'40px',
            height:'40px',
            minHeight:'40px',
        }
    }

    return {
        view:(vnode)=>{
            let { data, name, info, description, required, onchange,label, disabled=false, checked, vertical=false, size = 'normal'} = vnode.attrs

            return [
                m(FlexRow, { flexDirection: vertical ? "column-reverse" : "row", gap:'0.5em', alignItems: size == 'large' ? 'center' : 'start' },
                    
                    m("input",{
                        type:'checkbox',
                        id: vnode.attrs.id,
                        disabled,
                        checked: data && name ? data[name] : checked,
                        style: {
                            ...checkboxStyle,
                            ...sizes[size],
                            accentColor: config.colors.active
                        },
                        onchange:(e)=>{
                            if(data && name){
                                data[name] = e.target.checked
                            }

                            onchange ? onchange(e): ''
                        }
                    }),

                   
                    m(size == 'small' ? SmallText: FormLabel, 
                        { for: vnode.attrs.id, info: info, description, required: required, style: {padding:0, margin:0, ...vnode.attrs.labelStyle},  disabled: disabled }, 
                    label),
                    
                )
            ]
        }
    }
}


// QUE ES ESTO ??
function CheckboxLabel(){

    return {
      view:(vnode)=>{
        let { data, name, label, checked, onclick, info, style={}, icon, infoPosition, iconColor, description, small } = vnode.attrs
        
        let isChecked = checked || data && name && data[name] === true

        return m(Tappable, {
          style: {
            ...config.form.baseStyle,
            gap: '0.5em',
            borderRadius: config.borderRadius,
            padding: '0.5em',
            background:'white',
            alignItems: 'center',
            display: 'flex',
            whiteSpace:'wrap',
            ...style,
            ...isChecked ? {
                background: vnode.attrs.selectedColor || config.colors.formActiveBackground
            } : {},
          },
          onclick: () => {
            
            if(onclick){ // mirar de añadir data name ??
                onclick()
            }
            
            if(!data && !name) return;
            
            if(!data[name]){
              data[name] = true
            } else {
              data[name] = false
            }

            m.redraw()
          }
        },  

            m(Div, {
                style: {
                    width: '16px',
                    height: '16px',
                    minWidth: '16px',
                    minHeight: '16px',
                    border: `1px solid ${isChecked ? config.colors.active : config.colors.border}`,
                    borderRadius: '50%',
                    background: isChecked ? config.colors.active : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding:'1px'
                }
            }, 
                isChecked
                ? m(SVGIcon,{
                    icon:'check',
                    color: 'white',
                    width: 12
                })
                : null
            ),

            m(FlexCol, {maxWidth:'85%', width:'85%', gap:'0.2em', marginLeft:'0.5em'},
                m(small ? SmallText : Text,{ 
                    ...(config.form?.formLabel || {}),
                    fontSize: small ? '0.875em' : '',
                    maxWidth:'70%', 
                    userSelect:'none', 
                    padding:'0em',
                    marginBottom:'0px'
                }, localize(label)),

                description ? 
                m(SmallText, {color:config.colors.secondaryText}, localize(description)): null
            ),
            
            info 
            ? m(InfoTooltip, {text:info, position: infoPosition, style: {  fontStyle:'normal', fontSize:'10px' }}) 
            : null,

            icon 
            ? [
                m("div", {flex:1}),
                m(SVGIcon, {icon: icon, color: iconColor}) 
            ]
            : null
        )
      }
    }
}


function SwitchLabel(){

  return {
    view:(vnode)=>{
      let { data, name, label, checked, onclick, info, style={}, onchange, icon, iconColor, description } = vnode.attrs
      
      let isChecked = checked || data && name && data[name] === true

      return m(Tappable, {
        style: {
          border: `1px solid ${config.colors.border}`,
          gap: '1em',
          borderRadius: config.borderRadius,
          padding: '0.5em',
          alignItems: 'center',
          display: 'flex',
          whiteSpace:'wrap',
          background:'white',
          
          ...style,
          ...isChecked ? {
            background: vnode.attrs.selectedColor || config.colors.formActiveBackground 
          } : {},
        },
        onclick: () => {
          
          if(onclick){ // mirar de añadir data name ??
            onclick()
          }

          
          
          if(!data && !name) return;
          
          if(!data[name]){
            data[name] = true
          } else {
            data[name] = false
          }

          if(onchange){ // mirar de añadir data name ??
            onchange()
          }

          m.redraw()
        }
      },  

        icon 
        ? m(SVGIcon, {icon: icon, size: 'large'})
        : null,
        

        m(FlexCol, {gap: '0.2em', flex:1},

          m(Text,{
            ...(config.form?.formLabel || {}),
            maxWidth:'70%', 
            userSelect:'none', 
            padding:'0em',
            marginBottom:'0px'
          }, localize(label)),

          description ?
          m(SmallText, {color:config.colors.secondaryText}, localize(description)) 
          : null,
        ),
        


        m(Switch, {isActive: isChecked, disabled: true, height: 24})


      )
    }
  }
}


function SwitchRow() {

  return {
    view: ({ attrs }) => {
      // Carril: el de la app (config.elements.switch) o el de siempre
      let { isActive, activeColor = config.colors.active, activeBg = config.elements?.switch?.activeBg || '#c4d5f1', inactiveBg = config.elements?.switch?.inactiveBg || '#eee', onchange, data, name, label, description } = attrs

      return m(FlexRow, { gap: '0.5em', justifyContent: 'space-between'  }, // tal vez se pueda quitar el margin

        m(FlexCol,
          label && m(Text, { style: config.form.formLabel }, label),

          description ? m(SmallText, localize(description)) : null
        ),

        m('div', {
          style: {
            background: isActive || data && name && data[name] ? activeBg : inactiveBg,
            width: '60px',
            height: '30px',
            padding: '5px',
            borderRadius: '50px',
            cursor: 'pointer',

          },
          onclick: () => {

            if (data && name) {
              if (data[name] == undefined) data[name] = false
              data[name] = !data[name]
              isActive = data[name]
            }


            if (onchange && typeof onchange == "function") onchange()
          }
        }, [
          m('input', {
            style: { display: 'none' },
            type: 'checkbox',
            checked: isActive || data && name && data[name] ? true : false,
          }),
          m('label', {
            style: {
              width: '20px',
              height: '20px',
              background: isActive || data && name && data[name] ? activeColor : '#ccc',
              display: 'flex',
              cursor: 'pointer',
              borderRadius: '50px',
              transition: 'all 0.25s ease 0s',
              marginLeft: isActive || data && name && data[name] ? '30px' : '0px',
            }
          })
        ]),

      )
    }
  }
}

function Input() {

  let focused = false;

  return {
    view: (vnode) => {
      let { data, name, oninput, type, isFocused, label, rightIcon, rightIconColor, divStyle, required, flexStyle, style, rows, icon, readonly, pattern, title, onchange, disabled, placeholder, value, info, description, onkeyup, inputmode, enterkeyhint } = vnode.attrs

      if(isFocused){
        focused = isFocused
      }

      return [
        // TO DO: editar el estilo de focus
        m(FlexCol, {
          ...flexStyle || {},
          width: config.form.expandInputs == false ? 'auto' : "100%"
        }, // pensar otra manera sin necesidad de meter width: 100%
            label
            ? [
                m(FormLabel, { required: required, description, info: info }, label),
            ] : null,

          // PODRÍA SER EL INPUT EL RELATIVE Y NO ESTO??
          m(Div, { position: 'relative', width: '100%', display: 'flex' },
            m(type == 'textarea' ? "textarea" : "input", {
              readonly: readonly || false, // es lo mismo que disabbled==
              rows: rows,
              style: {
                transition: ' box-shadow 0.1s ease-in-out, outline 0.1s ease-in-out',
                width: '100%',
                fontFamily: config.fontFamily,
                ...(config.form?.baseStyle),
                ...icon ? { paddingLeft: '32px' } : {},
                //...(config.fonts?.default || config.defaultFont || {}),
                ...(config.form?.baseStyle),
                ...(config.form?.input || {}),
                ...(type == 'color' ? {padding:'0.1em'} : {}),
                ...(style || {}),
              },
              oninput: (e) => {
                // name puede ser 0 (índice de array); no usar `data && name`
                data && name != null && name !== '' ? data[name] = e.target.value : ''
                oninput ? oninput(e) : ''
              },

              onfocus: (e) => {
                Object.keys(config.form?.focusStyle || {}).forEach((key) => {
                  e.target.style[key] = config.form.focusStyle[key]
                })

                focused = true;

                if (vnode.attrs.onfocus) {
                  vnode.attrs.onfocus(e)
                }
              },
              onblur: (e) => {
                focused = false;
                Object.keys(config.form?.focusStyle || {}).forEach((key) => {
                  e.target.style[key] = (style && style[key]) ?? config.form.baseStyle[key] ?? ''
                })

                if (vnode.attrs.onblur) {
                  vnode.attrs.onblur(e)
                }
              },
              ...(value ? { value: value } : {}),
              ...(data && data[name] ? { value: data[name] } : {}),
              ...type && type != 'textarea' ? { type: type } : {},
              ...vnode.attrs.min && vnode.attrs.max ? { min: vnode.attrs.min, max: vnode.attrs.max } : {},
              ...vnode.attrs.minlength ? { minlength: vnode.attrs.minlength } : {},
              ...vnode.attrs.maxlength ? { maxlength: vnode.attrs.maxlength}: {},
              ...pattern ? { pattern: pattern } : {},
              ...(vnode.attrs.id ? { id: vnode.attrs.id } : {}),
              ...title ? { title: title } : {},
              ...placeholder ? { placeholder: placeholder } : {},
              disabled: disabled || false,

              ...onkeyup ? { onkeyup: onkeyup } : {},
              ...inputmode ? { inputmode: inputmode } : {},
              ...enterkeyhint ? { enterkeyhint: enterkeyhint } : {},
              ...vnode.attrs.autocomplete ? { autocomplete: vnode.attrs.autocomplete } : {},

              onchange: (e) => {
                if (onchange) onchange(e)
              },
            },


            ),

            // DEBERÍA DE PODER HABER IZQUIERDA Y DERECHA
            icon ?
            m(SVGIcon, {
                icon: icon, width: 18, height: 19, 
                color: vnode.attrs.iconColor || (focused ? 'black' : 'grey'),
                style: {
                    position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '8px',
                    ...vnode.attrs?.iconPosition || {}
                },
                onclick: vnode.attrs.iconclick
            }) : null,

            rightIcon ?
            m(SVGIcon, {
                icon: rightIcon, 
                width: 18, 
                height: 19, 
                color: focused ?  rightIconColor || 'black' : 'grey',
                style: {
                    position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: '8px',
                    cursor: vnode.attrs.rightIconClick ? 'pointer': 'default'
                },
                onclick: vnode.attrs.rightIconClick
            }) : null,

            vnode.children
          )

        )

      ]
    }
  }
}



function DateInput(){
    let open = false;

    let internalValue = '';
    let onchange, oninput;

    let focused = false;

    let today = new Date()
    let state = {
        day: 'dd',
        month: 'mm',
        year: 'aaaa'
    }

    let currentSeg = null;
    let lang; 

    
    return {
        oninit:(vnode)=>{
            let { data, name } = vnode.attrs;

            // lee dd/mm/aaaa y también aaaa/mm/dd (lo que guarda), con / o -
            if(data && data[name]){
                let splitted = String(data[name]).slice(0, 10).split(/[\/-]/)
                let yearFirst = splitted[0].length == 4
                state.day = yearFirst ? splitted[2] : splitted[0]
                state.month = splitted[1]
                state.year = yearFirst ? splitted[0] : splitted[2]
            }
        },
        view:(vnode)=>{
            let { label, data, name, required, onchange, style, oninput, disabled } = vnode.attrs;
          

            return [
                m(FlexCol, { 
                    width: config.form.expandInputs == false ? 'auto': "100%",
                    ...style 
                },
                    label ? m(FormLabel, { required }, label) : null,

                    m(Tappable, {
                        style: {
                            ...(config.form?.baseStyle),
                            ...focused && (config.form?.focusStyle || {}),
                            position: 'relative',
                            width: '100%',
                            ...disabled ? 
                            { opacity : 0.7 }
                            : {},
                            boxSizing: 'border-box',
                        },
                        onclick:(e)=> !disabled ? focused = true: '',
                        clickout: () => {
                            if(disabled) return;

                            focused = false;
                            currentSeg = null; // el segmento focuseado de fecha
                            if (open) { 
                                open = false; 
                            }

                            m.redraw()
                        },
                    },

                        m(FlexRow, { justifyContent: 'space-between', alignItems: 'center', width: '100%' },

                            m(Input, vnode.attrs),

                            m(IconButton, {
                                icon: 'calendar',
                                color: 'rgba(34, 36, 38, 0.6)',
                                hoverColor: '#2185d0',
                                onclick: (e) => {
                                    e.stopPropagation()
                                    if(disabled) return;
                                    open = !open;
                                    if(!open){focused = false}
                                    currentSeg = null; 
                                    
                                }
                            })
                        ),

                        open ? m(CalendarPopup, vnode.attrs) : null
                    )
                )
            ]
        }
    }
    

    function Input(){

        function isComplete() {
            return state.day !== 'dd' && state.month !== 'mm' && state.year !== 'aaaa';
        }

        // a medias no hay fecha: se vacía, así se puede borrar
        function persist({data,name, onchange, oninput}) {
            let stored = isComplete() ? `${state.year}/${state.month}/${state.day}` : '';

            if (data && name) data[name] = stored;
            if (onchange) onchange({target:{value:stored}});
            if (oninput) oninput({target:{value:stored}});
        }

        function advance() {
            if (currentSeg !== null && currentSeg < 2) currentSeg++;
            m.redraw();
        }

        function retreat() {
            if (currentSeg !== null && currentSeg > 0) currentSeg--;
            m.redraw();
        }

        return {
            view:(vnode)=>{
                let { data, name, disabled } = vnode.attrs

                return m("span",{
                    style: { flex: 1, userSelect: 'none', display: 'flex', alignItems: 'center' },
                    onkeydown: (e) => {
                        if(disabled) return
                        let key = e.key;

                        if (key >= '0' && key <= '9') {
                            e.preventDefault();
                            let segKey = currentSeg === 0 ? 'day' : currentSeg === 1 ? 'month' : 'year';
                            let segLen = currentSeg === 2 ? 4 : 2;
                            let segMin = currentSeg === 0 ? 1 : currentSeg === 1 ? 1 : 1900;
                            let segMax = currentSeg === 0 ? 31 : currentSeg === 1 ? 12 : 2100;

                            let currVal = state[segKey];
                            if (currVal === 'dd' || currVal === 'mm' || currVal === 'aaaa') currVal = '';
                            
                            if(currVal.length >= segLen){
                                // segmento lleno: reemplazar último char
                                currVal = key;
                            } else {
                                // append y avanzar al completar
                                currVal += key;
                                if (currVal.length >= segLen) {
                                    let num = parseInt(currVal);
                                    let clamped = Math.min(Math.max(num, segMin), segMax);
                                    currVal = String(clamped).padStart(segLen, '0');
                                    advance();
                                }
                            }

                            state[segKey] = currVal;
                            persist(vnode.attrs);
                            m.redraw();

                        } else if (key === 'ArrowUp') {
                            e.preventDefault();
                            let segKey = currentSeg === 0 ? 'day' : currentSeg === 1 ? 'month' : 'year';
                            let segLen = currentSeg === 2 ? 4 : 2;
                            let segMin = currentSeg === 0 ? 1 : currentSeg === 1 ? 1 : 1900;
                            let segMax = currentSeg === 0 ? 31 : currentSeg === 1 ? 12 : 2100;
                            let cur = parseInt(state[segKey]);
                            let next = isNaN(cur) ? segMin : (cur + 1 > segMax ? segMin : cur + 1);
                            state[segKey] = String(next).padStart(segLen, '0');
                            persist(vnode.attrs);
                            m.redraw();

                        } else if (key === 'ArrowDown') {
                            e.preventDefault();
                            let segKey = currentSeg === 0 ? 'day' : currentSeg === 1 ? 'month' : 'year';
                            let segLen = currentSeg === 2 ? 4 : 2;
                            let segMin = currentSeg === 0 ? 1 : currentSeg === 1 ? 1 : 1900;
                            let segMax = currentSeg === 0 ? 31 : currentSeg === 1 ? 12 : 2100;
                            let cur = parseInt(state[segKey]);
                            let next = isNaN(cur) ? segMax : (cur - 1 < segMin ? segMax : cur - 1);
                            state[segKey] = String(next).padStart(segLen, '0');
                            persist(vnode.attrs);
                            m.redraw();

                        } else if (key === 'ArrowRight' || key === '/' || (key === 'Tab' && !e.shiftKey)) {
                            e.preventDefault();
                            advance();
                            m.redraw();

                        } else if (key === 'ArrowLeft' || (key === 'Tab' && e.shiftKey)) {
                            e.preventDefault();
                            retreat();
                            m.redraw();

                        } else if (key === 'Backspace' || key === 'Delete') {
                            e.preventDefault();
                            if (currentSeg === 0) state.day = 'dd';
                            else if (currentSeg === 1) state.month = 'mm';
                            else state.year = 'aaaa';
                            persist(vnode.attrs);
                            m.redraw();
                        }
                    },
                    onclick: (e) => {
                        if(disabled) return
                        currentSeg = 0;
                    }
                },

                    m(SpanText,{index:0, length:2}, state.day),

                    m('span', { style: { color: '#aaa', padding: '0 1px' } }, '/'),

                    m(SpanText,{ index:1, length:2}, state.month),

                    m('span', { style: { color: '#aaa', padding: '0 1px' } }, '/'),

                   m(SpanText,{ index:2, length:4}, state.year),
                )
            }
        }


        function SpanText(){
            return {
                view:(vnode)=>{
                    let index = vnode.attrs.index;

                    let isActive = currentSeg === index;
                    let hasValue = !['dd','mm','aaaa'].includes(vnode.children);

                    return m('span', {
                        tabindex: 0,
                        style: {
                            padding: '0 3px',
                            borderRadius: '2px',
                            minWidth: index === 2 ? '2.8em' : '1.4em',
                            textAlign: 'center',
                            display: 'inline-block',
                            outline: 'none',
                            background: isActive ? '#2185d0' : 'transparent',
                            color: isActive ? 'white' : hasValue ? 'inherit' : '#aaa',
                            cursor: 'default',
                            userSelect: 'none',
                        },
                        onfocus: () => { currentSeg = index; m.redraw(); },
                        onblur:  () => { m.redraw(); },
                        onclick: (e) => { currentSeg = index; e.stopPropagation(); m.redraw(); },
                    }, String(vnode.children).padStart(vnode.attrs.length, '0'))
                }
            }
        }
    }


    // Como el desplegable de un input date: fixed, debajo del campo o encima si no cabe. Dentro de un elemento con
    // transform (el Modal) fixed se coloca respecto a él, por eso se resta su origen (top/left 0)
    function CalendarPopup(){
        let dom;

        function place() {
            dom.style.top = '0px';
            dom.style.left = '0px';

            let origin = dom.getBoundingClientRect();
            let rect = dom.parentElement.getBoundingClientRect();
            let above = window.innerHeight - rect.bottom < dom.offsetHeight + 8 && rect.top > dom.offsetHeight + 8;

            dom.style.top = (above ? rect.top - dom.offsetHeight - 4 : rect.bottom + 4) - origin.top + 'px';
            dom.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - dom.offsetWidth - 8)) - origin.left + 'px';
            dom.style.width = rect.width + 'px';
        }

        return {
            oncreate: (vnode) => {
                dom = vnode.dom;
                place();
                window.addEventListener('scroll', place, true);
                window.addEventListener('resize', place);
            },
            onupdate: place,
            onremove: () => {
                window.removeEventListener('scroll', place, true);
                window.removeEventListener('resize', place);
            },
            view: (vnode) => m('div', { style: { position: 'fixed', zIndex: 10000 } }, m(Calendar, vnode.attrs))
        }
    }

    function Calendar(){

        // rango de años visible en el picker — se extiende al hacer scroll
        // inicializa desde state si tiene valores válidos, si no desde hoy
        let viewYear = state.year && state.year !== 'aaaa' ? parseInt(state.year) : new Date().getFullYear();
        let viewMonth = state.month && state.month !== 'mm' ? parseInt(state.month) - 1 : new Date().getMonth();
        let yearRangeStart = viewYear - 5;
        let yearRangeEnd   = viewYear + 5;
        let scrollElem = null;
        let calStyle = {
            minWidth:'200px',
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '0.5em',
            boxShadow: '0 2px 10px 0 rgba(34,36,38,.15)',
            zIndex: 10000,
            padding: '0.75em',
        };

        let showYearPicker = false;

        const today = new Date();
        const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];


        function Month() {
            const DAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];


            function times(n, fn) {
                return Array(n).fill().map((_, i) => fn(i));
            }

            function daysInMonth(month, year) {
                return new Date(year, month, 0).getDate();
            }

            function getWeekday(year, month, day) {
                return new Date(year, month, day).getDay();
            }

            return {
                view: (vnode) => {
                    let { year, month, selectedValue, onselect } = vnode.attrs;

                    return [
                        m('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '4px' } },
                            DAYS.map(d => m('div', {
                                style: { textAlign: 'center', fontSize: '0.75em', fontWeight: 'bold', color: 'grey', padding: '2px 0' }
                            }, d))
                        ),

                        m('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' } }, [
                            ...times(getWeekday(year, month, 0), () => m('div')),
                            ...times(daysInMonth(month + 1, year), (index) => {
                                let day = index + 1;
                                let mm = String(month + 1).padStart(2, '0');
                                let dd = String(day).padStart(2, '0');
                                let isSelected = selectedValue === `${year}/${mm}/${dd}`;
                                let isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

                                return m(Tappable, {
                                    style: {
                                        textAlign: 'center',
                                        padding: '5px 2px',
                                        borderRadius: '4px',
                                        background: isSelected ? '#2185d0' : 'transparent',
                                        color: isSelected ? 'white' : isToday ? '#2185d0' : 'black',
                                        fontWeight: isToday ? 'bold' : 'normal',
                                        cursor: 'pointer',
                                        fontSize: '0.85em',
                                    },
                                    hover: { background: isSelected ? '#1a77c2' : '#f0f0f0' },
                                    onclick: (e) => {
                                        e.stopPropagation();
                                        onselect(`${year}/${mm}/${dd}`);
                                    }
                                }, day)
                            })
                        ])
                    ]
                }
            }
        }

        function Year() {
            const MONTHS_SHORT = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];


            function MonthButton() {
                return {
                    view: (vnode) => {
                        let { mon, mi, y, selYear, selMonth, onclick } = vnode.attrs;
                        let isSelected = selYear === y && selMonth === mi;
                        let isCurrent = y === today.getFullYear() && mi === today.getMonth();

                        return m(Tappable, {
                            style: {
                                textAlign: 'center',
                                padding: '4px 2px',
                                borderRadius: '4px',
                                fontSize: '0.75em',
                                background: isSelected ? '#2185d0' : 'transparent',
                                color: isSelected ? 'white' : isCurrent ? '#2185d0' : 'inherit',
                                fontWeight: isCurrent || isSelected ? 'bold' : 'normal',
                                cursor: 'pointer',
                                border: isCurrent && !isSelected ? '1px solid #2185d0' : '1px solid transparent',
                            },
                            hover: { background: isSelected ? '#1a77c2' : '#e0e8ff' },
                            onclick,
                        }, mon)
                    }
                }
            }

            return {
                view: (vnode) => {
                    let { y, selYear, selMonth, onmonthselect } = vnode.attrs;
                    let isCurrentYear = y === selYear;

                    return m(FlexCol, {
                        style: {
                            background: isCurrentYear ? '#f0f5ff' : (y % 2 === 0 ? '#f8f8f8' : '#fff'),
                            borderBottom: '1px solid #eee',
                        }
                    },
                        m(FlexRow, {
                            alignItems: 'center',
                            padding: '6px 0.75em 4px',
                            gap: '0.5em',
                        },
                            m(Text, {
                                style: {
                                    fontWeight: 'bold',
                                    fontSize: '0.85em',
                                    color: isCurrentYear ? '#2185d0' : '#555',
                                    minWidth: '3em',
                                }
                            }, String(y))
                        ),

                        m('div', {
                            style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(6, 1fr)',
                                gap: '3px',
                                padding: '0 0.75em 6px',
                            }
                        },
                            MONTHS_SHORT.map((mon, mi) =>
                                m(MonthButton, {
                                    key: mi,
                                    mon, mi, y, selYear, selMonth,
                                    onclick: (e) => { e.stopPropagation(); onmonthselect(y, mi); }
                                })
                            )
                        )
                    )
                }
            }
        }
       

        return {
            view:(vnode)=>{
                let { data, name, onchange, oninput } = vnode.attrs
                
                let isComplete = state.day !== 'dd' && state.month !== 'mm' && state.year !== 'aaaa';
                let selectedValue = isComplete ? `${state.year}/${state.month}/${state.day}` : '';
                let selYear  = state.year !== 'aaaa' ? parseInt(state.year) : null;
                let selMonth = state.month !== 'mm' ? parseInt(state.month) - 1 : null; // 0-based
                

                // ── Selector de año con scroll infinito ──
                if (showYearPicker) {
                    let years = [];
                    for (let y = yearRangeStart; y <= yearRangeEnd; y++) years.push(y);

                    return m(FlexCol, { ...calStyle, padding: '0' },

                        // cabecera
                        m(FlexRow, {
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.6em 0.75em',
                            borderBottom: '1px solid #eee',
                        },
                            m(Text, { style: { fontWeight: 'bold' } }, 'Selecciona mes y año'),
                            m(Tappable, {
                                onclick: (e) => { e.stopPropagation(); showYearPicker = false; }
                            }, m(SVGIcon, { icon: 'close', color: 'grey' }))
                        ),

                        // lista scrolleable
                        m('div', {
                            oncreate: ({ dom }) => {
                                scrollElem = dom;
                                // scroll al año actual
                                let idx = years.indexOf(viewYear);
                                if (idx >= 0) dom.scrollTop = idx * 52;
                            },
                            onscroll: (e) => {
                                let el = e.target;
                                // cargar más al llegar al borde
                                if (el.scrollTop < 60) {
                                    yearRangeStart -= 5;
                                    el.scrollTop += 5 * 52;
                                    m.redraw();
                                }
                                if (el.scrollTop + el.clientHeight > el.scrollHeight - 60) {
                                    yearRangeEnd += 5;
                                    m.redraw();
                                }
                            },
                            style: {
                                overflowY: 'auto',
                                maxHeight: '280px',
                            }
                        },
                            years.map(y =>
                                m(Year, {
                                    key: y,
                                    y, selYear, selMonth,
                                    onmonthselect: (yr, mi) => {
                                        viewYear = yr;
                                        viewMonth = mi;
                                        showYearPicker = false;
                                    }
                                })
                            )
                        )
                    )
                } 
                
                else {

                    // ── Calendario ──
                    return m(FlexCol, calStyle,

                        m(FlexRow, { justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75em' },
                            m(Tappable, {
                                onclick: (e) => {
                                    e.stopPropagation();
                                    if (viewMonth === 0) { viewMonth = 11; viewYear--; }
                                    else viewMonth--;
                                }
                            }, m(SVGIcon, { icon: 'chevron_left', color: 'black' })),

                            m(Tappable, {
                                onclick: (e) => { e.stopPropagation(); showYearPicker = true; }
                            }, m(Text, { style: { fontWeight: 'bold', cursor: 'pointer' } }, `${MONTHS[viewMonth]} ${viewYear}`)),

                            m(Tappable, {
                                onclick: (e) => {
                                    e.stopPropagation();
                                    if (viewMonth === 11) { viewMonth = 0; viewYear++; }
                                    else viewMonth++;
                                }
                            }, m(SVGIcon, { icon: 'chevron_right', color: 'black' }))
                        ),

                        m(Month, {
                            year: viewYear,
                            month: viewMonth,
                            selectedValue,
                            onselect: (val) => {
                                let parts = val.split('/');
                                state.year = parts[0];
                                state.month = parts[1];
                                state.day = parts[2];

                                open = false;

                                if(data && name) data[name] = val;
                                if(onchange) onchange({target:{value:val}})
                                if(oninput) oninput({target:{value:val}})
                                
                                
                                m.redraw()
                            }
                        }),

                        // borrar la fecha, si hay algo escrito
                        state.day != 'dd' || state.month != 'mm' || state.year != 'aaaa'
                        ? m(FlexRow, { justifyContent: 'flex-end', marginTop: '0.5em', paddingTop: '0.5em', borderTop: '1px solid #eee' },
                            m(Tappable, {
                                style: { padding: '0.25em 0.5em', borderRadius: '4px', fontSize: '0.85em', color: '#db2828', cursor: 'pointer' },
                                hover: { background: '#fff0f0' },
                                onclick: (e) => {
                                    e.stopPropagation();
                                    state.day = 'dd';
                                    state.month = 'mm';
                                    state.year = 'aaaa';
                                    open = false;
                                    currentSeg = null;
                                    if (data && name) data[name] = '';
                                    if (onchange) onchange({ target: { value: '' } });
                                    if (oninput) oninput({ target: { value: '' } });
                                }
                            }, localize({ und: 'Borrar', va: 'Esborrar', ca: 'Esborrar' }))
                        )
                        : null
                    )
                }
            }
        }
    }
}


function TranslationInput(){

    let languages=['und','es','va']
    let selectedlang=0

    return {
        oninit:(vnode)=> {
            let { data, name, defaultLanguages } = vnode.attrs 

            if(defaultLanguages){
                languages = defaultLanguages.map((e)=> e.id || e)
            }

            if(vnode.attrs.initialLang){
                selectedlang = Math.max(0, languages.indexOf(vnode.attrs.initialLang))
            }

            // Si el idioma inicial no tiene texto, se empieza por el primero que lo tenga: es, va, ca y el resto
            if(data && name && data[name] && typeof data[name] == "object" && !data[name][languages[selectedlang]]) {
                let lang = ['es', 'va', 'ca', ...languages].find((l)=> data[name][l])

                if(lang) {
                    if(!languages.includes(lang)) languages.push(lang)
                    selectedlang = languages.indexOf(lang)
                }
            }

        },
        view:(vnode)=>{
            let { data, name, label, maxlength, required, type, rows, info, onfocusout, onchange, flexStyle, style = {}, oninput } = vnode.attrs

            if(!data) data = {}
            if(!name) name = 'translation'
            
            let value = data[name]

            let current = typeof value !== "object" && data ? data[name] : data && name ? data[name]?.[languages[selectedlang]]: ''

            return m(FlexCol,{ width:'100%', ...(flexStyle || style) },

                label ? m(FormLabel,{ required:required, info:info }, label) : null,

                m(FlexRow,
                    m(Input, {
                        style: { fontSize:'1rem', position:'relative', flexGrow: 2, borderRadius: ".28571429rem 0em 0em .28571429rem", ...flexStyle && style ? {style: style}:{} },
                        rows: rows,
                        required:required,
                        maxlength: maxlength,
                        data: typeof value !== "object" ? data : data[name],
                        name: typeof value !== "object" ? name : languages[selectedlang],
                        oninput: (e)=> {
                          if (!e.target.value.length && typeof value == "object") delete data[name][languages[selectedlang]]

                          if(oninput) oninput(e)
                        },
                        type: type,
                        onfocusout: onfocusout,
                        onchange: onchange
                    },

                        maxlength ? 
                        m(SmallText, {
                            position:'absolute',
                            right:'5px',
                            top:'50%',
                            transform:'translateY(-50%)',
                            color: config.colors.secondaryText,
                            whiteSpace: 'nowrap'
                        }, `${current?.length || 0}/${maxlength}`) 
                        : null

                    ),
                    
                    m(Button,{
                        type:'default',
                        style: {
                            background:'white',
                            borderRadius:'0em .28571429rem .28571429rem 0em',
                            minWidth: "80px", 
                            border:'1px solid #22242626', 
                            flexGrow:1,  
                            padding: config.form.baseStyle?.padding,
                            lineHeight: config.form.baseStyle?.lineHeight,
                            minHeight:'fit-content',
                            fontFamily: "Poppins, Lato, 'Helvetica Neue', Arial, Helvetica, sans-serif;"
                        },
                        onclick:(e)=>{
                            if(typeof value !== "object") {
                                data[name] = { und: value }
                            }

                            else {
                                selectedlang++
                                if(selectedlang > languages.length-1) {
                                    selectedlang=0
                                }
    
                                if(vnode.attrs.changedLang) vnode.attrs.changedLang(languages[selectedlang])
                            }
                        }
                    },
                        typeof value !== "object"
                        ? m(SVGIcon, { icon: "web",  color: "gray", size: "small" })
                        : languages[selectedlang]
                    )
                ),
                
                m(FlexRow, { justifyContent: "space-between", alignItems: "center", paddingTop: "3px" }, 
                    m(FlexRow, { gap: "1rem", marginRight: "auto"}, 
                        languages.map((l, i) => {
                            if(typeof value == "object" && data[name] && data[name][l] && data[name][l].length)
                                return m(Tappable, {
                                    onclick: ()=> {
                                        selectedlang = i
                                        
                                        if(vnode.attrs.changedLang)
                                            vnode.attrs.changedLang(languages[selectedlang])
                                    },
                                    style: {
                                        color: selectedlang == i ? "black" : "gray",
                                        cursor: "pointer"
                                    }
                                }, m(SmallText, l))
                        })
                    ),

                    m(FlexRow, { gap: "10px", alignItems: "center" }, [

                        // Convertir en string
                        value && value.und && Object.keys(value).length === 1
                        ? [
                            m(Tappable, {
                                onclick: ()=> {
                                    data[name] = value.und

                                    if(vnode.attrs.changedLang)
                                        vnode.attrs.changedLang(undefined)
                                }
                            },
                                m(SmallText, localize({
                                    und: "Convertir en string",
                                    en: "Convert to string",
                                    eu: "Kate bihurtu"
                                }))
                            ),

                            m("span", "|")
                        ]
                        : null,

                        // Traducir al valenciano
                        typeof value !== "object"
                        ? null 
                        : m(SVGIcon, {
                            icon: "web",
                            color: "green",
                            size: "small",
                            onclick: async ()=> {
                                if (data[name]?.va?.length)
                                    return alert("Ya hay una traducción disponible. Por favor borra la existente antes de continuar.")
    
                                let text
                                if (typeof data[name] === "string")
                                    text = data[name]
                                else if (data[name].es)
                                    text = data[name].es
                                else
                                    text = data[name].und
                                if (!text)
                                    return alert("No hay texto que traducir")
    
                                if (confirm("¿Seguro que deseas traducir este campo al valenciano?")) {
                                    let resp = await translateSALT(text)
                                    if (resp) {
                                        if (typeof data[name] === "string") {
                                            data[name] = {
                                                und: data[name],
                                                va: resp
                                            }
                                        }
                                        else
                                            data[name].va = resp
    
                                        m.redraw()
                                    }
                                }
                            }
                        })
                    ])
                )
            )
        }
    }
}


function Dropdown(){
    
    return {
        view:(vnode)=>{
            let { data, name, label,  onchange, disabled=false, info, description, required, value, placeholder, style={}} = vnode.attrs


            return [
                m(FlexCol, {
                    width: config.form.expandInputs == false ? 'auto': "100%",
                    ...vnode.attrs.flexStyle
                },
                    label ? m(FormLabel,{info:info, description, required:required}, label): null,

                    m("select",{
                        disabled,
                        id: vnode.attrs.id,
                        style: {
                            ...(config.form?.baseStyle),
                            ...vnode.attrs.size == 'small' ?
                            { 
                                ...config.fonts.small 
                            } 
                            : {},
                            ...vnode.attrs.style
                            // appearance: 'none',
                            // WebkitAppearance: 'none',
                        },
                        onchange:(e)=>{
                            data && name !=undefined ? data[name] = e.target.value: ''
                            console.log('ONCHANGE', e.target.value )
                            onchange ? onchange(e.target.value) : ''
                            m.redraw()
                        }
                    },
                        m("option",{ disabled:true, selected: !(data && data[name])}, placeholder ||  "Selecciona una opción"),
                        //, selected:true
                        vnode.children.map((o)=> m("option",{
                            value: typeof o =='object' ? o.value: o, 
                            selected: data && name != undefined 
                                ? typeof o == 'object' 
                                ? data[name] == o.value 
                                : data[name] == o 
                                : value == o.value
                        }, o.label || o))
                    )
                )
            ]
        }
    }
}


function RadioButtons() {
    
    return {
        view:(vnode)=>{
            let { data, name, label, onchange, disabled=false, info, description, required, direction, kiosk } = vnode.attrs
            
            return [
                m(FlexCol,{width:'100%', gap: "5px", ...vnode.attrs.style},

                    label ? m(FormLabel,{info:info, description, required:required}, label): null,

                    m(direction === "row" ? FlexRow : FlexCol, { 
                        gap: direction === "row" ? "1.25rem" : "10px", 
                        flexWrap: direction === "row" ? "wrap" : undefined, 
                        alignItems: direction === "row" ? "center" : undefined 
                    },
                        vnode.children.map((o, i)=> m(Tappable, {
                            key: String(o?.value != null ? o.value : (typeof o === "string" || typeof o === "number" ? o : i)),
                            style: {
                                display: "flex",
                                gap: "0.5em",
                                alignItems: "center",
                                width: "fit-content",
                                // en el quiosco se toca con el dedo: cada opción es una casilla a todo el ancho
                                ...kiosk ? {
                                    width: "100%",
                                    minHeight: "68px",
                                    boxSizing: "border-box",
                                    padding: "0.5em 1em",
                                    gap: "0.8em",
                                    borderRadius: "0.5em",
                                    border: `2px solid ${data && name && data[name] == (o.value != undefined ? o.value : o) ? config.colors.active : config.colors.border}`,
                                    background: "white"
                                } : {}
                            },
                            role: 'radio',
                            "aria-checked": String(!!(data && name && data[name] == (o.value != undefined ? o.value : o))),
                            tabindex: disabled ? -1 : 0,
                            onkeydown: (e)=> {
                                if(e.key == 'Enter' || e.key == ' ') {
                                    e.preventDefault()
                                    e.currentTarget.click()
                                }
                            },
                            onclick: ()=> {
                                if(disabled)
                                    return

                                let value = o.value != undefined ? o.value : o

                                if(data && name)
                                    data[name] = value

                                if(onchange && typeof onchange == "function")
                                    onchange(value)
                            }
                        },

                            m(FlexRow, {
                                style: {
                                    width: kiosk ? "1.5em" : "20px",
                                    height: kiosk ? "1.5em" : "20px",
                                    minWidth: kiosk ? "1.5em" : "20px",
                                    minHeight: kiosk ? "1.5em" : "20px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "100px",
                                    border: "1px solid lightgray"
                                }
                            },
                                m(Div, { style: {
                                    background: data && name && data[name] == (o.value != undefined ? o.value : o) ? disabled ? "gray" : config.colors.active : "white",
                                    width: kiosk ? "0.75em" : "10px",
                                    height: kiosk ? "0.75em" : "10px",
                                    borderRadius: "100px"
                                }})
                            ),

                            m(Text, kiosk ? { fontSize: '1.2em', lineHeight: '1.3em' } : {}, o.label || o))
                        )
                    )
                )
            ]
        }
    }
}

/*
* 
* input que solo se utiliza para fechas en formato aaaa/mm/dd o dd/mm/aaaa
* NO ME GUSTA EL NOMBRE !!!
*
*/
function DateSelector() {
    
    let year = '';
    let month = '';
    let day = '';
    let focused = false;

    let writing = '';

    function normalizeDateFormat(format){
        let normalized = (format || 'aaaa/mm/dd')
            .toLowerCase()
            .trim()
            .replace(/yyyy/g, 'aaaa')
            .replace(/[.\-]/g, '/')
            .replace(/\s+/g, '')

        return ['aaaa/mm/dd', 'dd/mm/aaaa'].includes(normalized) ? normalized : 'aaaa/mm/dd'
    }

    function parseDateValue(value, format){
        if(!value) return { year:'', month:'', day:'' }

        let parts = String(value).split(/[/-]/).filter(Boolean)

        if(parts.length == 3){
            if(parts[0].length == 4){
                return {
                    year: parts[0].slice(0, 4),
                    month: parts[1].slice(0, 2),
                    day: parts[2].slice(0, 2)
                }
            }

            if(parts[2].length == 4){
                return {
                    year: parts[2].slice(0, 4),
                    month: parts[1].slice(0, 2),
                    day: parts[0].slice(0, 2)
                }
            }
        }

        return parseDateDigits(String(value).replace(/[^0-9]/g, ''), format)
    }

    function parseDateDigits(value, format){
        if(format == 'dd/mm/aaaa'){
            return {
                day: value.slice(0, 2),
                month: value.slice(2, 4),
                year: value.slice(4, 8)
            }
        }

        return {
            year: value.slice(0, 4),
            month: value.slice(4, 6),
            day: value.slice(6, 8)
        }
    }

    function formatDateValue(format){
        if(format == 'dd/mm/aaaa'){
            return addBackSlash(day, 2) + addBackSlash(month, 2) + year
        } else {
            return addBackSlash(year, 4) + addBackSlash(month, 2) + day
        }

        function addBackSlash(txt, length){
            if(!txt) return ''
            else return txt + (txt.length == length ? '/' : '')
        }
    }

    function getDateDigits(format){
        return format == 'dd/mm/aaaa'
            ? `${day}${month}${year}`
            : `${year}${month}${day}`
    }

    function setDateDigits(value, format){
        let parsed = parseDateDigits(value.replace(/[^0-9]/g, ''), format)

        year = parsed.year
        month = parsed.month
        day = parsed.day
    }

    function persistDateValue({data, name, oninput}, format){
        let formattedValue = formatDateValue(format)

        if(data && name){
            if(formattedValue){
                data[name] = formattedValue
            } else {
                delete data[name]
            }
        }

        if(oninput) oninput({ target:{ value: formattedValue }})

        return formattedValue
    }

    function getDigitIndexAtPosition(value, position, direction){
        if(direction == 'left'){
            for(let i = position - 1; i >= 0; i--){
                if(/\d/.test(value[i])) return value.slice(0, i).replace(/[^0-9]/g, '').length
            }
        } else {
            for(let i = position; i < value.length; i++){
                if(/\d/.test(value[i])) return value.slice(0, i).replace(/[^0-9]/g, '').length
            }
        }

        return -1
    }

    function removeSelectedDigits(input, format, direction){
        let digits = getDateDigits(format)
        let value = input.value
        let start = input.selectionStart || 0
        let end = input.selectionEnd || start

        if(start != end){
            let removeFrom = value.slice(0, start).replace(/[^0-9]/g, '').length
            let removeTo = value.slice(0, end).replace(/[^0-9]/g, '').length

            if(removeFrom != removeTo){
                return digits.slice(0, removeFrom) + digits.slice(removeTo)
            }
        }

        let digitIndex = getDigitIndexAtPosition(value, direction == 'left' ? start : end, direction)

        if(digitIndex < 0) return digits

        return digits.slice(0, digitIndex) + digits.slice(digitIndex + 1)
    }

    function syncFromData(data, name, format){
        if(!data || !name) return

        if(!data[name]){
            year = ''
            month = ''
            day = ''
            return
        }

        let currentValue = formatDateValue(format)
        let value = String(data[name])

        if(currentValue == value) return

        // Teclado externo (Keyboard): si solo se ha borrado una barra, se borra también el dígito anterior.
        if(value.length < currentValue.length && value.replace(/[^0-9]/g, '') == getDateDigits(format)){
            setDateDigits(getDateDigits(format).slice(0, -1), format)
        } else {
            let parsed = parseDateValue(value, format)
            year = parsed.year
            month = parsed.month
            day = parsed.day
        }

        // Valor escrito con teclado externo: se guarda con barras para que siga sobre el formato correcto.
        if(!/^[0-9/]*$/.test(value)) return

        let formattedValue = formatDateValue(format)

        if(formattedValue){
            data[name] = formattedValue
        } else {
            delete data[name]
        }
    }

    return {
        view: (vnode) => {
            let { data, name, label, onchange, oninput, required, isFocused, onfocus, format, dateFormat} = vnode.attrs
            let selectedFormat = normalizeDateFormat(dateFormat || format)
            let dateValue = formatDateValue(selectedFormat)

            syncFromData(data, name, selectedFormat)
            dateValue = formatDateValue(selectedFormat)

            if(isFocused){
                focused = isFocused
            }

            return [
                m(FlexCol,{width:'100%'},
                    m(FormLabel,{ required }, label),

                    m(Tappable, {
                        clickout:(e)=> {
                            if(!focused) return

                            document.getElementById('date-input').blur()
                            focused = false
                            m.redraw()
                        },
                        onclick:(e)=> {
                            e.stopPropagation()
                            document.getElementById('date-input').focus()
                        },
                        style: {
                            ...(config.form?.baseStyle),
                            ...focused && (config.form?.focusStyle || {}),
                            position: 'relative',
                            cursor: 'pointer',
                        }
                    },  
                        m(FlexRow, { justifyContent:'space-between', alignItems:'center'},
                            // hidden input 
                            m("input", {
                                style: {
                                    maxWidth: '80%',
                                    overflow:'hidden',
                                    textOverflow:'ellipsis',
                                    border:'none',
                                    outline:'none',
                                    whiteSpace:'nowrap',
                                    margin: 0,
                                    
                                    //fontSize:'1.4rem',
                                    color: data && name && data[name] ? 'black' : 'grey',                                    
                                },
                                pattern:"[0-9]*",
                                id: 'date-input',
                                placeholder: selectedFormat,
                                type: 'tel',
                                inputmode: 'numeric',
                                maxlength: 10,
                                value: dateValue,
                                onclick:(e)=> e.stopPropagation(),
                                onfocus:(e)=> {
                                    focused = true

                                    onfocus ? onfocus(e) : null,
                                    m.redraw()
                                },
                                onblur:(e)=> {
                                    focused = false
                                    m.redraw()
                                },
                                onkeydown:(e)=> {
                                    if(e.key != 'Backspace' && e.key != 'Delete') return

                                    e.preventDefault()

                                    let nextDigits = removeSelectedDigits(
                                        e.target,
                                        selectedFormat,
                                        e.key == 'Backspace' ? 'left' : 'right'
                                    )

                                    setDateDigits(nextDigits, selectedFormat)
                                    persistDateValue({data, name, oninput}, selectedFormat)
                                },
                                oninput:(e)=>  {
                                    setDateDigits(e.target.value, selectedFormat)
                                    persistDateValue({data, name, oninput}, selectedFormat)
                                },
                                onchange:(e)=> {
                                    if(onchange) onchange({ target:{ value: formatDateValue(selectedFormat) }})
                                }
                            }), 
                            
                            dateValue && focused ? 
                            m(SmallText, {style:{position:'absolute', bottom:'-20px', color:'grey'}} , selectedFormat): null,

                            m(Icon, {
                                icon: 'calendar_today',
                                color:'rgba(34, 36, 38)'
                            })
                        ),

                        
                    )
                )
            ]
        }
    }
}



// dropdown sin utilizar el select html
function HtmlDropdown() {
    let open = false;
    let menuVisible = false

    let val = ''
    let currentData = null
    let currentName = null
    let currentOnchange = null

    function setMenuVisible(visible) {
        menuVisible = visible
    }

    function selectOption(o) {
        if(currentData && currentName != undefined) {
            currentData[currentName] = o.value != undefined ? o.value : o

            if(o.label){
                val = o.label
            }
        }

        if(currentOnchange) currentOnchange(o)

        open = false
    }

    return {

        view: (vnode) => {
            let { data, name, label, onchange, flexStyle, style, onDropdownOpen, required, type} = vnode.attrs
            let fieldOpen = open || menuVisible
            // variante (p. ej. type: 'secondary'): su flexStyle y su style vienen de config.elements.htmlDropdown[type]
            let typeConfig = type && config.elements?.htmlDropdown?.[type] || {}

            currentData = data
            currentName = name
            currentOnchange = onchange

            // las opciones pueden llevar icon y description; el campo muestra el label y el icono de la elegida
            // se compara como texto para que una opción con valor '' (p. ej. "Sin grupo") también se muestre, sin que '' coincida con 0
            let selected = data && name && data[name] != undefined ? vnode.children?.find((o)=> String(o.value) === String(data[name])) : null

            if(selected?.label) val = selected.label

            return [
                m(FlexCol,{width:'100%', ...typeConfig.flexStyle, ...flexStyle},
                    label && m(FormLabel,{required}, label),

                    m(Tappable, {
                        role: 'combobox',
                        "aria-expanded": String(open),
                        "aria-labelledby": vnode.attrs["aria-labelledby"],
                        style: {
                            userSelect:'none',
                            ...(config.form?.baseStyle),
                            ...fieldOpen && (config.form?.focusStyle || {}),
                            ...(fieldOpen
                            ? {
                                borderBottomLeftRadius:'0em',
                                borderBottomRightRadius:'0em',
                                borderTopLeftRadius:config.borderRadius,
                                borderTopRightRadius:config.borderRadius,
                            } : {
                                borderTopLeftRadius:config.borderRadius,
                                borderTopRightRadius:config.borderRadius,
                                borderBottomLeftRadius:config.borderRadius,
                                borderBottomRightRadius:config.borderRadius,

                            }),
                            ...typeConfig.style,
                            ...style || {},
                            position: 'relative'
                        },
                        clickout:(e)=> {
                            if(open){
                                open = false
                                m.redraw()
                            }

                            if(onDropdownOpen){
                                onDropdownOpen(open)
                            }
                        },
                        onclick:(e)=> {
                            open = !open

                            if(onDropdownOpen){
                                onDropdownOpen(open)
                            }

                        }
                    },
                        m(FlexRow, { justifyContent:'space-between', alignItems:'center', height:'100%'},
                            
                            m(FlexRow, { alignItems:'center', gap:'0.5em', maxWidth:'80%' },
                                selected?.icon ? m(SVGIcon, { icon: selected.icon }) : null,

                                m(Text, {
                                    minWidth:0,
                                    overflow:'hidden',
                                    textOverflow:'ellipsis',
                                    whiteSpace:'nowrap',
                                    color: selected || data && name && data[name] ? 'black' : 'grey'
                                }, 

                                    val ? val : data && name && data[name] ? data[name] : 'Selecciona'
                                )
                            ),

                            // is there a built-in icon without using a library??

                            m(SVGIcon, { 
                                icon: 'chevron_down', 
                                style : {
                                    transition:'0.1s all',
                                    ...open ? {
                                        transform: 'rotate(180deg)',
                                    }: {

                                    }
                                },
                                color:'rgba(34, 36, 38)' 
                            })
                        ),

                        m(Menu, {
                            open,
                            data,
                            name,
                            onselect: selectOption,
                            onvisiblechange: setMenuVisible,
                        }, vnode.children)
                
                    )
                )
            ]
        }
    }

    // Lista desplegable de HtmlDropdown: se abre con animación, se ajusta al espacio que queda debajo
    // y lleva su propia barra de scroll
    function Menu() {
        let visible = false
        let expanded = false
        let menuMaxHeight = '14.01428571rem'
        let closeTimeout = null
        let animationFrame = null
        let domElement = null
        let scrollElement = null
        let lastOpen = false
        let animationDuration = 160
        let hasScroll = false
        let scrollThumbHeight = 0
        let scrollThumbTop = 0

        function resetMenuBounds() {
            menuMaxHeight = '14.01428571rem'
        }

        function getDefaultMaxHeight() {
            let fontSize = window.getComputedStyle(document.documentElement).fontSize
            return 14.01428571 * (parseFloat(fontSize) || 16)
        }

        function fitMenu() {
            if(!domElement || !domElement.parentElement) return

            let margin = 8
            let triggerRect = domElement.parentElement.getBoundingClientRect()
            let viewportHeight = window.visualViewport?.height || window.innerHeight || document.documentElement.clientHeight
            let maxHeight = getDefaultMaxHeight()
            let bottomSpace = Math.max(0, viewportHeight - triggerRect.bottom - margin)
            let nextMaxHeight = Math.max(40, Math.min(maxHeight, bottomSpace))
            let nextMenuMaxHeight = `${nextMaxHeight}px`

            if (menuMaxHeight != nextMenuMaxHeight) {
                menuMaxHeight = nextMenuMaxHeight
            }
        }

        function updateScrollState() {
            if(!scrollElement) return false

            let clientHeight = scrollElement.clientHeight
            let scrollHeight = scrollElement.scrollHeight
            let nextHasScroll = scrollHeight > clientHeight + 1
            let trackHeight = Math.max(0, clientHeight - 12)
            let nextThumbHeight = 0
            let nextThumbTop = 0

            if(nextHasScroll) {
                nextThumbHeight = Math.min(trackHeight, Math.max(28, trackHeight * clientHeight / scrollHeight))
                nextThumbTop = scrollElement.scrollTop / Math.max(1, scrollHeight - clientHeight) * Math.max(0, trackHeight - nextThumbHeight)
            }

            let changed = hasScroll != nextHasScroll || scrollThumbHeight != nextThumbHeight || scrollThumbTop != nextThumbTop

            hasScroll = nextHasScroll
            scrollThumbHeight = nextThumbHeight
            scrollThumbTop = nextThumbTop

            return changed
        }

        function setVisible(value, onvisiblechange) {
            if(visible == value) return

            visible = value
            if(onvisiblechange) onvisiblechange(value)
        }

        function clearAnimation() {
            if(closeTimeout) clearTimeout(closeTimeout)
            if(animationFrame) cancelAnimationFrame(animationFrame)

            closeTimeout = null
            animationFrame = null
        }

        function focusMenu() {
            if(!scrollElement) return

            scrollElement.scrollTop = 0
            updateScrollState()

            if(document.activeElement != scrollElement) {
                scrollElement.focus({ preventScroll: true })
            }
        }

        function openMenu(onvisiblechange) {
            clearAnimation()
            resetMenuBounds()
            setVisible(true, onvisiblechange)
            expanded = false

            animationFrame = requestAnimationFrame(() => {
                fitMenu()
                expanded = true
                focusMenu()
                animationFrame = null
                m.redraw()
            })
        }

        function closeMenu(onvisiblechange) {
            clearAnimation()
            expanded = false

            closeTimeout = setTimeout(() => {
                closeTimeout = null
                setVisible(false, onvisiblechange)
                m.redraw()
            }, animationDuration)
        }

        function syncOpen(open, onvisiblechange) {
            if(open == lastOpen) return

            lastOpen = open

            if(open) {
                openMenu(onvisiblechange)
            } else {
                closeMenu(onvisiblechange)
            }
        }

        return {
            oninit: (vnode) => {
                syncOpen(vnode.attrs.open, vnode.attrs.onvisiblechange)
            },
            onbeforeupdate: (vnode) => {
                syncOpen(vnode.attrs.open, vnode.attrs.onvisiblechange)
            },
            onremove: () => {
                clearAnimation()
            },
            view: (vnode) => {
                let { data, name, onselect } = vnode.attrs

                if(!visible) return null

                return [
                    m("style", `
                        .dview-html-dropdown-menu {
                            position: relative;
                        }

                        .dview-html-dropdown-scroll {
                            scrollbar-width: thin;
                            scrollbar-color: ${config.colors?.border || '#cccccc'} #ffffff;
                        }

                        .dview-html-dropdown-scroll::-webkit-scrollbar {
                            display: block;
                            width: 10px;
                            height: 10px;
                        }

                        .dview-html-dropdown-scroll::-webkit-scrollbar-track {
                            background: #ffffff;
                            border-left: 1px solid ${config.colors?.border || '#cccccc'};
                            border-radius: 0;
                        }

                        .dview-html-dropdown-scroll::-webkit-scrollbar-thumb {
                            background: ${config.colors?.border || '#cccccc'};
                            border-radius: 0;
                        }

                        .dview-html-dropdown-scroll::-webkit-scrollbar-corner {
                            background: #ffffff;
                            border-radius: 0;
                        }
                    `),

                    m('div', {
                        class: 'dview-html-dropdown-menu',
                        oncreate: ({ dom }) => {
                            domElement = dom
                            fitMenu()
                        },
                        onupdate: ({ dom }) => {
                            domElement = dom
                            if(lastOpen) fitMenu()
                        },
                        style: {
                            border:'1px solid #ccc',
                            borderRadius:'0.5em',
                            borderTopLeftRadius:'0em',
                            borderTopRightRadius:'0em',
                            position: 'absolute',
                            padding:'0',
                            left: 0,
                            marginLeft:'-1px',
                            width: `calc(100% + 2.5px)`,
                            minWidth: `calc(100% + 2.5px)`,
                            top: '100%',
                            background:'#fff',
                            zIndex:1000,
                            maxHeight: expanded ? menuMaxHeight : '0px',
                            opacity: expanded ? 1 : 0,
                            transform: expanded ? 'translateY(0)' : 'translateY(-4px)',
                            transformOrigin: 'top center',
                            transition: `max-height ${animationDuration}ms ease, opacity ${animationDuration}ms ease, transform ${animationDuration}ms ease`,
                            pointerEvents: expanded ? 'auto' : 'none',
                            overflow:'hidden',
                            ...config.form?.focusStyle || {}
                        },
                    },
                        [
                            m('div', {
                                class: 'dview-html-dropdown-scroll',
                                tabindex: -1,
                                oncreate: ({ dom }) => {
                                    scrollElement = dom
                                    if(lastOpen) focusMenu()
                                    if(updateScrollState()) m.redraw()
                                },
                                onupdate: ({ dom }) => {
                                    scrollElement = dom
                                    if(updateScrollState()) m.redraw()
                                },
                                onscroll: () => {
                                    if(updateScrollState()) m.redraw()
                                },
                                style: {
                                    maxHeight: menuMaxHeight,
                                    overflowX:'hidden',
                                    overflowY: expanded ? 'scroll' : 'hidden',
                                    scrollbarGutter:'stable',
                                    outline:'none',
                                    boxSizing:'border-box',
                                }
                            },
                                m(FlexCol, {overflow:'hidden'},
                                    vnode.children.map((o)=>
                                    m(Tappable, {
                                        style: {
                                            padding: '0.8em 1em',
                                            cursor: 'pointer',
                                            borderBottom:`1px solid ${config.colors?.border}`,
                                            ...config.form?.dropdown?.option
                                        },
                                        hover: {
                                            background: '#f0f0f0'
                                        },
                                        onclick:(e)=>{
                                            e.preventDefault()
                                            e.stopPropagation()

                                            if(onselect) onselect(o)
                                        }
                                    }, o.icon || o.description
                                        ? m(FlexRow, { gap:'0.75em', alignItems:'center' },
                                            o.icon ? m(SVGIcon, { icon: o.icon }) : null,

                                            m(FlexCol, { gap:'0.1em' },
                                                m(Text, {
                                                    userSelect:'none',
                                                    fontWeight: data && name && data[name] != undefined && (String(o?.value) === String(data[name]) || o == data[name]) ?'bold': 'normal'
                                                }, o.label || o),

                                                o.description ? m(SmallText, { userSelect:'none', color: config.colors?.secondaryText }, o.description) : null
                                            ),

                                            o.right ? 
                                            m(Text, {color: config.colors.secondaryText}, o.right )
                                            : null
                                        )
                                        : m(Text, {
                                            userSelect:'none',
                                            fontWeight: data && name && data[name] != undefined && (String(o?.value) === String(data[name]) || o == data[name]) ?'bold': 'normal'
                                        }, o.label || o))
                                )
                            )),

                            hasScroll ? m('div', {
                                style: {
                                    position:'absolute',
                                    top:'6px',
                                    right:'4px',
                                    bottom:'6px',
                                    width:'6px',
                                    borderRadius:'999px',
                                    background:'#eef2f7',
                                    opacity: expanded ? 1 : 0,
                                    pointerEvents:'none',
                                    transition:`opacity ${animationDuration}ms ease`,
                                }
                            },
                                m('div', {
                                    style: {
                                        position:'absolute',
                                        top:`${scrollThumbTop}px`,
                                        right:0,
                                        left:0,
                                        height:`${scrollThumbHeight}px`,
                                        borderRadius:'999px',
                                        background:'#94a3b8',
                                    }
                                })
                            ) : null
                        ]
                    )
                ]
            }
        }
    }
}


// TO DO, que el switch se pueda hacer más pequeño !!
function Switch() {



  return {
    view: ({ attrs }) => {
      // Carril: el de la app (config.elements.switch) o el de siempre.
      // padding: hueco entre carril y bola (la bola mide height - 2 * padding).
      // activeColor / inactiveColor: color de la bola; knobStyle: estilo extra de la bola
      let { isActive, style, width = 60, height = 30, padding = 5, marginTop = '0.5em', activeColor = config.colors.active, inactiveColor = '#ccc', knobStyle = {}, activeBg = config.elements?.switch?.activeBg || '#c4d5f1', inactiveBg = config.elements?.switch?.inactiveBg || '#eee', onchange, data, name, label } = attrs

      return m(FlexRow, { gap: '0.5em', alignItems: 'center', marginTop: marginTop },

        m('div', {
          style: {
            background: isActive || data && name && data[name] ? activeBg : inactiveBg,
            width: width + 'px',
            height: height +'px' ,
            padding: padding + 'px',
            borderRadius: '50px',
            cursor: 'pointer',
            ...style
          },
          onclick: () => {

            if (data && name) {
              if (data[name] == undefined) data[name] = false
              data[name] = !data[name]
              isActive = data[name]
            }


            if (onchange && typeof onchange == "function") onchange()
          }
        }, [
          m('input', {
            style: { display: 'none' },
            type: 'checkbox',
            checked: isActive || data && name && data[name] ? true : false,
          }),
          m('label', {
            style: {
              width: (height - 2 * padding)  +'px',
              height: (height - 2 * padding)  +'px' ,
              background: isActive || data && name && data[name] ? activeColor : inactiveColor,
              display: 'flex',
              cursor: 'pointer',
              borderRadius: '50px',
              transition: 'all 0.25s ease 0s',
              marginLeft: isActive || data && name && data[name] ? (width - height) +'px' : '0px',
              ...knobStyle
            }
          })
        ]),

        label && m(Text, label)
      )
    }
  }
}



// input that only gets integers
// bigButtons: el − y el + van fuera del campo, a la derecha, como dos botones grandes (para tocar en el móvil)
function IntegerInput(){ 

    let on = false;
    let data = {}
    let name = ''

    function canShowInput({ canEdit, disabled, max }) {
        return canEdit && !disabled && data && name && (!max || max > 5)
    }

    function value() {
        return data && name && data[name] ? data[name] : 0
    }

    function writeValue(nextValue, { max, min=0 }) {
        let parsed = parseInt(nextValue)

        if (isNaN(parsed)) {
            data[name] = min || 0
            return
        }

        if (max != undefined && parsed >= max) {
            data[name] = max
            return
        }

        if (min != undefined && parsed <= min) {
            data[name] = min
            return
        }

        data[name] = parsed
    }

    // Suma o resta un salto sin pasarse de min ni max. Devuelve false si ya estaba en el límite.
    function step(direction, { max, min=0, jump=1, onchange }) {
        let current = data[name] || 0
        let next = current + direction * jump

        if (max != undefined && next > max) next = max
        if (min != undefined && next < min) next = min
        if (next == current) return false

        data[name] = next
        if (onchange) onchange(direction)
        return true
    }

    return {
        view: (vnode)=>{
            let { max, min=0, label, onchange, flexStyle= {}, jump=1, required, style = {}, canEdit, disabled, extra, hideValue, kiosk, mobile, bigButtons } = vnode.attrs

            data = vnode.attrs.data || {}
            name = vnode.attrs.name || ''

            let buttons = [-1, 1].map((direction) => m(IntegerButton, {
                ...vnode.attrs,
                direction: direction,
                active: !disabled && (direction < 0 ? value() > min : max == undefined || value() < max),
            }))

            return [
                m(FlexCol, { ...flexStyle},
                    label ? m(FormLabel, {required:required}, label) : null,

                    m(FlexRow, { gap: '0.5em' },
                        m("div",{
                            style: {
                                ...(config.form?.baseStyle),
                                flex: style.width ? 'none' : 1,
                                ...style
                            }
                        }, 
                            m(FlexRow,{alignItems:'center',justifyContent:'space-between'},
                                m("div", {style:{ opacity: disabled ? '0.6' : '1', display:'flex', alignItems:'center', gap:'0.5em', position:'relative' }},
                                    canShowInput(vnode.attrs) && on ?
                                    m("input",{
                                        type:"number",
                                        value: value(),
                                        "aria-labelledby": vnode.attrs["aria-labelledby"],
                                        style:{
                                            width:'100%',
                                            maxWidth:'80px',
                                            border:0,
                                            outline:0,
                                            padding:0,
                                            fontFamily: config.fontFamily,
                                            fontSize:'1em',
                                            color:'inherit'
                                        },
                                        oncreate:({dom})=> dom.focus(),
                                        onblur: () => on = false,
                                        onkeydown:(e)=>{
                                            if(e.key =='Enter' || e.key =='Escape') on = false
                                        },
                                        oninput:(e)=> writeValue(e.target.value, vnode.attrs)
                                    })
                                    : !hideValue ? [
                                        canShowInput(vnode.attrs) ?
                                        m(Tappable, {
                                            style: { position:'absolute', left:'-10px', top:'50%', transform:'translateY(-50%)' },
                                            onclick:(e)=>{
                                                on = true
                                                e.stopPropagation()
                                            }
                                        }, m(SVGIcon, { icon:'edit', width: 12, height:12 })) : null,

                                        m("span",{
                                            role: 'spinbutton',
                                            "aria-labelledby": vnode.attrs["aria-labelledby"],
                                            "aria-valuenow": value(),
                                            "aria-valuemin": min,
                                            "aria-valuemax": max,
                                            style: {
                                                paddingLeft: canShowInput(vnode.attrs) ? '0.5em': '',
                                                cursor: canShowInput(vnode.attrs) ? 'text' : 'default',
                                            },
                                            onclick:(e)=> {
                                                if(!canShowInput(vnode.attrs)) return
                                                on = true
                                                e.stopPropagation()
                                            }
                                        }, value()),

                                        extra ? 
                                        m("span", extra ): null,

                                    ] : null,

                                    // se le puede pasar elementos dentro
                                    vnode.children 
                                ),

                                !bigButtons ? m(FlexRow, { gap: kiosk ? '1rem' : mobile ? '0.5rem' : '' }, buttons) : null
                            )
                        ),

                        bigButtons ? buttons : null
                    )
                )
            ]
        }
    }

    // Botón +/−: un toque suma un salto; si se mantiene pulsado, repite y acelera.
    function IntegerButton(){
        let timeout = null
        let interval = null

        function stop() {
            clearTimeout(timeout)
            clearInterval(interval)
            removeEventListener('pointerup', stop)
            removeEventListener('pointercancel', stop)
            m.redraw()
        }

        function repeat(attrs, delay) {
            clearInterval(interval)
            interval = setInterval(() => {
                if (!step(attrs.direction, attrs)) stop()
                m.redraw()
            }, delay)
        }

        return {
            onremove: stop,
            view: (vnode)=>{
                let { direction, active, kiosk, mobile, bigButtons } = vnode.attrs
                let iconSize = kiosk ? 32 : mobile ? 24 : 18

                return m("div", {
                    role: 'button',
                    "aria-label": direction > 0 ? 'Sumar' : 'Restar',
                    "aria-disabled": !active,
                    style: {
                        display: 'flex',
                        cursor: active ? 'pointer' : 'default',
                        touchAction: 'manipulation',
                        userSelect: 'none',
                        ...bigButtons && {
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '48px',
                            minHeight: '44px',
                            boxSizing: 'border-box',
                            background: 'white',
                            border: `1px solid ${config.colors.border}`,
                            borderRadius: vnode.attrs.style?.borderRadius || config.borderRadius,
                        }
                    },
                    onpointerdown: (e)=>{
                        if (!active) return
                        e.preventDefault()

                        step(direction, vnode.attrs)
                        addEventListener('pointerup', stop)
                        addEventListener('pointercancel', stop)

                        timeout = setTimeout(() => {
                            repeat(vnode.attrs, 100)
                            timeout = setTimeout(() => repeat(vnode.attrs, 10), 2500)
                        }, 300)
                    },
                }, m(SVGIcon, {
                    icon: direction > 0 ? 'add' : 'minus',
                    width: iconSize,
                    height: iconSize,
                    color: !active ? 'lightgrey' : bigButtons ? 'black' : direction > 0 ? config.colors.green : config.colors.red,
                }))
            }
        }
    }
}


function HtmlIntegerInput(){ 

    let inputStyle = `line-height: 1.21428571em;
        padding: .67857143em 1em;
        font-size: 1em;
        background: #fff;
        border: 1px solid rgba(34, 36, 38, .15);
        color: rgba(0, 0, 0, .87);
        border-radius: .28571429rem;
        -webkit-box-shadow: 0 0 0 0 transparent inset;
        box-shadow: 0 0 0 0 transparent inset;`

    let on = false;

    return {
        view: (vnode)=>{
            let { data, name, max, min=0, label, onchange, jump=1, required } = vnode.attrs
            

            console.log('redraw', data[name], data && name && data[name])

            return [
                m(FlexCol,
                    label ? m(FormLabel, {required:required}, label) : null,


                    m("div",{style: inputStyle}, 
                        m(FlexRow,{alignItems:'center',justifyContent:'space-between'},
                            m("div",
                                data && name != undefined && data[name] != undefined ? data[name]: 0,
                                // se le puede pasar elementos dentro
                                vnode.children 
                            ),

                            m(FlexRow,{gap:'1em'},
                                m(Tappable,{
                                    icon:'remove',
                                    color: data[name] && data[name] > 0 && data[name]>min ? 'black' : 'lightgrey',
                                    onclick:(e)=>{
                                        if((min == undefined || data[name]>min) &&  data[name] && data[name] > 0){
                                            data[name] -= jump
                                            
                                            if(onchange) onchange(-1)
                                        }
                                    }
                                }, m(Text,{fontSize:'1.3rem'}, '-') ),

                                m(Tappable,{
                                    icon:'add',
                                    color: max !=undefined && (data[name] == max || max == 0) ? 'lightgrey': 'black',
                                    onclick:(e)=>{
                                        if(!data[name]) data[name] = 0

                                        if(max == undefined || data[name] < max){
                                            data[name] += Number(jump)
                                            console.log('data[name]', data[name])
                                            if(onchange) onchange(1)
                                        }
                                    }
                                }, m(Text,{fontSize:'1.3rem'}, '+'))
                            )
                        )
                    )
                )
            ]
        }
    }
}



function InfoTooltip(){
    let showingInfo
    let hovered = false

    const positions = {
        top: {
            left: "50%",
            transform: "translateX(-50%)",
            bottom: "100%",
            marginBottom: "6px",
        },

        top_left: {
            right: "100%",
            bottom: "100%",
            marginBottom: "6px",
        },
    }

    function triggerStyle() {
        return {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            border: `1px solid ${hovered || showingInfo ? "#cbd5e1" : "#e2e8f0"}`,
            color: hovered || showingInfo ? "#64748b" : "#94a3b8",
            fontSize: "8px",
            fontWeight: 700,
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            lineHeight: 1,
            cursor: "help",
            background:'white',
            flexShrink: 0,
            userSelect: "none",
            position: "relative",
            boxSizing: "border-box",
            marginLeft: "4px",
            transition: "color 0.15s, border-color 0.15s",
        }
    }

    

    return {
        view:(vnode)=>{
            let { text, inverted = false, position, style = {}, icon, height, iconColor} = vnode.attrs
            const content = text || vnode.children

            return m(Tappable, {
                onhover: (isHovered) => {
                    hovered = isHovered
                    showingInfo = isHovered
                    m.redraw()
                },
                style: {
                    ...triggerStyle(),
                    ...style
                },
            },
                icon ? m(SVGIcon, {icon:icon, color:iconColor})
                : "i",
                m("span", {
                    style: {
                        pointerEvents: "none",
                        position: "absolute",
                        display: showingInfo ? "block" : "none",
                        textTransform: "none",
                        textAlign: "left",
                        whiteSpace: "normal",
                        fontSize: "0.8125rem",
                        lineHeight: 1.45,
                        maxWidth: "280px",
                        minWidth: "160px",
                        border: inverted ? "none" : "1px solid #e2e8f0",
                        background: inverted ? "rgba(15, 23, 42, 0.92)" : "#ffffff",
                        color: inverted ? "#f8fafc" : "#334155",
                        padding: "8px 10px",
                        borderRadius: "6px",
                        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.12)",
                        zIndex: 100000,
                        ...(positions[position] || positions['top']),
                    },
                }, m.trust(content))
            )
        }
    }
}
