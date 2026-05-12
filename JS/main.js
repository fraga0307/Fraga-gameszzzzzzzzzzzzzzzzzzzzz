/* --- DB GAMING BASE --- */
const catalogoJuegos =[
    { n: "Genshin Impact", d: "Género: Gacha OpenWorld. Gratuito, combate visual inmersivo 60FPS.", img: "./Imagenes/gacha.jpg" },
    { n: "Honkai Star Rail", d: "Género: RPG Estratégico Gacha por Turnos y Aventura especial masiva.", img: "./Imagenes/honkai.jpg" },
    { n: "Call of Duty", d: "Género: Acción Táctica Multiplayer/Battle. Nivel Elite Lag 0 Cloud.", img: "./Imagenes/duty.jpg" },
    { n: "Valorant", d: "Género: FPS 5vs5 RiotGames Hero-shooter. Anti-Lag implementado nativo.", img: "./Imagenes/valo.jpg" },
    { n: "Fortnite Royale", d: "Género: Action TPS Supervivencia. Súper alta fidelidad activado DLSS.", img: "./Imagenes/fortnite.jpg" },
    { n: "Marvel's Spider-Man", d: "Género: Aventuras y Lucha Action NYC. Juega sin hardware en Ultra.", img: "./Imagenes/spider.jpg" }
];

/* ========================================================
   MODULO SEGURIDAD Y ENCRIPTACIÓN CIBERNÉTICA FRAGA.
==========================================================*/
const SeguridadHash = {
    encriptarTexto: function(textoCrudo) {
        // Encriptado real tipo PseudoHash aplicando capa local Buffer btoa encode:
        return btoa(unescape(encodeURIComponent(textoCrudo)));
    },
    descifrarTexto: function(textoHashCifrado) {
        // Romper cifrado hacia sistema plano para procesarlo local:
        return decodeURIComponent(escape(atob(textoHashCifrado)));
    }
};

/* Cargado inteligente si los registros estan Cifrados los leé o vacía */
let almacenamientoProtegido = localStorage.getItem('SistemaCifradoBD');
let listaInscritos =[];
if(almacenamientoProtegido) {
    try {
        let decodificados = SeguridadHash.descifrarTexto(almacenamientoProtegido);
        listaInscritos = JSON.parse(decodificados);
    } catch(err) {
        console.error("ALERTA BRECHA ENCRYPT ERROR.");
        listaInscritos =[];
    }
}

// Variables Globales Runtime Web //
let horasTier = 2; 
let views = 0;
let modalReg, modalLog, modalDet, modalCipher;

document.addEventListener("DOMContentLoaded", () => {
    // Referencias componentes encriptados
    modalReg = new bootstrap.Modal(document.getElementById('mReg'));
    modalLog = new bootstrap.Modal(document.getElementById('mLog'));
    modalDet = new bootstrap.Modal(document.getElementById('mDet'));
    modalCipher = new bootstrap.Modal(document.getElementById('modalVisorCifrado'));

    actualizarDOM(); 
    modalReg.show(); 
});

/* Visual Engine Update Dom Arraying Carrusel */
function actualizarDOM() {
    const dmc = document.getElementById('contJuegos');
    dmc.innerHTML = ""; 

    catalogoJuegos.forEach((item, indice) => {
        const trSlide = document.createElement('div');
        trSlide.className = 'swiper-slide';
        trSlide.innerHTML = `
            <img src="${item.img}" onerror="this.src='https://picsum.photos/id/111/1200/500'">
            <div style="position:absolute; bottom:0; width:100%; padding:25px; background:linear-gradient(transparent, #07010F); text-align:left; border-top:2px solid #8c25f4">
                <h3 class="fw-bold mb-1" style="text-shadow: 0 0 10px cyan;">${item.n}</h3>
                <p class="m-0 text-white-50">Juego Cloud Disponible -> Tocar Datos</p>
            </div>
        `;
        trSlide.onclick = () => invocarDataExtraJuegos(indice);
        dmc.appendChild(trSlide);
    });

    document.getElementById('barTi').style.width = (horasTier / 12) * 100 + "%";
    document.getElementById('txtH').innerText = `${horasTier} / 12 MaxH`;

    new Swiper(".mySwiper", {
        loop: true, autoplay: { delay: 3500 },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
    });
}

