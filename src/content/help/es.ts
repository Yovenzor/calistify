import type { HelpTranslation } from "./types.ts";

/** Spanish copy for the help centre, keyed by the English ids/slugs. */
export const es: HelpTranslation = {
  updated: "noviembre de 2026",
  categories: {
    "getting-started": {
      title: "Primeros pasos",
      description: "Instala la app, aprende el vocabulario y registra tu primera sesión.",
    },
    logging: {
      title: "Registrar sesiones",
      description: "Anota el trabajo y acierta con los números que lo rodean.",
    },
    "skills-and-progress": {
      title: "Habilidades y progreso",
      description: "El árbol de habilidades, sus estándares y los números que los siguen.",
    },
    troubleshooting: {
      title: "Problemas y datos",
      description: "Cuando algo parece ir mal y cómo llevarte tu registro contigo.",
    },
  },
  articles: {
    "start-here": {
      title: "Empieza aquí: tu primera sesión",
      summary:
        "Ponle nombre al día, añade los ejercicios que has hecho de verdad y guarda. Todo el ciclo lleva alrededor de un minuto.",
      sections: [
        {
          heading: "Qué hace Calistify",
          blocks: [
            {
              p: "Calistify es un registro de entrenamiento, no un entrenador. Tú anotas lo que haces; él lleva la cuenta: récords personales, rachas, volumen semanal y el estado de tu árbol de habilidades. No prescribe nada, así que cualquier sesión que puedas hacer con tu propio peso corporal encaja.",
            },
            {
              p: "Como cada número sale de lo que introduces, el registro vale lo que vale la honestidad de la entrada. Ese es todo el trato.",
            },
          ],
        },
        {
          heading: "Registra tu primera sesión",
          blocks: [
            {
              steps: [
                {
                  title: "Inicia una sesión",
                  body: "Abre la app y empieza una sesión nueva. Ponle un nombre que reconozcas después: «Empuje + core», «Tirón A», lo que sea.",
                },
                {
                  title: "Añade los ejercicios",
                  body: "Elige los ejercicios que vas a hacer de la biblioteca de más de 120. Añádelos antes de la primera serie para que registrar en mitad del entreno siga siendo cuestión de dos toques.",
                },
                {
                  title: "Introduce las series",
                  body: "Para cada ejercicio, añade una fila por serie con las repeticiones, los segundos de isométrico o el peso añadido que has completado de verdad, no los del plan.",
                },
                {
                  title: "Guarda",
                  body: "Al guardar se puntúa cada serie contra tus mejores marcas guardadas y se actualizan al momento el volumen, las rachas y los récords.",
                },
              ],
            },
          ],
        },
        {
          heading: "Qué pasa cuando guardas",
          blocks: [
            {
              list: [
                "Cualquier serie que supere tu mejor marca guardada en ese ejercicio se convierte en el nuevo récord personal, y el valor anterior se conserva para que la diferencia sea visible.",
                "La sesión se suma al volumen semanal y, si es la primera de la semana, a tu racha.",
                "Los estados del árbol de habilidades no cambian solos. Solo se mueven cuando tú lo dices.",
              ],
            },
            {
              note: {
                title: "💡 Empieza pequeño",
                text: "Dos ejercicios que ya dominas, registrados hoy, valen más que un plan perfecto de seis ejercicios que nunca registras.",
              },
            },
          ],
        },
      ],
    },
    "words-you-will-see": {
      title: "Las palabras que usa Calistify",
      summary:
        "Ocho términos cubren casi todo en la app: sesión, ejercicio, serie, métrica, récord, racha, volumen y estándar.",
      sections: [
        {
          heading: "Términos de entrenamiento",
          blocks: [
            {
              list: [
                "Sesión: un día de entrenamiento; un nombre, una fecha y los ejercicios que has entrenado.",
                "Ejercicio: un movimiento dentro de una sesión, como la dominada o el hollow body hold.",
                "Serie: un bloque de trabajo dentro de un ejercicio: 8 repeticiones, un isométrico de 30 segundos o 6 repeticiones con 10 kg añadidos.",
                "Métrica: cómo se puntúa un ejercicio: repeticiones, segundos de isométrico o repeticiones más carga añadida.",
              ],
            },
          ],
        },
        {
          heading: "Términos de progreso",
          blocks: [
            {
              list: [
                "Récord (PR): tu mejor serie puntuada en un ejercicio. Se actualiza solo cada vez que guardas.",
                "Racha: semanas consecutivas con al menos una sesión. Es semanal, no diaria, así que el descanso planificado no cuesta nada.",
                "Volumen: total de repeticiones puntuadas en una semana, graficado para las últimas doce semanas.",
                "Estándar: la prueba concreta que define un nodo de habilidad: «3 × 10 dominadas estrictas», «20 s de L-sit».",
              ],
            },
          ],
        },
      ],
    },
    "install-on-your-phone": {
      title: "Instala Calistify en tu móvil",
      summary:
        "Descarga Calistify en Android directamente desde la web. En iPhone todavía no se puede descargar.",
      sections: [
        {
          heading: "En iPhone",
          blocks: [
            {
              p: "Calistify todavía no se puede descargar en iPhone.",
            },
          ],
        },
        {
          heading: "En Android",
          blocks: [
            {
              steps: [
                { title: "Abre la web", body: "Entra en Calistify desde el navegador de tu móvil." },
                { title: "Baja hasta el final", body: "Ve al final de la página principal." },
                { title: "Toca el botón de descarga", body: "La app se descarga en tu dispositivo: abre el archivo para terminar la instalación." },
              ],
            },
          ],
        },

        {
          heading: "Por qué instalarlo",
          blocks: [
            {
              p: "La versión instalada se abre a pantalla completa sin la interfaz del navegador, te mantiene con la sesión iniciada y está a un toque cuando ya te falta el aire. Es el mismo registro: las sesiones anotadas en el móvil aparecen en todos los demás dispositivos donde inicies sesión.",
            },
          ],
        },
      ],
    },
    "log-a-session": {
      title: "Registrar una sesión",
      summary:
        "Todo sobre introducir series, editar una sesión después y mantener el registro exacto.",
      sections: [
        {
          heading: "Nombre y fecha",
          blocks: [
            {
              p: "Ponle a cada sesión un nombre que reconozcas un mes después; el foco del entrenamiento suele bastar («Empuje + core», «Tirón A», «Día de habilidad»). La fecha es hoy por defecto; cámbiala cuando registres el trabajo de ayer, porque las rachas y el volumen se calculan a partir de ella.",
            },
          ],
        },
        {
          heading: "Añade series sobre la marcha",
          blocks: [
            {
              p: "Añade una fila por serie mientras descansas. Treinta segundos entre series no cuestan nada y son la diferencia entre un récord exacto y una estimación.",
            },
            {
              list: [
                "Repeticiones para el trabajo dinámico: dominadas, fondos, flexiones, sentadillas.",
                "Segundos para los isométricos: hollow body hold, L-sit, pino en pared, colgado muerto.",
                "Peso añadido cuando llevas chaleco o cinturón: se puntúa junto a las repeticiones.",
              ],
            },
          ],
        },
        {
          heading: "Editar y eliminar",
          blocks: [
            {
              p: "Abre cualquier sesión de tu historial para editarla o eliminarla. Los récords se recalculan cuando cambia una sesión, así que una errata corregida el domingo no deja un récord fantasma.",
            },
          ],
        },
      ],
    },
    "automatic-personal-records": {
      title: "Cómo funcionan los récords personales automáticos",
      summary:
        "Cada serie se puntúa en el momento en que guardas. Esto es exactamente lo que supera a qué.",
      sections: [
        {
          heading: "Cómo se puntúa una serie",
          blocks: [
            {
              p: "Cada ejercicio tiene una sola métrica y solo se compara esa métrica. El trabajo por repeticiones se puntúa en repeticiones, los isométricos en segundos, y el peso añadido se integra en la misma puntuación para que una serie más pesada no se confunda con una más ligera.",
            },
          ],
        },
        {
          heading: "Qué cuenta como superar un récord",
          blocks: [
            {
              list: [
                "Más repeticiones con el mismo peso añadido o más.",
                "Un isométrico más largo, con el mismo peso añadido o más.",
                "Las mismas repeticiones con más peso añadido.",
              ],
            },
            {
              p: "Una serie con menos peso añadido que tu mejor marca no sustituye el récord, por muchas repeticiones que tenga. Los récords comparan lo comparable.",
            },
            {
              table: {
                head: ["Movimiento", "Se puntúa por", "Supera el récord cuando"],
                rows: [
                  ["Dominada, flexión", "Repeticiones", "Más repeticiones, con la misma carga o más"],
                  ["L-sit, colgado muerto", "Segundos", "Isométrico más largo, con la misma carga o más"],
                  ["Dominada con lastre", "Reps + carga", "Las mismas repeticiones, más carga"],
                ],
              },
            },
          ],
        },
        {
          heading: "Por qué se conserva el valor anterior",
          blocks: [
            {
              p: "Cuando cae un récord, el número anterior se guarda detrás del nuevo, y de ahí sale la diferencia «12 repeticiones, +2» de tu pantalla de récords. El progreso es la diferencia, no el número en sí.",
            },
          ],
        },
      ],
    },
    "holds-added-weight-and-sides": {
      title: "Isométricos, peso añadido y trabajo a una pierna",
      summary:
        "Los isométricos, las series con carga y el trabajo por lado se puntúan de forma distinta, y el registro lo refleja.",
      sections: [
        {
          heading: "Ejercicios de isométrico",
          blocks: [
            {
              p: "Los isométricos como el hollow body hold, el L-sit, el pino en pared y el colgado muerto se introducen en segundos. Un isométrico limpio de 20 segundos con los brazos rectos es el estándar: para el cronómetro cuando se rompe la posición, no cuando tocas el suelo.",
            },
          ],
        },
        {
          heading: "Peso añadido",
          blocks: [
            {
              p: "Si entrenas con chaleco o cinturón, introduce la carga añadida con la serie. Es opcional y se puntúa con las repeticiones, no en lugar de ellas, así que una serie a peso corporal y una con carga siguen siendo comparables.",
            },
          ],
        },
        {
          heading: "Trabajo por pierna y por lado",
          blocks: [
            {
              p: "Los ejercicios a una pierna y a un brazo se registran por lado: introduce las repeticiones que has completado en cada lado, no el total. Merece la pena ver la simetría, sobre todo en sentadillas pistol y flexiones archer.",
            },
          ],
        },
      ],
    },
    "the-skill-tree": {
      title: "El árbol de habilidades",
      summary:
        "Cinco ramas, veinticuatro estándares y qué significa cada uno de los tres estados de un nodo.",
      sections: [
        {
          heading: "Las cinco ramas",
          blocks: [
            {
              list: [
                "Empuje: trabajo en el suelo hasta la plancha completa.",
                "Tirón: trabajo en barra hasta la front lever.",
                "Pino: primero el equilibrio, luego la fuerza de empuje.",
                "Core: posiciones huecas que sostienen todas las demás habilidades.",
                "Piernas: fuerza a una pierna y control en la recepción.",
              ],
            },
            {
              p: "Cada rama es una escalera de cinco estándares, ordenados desde la primera repetición honesta hasta la habilidad completa. Entrena el nodo que tienes delante; el resto del árbol mantiene su estado.",
            },
          ],
        },
        {
          heading: "Los tres estados",
          blocks: [
            {
              list: [
                "Bloqueado: aún no empezado. Visible para que veas lo que viene después.",
                "En entrenamiento: el nodo en el que trabajas ahora.",
                "Dominado: cumples el estándar y lo dices.",
              ],
            },
            {
              table: {
                head: ["Estado", "Significa", "Qué lo mueve"],
                rows: [
                  ["Bloqueado", "Aún no empezado", "Dominar el nodo anterior"],
                  ["En entrenamiento", "El nodo que tienes delante", "Tú, cuando empiezas"],
                  ["Dominado", "Cumples el estándar", "Tú, cuando pasas la prueba"],
                ],
              },
            },
          ],
        },
        {
          heading: "Lo que no es el árbol",
          blocks: [
            {
              p: "No es una clasificación ni un certificado. Nada se concede automáticamente y nadie más ve tu árbol, que es justo por lo que sigue valiendo algo para ti.",
            },
          ],
        },
      ],
    },
    "mark-a-skill-mastered": {
      title: "Marcar una habilidad como dominada",
      summary:
        "El árbol solo se mueve cuando lo mueves tú. Así se hace con honestidad.",
      sections: [
        {
          heading: "Mover un nodo",
          blocks: [
            {
              p: "Toca la habilidad que has estado entrenando y pásala de en entrenamiento a dominada. El siguiente nodo de esa escalera se desbloquea cuando el anterior está dominado.",
            },
          ],
        },
        {
          heading: "Prueba el estándar, no la sensación",
          blocks: [
            {
              p: "Cada nodo lleva un criterio concreto: un número de repeticiones, un tiempo de isométrico o una prueba técnica limpia. Márcalo como dominado cuando cumples ese criterio con limpieza, una vez. Las repeticiones lentas, con balanceo o a medio rango son el entrenamiento, no el aprobado.",
            },
            {
              note: {
                title: "🏆 Una regla útil",
                text: "Si no lo grabarías y se lo enseñarías a un entrenador, todavía no es el estándar.",
              },
            },
          ],
        },
        {
          heading: "Volver atrás",
          blocks: [
            {
              p: "La maestría no es una trampa. Si una lesión o una pausa larga te quitan una habilidad, devuelve el nodo a en entrenamiento. Un árbol honesto es más útil que uno lleno.",
            },
          ],
        },
      ],
    },
    "reading-your-progress": {
      title: "Leer tu progreso",
      summary:
        "Rachas, volumen semanal y mejores marcas por ejercicio: qué significa cada número y qué no puede decirte.",
      sections: [
        {
          heading: "El resumen",
          blocks: [
            {
              list: [
                "Racha: semanas consecutivas con al menos una sesión. Si fallas una semana, vuelve a cero.",
                "Sesiones: cuántos días de entrenamiento has registrado en total.",
                "Récords: cuántos récords personales has superado.",
                "Habilidades: cuántos de los veinticuatro estándares has dominado.",
              ],
            },
          ],
        },
        {
          heading: "El gráfico de volumen",
          blocks: [
            {
              p: "El gráfico muestra el total de repeticiones puntuadas de las últimas doce semanas. Es la forma más rápida de ver si un bloque acumula trabajo de verdad o si a dos semanas duras les siguieron tres vacías.",
            },
          ],
        },
        {
          heading: "Lo que los números no pueden decirte",
          blocks: [
            {
              p: "El volumen cuenta repeticiones, no esfuerzo. Una semana de técnica fácil y otra de sufrimiento pueden dar la misma barra. Usa el gráfico para ver la forma del bloque y juzga tú la calidad del trabajo.",
            },
          ],
        },
      ],
    },
    "a-session-did-not-save": {
      title: "Una sesión no se guardó",
      summary:
        "Si una sesión desaparece, revisa esto en orden antes de volver a introducirla.",
      sections: [
        {
          heading: "Comprueba la conexión",
          blocks: [
            {
              p: "Guardar necesita conexión. Si la app perdió la señal a mitad de sesión, puede que la entrada no llegara a tu cuenta. Abre la app otra vez con buena conexión y busca la sesión en tu historial.",
            },
          ],
        },
        {
          heading: "Comprueba que tenías la sesión iniciada",
          blocks: [
            {
              p: "Una sesión se guarda en la cuenta que tenía la sesión iniciada en ese momento. Si habías cerrado sesión, o la habías iniciado con otro correo del habitual, puede que la sesión esté en otra cuenta.",
            },
          ],
        },
        {
          heading: "¿Sigue sin aparecer?",
          blocks: [
            {
              p: "Vuelve a introducir la sesión de memoria y sigue: una entrada aproximada es mejor que un hueco en el registro. Si pasa a menudo, comunícalo por el canal de soporte dentro de la app con la fecha y los ejercicios implicados.",
            },
          ],
        },
      ],
    },
    "numbers-look-wrong": {
      title: "Tus números no cuadran",
      summary:
        "Un récord que no se actualizó, un volumen demasiado alto o un isométrico contado como repeticiones.",
      sections: [
        {
          heading: "Un récord no se actualizó",
          blocks: [
            {
              p: "Los récords comparan lo comparable. Una serie con menos peso añadido que tu mejor marca no la sustituye, aunque tenga más repeticiones. Revisa el peso y la métrica de la serie antes de dar por hecho que el récord está mal.",
            },
          ],
        },
        {
          heading: "El volumen parece demasiado alto",
          blocks: [
            {
              p: "El volumen cuenta todas las series puntuadas, incluidas las de calentamiento que introduces a propósito. Si una cifra parece inflada, abre la sesión y busca un ejercicio duplicado o una serie introducida dos veces.",
            },
          ],
        },
        {
          heading: "La métrica es incorrecta",
          blocks: [
            {
              p: "Cada ejercicio tiene una métrica fija: repeticiones, segundos o repeticiones más carga. Si introdujiste un isométrico como repeticiones, borra la serie y vuelve a introducirla: la puntuación sigue a la métrica, no al número que escribiste.",
            },
          ],
        },
      ],
    },
    "export-or-delete-your-data": {
      title: "Exportar o eliminar tus datos",
      summary:
        "Tu registro es tuyo. Cómo llevarte una copia y qué borra el eliminado.",
      sections: [
        {
          heading: "Exporta tu historial",
          blocks: [
            {
              p: "Puedes exportar todo tu historial de entrenamiento desde la app —sesiones, ejercicios, series y estado del árbol de habilidades— como un archivo que conservas. Hazlo antes de eliminar una cuenta si quieres quedarte con el registro.",
            },
          ],
        },
        {
          heading: "Elimina tu cuenta",
          blocks: [
            {
              p: "Eliminar tu cuenta borra tus datos de entrenamiento de los sistemas activos. No hay vuelta atrás y el registro no se puede recuperar después.",
            },
          ],
        },
        {
          heading: "Qué sobrevive",
          blocks: [
            {
              p: "Nada de tu historial de entrenamiento. Pueden conservarse durante un periodo corto diagnósticos agregados y no identificativos para mantener el servicio fiable. La política de privacidad tiene todo el detalle.",
            },
          ],
        },
      ],
    },
  },
};
