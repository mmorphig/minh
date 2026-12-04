ServerEvents.recipes(event => {
  event.remove({ output: "yet_another_industrialization:ai_slop" })
  event.custom({
    "type": "modern_industrialization:simple_computational_array",
    "duration": 72000,
    "eu": 8192,
    "fluid_inputs": [
      {
        "amount": 4096000, //Use a full InV fluid hatch, makes using parallel hatches impossible since there are only 4 hatch spaces
        "fluid": "minecraft:water"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 4096000,
        "fluid": "kubejs:warm_water"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "yet_another_industrialization:ai_slop"
      }
    ]
  }).id("kubejs:ai_slop")
})