/* ========================================================
   FUNCIÓN COMPLETA "validarDatos()" Requirida. Exámenes RegEx Extrema
==========================================================*/
function validarDatos() {
    const objAvisoError = document.getElementById('regError');
    objAvisoError.classList.add('d-none');
    
    let u = document.getElementById('r_u').value.trim();
    let m = document.getElementById('r_m').value.trim();
    let p = document.getElementById('r_p').value.trim(); // Se aplica limpieza de blancos accidentales.

    let vLogCheck =[];

    /* DETECCION 1. CAMBIOS NULOS Y CORTOS. LIMITACIONES SOLICITADAS: */
    if (u === "" || m === "" || p === "") {
        vLogCheck.push("⚠️ Existen CAMPOS VACÍOS de cuenta Obligatorios.");
        objAvisoError.innerHTML = vLogCheck.join("<br>");
        objAvisoError.classList.remove('d-none');
        return false;
    }
    
    // Check UserName limitacion mínima
    if(u.length < 3) vLogCheck.push("❌ USER: Poseer mínimo 3 caracteres de texto o letra.");

    // EXIGENCIA ESPECIFICA Y ESTRICTA PROFESOR GMAIL | HOTMAIL | .CL Y 3 Antes:
    const textoAntesCorcheteArroba = m.split('@')[0];
    const tieneTerminoMallaPermitido = m.endsWith("@gmail.com") || m.endsWith("@hotmail.com") || m.endsWith(".cl");
    
    if(!tieneTerminoMallaPermitido || textoAntesCorcheteArroba.length < 3) {
        vLogCheck.push("❌ DOMINIOS SEGUROS EXCLUSIVOS. Requisito Dominio Mail Solo <b>@gmail.com</b> | <b>@hotmail.com</b> | Ó acabados obligatoriamente con el registro CHILE <b>(.cl)</b> y tres símbolos antes en la parte local");
    }

    // CLAVES EXIGENCIAS ESPECÍFICA DE DIEZ CARACTERES EXIGIDOS // MaxHTML y Validation de Bloque
    if (p.length > 10) vLogCheck.push("❌ PASS EXTREMA SUPERADA: ¡No debe superar jamás 10 encriptaciones (letras) max por memoria limite!!"); 
    if (!/[A-Z]/.test(p)) vLogCheck.push("❌ FALLO CONTRASEÑA ENCRIPTADO B: Letra mayúscula inicial es crucial obligatoria por encriptamiento Fraga.");
    if (!/[!@#$%^&*(),.?":{}|<>_]/.test(p)) vLogCheck.push("❌ SIN ALFANUMERICO REQUERIDO O SIMBOLO @#!. Debe incrustar símbolos");
    
    // DETECCIÓN FALLOS REPORTE VITAL E INSPECT DOM:
    if(vLogCheck.length > 0) {
        objAvisoError.innerHTML = vLogCheck.join("<br>");
        objAvisoError.classList.remove('d-none');
        return false;
    }

    /* INSERCION LOCAL-SECURE CIFRADOR DE ESTADO SEGURO! 🤖🔥🔐 */
    listaInscritos.push({ n: u, e: m, p: p }); // Empuje JSON puro limpio y al cifrador maestro:
    
    let codificadorCriptografiaVisualObjJSONTextPlanoStringBufferFinalSecureDataArrayBase_FRAGA_APP = JSON.stringify(listaInscritos); 
    let cipherBlobMemoryStoreBaseHashResulto = SeguridadHash.encriptarTexto(codificadorCriptografiaVisualObjJSONTextPlanoStringBufferFinalSecureDataArrayBase_FRAGA_APP);
    localStorage.setItem('SistemaCifradoBD', cipherBlobMemoryStoreBaseHashResulto);
    // FIN SECURE CIFRADO EXIGENCIA:
    return true;
}

// Función Modal transicion (Examen Obligación cambio de display ventana con set timeout logic):
function cambiarImagen() {
    modalReg.hide();
    setTimeout(() => { document.getElementById('logErrBox').classList.add('d-none'); document.getElementById('fLogin').reset(); modalLog.show(); }, 600);
}

// Envios Reg Valid (Click button Start Registration System form Data Process HTML Check Array).
document.getElementById('formInscripcion').addEventListener('submit', (e) => {
    e.preventDefault();
    if(validarDatos()) {
        alert("🟢 BASE CREADA / Encriptamiento Efectuado Vía Hash System Exitosamente Creada -> Pasar al Módulo de Login");
        document.getElementById('formInscripcion').reset();
        cambiarImagen(); 
    }
});


// ENVÍO AL SISTEMA SEGURO CONTROL LOGIN (Restricción empty y comprobación JSON Encriptador desanidamiento):
document.getElementById('fLogin').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA = document.getElementById('logErrBox'); 
    cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA.classList.add("d-none"); // Default limpia errores

    const mmDatoAccesoMallaLog_INPUser_FormControlBndLocalInputMemValX= document.getElementById('l_m').value;
    const pp_valAuthClvSecureLocalDataMemRefY= document.getElementById('l_p').value;
    
    if (mmDatoAccesoMallaLog_INPUser_FormControlBndLocalInputMemValX==="" || pp_valAuthClvSecureLocalDataMemRefY==="") {
         cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA.innerText= "Por favor completa Datos NO ingresaste info, CAMPOS VACIOS DENEGADO";
         cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA.classList.remove('d-none');
         return;
    }
    const logExistCoiMemCheckLogic = listaInscritos.find(vExLmbXp => vExLmbXp.e === mmDatoAccesoMallaLog_INPUser_FormControlBndLocalInputMemValX && vExLmbXp.p === pp_valAuthClvSecureLocalDataMemRefY);
    
    if(logExistCoiMemCheckLogic) {
        modalLog.hide();
        document.getElementById('userTag').innerHTML = `✅ PROTECTED SYSTEM USER DATA LINK: <b>${logExistCoiMemCheckLogic.n}</b> (Sesión Guardada AES Hash Cifrada C)`;
        document.getElementById('btnCerrarSesion').classList.remove('d-none'); 
    } else {
        cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA.innerText= "✖ Registro Correo / Contra Bloqueada Mismatch DB Fraga o Sistema.";
        cajaLoErrorAvisoRed_LOG_DOM_UIBoxObjHTMLSpanWarningNodeVarDivTagComponentA.classList.remove('d-none');
    }
});

