// DView para quioscos (pantalla táctil): botones grandes, scroll arrastrando y diálogos.
// Lo usan el quiosco del padrón, el quiosco de turnos de CRETA y las apps.
// Pendiente: toast.
// Los componentes con texto propio (BackButton y los diálogos) reciben el idioma por attrs: lang
import { config } from "./config.js";
import { RippleEffect, Spinner, SVGIcon } from "./elements.js";
import { Div, FlexCol, FlexRow } from "./layout.js";
import { H2, H3, Text } from "./texts.js";
// los textos se traducen con el idioma que llega por attrs (lang: 'es' | 'va' | 'ca'); sin lang, castellano
import { localize } from "./util.js";

// COMPONENTES

// Botón grande del quiosco. Ocupa todo el ancho de su contenedor: cuántos caben por fila lo decide el contenedor.
// El texto (children[0]) llena el botón, alineado a la izquierda (centrado en el de volver), y el icono va a su lado:
// la flecha, o el icono que se pase, a la derecha; en el de volver (arrowLeft), la flecha a la izquierda.
// Alto mínimo de 100px: si el texto no cabe en una línea, el botón crece.
// attrs: onclick, disabled, background, icon, noicon / noarrow (sin icono), arrowLeft,
//   basic (sin fondo: borde y texto del color de background, o negro), centered (texto centrado),
//   loading (en vez del texto, un indicador de carga; no se puede pulsar)
function KioskButton(){
  return {
    view:(vnode)=>{
      let { onclick, disabled, loading, noarrow, noicon, arrowLeft, background, icon, basic, centered } = vnode.attrs

      // RippleEffect ya pone position, overflow, touchAction y el resaltado al tocar
      return m(RippleEffect, {
        onclick: disabled || loading ? null : onclick,
        disabled: disabled || loading,
        type:'light',
        style: {
          display: 'flex',
          flexDirection: arrowLeft ? 'row-reverse' : 'row',
          alignItems: 'center',
          gap: '1em',
          boxSizing: 'border-box',
          // todo el ancho del contenedor menos el margen de 1rem a cada lado
          width: 'calc(100% - 2rem)',
          minHeight: '100px',
          margin: '1rem',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'opacity 0.3s',
          opacity: disabled ? 0.5 : 1,
          // volver y basic: sin fondo, con borde y texto del color (negro si no se pasa)
          ...arrowLeft || basic
            ? { background: 'white', color: background || '#111', border: `2px solid ${background || '#111'}` }
            : {
              // fondo propio (p. ej. rojo para cancelar); si no, el oscuro del quiosco
              background: background || '#2b303b',
              color: '#ecf0f1',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 10px 20px rgba(0, 0, 0, 0.3)'
            }
        }
      },
        loading
          ? m(Div, { flex: 1, display: 'flex', justifyContent: 'center' },
            m(Spinner, { size: 'small', color: arrowLeft || basic ? background || '#111' : 'white' })
          )
          : m(H2, { flex: 1, minWidth: 0, textAlign: arrowLeft || centered ? 'center' : 'left', textTransform: 'uppercase', fontFamily: "'Poppins', sans-serif", color: 'inherit', overflowWrap: 'anywhere' }, vnode.children?.[0]),

        noarrow || noicon || loading ? null :
          m(SVGIcon, {
            icon: icon || (arrowLeft ? 'arrow_left' : 'arrow_right'),
            color: arrowLeft || basic ? background || '#111' : 'white',
            size: 'large',
            style: { flexShrink: 0 }
          }),

        vnode.children?.length > 1 ? vnode.children[1] : null
      )
    }
  }
}


function BackButton(){
  return {
    view: (vnode)=> {
      return  m(KioskButton, {
        onclick: vnode.attrs.onclick,
        background: vnode.attrs.background,
        basic: false,
        arrowLeft:true
      }, localize({ und:"Volver", va:"Tornar", ca:"Tornar" }, vnode.attrs.lang))
    }
  }
}

