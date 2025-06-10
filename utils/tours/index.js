const modules = import.meta.glob('./*.js', { eager: true });

const tourSteps = Object.keys(modules).reduce((acc, path) => {
  const key = path.replace('./', '').replace('.js', '');
  acc[key] = modules[path].default || modules[path];
  return acc;
}, {});

export default tourSteps;
