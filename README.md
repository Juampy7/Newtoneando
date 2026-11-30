# Newtoneando

🌐 **Online: [juampy7.github.io/Newtoneando](https://juampy7.github.io/Newtoneando/)**

Guía de estudio de **Física I** (UTN-FRT), parte de [UTN Ando](https://utn-ando.github.io/). Está armada con el programa analítico 2026, la teoría, los trabajos prácticos y los parciales de la cátedra. Una barra lateral ordena todo en **primer parcial**, **segundo parcial** y **final**, con un color por unidad.

**Primer parcial**
- **Magnitudes y vectores**: unidades, cifras significativas, análisis dimensional, suma y productos de vectores.
- **Cinemática**: MRU, MRUV, caída libre, tiro oblicuo, movimiento circular y movimiento relativo.
- **Dinámica**: leyes de Newton, rozamiento, plano inclinado, poleas y dinámica circular.

**Segundo parcial**
- **Trabajo y energía**, **sistemas y choques**, **estática** y **cuerpo rígido**.

**Final**
- **Oscilaciones**, **elasticidad y ondas**, **fluidos** (hidrostática e hidrodinámica) y **óptica geométrica**.

## Qué tiene

- **37 lecciones** con las fórmulas escritas en MathML, figuras, clases grabadas de la cátedra y un resumen «Para memorizar».
- **15 trabajos prácticos** (TP 0 a 14 de 2026) con **254 problemas**. Cada problema tiene su respuesta, y los problemas tipo tienen además la resolución paso a paso, un simulador para probarlo y los videos de práctica de la cátedra.
- **39 exámenes transcriptos y resueltos** (parciales, recuperatorios y un final, de 2017 a 2026), con los dibujos rehechos y la resolución por pasos. Los resultados de 2026 coinciden con las resoluciones publicadas por la cátedra.
- **36 simuladores**, 18 de ellos en **3D** (Three.js): vectores, tiro oblicuo, curva peraltada, montaña rusa, billar, momentos de inercia, polea con masa, carrera de rodadura, patinadora, giróscopo, péndulos, Arquímedes, Venturi, movimiento circular, plano inclinado, poleas, presión hidrostática y Torricelli. En 2D hay, entre otros, encuentros, MRUV por tramos, plano inclinado, poleas, choques, vigas, MAS, ondas, prensa hidráulica, Venturi, Snell y lentes.
- **200 preguntas** con explicación. La que fallás vuelve al final del cuestionario y queda en el **repaso de lo fallado** hasta que la acertás.
- **Herramientas**: tarjetas de memoria (Leitner) con 101 términos, formulario completo, glosario, buscador (tecla `/`) que también recorre los TP y los exámenes, plan de estudio con cuenta regresiva y bibliografía con los capítulos para cada unidad.

Funciona sin instalación y sin conexión: HTML, CSS y JavaScript, con Three.js incluido en `vendor/`. El progreso se guarda en el navegador (`localStorage`).

## Verlo en la computadora

Abrí `index.html` con doble clic, o levantá un servidor local:

```bash
python -m http.server 8124
```

y entrá a `http://localhost:8124`.

## Estructura

```
index.html
css/styles.css            base visual (compartida con Programando)
css/newton.css            fórmulas, problemas, resoluciones y simuladores
js/math.js                conversor de notación tipo TeX a MathML
js/app.js                 barra lateral, navegación, lecciones, TP, exámenes, cuestionarios, tarjetas, buscador y plan
js/content/_helpers.js    registro de contenido: NEW.add (lecciones), NEW.tp, NEW.examen; m`…`, M`…`, pasos(), lab()
js/content/l-*.js         lecciones por sección
js/content/tp-*.js        trabajos prácticos (p1, p2 y final)
js/content/ex-*.js        exámenes resueltos (ex-rec-*.js: recuperatorios y parciales 2022-2025)
js/content/glosario.js    términos del glosario y de las tarjetas
js/content/paginas.js     formulario y bibliografía
js/labs/core.js           motor de simuladores: controles, lienzo 2D con gráficos y escena 3D
js/labs/labs-*.js         simuladores por parcial
vendor/three.min.js       Three.js r187 + OrbitControls en un solo archivo (licencia MIT)
tests/content.test.js     controles de estructura del contenido
```

### Escribir contenido

Las fórmulas se escriben con una notación tipo TeX dentro de `m` (en línea) o `M` (destacada):

```js
${M`x(t) = x_0 + v_0 t + \tfrac12 a t^2`}   ${m`v = 20 \u{m/s}`}   ${m`9{,}8`}
```

Para agregar una lección: copiá un archivo de `js/content/l-*.js`, cambiá `id`, `sec`, `n`, el cuerpo y las preguntas. En cada pregunta **la primera opción es la correcta**; la aplicación las mezcla. Para un simulador, registralo en `js/labs/` con `LABS.id = { title, sec, desc, mount(el, arg) }` y citalo con `lab('id')`.

## Pruebas

```bash
node tests/content.test.js
```

Controla que cada pregunta tenga cuatro opciones distintas, que existan los simuladores y lecciones citados, que todos los problemas tengan respuesta y que no queden comandos TeX sin traducir.

## Publicar en GitHub Pages

Cada `git push` a `main` actualiza el sitio en uno o dos minutos.

## Notas sobre el material

- Las resoluciones de los TP y de los parciales son propias de la guía. Donde un enunciado tiene datos ambiguos o faltantes, la respuesta aclara qué se supuso.
- La cátedra no tiene material de ondas ni de óptica en la carpeta: esas lecciones siguen el programa y la bibliografía.
- Los videos de práctica son de 2021: la numeración de los TP de ese año no coincide con la de 2026.
- Las fotos de los exámenes no se publican: los enunciados están transcriptos y las figuras, redibujadas.
- Guía no oficial de Física I (UTN-FRT).
