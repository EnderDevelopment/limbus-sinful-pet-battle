import { world, system, EquipmentSlot, EntityEquippableComponent } from "@minecraft/server";

// Skill IDs used by items and commands
const SKILLS = {
  bleed: { name: "Yi Sang - Crow's Eye View", effect: "wither", duration: 100 },
  burn: { name: "Faust - Depth of the Mind", effect: "poison", duration: 100 }
};

function getOwner(entity) {
  try {
    const tameable = entity.getComponent("minecraft:tameable");
    return tameable && tameable.tamedToPlayer ? tameable.tamedToPlayer : undefined;
  } catch {
    return undefined;
  }
}

function applySkillDamage(target, skill) {
  target.applyDamage(8, { cause: "entityAttack" });
  switch (skill.effect) {
    case "wither":
      target.addEffect("wither", skill.duration, { amplifier: 1 });
      break;
    case "poison":
      target.addEffect("poison", skill.duration, { amplifier: 1 });
      break;
  }
}

// Command skill activation through a held weapon right-click
world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const item = event.itemStack;
  if (!item || !item.typeId.startsWith("limbus:weapon_")) return;
  const skillId = item.typeId.replace("limbus:weapon_", "");
  const skill = SKILLS[skillId];
  if (!skill) return;
  // Trigger the nearest tamed sinner's ability on the player's attack target
  const dim = player.dimension;
  const sinners = dim.getEntities({ families: ["limbus_sinner"] });
  let closest = undefined;
  let bestDist = 16;
  for (const s of sinners) {
    if (getOwner(s) !== player) continue;
    const d = s.location && s.location.distanceTo ? s.location.distanceTo(player.location) : 999;
    if (d < bestDist) { bestDist = d; closest = s; }
  }
  if (!closest) {
    player.sendMessage("No tameable sinner is nearby. Tame one first.");
    return;
  }
  const targets = dim.getEntities({ families: ["monster"] });
  let target2 = undefined;
  let bestT = 16;
  for (const t of targets) {
    const d = t.location.distanceTo(player.location);
    if (d < bestT) { bestT = d; target2 = t; }
  }
  if (!target2) {
    player.sendMessage("No enemy nearby for " + skill.name + ".");
    return;
  }
  applySkillDamage(target2, skill);
  player.sendMessage(skill.name + " activated!");
});

// Owner interaction: sneaking + interact switches identity, plain interact toggles sit
system.runInterval(() => {
  const dim = world.getDimension("overworld");
  const sinners = dim.getEntities({ families: ["limbus_sinner"] });
  for (const s of sinners) {
    const owner = getOwner(s);
    if (!owner) continue;
    const health = s.getComponent("minecraft:health");
    if (health && health.effectiveMax > 40 && health.currentValue < health.effectiveMax * 0.5) {
      owner.sendMessage("Your sinner is wounded. Feed it to heal.");
    }
  }
}, 200);
