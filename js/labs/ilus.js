/* Dibujos de vista previa de los simuladores (pantalla «Simuladores»).
   Cada uno es un SVG de 150×80 con las clases .a (trazo), .pen (violeta), .dash, .hl, .f, .o. */
(function () {
  const S = body => '<svg viewBox="0 0 150 80" aria-hidden="true">' + body + '</svg>';
  window.LILL = {
    unidades: S('<rect class="o" x="8" y="22" width="134" height="26" rx="4"/><path class="a" d="M24 22v9M40 22v13M56 22v9M72 22v13M88 22v9M104 22v13M120 22v9"/><text x="75" y="68" class="mono">m ⇄ ft</text>'),
    vectores3d: S('<path class="a" d="M30 62h92M30 62V10M30 62L12 74"/><path class="a pen" d="M30 62L82 28M30 62l64 6"/><path class="a dash" d="M82 28l12 40"/><circle class="f" cx="30" cy="62" r="3"/>'),
    encuentro: S('<path class="a" d="M6 58h138"/><rect class="hl" x="16" y="42" width="30" height="12" rx="3"/><rect class="o" x="104" y="42" width="30" height="12" rx="3"/><circle cx="26" cy="58" r="3"/><circle cx="38" cy="58" r="3"/><circle cx="114" cy="58" r="3"/><circle cx="126" cy="58" r="3"/><path class="a pen" d="M52 48h22M74 48l-5-4M74 48l-5 4"/><path class="a dash" d="M75 14v44"/>'),
    mruv: S('<path class="a" d="M14 68V10M14 68h124"/><path class="a pen" d="M14 62L50 30H88L124 54"/><path class="a dash" d="M50 30V68M88 30V68"/>'),
    caida: S('<path class="a" d="M10 72h130"/><circle class="f" cx="75" cy="12" r="6"/><circle cx="75" cy="34" r="6"/><circle class="hl" cx="75" cy="62" r="6"/><path class="a dash" d="M75 19v8M75 41v14"/>'),
    tiro3d: S('<path class="a" d="M8 70h134"/><path class="a pen" d="M12 68Q75 -14 138 68"/><circle class="f" cx="12" cy="68" r="4"/><path class="a dash" d="M75 27V68"/>'),
    circular: S('<circle cx="75" cy="40" r="28"/><circle class="f" cx="99" cy="26" r="5"/><path class="a pen" d="M75 40L99 26"/><path class="a dash" d="M99 26l10 17"/>'),
    rio: S('<path class="a" d="M6 20h138M6 64h138"/><path class="a dash" d="M24 56l80-30"/><path class="a pen" d="M24 56h44M24 56l40-22"/><rect class="hl" x="14" y="54" width="18" height="8" rx="3"/><path class="a" d="M108 44h26M134 44l-5-4M134 44l-5 4"/>'),
    plano: S('<path class="a" d="M10 68h130M10 68L112 28"/><rect class="hl" x="49" y="35" width="22" height="14" rx="2" transform="rotate(-21.8 60 42)"/><path class="a pen" d="M60 42v24"/>'),
    poleas: S('<circle cx="75" cy="20" r="9"/><path class="a" d="M66 20V58M84 20V46"/><rect class="hl" x="55" y="58" width="22" height="14" rx="2"/><rect class="o" x="76" y="46" width="16" height="12" rx="2"/>'),
    curva3d: S('<path class="a" d="M8 60Q75 12 142 60M8 72Q75 24 142 72"/><rect class="hl" x="62" y="24" width="22" height="10" rx="3" transform="rotate(-4 73 29)"/><path class="a pen" d="M73 38v18"/>'),
    trabajo: S('<path class="a" d="M8 62h134"/><rect class="hl" x="36" y="38" width="32" height="24" rx="3"/><path class="a pen" d="M70 50h44M114 50l-7-5M114 50l-7 5"/><path class="a dash" d="M36 70h32"/>'),
    montana3d: S('<path class="a pen" d="M6 20Q40 20 52 56Q66 84 80 56Q94 28 108 40Q124 54 144 54"/><circle class="f" cx="22" cy="21" r="5"/>'),
    resorte: S('<path class="a" d="M10 22v36M10 40h14l5-14 10 28 10-28 10 28 10-28 10 28 10-28 5 14h10"/><rect class="hl" x="104" y="26" width="26" height="28" rx="3"/>'),
    cm: S('<circle cx="40" cy="40" r="10"/><circle class="hl" cx="105" cy="40" r="16"/><path class="a" d="M50 40h39"/><path class="a pen" d="M83 35l10 10M93 35L83 45"/>'),
    choques: S('<circle class="hl" cx="50" cy="40" r="16"/><circle cx="102" cy="40" r="16"/><path class="a pen" d="M8 40h22M30 40l-6-5M30 40l-6 5"/><path class="a" d="M122 40h20"/>'),
    billar3d: S('<rect class="o" x="12" y="14" width="126" height="52" rx="8"/><circle class="hl" cx="50" cy="44" r="7"/><circle cx="90" cy="34" r="7"/><circle cx="108" cy="52" r="7"/><path class="a pen dash" d="M57 42L83 36"/>'),
    nudo: S('<path class="a" d="M75 44L34 12M75 44L116 12M75 44V62"/><circle class="f" cx="75" cy="44" r="4"/><rect class="hl" x="65" y="62" width="20" height="13" rx="2"/>'),
    viga: S('<rect class="o" x="14" y="34" width="122" height="10"/><path class="a" d="M24 44l-10 20h20zM126 44l-10 20h20z"/><path class="a pen" d="M75 6v22M75 28l-5-6M75 28l5-6"/>'),
    inercia3d: S('<circle cx="75" cy="40" r="28"/><circle class="hl" cx="75" cy="40" r="10"/><path class="a" d="M75 12v18M75 50v18M47 40h18M85 40h18"/>'),
    polea3d: S('<circle class="hl" cx="75" cy="26" r="16"/><circle class="f" cx="75" cy="26" r="2"/><path class="a" d="M59 26v34M91 26v22"/><rect class="o" x="52" y="60" width="14" height="12" rx="2"/><rect class="o" x="84" y="48" width="14" height="10" rx="2"/>'),
    rodadura3d: S('<path class="a" d="M10 22L140 66"/><circle class="hl" cx="61" cy="31" r="9"/><path class="a pen" d="M68 40l16 6M84 46l-6-1M84 46l-3-5"/>'),
    patinadora3d: S('<circle class="f" cx="75" cy="14" r="6"/><path class="a" d="M75 20v30M75 28l-22 6M75 28l22 6M75 50l-8 20M75 50l8 20"/><path class="a pen dash" d="M36 70Q75 84 114 70"/>'),
    giroscopo3d: S('<circle cx="75" cy="38" r="22"/><circle class="hl" cx="75" cy="38" r="6"/><path class="a" d="M75 60v12M57 72h36"/><path class="a pen" d="M75 14V4M75 4l-4 5M75 4l4 5"/>'),
    mas: S('<path class="a dash" d="M6 40h138"/><path class="a pen" d="M6 40Q27 4 48 40T90 40T132 40"/>'),
    pendulo3d: S('<path class="a" d="M20 8h110M75 8L108 54"/><circle class="hl" cx="108" cy="58" r="8"/><path class="a dash" d="M75 8V72"/><path class="a pen dash" d="M42 64Q75 82 108 66"/>'),
    traccion: S('<path class="a" d="M14 68V10M14 68h124"/><path class="a pen" d="M14 68L50 20Q64 12 80 16T112 30"/><path class="a dash" d="M50 20V68"/>'),
    onda: S('<path class="a dash" d="M6 40h138"/><path class="a pen" d="M6 40Q22 6 38 40T70 40T102 40T134 40"/><path class="a" d="M38 64h32M38 64l5-4M38 64l5 4M70 64l-5-4M70 64l-5 4"/>'),
    estacionarias: S('<path class="a pen" d="M10 40Q42 6 75 40T140 40"/><path class="a" d="M10 40Q42 74 75 40T140 40"/><circle class="f" cx="10" cy="40" r="3"/><circle class="f" cx="75" cy="40" r="3"/><circle class="f" cx="140" cy="40" r="3"/>'),
    tanque: S('<rect class="hl" x="31" y="30" width="88" height="40"/><path class="a" d="M30 8v62h90V8"/><path class="a dash" d="M31 30h88"/><path class="a pen" d="M122 50h16M138 50l-5-4M138 50l-5 4"/>'),
    prensa: S('<path class="a" d="M20 32v36h110V32"/><rect class="o" x="24" y="20" width="18" height="12"/><rect class="hl" x="92" y="12" width="34" height="20"/><path class="a pen" d="M33 4v10M33 14l-4-5M33 14l4-5"/>'),
    arquimedes3d: S('<rect class="o" x="12" y="42" width="126" height="32" rx="4"/><rect class="hl" x="56" y="32" width="38" height="24" rx="3"/><path class="a dash" d="M12 42h126"/><path class="a pen" d="M75 58V24M75 24l-5 6M75 24l5 6"/>'),
    venturi: S('<path class="a" d="M6 18H44Q56 18 62 30H88Q94 18 106 18H144M6 62H44Q56 62 62 50H88Q94 62 106 62H144"/><path class="a pen" d="M14 40h24M38 40l-5-4M38 40l-5 4M70 40h20M90 40l-5-4M90 40l-5 4"/>'),
    torricelli: S('<rect class="hl" x="25" y="22" width="48" height="46"/><path class="a" d="M24 6v62h50V6M10 74h130"/><path class="a pen" d="M74 52Q102 42 126 72"/>'),
    snell: S('<rect class="hl" x="0" y="40" width="150" height="40" opacity=".3"/><path class="a" d="M6 40h138"/><path class="a dash" d="M75 6v68"/><path class="a pen" d="M38 10L75 40L96 72"/>'),
    lentes: S('<path class="a hl" d="M75 6Q95 40 75 74Q55 40 75 6z"/><path class="a" d="M6 40h138"/><path class="a pen" d="M8 22H75L134 40M8 58H75L134 40"/>')
  };
})();
