# Limbus Company: Sinful Pet Battle Add-on (Minecraft Bedrock)

A Minecraft Bedrock Edition add-on inspired by Limbus Company that brings tameable Sinner companions, identity-based battle mechanics and signature weapons into your world. Two Sinners, Yi Sang and Faust, can be spawned, tamed and commanded as pets: they follow their owner, fight nearby monsters with melee attacks, and switch between identity profiles that change their combat stats. Custom skill weapons (Yi Sang's Sin Wedge and Faust's Sin Blade) trigger Limbus-style status effects in battle, applying bleed (wither damage over time) or burn (poison damage over time) to enemies, so your tamed Sinners and your own weapon skills work together in fights.

## Install

1. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition (Windows 10/11, Android, iOS, or other platforms that support add-ons). Minecraft imports both packs automatically.
2. Create or edit a world and activate both packs in the world settings: the behavior pack "Limbus Company: Sinners Add-on" and the resource pack "Limbus Company: Sinners Resources".
3. Enable the **Beta APIs** experiment for the world, since the add-on uses the `@minecraft/server` script module.

## Use

1. In a world with the packs enabled, get the Yi Sang and Faust spawn eggs from the creative inventory (or summon `limbus:yisang` / `limbus:faust`).
2. Tame a Sinner by interacting with it like a wolf. Once tamed, it sits on command and follows you around.
3. A tamed Sinner automatically attacks monsters within range with its base melee attack.
4. Switch a Sinner's identity profile to boost its combat stats: Faust supports a burn identity (higher damage and health), Yi Sang supports a bleed identity. Use the behavior pack events (`limbus:set_burn_identity`, `limbus:set_clarity_identity`, `limbus:set_bleed_identity`, `limbus:set_slash_identity`) via `/scriptevent` or an entity event command block to apply them.
5. Obtain the skill weapons `limbus:weapon_bleed` (Yi Sang's Sin Wedge) and `limbus:weapon_burn` (Faust's Sin Blade) and use (right-click / long-press) one while a tamed Sinner and a monster are nearby (within 16 blocks). The script activates the matching skill, dealing skill damage to the nearest monster and applying the status effect: bleed applies wither, burn applies poison, both for 5 seconds.
6. If your tamed Sinner drops below half of its boosted health, you receive an in-game warning to feed and heal it.

## Notes

- Custom 3D models, textures and sounds for the Sinners are not included; vanilla-style placeholders and language strings are provided. You can add your own textures and geometry in the resource pack.
- Status-effect battle mechanics are script-based approximations of Limbus Company's status system, not a full replication of the original game.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/2338992b-ddf2-40ee-8d3e-20134a2a0808?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=2338992b-ddf2-40ee-8d3e-20134a2a0808
