ServerEvents.recipes(event => {
  //PTFE
  const PTFE = "modern_industrialization:polytetrafluoroethylene"
  event.custom({
    "type": "modern_industrialization:cutting_machine",
    "duration": 200,
    "eu": 2,
    "fluid_inputs": [
      {
        "amount": 1,
        "fluid": "modern_industrialization:lubricant"
      }
    ],
    "item_inputs": [
      {
        "amount": 1,
        "item": `${PTFE}_rod`
      }
    ],
    "item_outputs": [
      {
        "amount": 2,
        "item": `${PTFE}_bolt`
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:cutting_machine",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_ingot`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_rod`,
        "amount": 2
      }
    ],
    "fluid_inputs": [
      {
        "fluid": "modern_industrialization:lubricant",
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:compressor",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_ingot`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_plate`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:compressor",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_plate`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_curved_plate`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:compressor",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_rod`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_ring`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "#": {
        "item": `${PTFE}_curved_plate`
      },
      "b": {
        "item": "modern_industrialization:chemically_inert_machine_casing"
      }
    },
    "pattern": [
      "# #",
      "#b#",
      "# #"
    ],
    "result": {
      "count": 1,
      "id": "modern_industrialization:chemically_inert_machine_casing_pipe"
    }
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "#": {
        "item": `${PTFE}_plate`
      },
      "b": {
        "item": `${PTFE}_gear`
      }
    },
    "pattern": [
      "###",
      "#b#",
      "###"
    ],
    "result": {
      "count": 1,
      "id": "modern_industrialization:chemically_inert_machine_casing"
    }
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "X": {
        "item": `${PTFE}_tiny_dust`
      }
    },
    "pattern": [
      "XXX",
      "XXX",
      "XXX"
    ],
    "result": {
      "count": 1,
      "id": `${PTFE}_dust`
    }
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "X": {
        "item": `${PTFE}_nugget`
      }
    },
    "pattern": [
      "XXX",
      "XXX",
      "XXX"
    ],
    "result": {
      "count": 1,
      "id": `${PTFE}_ingot`
    }
  })

  event.custom({
    "type": "minecraft:crafting_shapeless",
    "category": "misc",
    "ingredients": [
      {
        "item": `${PTFE}_ingot`
      }
    ],
    "result": {
      "count": 9,
      "id": `${PTFE}_nugget`
    }
  })

  event.custom({
    "type": "minecraft:crafting_shapeless",
    "category": "misc",
    "ingredients": [
      {
        "item": `${PTFE}_dust`
      }
    ],
    "result": {
      "count": 9,
      "id": `${PTFE}_tiny_dust`
    }
  })

  event.custom({
    "type": "extended_industrialization:bending_machine",
    "duration": 50,
    "eu": 2,
    "item_inputs": [
      {
        "amount": 1,
        "tag": "c:plates/polytetrafluoroethylene"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": `${PTFE}_curved_plate`
      }
    ]
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "P": {
        "tag": "c:plates/polytetrafluoroethylene"
      },
      "R": {
        "item": `${PTFE}_ring`
      },
      "b": {
        "item": `${PTFE}_bolt`
      }
    },
    "pattern": [
      "PbP",
      "bRb",
      "PbP"
    ],
    "result": {
      "count": 1,
      "id": `${PTFE}_gear`
    }
  })

  event.custom({
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "key": {
      "R": {
        "tag": "c:rods/polytetrafluoroethylene"
      },
      "b": {
        "item": `${PTFE}_bolt`
      }
    },
    "pattern": [
      "bRb",
      "R R",
      "bRb"
    ],
    "result": {
      "count": 2,
      "id": `${PTFE}_ring`
    }
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_bolt`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_tiny_dust`,
        "amount": 2
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_curved_plate`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_dust`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_gear`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_dust`,
        "amount": 2
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_ingot`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_dust`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_nugget`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_tiny_dust`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": "modern_industrialization:polytetrafluoroethylene_plate",
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_dust`,
        "amount": 1
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_ring`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_tiny_dust`,
        "amount": 4
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "eu": 2,
    "duration": 100,
    "item_inputs": [
      {
        "item": `${PTFE}_rod`,
        "amount": 1
      }
    ],
    "item_outputs": [
      {
        "item": `${PTFE}_tiny_dust`,
        "amount": 4
      }
    ]
  })
})