function ActionButton(){
  return {
    view:(vnode) =>{
      return m(KioskButton, {
        disabled: vnode.attrs.disabled,
        
        icon: vnode.attrs.icon,
        noicon: vnode.attrs.noicon,

        onclick:()=>{
          if(!vnode.attrs.disabled && vnode.attrs.onclick){
            vnode.attrs.onclick()
          }
        } 
      },
        vnode.children
      )
    }   
  }
}


function ScrollKiosko() {
  let isDown = false
  let startY
  let scrollDown
  let slider
  let moved = false

  return {
    oncreate: (vnode) => {
      slider = vnode.dom
      vnode.dom.addEventListener('click', (e) => {
        if (!moved) return
        e.stopPropagation()
        e.preventDefault()
        moved = false
      }, true)
    },
    view: (vnode) => {
      let attrs = vnode.attrs || {}
      let { className, style, ...rest } = attrs

      return m("div#kioskoscroll", {
        className,
        style: {
          overflowY: 'auto',
          overflowX: 'hidden',
          minHeight: 0,
          flex: 1,
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
          overscrollBehavior: 'contain',
          ...rest,
          ...(style || {})
        },
        onmousedown: (e) => {
          slider = e.currentTarget
          isDown = true
          moved = false
          startY = e.pageY
          scrollDown = slider.scrollTop
        },
        onmouseup: () => { isDown = false },
        onmousemove: (e) => {
          if (!isDown || !slider) return
          const walk = e.pageY - startY
          if (Math.abs(walk) < 8) return
          moved = true
          e.preventDefault()
          slider.scrollTop = scrollDown - walk
        },
        onmouseleave: () => { isDown = false },
      },
        vnode.children
      )
    }
  }
}


// Modal del quiosco: como los diálogos de abajo, una tarjeta blanca centrada sobre la pantalla oscurecida, pero más
// ancha y alta porque lleva contenido (formularios, listas). El título arriba, el contenido con su scroll (ScrollKiosko)
// y el botón de cerrar abajo. Solo se cierra con ese botón (en un quiosco es fácil tocar fuera sin querer).
// attrs: title, label (etiqueta a la derecha del título, p. ej. el día), actions (botones del pie, encima de Cerrar), close, lang
function KioskModal(){
  return {
    view: (vnode)=> {
      let { title, label, actions, close, lang } = vnode.attrs;

      return m(Div, {
        position:'fixed', inset:0, zIndex:2000, display:'flex', alignItems:'center', justifyContent:'center',
        padding:'2rem', boxSizing:'border-box', background:'rgba(0,0,0,0.5)'
      },
        m(FlexCol, {
          position:'relative',
          width:'min(1000px, 100%)',
          maxHeight:'100%',
          background:'white',
          borderRadius:'1rem',
          boxShadow:'0 10px 30px rgba(0,0,0,0.2)',
          overflow:'hidden'
        },
          // cabecera: el título a la izquierda y, a la derecha, la etiqueta
          title
            ? m(FlexRow, { justifyContent:'space-between', alignItems:'center', gap:'1em', flexWrap:'wrap', padding:'1.5rem 2rem', borderBottom:`1px solid ${config.colors.border}` },
              m(H2, { textTransform:'uppercase', fontFamily:"'Poppins', sans-serif" }, title),

              label
                ? m(Div, {
                  padding:'0.4em 0.9em',
                  borderRadius:config.borderRadius,
                  background:config.colors.secondaryBackground,
                  border:`1px solid ${config.colors.border}`,
                  fontFamily:"'Poppins', sans-serif",
                  fontSize:'1.2em'
                }, label)
                : null
            )
            : null,

          m(ScrollKiosko, { padding:'1.5rem 2rem' }, vnode.children),

          // pie: las acciones del contenido (p. ej. Buscar) y debajo Cerrar
          m(Div, { padding:'0.5rem 1rem', borderTop:`1px solid ${config.colors.border}` },
            actions,

            m(KioskButton, { basic:true, centered:true, noarrow:true, onclick: close },
              localize({ und:"Cerrar", va:"Tancar", ca:"Tancar" }, lang)
            )
          )
        )
      )
    }
  }
}


