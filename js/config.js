/* Todo el contenido editable de la invitación vive aquí. */
window.INVITE = {
  a: 'Renata',
  b: 'Joaquín',
  // Fecha y hora de la ceremonia (hora local del lugar)
  date: '2027-10-16T17:30:00',
  dateLabel: '16 · 10 · 2027',
  dateLong: 'Sábado 16 de octubre de 2027',
  countdownLine: ['Hasta que digamos', '«sí, quiero»'],

  venue: {
    name: 'Quinta Los Jazmines',
    time: 'a las 17:30',
    place: 'San Bernardino, Paraguay',
    text: 'Una casona antigua rodeada de jardines, a orillas del lago. Los senderos son de piedra: los zapatos cómodos son buena idea.',
    map: 'https://www.google.com/maps/search/?api=1&query=San+Bernardino+Paraguay'
  },

  // Foto que aparece al raspar la ventana (reemplazar por una foto real de la pareja)
  photo: 'assets/img/pareja-foto.webp',
  scratchHint: 'Raspa la ventana',
  scratchDone: 'Aquí estamos',
  photoCaption: 'Entre los jazmines, el verano antes de la boda.',

  // Opcional: ruta a una canción (por ejemplo 'assets/musica.mp3'). Vacío = sin música
  music: '',

  story: [
    { year: '2020', text: 'Nos conocimos en una sobremesa que no queríamos que terminara.' },
    { year: '2023', text: 'Nos mudamos juntos, con más plantas que muebles.' },
    { year: '2026', text: 'Una pregunta al atardecer, y un sí sin dudar.' }
  ],

  schedule: [
    { time: '17:30', title: 'Ceremonia', note: 'En el jardín de la casona' },
    { time: '18:30', title: 'Brindis', note: 'Bajo la glorieta' },
    { time: '20:00', title: 'Cena', note: 'En el salón de los espejos' },
    { time: '23:00', title: 'Baile', note: 'En la galería' }
  ],

  travelIntro: 'La quinta queda a una hora del aeropuerto de Asunción.',
  travel: [
    { sign: 'En avión', title: 'En avión', text: 'Vuela a Asunción (ASU). Hay vuelos directos desde las principales ciudades de la región.' },
    { sign: 'En auto', title: 'En auto', text: 'Hay estacionamiento junto al portón. El último tramo es una avenida de árboles: maneja despacio.' },
    { sign: ['Traslados', 'de boda'], title: 'Traslados de boda', text: 'Salen buses desde el centro de Asunción a las 16:00 y llevan a todos de regreso al terminar la fiesta.' }
  ],

  stayIntro: ['Reservamos', 'lugar en dos', 'hoteles cerca', 'de la quinta'],
  stay: [
    { name: 'Hotel del Lago', text: 'A cinco minutos de la quinta. Menciona la boda al reservar.' },
    { name: 'Posada Las Glicinas', text: 'Pequeña y tranquila, con desayuno en el jardín.' }
  ],

  rsvp: {
    text: 'Nos encantaría contar contigo. Por favor confirma antes del 1 de septiembre.',
    // Enlace de confirmación (WhatsApp, formulario, etc.)
    url: 'https://wa.me/?text=' + encodeURIComponent('¡Hola! Confirmo mi asistencia a la boda de Renata y Joaquín.')
  }
};
