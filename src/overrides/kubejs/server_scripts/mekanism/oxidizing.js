ServerEvents.recipes(event => {
  event.custom({
    "type": "mekanism:oxidizing",
    "input": {
      "amount": 1,
      "item": "modern_industrialization:plutonium_dust"
    },
    "output": {
      "amount": 200,
      "id": "mekanism:plutonium"
    }
  })

  event.custom({
    "type": "mekanism:oxidizing",
    "input": {
      "amount": 1,
      "item": "modern_industrialization:polonium_dust"
    },
    "output": {
      "amount": 200,
      "id": "mekanism:polonium"
    }
  })
})