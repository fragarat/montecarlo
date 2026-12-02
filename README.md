# Laboratorio de Monte Carlo

¿Podemos calcular un área lanzando puntos al azar? Este laboratorio interactivo propone al alumnado de Matemáticas II de 2.º de Bachillerato estimar una integral definida contando cuántos puntos caen bajo una curva. Es la tercera actividad, de ampliación, de una propuesta didáctica sobre la integral definida.

## Dos curvas para investigar

La exploración comienza con la parábola $f(x)=x^2$ en $[0,1]$. El simulador distribuye puntos uniformemente en el cuadrado unidad y distingue los que quedan bajo la curva. Antes de revelar la estimación, cada grupo puede observar el recuento y discutir cómo utilizarlo para aproximar el área. El valor exacto, $1/3$, permite comprobar el error de cada ensayo.

El segundo reto es la gaussiana $g(x)=e^{-x^2}$ en $[-1,1]$. Su primitiva carece de expresión elemental, pero el área puede estimarse con el mismo procedimiento. Aquí entran en juego dos factores distintos. El rectángulo de muestreo tiene área 2, por lo que hay que multiplicar por dos la proporción de aciertos para estimar el área total. Después, la simetría de la curva permite dividir esa área entre dos para estimar la correspondiente a $[0,1]$.

## Qué se puede explorar en la web

- **Simulador.** Permite elegir la curva y el intervalo, generar muestras de 100, 1.000 o 10.000 puntos y revelar la estimación después de formular una conjetura.
- **Cuaderno de experimentos.** Para la parábola, genera tres muestras independientes por tamaño, calcula el error absoluto medio y muestra la suma de Riemann por extremos derechos. Para la gaussiana, compara la mitad de la estimación total con otra obtenida al muestrear directamente en $[0,1]$.
- **Puesta en común.** Propone justificar el papel del muestreo uniforme, explicar por qué Riemann y Monte Carlo aproximan la misma integral y aplicar el razonamiento a un rectángulo de otra área.

Una pregunta para abrir el debate en clase: **¿puede una muestra de 100 puntos dar una estimación más próxima al valor exacto que una de 1.000?** Las simulaciones se pueden repetir para buscar ejemplos y distinguir la variabilidad de un ensayo de la tendencia que se observa al aumentar el tamaño de la muestra.
