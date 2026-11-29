const abrirBtn = document.getElementById('abrirBtn');
const portada = document.getElementById('portada');
const invitacion = document.getElementById('invitacion');

abrirBtn.addEventListener('click', () => {
  portada.classList.add('oculto');
  invitacion.classList.remove('oculto');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cuenta regresiva: 12 de diciembre de 2026, a las 20:00 (hora de Bolivia).
const fechaEvento = new Date('2026-12-12T20:00:00-04:00').getTime();

function actualizarCuenta() {
  const ahora = Date.now();
  const diferencia = fechaEvento - ahora;

  if (diferencia <= 0) {
    document.getElementById('cuenta').innerHTML = '<p>¡Llegó el gran día! Gracias por acompañarme ♡</p>';
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  document.getElementById('dias').textContent = dias;
  document.getElementById('horas').textContent = String(horas).padStart(2, '0');
  document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
  document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
}

actualizarCuenta();
setInterval(actualizarCuenta, 1000);


// Abrir las fotografías de la galería al tocarlas.
const visorFoto = document.getElementById('visorFoto');
const fotoAmpliada = document.getElementById('fotoAmpliada');
const cerrarVisor = document.getElementById('cerrarVisor');
document.querySelectorAll('.foto-recuerdo').forEach((boton) => {
  boton.addEventListener('click', () => {
    fotoAmpliada.src = boton.querySelector('img').src;
    fotoAmpliada.alt = boton.querySelector('img').alt;
    visorFoto.classList.add('abierto');
    visorFoto.setAttribute('aria-hidden', 'false');
  });
});
function cerrarFoto() {
  visorFoto.classList.remove('abierto');
  visorFoto.setAttribute('aria-hidden', 'true');
  fotoAmpliada.src = '';
}
cerrarVisor.addEventListener('click', cerrarFoto);
visorFoto.addEventListener('click', (evento) => {
  if (evento.target === visorFoto) cerrarFoto();
});
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') cerrarFoto();
});
