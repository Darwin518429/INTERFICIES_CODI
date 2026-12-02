
const MISSATGE = document.getElementById('avis');          
const form = document.querySelector('.form_Registrar');    
form.noValidate = true;                                 


const campos = ['nom', 'cognom', 'email', 'pass', 'pass_2'];



document.querySelectorAll('.desplegable').forEach((d) => {
  const boton = d.querySelector('button');
  const set = (abierto) => boton.setAttribute('aria-expanded', String(abierto));

  d.addEventListener('focusin', () => set(true));
  d.addEventListener('mouseenter', () => set(true));
  d.addEventListener('focusout', (e) => {

    if (!d.contains(e.relatedTarget)) set(false);
  });
  d.addEventListener('mouseleave', () => set(false));
});



function missatgeError(input) {
  if (input.value.trim() === '') {
    return 'Aquest camp és obligatori';
  }

  const FORMAT = /^[a-zA-Z0-9]{3,}@[a-z]{3,}\.[a-z]{3,}$/;
  if (input.id === 'email' && !FORMAT.test(input.value)) {
    return 'Format incorrecte, exemple: nom@correu.com';
  }

  if (input.id === 'pass_2') {
    const pass = document.getElementById('pass');
    if (input.value !== pass.value) {
      return 'Les contrasenyes no coincideixen';
    }
  }

  return ''; // sin errores
}



function mostrarError(input, hint, msg) {
  hint.textContent = msg;
  hint.classList.add('visible');
  input.setAttribute('aria-invalid', 'true');   // avisa al lector de pantalla
}

function ocultarError(input, hint) {
  hint.textContent = '';
  hint.classList.remove('visible');
  input.removeAttribute('aria-invalid');
}


form.addEventListener('submit', (e) => {
  let primerError = null;  // primer input con error (para ponerle el foco)
  let totalErrors = 0;

  campos.forEach((id) => {
    const input = document.getElementById(id);
    const hint = document.getElementById(id + 'Hint');
    const msg = missatgeError(input);

    if (msg) {
      mostrarError(input, hint, msg);
      totalErrors++;
      if (!primerError) primerError = input;
    } else {
      ocultarError(input, hint);
    }
  });

  if (primerError) {
    e.preventDefault();
    MISSATGE.textContent = `Hi ha ${totalErrors} errors al formulari`;
    primerError.focus();
  }
});


campos.forEach((id) => {
  const input = document.getElementById(id);
  const hint = document.getElementById(id + 'Hint');

  input.addEventListener('input', () => {
    if (!missatgeError(input)) ocultarError(input, hint);
  });
});

document.getElementById('pass').addEventListener('input', () => {
  const pass2 = document.getElementById('pass_2');
  const hint2 = document.getElementById('pass_2Hint');
  if (pass2.value && !missatgeError(pass2)) ocultarError(pass2, hint2);
});