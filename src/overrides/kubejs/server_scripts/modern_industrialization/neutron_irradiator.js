ServerEvents.recipes(event => {
  event.custom({
    "type": "modern_industrialization:neutron_irradiator",
    "duration": 400,
    "eu": 1024,
    "item_inputs": [
      {
        "amount": 1,
        "item": "modern_industrialization:bismuth_ingot"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "modern_industrialization:polonium_ingot"
      }
    ],
  }).id("kubejs:polonium_from_beta_decay")
})