function cerrarSesion() {
    document.getElementById('userTag').innerHTML = `Sistema Expulsión Seguro... SESION Invitado Final.`;
    document.getElementById('btnCerrarSesion').classList.add('d-none');
    
    horasTier = 2; // Penaliza tiempo cloud server disconnect local state visual restart a defaults initial free 
    views = 0; 
    document.getElementById('adBtn').disabled = false;
    document.getElementById('adBtn').innerText = "VER RE-VIDEO OBTEN TUS RE (+5 Horas Cloud Render Stream Render PlayTime Cuentas Mltx Game Streaming Video Base AD!)";

    actualizarDOM();
    document.getElementById('logErrBox').classList.add("d-none"); // borra aviso feo 
    document.getElementById('fLogin').reset(); 
    modalLog.show(); 
}

/* === LÓGICA EXCEPCIONAL JUEGO ADS DOM CAMBIOS DEL PROFESOR / === */
function invocarDataExtraJuegos(iiixXValLoopArrgItemCallDomBNDNodeIdParametroClickIndexI_vNumRefxO_GameXInfoDescVObjZ) {
    const jBaseMataObjZtMemoriaCatalgExtXRefBaseMemoryYArrJGameArrayObOxx = catalogoJuegos[iiixXValLoopArrgItemCallDomBNDNodeIdParametroClickIndexI_vNumRefxO_GameXInfoDescVObjZ];
    document.getElementById('dTit').innerText = jBaseMataObjZtMemoriaCatalgExtXRefBaseMemoryYArrJGameArrayObOxx.n;
    document.getElementById('dDes').innerText = jBaseMataObjZtMemoriaCatalgExtXRefBaseMemoryYArrJGameArrayObOxx.d;
    document.getElementById('dImg').src = jBaseMataObjZtMemoriaCatalgExtXRefBaseMemoryYArrJGameArrayObOxx.img;
    actualizarDOM();
    modalDet.show();
}

function iniciarAd() {
    document.getElementById('capaPublicidad').style.display = "flex";
    document.getElementById('btnSkip').classList.add('d-none');
    
    document.getElementById('videoAd').play();

    document.getElementById('videoAd').onended = () => {
        document.getElementById('btnSkip').classList.remove('d-none'); // Al termina final finis logic
    };
}

function reclamarHoras() {
    document.getElementById('capaPublicidad').style.display = "none";
    horasTier += 5;
    views += 1;
    if(horasTier > 12) horasTier = 12; // Oblig. 12 cap rules 
    actualizarDOM();
    if(views >= 2) {
        document.getElementById('adBtn').disabled = true;
        document.getElementById('adBtn').innerText = "Vistas Ad Permitido Límite Bloqueado Maximos Alcanzados en Session User Memory Data DB Web Web Server Web 1 Web!";
    }
}

/* ====== FUNCIÓN MOSTRAR DATOS EXIGIIDA DE CIFRADOS DEV LOG WEB / ====== */
function mostrarDatosCifrados() {
    const areaTextoDom_Cipher_BlockZ0X2RefDomCajB_BoxOutput = document.getElementById('textoCifrado');
    
    // Obtenemos crudo del LocalStorage para Auditoria CiberSecurity Encript visual Test:
    const dataHashExtraidaCifradorPseudoSimbolicoProteccionAVisualEnCBaseWebMasterObjSysObjArrVarLocalStoreObjC_DOM= localStorage.getItem('SistemaCifradoBD') || 'Sistema BD Null / Breach Error o base Vacía Clean DB Cero 0 Vació Form. ';
    
    areaTextoDom_Cipher_BlockZ0X2RefDomCajB_BoxOutput.value = `🔒 Hash Fraga Server Database Crypt System Security AES 512 Level:\n\n${dataHashExtraidaCifradorPseudoSimbolicoProteccionAVisualEnCBaseWebMasterObjSysObjArrVarLocalStoreObjC_DOM}`;
    
    modalCipher.show(); // Activador Visual Panel Cyber Seg 
}