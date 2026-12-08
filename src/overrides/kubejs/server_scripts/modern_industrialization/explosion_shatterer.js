ServerEvents.recipes(event => {
  event.custom({
    "type": "modern_industrialization:explosion_shatterer",
    "duration": 100,
    "eu": 65536,
    "item_inputs": [
      {
        "amount": 64,
        "item": "modern_industrialization:nuke"
      },
      {
        "amount": 1,
        "item": "draconicevolution:large_chaos_frag"
      }
    ],
    "item_outputs": [
      {
        "amount": 2,
        "item": "modern_industrialization:chaos_dust"
      }
    ]
  }).id("kubejs:kaboom_chaos")
})