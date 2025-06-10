import introJs from 'intro.js';
import 'intro.js/minified/introjs.min.css';
import tourSteps from '~/utils/tours'; // Importa todos los tours

export const useTour = () => {
  const startTour = (key) => {
    const steps = tourSteps[key];

    if (!steps) {
      console.warn(`Debes definir pasos en el tour: ${key}`);
      return;
    }

    // Filtrar pasos que sí existen en el DOM
    const validSteps = steps.filter(step => {
      if (!step.element) return true;
      return document.querySelector(step.element) !== null;
    });

    // Si no hay pasos válidos, no inicia el tour
    if (validSteps.length === 0) {
      console.warn(`No hay pasos válidos para mostrar en el tour: ${key}`);
      return;
    }

    const intro = introJs();
    intro.setOptions({
      steps: validSteps,
      tooltipClass: 'vuetify-tour',
      showProgress: true,
      showStepNumbers: true,
      showBullets: true,
      exitOnOverlayClick: true,
      nextLabel: 'Siguiente',
      prevLabel: 'Anterior',
      doneLabel: 'Listo'
    });

    intro.start();
  };

  return { startTour };
};
