ServerEvents.recipes(event => {
  event.custom({
    "type": "modern_industrialization:high_energy_particle_irradiator",
    "duration": 20,
    "eu": 4194304, // equivalent of 20 thorium ingots in the RTG (since it's per-tick)
    "item_inputs": [
      {
        "amount": 1,
        "item": "sgjourney:raw_naquadah"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "sgjourney:raw_naquadria"
      }
    ],
  }).id("kubejs:naquadah_destabilization")
})