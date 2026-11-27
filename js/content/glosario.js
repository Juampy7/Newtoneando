/* Glosario y tarjetas de memoria: s = sección, t = término, d = definición, l = lección. */
(function () {
  const G = (s, l, t, d) => NEW.glossary.push({ s, l, t, d });
  // Magnitudes y vectores
  G('vectores', 'v1', 'Magnitud física', 'Propiedad que se puede medir: se expresa como un número por una unidad.');
  G('vectores', 'v1', 'Magnitud fundamental', 'Se define con un patrón, sin depender de otras. En Mecánica: longitud, masa y tiempo.');
  G('vectores', 'v1', 'Análisis dimensional', 'Control de que todos los términos de una ecuación tengan las mismas dimensiones.');
  G('vectores', 'v1', 'Cifras significativas', 'Las cifras conocidas con certeza más la primera dudosa de una medición.');
  G('vectores', 'v1', 'Partícula', 'Modelo de un cuerpo cuyas dimensiones no importan para el movimiento estudiado.');
  G('vectores', 'v2', 'Vector', 'Magnitud con módulo, dirección y sentido.');
  G('vectores', 'v2', 'Versor', 'Vector de módulo 1 que indica una dirección y un sentido (î, ĵ, k̂).');
  G('vectores', 'v2', 'Producto escalar', 'A·B = AB cos α: da un número; es cero si los vectores son perpendiculares.');
  G('vectores', 'v2', 'Producto vectorial', 'A×B: vector perpendicular a ambos, de módulo AB sen α y sentido dado por la regla de la mano derecha.');
  // Cinemática
  G('cinematica', 'c1', 'Sistema de referencia', 'Cuerpo que se toma como fijo, con un reloj y coordenadas, para describir el movimiento.');
  G('cinematica', 'c1', 'Trayectoria', 'Curva que describe la partícula en el espacio.');
  G('cinematica', 'c1', 'Desplazamiento', 'Vector que va de la posición inicial a la final: Δr = r₂ − r₁.');
  G('cinematica', 'c1', 'Velocidad media', 'Desplazamiento dividido el tiempo empleado.');
  G('cinematica', 'c1', 'Rapidez media', 'Distancia recorrida dividida el tiempo empleado (escalar).');
  G('cinematica', 'c1', 'Velocidad instantánea', 'Derivada de la posición respecto del tiempo; siempre tangente a la trayectoria.');
  G('cinematica', 'c1', 'Aceleración', 'Cambio de la velocidad (en módulo o dirección) por unidad de tiempo: a = dv/dt.');
  G('cinematica', 'c2', 'MRU', 'Movimiento rectilíneo con velocidad constante: x = x₀ + vt.');
  G('cinematica', 'c3', 'MRUV', 'Movimiento rectilíneo con aceleración constante: v = v₀ + at, x = x₀ + v₀t + ½at².');
  G('cinematica', 'c4', 'Caída libre', 'Movimiento vertical con la única aceleración de la gravedad, g ≈ 9,8 m/s², hacia abajo.');
  G('cinematica', 'c5', 'Principio de independencia', 'Un movimiento en el plano se descompone en dos movimientos independientes, uno por eje, unidos por el tiempo.');
  G('cinematica', 'c5', 'Alcance', 'Distancia horizontal que recorre un proyectil hasta volver al nivel de referencia.');
  G('cinematica', 'c6', 'Velocidad angular', 'Ángulo barrido por unidad de tiempo, ω = dθ/dt, en rad/s.');
  G('cinematica', 'c6', 'Período', 'Tiempo que tarda un movimiento periódico en repetirse (una vuelta en el MCU).');
  G('cinematica', 'c6', 'Aceleración centrípeta', 'Componente de la aceleración hacia el centro de curvatura: v²/R = ω²R. Cambia la dirección de la velocidad.');
  G('cinematica', 'c6', 'Aceleración tangencial', 'Componente de la aceleración tangente a la trayectoria: cambia el módulo de la velocidad (αR).');
  G('cinematica', 'c7', 'Velocidad relativa', 'Velocidad de un cuerpo medida desde otro: v(P/A) = v(P/B) + v(B/A).');
  // Dinámica
  G('dinamica', 'd1', 'Fuerza', 'Interacción entre dos cuerpos capaz de cambiar el estado de movimiento de uno de ellos.');
  G('dinamica', 'd1', 'Inercia', 'Tendencia de un cuerpo a mantener su velocidad; la mide la masa.');
  G('dinamica', 'd1', 'Primera ley de Newton', 'Si la resultante es nula, el cuerpo sigue en reposo o en MRU.');
  G('dinamica', 'd1', 'Segunda ley de Newton', 'ΣF = m a: la aceleración tiene la dirección de la fuerza resultante.');
  G('dinamica', 'd1', 'Tercera ley de Newton', 'Si A hace una fuerza sobre B, B hace sobre A una fuerza igual y opuesta. Actúan sobre cuerpos distintos.');
  G('dinamica', 'd1', 'Sistema inercial', 'Sistema de referencia sin aceleración, donde valen las leyes de Newton.');
  G('dinamica', 'd1', 'Diagrama de cuerpo libre', 'Dibujo de un cuerpo aislado con todas las fuerzas que actúan sobre él.');
  G('dinamica', 'd1', 'Fuerza normal', 'Fuerza de contacto perpendicular a la superficie de apoyo.');
  G('dinamica', 'd2', 'Rozamiento estático', 'Fuerza que impide el deslizamiento; vale lo necesario, hasta μₑN.');
  G('dinamica', 'd2', 'Rozamiento dinámico', 'Fuerza opuesta al deslizamiento, de valor μ_d N.');
  G('dinamica', 'd2', 'Ángulo crítico', 'Inclinación a partir de la cual un bloque empieza a deslizar: tg α = μₑ.');
  G('dinamica', 'd4', 'Fuerza centrípeta', 'Nombre de la resultante de las fuerzas en la dirección radial de un movimiento circular: mv²/R.');
  // Energía
  G('energia', 'e1', 'Trabajo', 'W = F·Δr = F Δr cos θ: energía transferida por una fuerza al desplazar su punto de aplicación.');
  G('energia', 'e1', 'Energía cinética', 'Energía asociada al movimiento: ½mv².');
  G('energia', 'e1', 'Teorema del trabajo y la energía', 'El trabajo neto sobre un cuerpo es igual a su cambio de energía cinética.');
  G('energia', 'e2', 'Fuerza conservativa', 'Fuerza cuyo trabajo no depende del camino (peso, fuerza elástica).');
  G('energia', 'e2', 'Energía potencial', 'Energía asociada a la posición en un campo de fuerzas conservativas: mgh, ½kx².');
  G('energia', 'e2', 'Energía mecánica', 'Suma de energía cinética y potencial; se conserva si solo trabajan fuerzas conservativas.');
  G('energia', 'e3', 'Potencia', 'Trabajo por unidad de tiempo: P = W/t = F·v. Se mide en watts.');
  G('energia', 'e3', 'Rendimiento', 'Cociente entre la potencia útil y la consumida; siempre menor que 1.');
  // Sistemas
  G('sistemas', 's1', 'Centro de masa', 'Punto que se mueve como si toda la masa estuviera en él y todas las fuerzas externas actuaran sobre él.');
  G('sistemas', 's2', 'Cantidad de movimiento', 'p = m v: vector con la dirección de la velocidad.');
  G('sistemas', 's2', 'Impulso', 'J = ∫F dt: efecto acumulado de una fuerza en el tiempo; igual al cambio de p.');
  G('sistemas', 's2', 'Conservación de p', 'Si la fuerza externa neta es nula, la cantidad de movimiento total del sistema no cambia.');
  G('sistemas', 's3', 'Choque elástico', 'Choque en que se conserva la energía cinética (e = 1).');
  G('sistemas', 's3', 'Choque plástico', 'Choque en que los cuerpos quedan unidos; se pierde la máxima energía cinética posible (e = 0).');
  G('sistemas', 's3', 'Coeficiente de restitución', 'Cociente entre la velocidad relativa de alejamiento y la de acercamiento en un choque.');
  G('sistemas', 's3', 'Péndulo balístico', 'Dispositivo para medir la velocidad de un proyectil: choque plástico seguido de una subida con conservación de energía.');
  // Estática
  G('estatica', 'es1', 'Equilibrio de la partícula', 'Resultante nula: ΣF = 0.');
  G('estatica', 'es2', 'Momento de una fuerza', 'M = r × F; su módulo es la fuerza por el brazo de palanca. Mide la tendencia a hacer girar.');
  G('estatica', 'es2', 'Brazo de palanca', 'Distancia del punto de referencia a la recta de acción de la fuerza.');
  G('estatica', 'es2', 'Cupla', 'Par de fuerzas iguales, opuestas y no colineales: resultante nula y momento F·d.');
  G('estatica', 'es2', 'Equilibrio del rígido', 'ΣF = 0 y ΣM = 0 respecto de cualquier punto.');
  G('estatica', 'es2', 'Articulación', 'Vínculo que impide la traslación pero permite girar: reacción de dirección desconocida (dos componentes).');
  // Rígido
  G('rigido', 'r1', 'Cuerpo rígido', 'Modelo de cuerpo cuyas distancias internas no cambian.');
  G('rigido', 'r1', 'Momento de inercia', 'I = Σm r²: resistencia de un cuerpo a cambiar su velocidad angular; depende del eje.');
  G('rigido', 'r1', 'Teorema de Steiner', 'I = I_CM + M d² para un eje paralelo a uno que pasa por el CM.');
  G('rigido', 'r2', 'Segunda ley de la rotación', 'ΣM = I α.');
  G('rigido', 'r3', 'Rodadura sin deslizamiento', 'Movimiento en que el punto de contacto está instantáneamente quieto: v_CM = ωR.');
  G('rigido', 'r4', 'Momento angular', 'L = r × p; para un rígido que gira alrededor de su eje, L = Iω.');
  G('rigido', 'r4', 'Precesión', 'Giro lento del eje de un giróscopo causado por el momento del peso: Ω = mgr/(Iω).');
  // Oscilaciones
  G('oscilaciones', 'o1', 'Movimiento armónico simple', 'Movimiento con aceleración proporcional y opuesta al desplazamiento: x = A cos(ωt + φ).');
  G('oscilaciones', 'o1', 'Amplitud', 'Máximo apartamiento respecto de la posición de equilibrio.');
  G('oscilaciones', 'o1', 'Frecuencia angular', 'ω = √(k/m) en un masa-resorte; ω = 2πf.');
  G('oscilaciones', 'o2', 'Resonancia', 'Aumento grande de la amplitud cuando una fuerza periódica tiene la frecuencia natural del sistema.');
  G('oscilaciones', 'o2', 'Amortiguamiento crítico', 'Amortiguamiento con el que el sistema vuelve al equilibrio lo más rápido posible sin oscilar.');
  G('oscilaciones', 'o3', 'Péndulo simple', 'Masa puntual colgada de un hilo; para ángulos chicos, T = 2π√(L/g).');
  G('oscilaciones', 'o3', 'Péndulo físico', 'Rígido que oscila alrededor de un eje que no pasa por su CM: T = 2π√(I/mgd).');
  // Ondas
  G('ondas', 'w1', 'Módulo de Young', 'Cociente entre tensión y deformación unitaria en tracción o compresión.');
  G('ondas', 'w1', 'Límite elástico', 'Tensión máxima a partir de la cual el material queda deformado en forma permanente.');
  G('ondas', 'w2', 'Onda mecánica', 'Perturbación que se propaga por un medio elástico transportando energía, no materia.');
  G('ondas', 'w2', 'Onda transversal', 'El medio oscila perpendicular a la dirección de propagación.');
  G('ondas', 'w2', 'Onda longitudinal', 'El medio oscila en la dirección de propagación (sonido).');
  G('ondas', 'w2', 'Longitud de onda', 'Distancia entre dos puntos consecutivos en el mismo estado de oscilación (dos crestas).');
  G('ondas', 'w3', 'Nodo', 'Punto de una onda estacionaria que no oscila.');
  G('ondas', 'w3', 'Modo normal', 'Cada una de las ondas estacionarias posibles en una cuerda: L = nλ/2.');
  // Fluidos
  G('fluidos', 'f1', 'Presión', 'Fuerza perpendicular por unidad de área: p = F/A (pascal).');
  G('fluidos', 'f1', 'Principio general de la hidrostática', 'La presión en un líquido en reposo crece con la profundidad: p = p₀ + ρgh.');
  G('fluidos', 'f1', 'Presión manométrica', 'Diferencia entre la presión absoluta y la atmosférica.');
  G('fluidos', 'f2', 'Principio de Pascal', 'Un cambio de presión en un fluido encerrado se transmite íntegro a todos sus puntos.');
  G('fluidos', 'f2', 'Principio de Arquímedes', 'Un cuerpo sumergido recibe un empuje hacia arriba igual al peso del fluido que desaloja.');
  G('fluidos', 'f2', 'Tensión superficial', 'Fuerza por unidad de longitud en la superficie de un líquido, que se comporta como una membrana tensa.');
  G('fluidos', 'f3', 'Caudal', 'Volumen que atraviesa una sección por unidad de tiempo: Q = A v.');
  G('fluidos', 'f3', 'Ecuación de continuidad', 'En un fluido incompresible, A₁v₁ = A₂v₂.');
  G('fluidos', 'f3', 'Teorema de Bernoulli', 'p + ½ρv² + ρgh es constante a lo largo de una línea de corriente de un fluido ideal.');
  G('fluidos', 'f3', 'Teorema de Torricelli', 'Un líquido sale por un orificio a profundidad h con v = √(2gh).');
  G('fluidos', 'f4', 'Viscosidad', 'Rozamiento interno entre capas de un fluido que se mueven a distinta velocidad.');
  G('fluidos', 'f4', 'Número de Reynolds', 'Re = ρvD/η: indica si el flujo es laminar (< 2000) o turbulento.');
  // Óptica
  G('optica', 'op1', 'Índice de refracción', 'n = c/v: cuánto más lenta va la luz en un medio que en el vacío.');
  G('optica', 'op1', 'Ley de Snell', 'n₁ sen θ₁ = n₂ sen θ₂.');
  G('optica', 'op1', 'Reflexión total interna', 'Cuando la luz va a un medio de menor índice con ángulo mayor que el crítico, se refleja toda.');
  G('optica', 'op2', 'Imagen real', 'Imagen formada por el cruce efectivo de los rayos; se puede proyectar.');
  G('optica', 'op2', 'Imagen virtual', 'Imagen donde se cruzan las prolongaciones de los rayos; no se puede proyectar.');
  G('optica', 'op2', 'Distancia focal', 'Distancia de la lente o espejo al punto donde convergen los rayos paralelos al eje.');
  G('optica', 'op2', 'Dioptría', 'Unidad de potencia de una lente: la inversa de la distancia focal en metros.');
})();
