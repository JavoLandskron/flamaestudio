// EL CASO, POR ETAPAS. Este archivo es lo único que se toca cuando hay novedades.
// Cada etapa: un nivel corto (cola de enemigos) y una nota con fuentes. La más nueva va al final.
// Enemigos: prac balde, capa tambor, gere maletín, rela comunicado, fake noticia falsa, timb Timbre,
// tije Tijera, escr Escritorio, cano llave, jefe Don Lucro, fisc queltehue (aliado, no se le dispara).
// base: 3 con lechugas, 4 cañerías, 5 oficina, 6 marcha con lienzo y ollas.
window.CASO={
al:'28 de diciembre de 2026',
etapas:[
{id:'carta',nombre:'La carta',fecha:'9 de noviembre',base:5,cola:{escr:2,timb:1,capa:3,prac:3,gere:2,fisc:2},
 relato:'Esto pasó antes.\nDieciséis días antes del primer derrame.\n\nLlegó una carta que hablaba de la nieve.\nNo sé quién la leyó.\nNo sé cuándo.',
 hacer:'El Escritorio tapa todo con carpetas. Despéjalo antes de que el ácido pase por debajo.',meta:'Había una carta',
 nota:{i:2,f:'9 de noviembre',t:'La minera avisó del riesgo 16 días antes',b:'Una carta a la Superintendencia hablaba de una nieve sin precedentes en 40 años.',
  p:['El 9 de noviembre, Anglo American envió a la Superintendencia del Medio Ambiente una carta sobre los riesgos del deshielo en Los Bronces. Según el expediente de los cargos, identificaba sectores con una acumulación de nieve sin precedentes en cuatro décadas.','La empresa describió las medidas que tomaría: mantener barreras, inspeccionar canales y revisar bombas principales y de respaldo. El 25 de noviembre falló la electricidad y el agua ácida rebalsó.'],
  c:'Según el expediente, la empresa no adjuntó registros de algunas de esas revisiones. Eso no prueba que no las haya hecho.',
  s:[['Duplos','https://duplos.cl/actualidad/los-bronces-carta-anglo-american-sma-9-noviembre-antes-derrame-mapocho/298898/2026/12/28'],['Superintendencia del Medio Ambiente','https://portal.sma.gob.cl/index.php/sma-formula-cargos-a-anglo-american-los-bronces-por-descargas-al-estero-san-francisco-que-habrian-causado-dano-ambiental-y-por-el-reporte-tardio-e-incompleto-de-la-contingencia/']],
  q:'El 9 de noviembre, Anglo American escribió a la Superintendencia sobre los riesgos del deshielo y las medidas que tomaría. El primer derrame fue el 25.',k:'La empresa no adjuntó registros de algunas revisiones. Eso no prueba que no las haya hecho.',
  h:{t:'La minera avisó del riesgo del deshielo el 9 de noviembre. El primer derrame fue 16 días después.',k:'huai',d:'yo vi pasar la carta',c:'#f4e3c1',s:'Duplos, según expediente de la SMA'}}},
{id:'responde',nombre:'Quién responde',fecha:'21 al 28 de diciembre',base:6,lienzo:1,cola:{jefe:1,rela:3,gere:3,fake:2,tije:1,fisc:2,capa:2},
 relato:'Ahora todos preguntan quién fue.\nHay tribunal, hay fiscalía, hay comisión.\n\nYo sigo preguntando cuándo.',
 hacer:'Don Lucro vuelve con su equipo de comunicaciones. Dale a los ojos cuando baje la hoja, y cuida a los queltehues.',meta:'Que alguien responda',
 nota:{i:6,f:'21 al 28 de diciembre',t:'El Estado demanda y la Cámara investiga',b:'La demanda pide reparar los ríos. La comisión revisa si el Gobierno actuó a tiempo.',
  p:['El 21 de diciembre, el Consejo de Defensa del Estado demandó por daño ambiental ante el Segundo Tribunal Ambiental. Pide reparar el estero San Francisco y el Mapocho. La Fiscalía también investiga.','Ese mismo día la Cámara aprobó por unanimidad una comisión investigadora sobre la actuación de los organismos del Estado. Tiene 60 días, y citó a cinco ministros y al gobernador a su primera sesión, el 28.'],
  c:'Ninguna de estas causas tiene resultado todavía. El Consejo estima que los ecosistemas podrían tardar 30 años en recuperarse.',
  s:[['Diario Constitucional','https://www.diarioconstitucional.cl/ambiental/fallo-la-electricidad-en-los-bronces-y-el-rio-mapocho-entro-en-crisis-la-cronologia-paso-a-paso'],['CNN Chile','https://www.cnnchile.com/pais/camara-aprueba-por-unanimidad-comision-investigadora-por-emergencia-ambiental-en-los-bronces/'],['Radio Paulina','https://radiopaulina.cl/2026/12/24/los-bronces-comision-investigara-gobierno-derrames-mapocho']],
  q:'El Estado demandó por daño ambiental y pide reparar los ríos. Una comisión de la Cámara tiene 60 días para revisar si el Gobierno previno y actuó a tiempo.',k:'Ninguna causa tiene resultado todavía. La Fiscalía también investiga.',
  h:{t:'El Estado estima que los ecosistemas dañados podrían tardar 30 años en recuperarse.',k:'pez',d:'a mí me costó quince volver',c:'#b7a3f0',s:'Consejo de Defensa del Estado, en Radio Paulina'}}},
{id:'baja',nombre:'Baja el manganeso',fecha:'28 de diciembre',base:4,cola:{cano:6,capa:2,fake:2,prac:2,fisc:3},
 relato:'Hoy el agua amaneció distinta.\nEl queltehue midió dos veces.\n\nNo es una buena noticia todavía.\nEs una menos mala.',
 hacer:'Quedan llaves goteando. Ciérralas y deja medir al queltehue. Ojo con los que ya dicen que se acabó.',meta:'Todavía no termina',
 nota:{i:1,f:'28 de diciembre',t:'Baja el manganeso, pero sigue la emergencia',b:'Es la medición más baja desde que empezaron los derrames.',
  p:['A las 7 de la mañana del 28 de diciembre se midieron 0,391 miligramos de manganeso por litro en la bocatoma San Enrique, según la Superintendencia de Servicios Sanitarios. Es la primera vez que baja de 0,4 desde los derrames.','El Gobierno dijo que el riesgo de racionamiento bajó "a su mínima expresión". También informó que no hubo descargas desde la mina en 24 horas, aunque sí aportes menores al estero.'],
  c:'La emergencia sigue. El deshielo se vigila por las altas temperaturas, y de 12 medidas exigidas en botaderos y cátodos se habían completado 6.',
  s:[['Canal 9 y BioBioChile','https://www.canal9.cl/episodios/2026/12/28/gobierno-dice-que-riesgo-de-racionamiento-de-agua-por-los-bronces-ha-bajado-a-su-minima-expresion'],['Radio Concierto','https://www.concierto.cl/2026/12/gobierno-confirma-nuevas-medidas-en-los-bronces']],
  q:'El manganeso bajó de 0,4 miligramos por litro por primera vez desde los derrames. El Gobierno dice que el riesgo de racionamiento es mínimo.',k:'La emergencia sigue: el deshielo se vigila y faltan medidas por completar.',
  h:{t:'El manganeso del Mapocho bajó de 0,4 mg por litro por primera vez desde los derrames. La emergencia sigue.',k:'fisc',d:'medí dos veces',c:'#9fd8f5',s:'Superintendencia de Servicios Sanitarios'}}}
],
// lo que viene: desaparece solo cuando pasa la fecha
viene:[
 ['2026-12-30','29 y 30 de diciembre','La comisión de la Cámara visita la mina y los predios agrícolas.'],
 ['2026-12-31','31 de diciembre','Cierra el plazo para opinar sobre el santuario Los Nogales.'],
 ['2027-01-15','15 de enero','Vence la paralización de la mina. Puede volver a extenderse.'],
 ['2027-01-18','18 de enero','La empresa debe presentar el proyecto para reubicar una piscina de soluciones.'],
 ['2027-02-28','Hacia fines de febrero','Se cumplen los 60 días de la comisión investigadora.']
]};
