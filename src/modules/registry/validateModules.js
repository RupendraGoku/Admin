export function validateModules(enabledModules, registry) {
  for (const moduleId of enabledModules) {
    const module = registry[moduleId];
    if (!module) continue;

    for (const dep of module.dependencies) {
      if (!enabledModules.includes(dep)) {
        throw new Error(
          `Module "${moduleId}" requires "${dep}"`
        );
      }
    }
  }
}