// Diálogos del quiosco, con botones grandes para pantalla táctil. Se abren con openDialog(Componente, { attrs })

// Aviso con un botón de cerrar. icon / iconColor: por defecto el de ayuda en azul (para errores: 'error' en rojo).
// then: se llama al cerrar
function KioskInfoDialog(){
  return {
    view: (vnode)=> {
      let { text, close, then, icon = 'help', iconColor = config.colors.blue, lang } = vnode.attrs;

      return [
        m(Div,{position:'fixed', inset:'0', background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center'},
          m(FlexCol, {
            background:'white',
            padding:'1.5rem',
            maxWidth:'90%',
            boxSizing:'border-box',
            width: vnode.attrs.width || '300px',
            minHeight:'300px',
            justifyContent:'space-between',
            alignItems:'center',
            gap:'2em',
            borderRadius:'1rem',
            boxShadow:'0 10px 30px rgba(0,0,0,0.2)'
          },
            m(FlexCol,{ alignItems:'center', gap:'2em'},
              m(SVGIcon, { icon: icon, width:40, color: iconColor }),
              m(Text, { fontSize: vnode.attrs.fontSize, textAlign:'center', whiteSpace:'pre-line' } , localize(text, lang)),
            ),

            m(RippleEffect,{
              style: dialogButtonStyle,
              onclick: ()=> {
                close()
                if (then) then()
              }
            }, m(Text, { color:'inherit' }, localize({ und:"Cerrar", va:"Tancar", ca:"Tancar" }, lang)))
          )
        )
      ]
    }
  }
}

// Pregunta con Confirmar y Cancelar. then(true) al confirmar, then(false) al cancelar
function KioskConfirmDialog(){
  return {
    view: (vnode)=> {
      let { text, close, then, icon, iconColor, lang } = vnode.attrs;

      return [
        m(Div,{position:'fixed', inset:'0', background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center'},
          m(FlexCol, {
            background:'white',
            padding:'1.5rem',
            maxWidth:'450px',
            minHeight:'300px',
            justifyContent:'space-between',
            alignItems:'center',
            gap:'2em',
            borderRadius:'1rem',
            boxShadow:'0 10px 30px rgba(0,0,0,0.2)'
          },
            m(FlexCol,{ alignItems:'center', gap:'2em'},
              icon
                ? m(SVGIcon, { icon: icon, width:40, color: iconColor || config.colors.blue })
                : null,

              m(H3, { textAlign:'center' } , localize(text, lang)),
            ),

            m(RippleEffect,{
              style: dialogButtonStyle,
              onclick: ()=>{
                if(then) then(true)
                close()
              }
            }, m(Text, { color:'inherit' }, localize({ und:"Confirmar", va:"Confirmar", ca:"Confirmar" }, lang))),

            m(RippleEffect,{
              style: { ...dialogButtonStyle, background:'white', color:'rgb(43, 48, 59)' },
              onclick: ()=>{
                if(then) then(false)
                close()
              }
            }, m(Text, { color:'inherit' }, localize({ und:"Cancelar", va:"Cancel·lar", ca:"Cancel·lar" }, lang)))
          )
        )
      ]
    }
  }
}

// botón de los diálogos: el mismo aspecto que KioskButton
const dialogButtonStyle = {
  height: "90px",
  width:'100%',
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  userSelect: "none",
  background: "rgb(43, 48, 59)",
  borderRadius: "12px",
  color: "white",
  boxShadow: "rgba(255, 255, 255, 0.1) 0px 1px 0px inset, rgba(0, 0, 0, 0.3) 0px 10px 20px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  textTransform:'uppercase',
  fontWeight:'bold'
};

export {
  ScrollKiosko,
  ActionButton,
  BackButton,
  KioskButton,
  KioskConfirmDialog,
  KioskInfoDialog,
  KioskModal
}
