export function getKeycardApi() {
  const module = game.modules?.get("holosuite-keycards");
  return module?.active ? module.api : null;
}

export function normalizeKeycardAccess(rule: any) {
  const typeId = typeof rule?.typeId === "string" ? rule.typeId.trim() : "";
  const clearance = Number(rule?.minimumClearance);
  return typeId ? {
    typeId,
    minimumClearance: Number.isFinite(clearance) ? Math.min(10, Math.max(0, Math.trunc(clearance))) : 0
  } : null;
}

export function getAccessTypes(selected: string) {
  const types = getKeycardApi()?.getAccessTypes?.() ?? [];
  if (selected && !types.some(type => type.id === selected)) {
    types.push({ id: selected, name: game.i18n.localize("HOLOSUITEVENDING.Keycard.UnavailableType") });
  }
  return types.map(type => ({ ...type, selected: type.id === selected }));
}

export function keycardRequirements(rule) {
  return { acceptedTypeIds: [rule.typeId], minimumClearance: rule.minimumClearance };
}

export function presentingActorId(actor) {
  return actor?.token?.actorId ?? actor?.id;
}
