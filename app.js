function add(a, b) {\n  return a + b;\n}\n\nconsole.log(add(2,3));
\n// Vérification des types\nfunction safeAdd(a, b) {\n  if (typeof a !== 'number' || typeof b !== 'number') {\n    return 'Erreur : paramètres invalides';\n  }\n  return a + b;\n}
