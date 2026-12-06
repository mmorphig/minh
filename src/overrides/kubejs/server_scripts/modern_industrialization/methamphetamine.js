ServerEvents.recipes(event => {
  event.remove({ mod: "createbb" })

  //#region Blue Meth

  event.recipes.create.pressing(["createbb:tray", "createbb:blue_meth"], "createbb:blue_meth_tray")

  event.recipes.create.filling("createbb:blue_meth_tray", ["createbb:tray", Fluid.of("createbb:liquid_blue_methamphetamine", 200)])

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 100,
        "fluid": "createbb:methylamine"
      },
      {
        "amount": 100,
        "fluid": "createbb:phenylacetone"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 200,
        "fluid": "createbb:liquid_blue_methamphetamine"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "probability": 0,
        "amount": 1,
        "item": "createbb:aluminosilicate_catalyst"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 50,
        "fluid": "createbb:ammonia"
      },
      {
        "amount": 50,
        "fluid": "createbb:methanol"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 50,
        "fluid": "createbb:methylamine"
      },
      {
        "amount": 50,
        "fluid": "minecraft:water"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 50,
        "fluid": "createbb:phenylacetic_acid"
      },
      {
        "amount": 50,
        "fluid": "createbb:acetic_anhydride"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "createbb:phenylacetone"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 50,
        "fluid": "kubejs:methyl_acetate"
      },
      {
        "amount": 50,
        "fluid": "kubejs:carbon_monoxide"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "createbb:acetic_anhydride"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 100,
        "fluid": "createbb:methanol"
      },
      {
        "amount": 100,
        "fluid": "kubejs:acetic_acid"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 150,
        "fluid": "kubejs:methyl_acetate"
      },
      {
        "amount": 50,
        "fluid": "minecraft:water"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 100,
        "fluid": "createbb:methanol"
      },
      {
        "amount": 100,
        "fluid": "kubejs:carbon_monoxide"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "kubejs:acetic_acid"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "probability": 0,
        "amount": 1,
        "item": "createbb:copper_zinc_catalyst"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 200,
        "fluid": "modern_industrialization:hydrogen"
      },
      {
        "amount": 100,
        "fluid": "kubejs:carbon_monoxide"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "createbb:methanol"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "amount": 1,
        "item": "modern_industrialization:carbon_dust"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 1000,
        "fluid": "modern_industrialization:oxygen"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 1000,
        "fluid": "kubejs:carbon_monoxide"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 100,
        "fluid": "kubejs:benzyl_cyanide"
      },
      {
        "amount": 100,
        "fluid": "minecraft:water"
      },
      {
        "amount": 100,
        "fluid": "modern_industrialization:hydrochloric_acid"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "createbb:phenylacetic_acid"
      },
      {
        "amount": 100,
        "fluid": "createbb:ammonia"
      },
      {
        "amount": 100,
        "fluid": "modern_industrialization:hydrochloric_acid"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 100,
        "fluid": "modern_industrialization:toluene"
      },
      {
        "amount": 100,
        "fluid": "modern_industrialization:chlorine"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 100,
        "fluid": "kubejs:benzyl_chloride"
      },
      {
        "amount": 100,
        "fluid": "modern_industrialization:hydrochloric_acid"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "amount": 1,
        "item": "kubejs:sodium_cyanide"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 1000,
        "fluid": "kubejs:benzyl_chloride"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 1000,
        "fluid": "kubejs:benzyl_cyanide"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "modern_industrialization:salt_dust"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 1000,
        "fluid": "modern_industrialization:sodium_hydroxide"
      },
      {
        "amount": 1000,
        "fluid": "kubejs:hydrogen_cyanide"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 1000,
        "fluid": "minecraft:water"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "kubejs:sodium_cyanide"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "fluid_inputs": [
      {
        "amount": 200,
        "fluid": "modern_industrialization:methane"
      },
      {
        "amount": 200,
        "fluid": "createbb:ammonia"
      },
      {
        "amount": 300,
        "fluid": "modern_industrialization:oxygen"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 200,
        "fluid": "kubejs:hydrogen_cyanide"
      },
      {
        "amount": 600,
        "fluid": "minecraft:water"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "probability": 0,
        "amount": 1,
        "item": "minecraft:iron_ingot"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 300,
        "fluid": "modern_industrialization:hydrogen"
      },
      {
        "amount": 100,
        "fluid": "modern_industrialization:nitrogen"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 200,
        "fluid": "createbb:ammonia"
      }
    ]
  })

  event.shapeless(
    Item.of("createbb:aluminosilicate_catalyst", 1),
    [
      Ingredient.of("createbb:aluminosilicate_chunk", 8)
    ]
  )

  event.shapeless(
    Item.of("createbb:aluminosilicate_chunk", 8),
    [
      Ingredient.of("createbb:aluminosilicate_catalyst", 1)
    ]
  )

  event.shapeless(
    Item.of("createbb:aluminosilicate_chunk", 1),
    [
      Ingredient.of("createbb:aluminosilicate_bit", 8)
    ]
  )

  event.shapeless(
    Item.of("createbb:aluminosilicate_bit", 8),
    [
      Ingredient.of("createbb:aluminosilicate_chunk", 1)
    ]
  )

  event.custom({
    "type": "modern_industrialization:blast_furnace",
    "eu": 64,
    "duration": 400,
    "item_inputs": [
      {
        "item": "kubejs:alumina_dust",
        "amount": 1
      },
      {
        "item": "minecraft:quartz",
        "amount": 1
      }
    ],
    "item_outputs": {
      "item": "createbb:aluminosilicate_chunk",
      "amount": 2
    }
  })

  event.shapeless(
    Item.of("createbb:copper_zinc_catalyst", 1),
    [
      Ingredient.of("modern_industrialization:zinc_dust", 1),
      Ingredient.of("modern_industrialization:copper_dust", 1)
    ]
  )

  //#endregion

  //#region White Meth

  event.recipes.create.pressing(["createbb:tray", "createbb:white_meth"], "createbb:white_meth_tray")

  event.recipes.create.filling("createbb:white_meth_tray", ["createbb:tray", Fluid.of("createbb:liquid_methamphetamine", 200)])

  event.custom({
    "type": "modern_industrialization:chemical_reactor",
    "duration": 200,
    "eu": 32,
    "item_inputs": [
      {
        "amount": 1,
        "item": "createbb:pseudophedrine"
      },
      {
        "amount": 1,
        "item": "modern_industrialization:phosphorus_dust"
      },
      {
        "amount": 1,
        "item": "createbb:iodine"
      }
    ],
    "fluid_inputs": [
      {
        "amount": 200,
        "fluid": "minecraft:water"
      }
    ],
    "fluid_outputs": [
      {
        "amount": 200,
        "fluid": "createbb:liquid_methamphetamine"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "duration": 100,
    "eu": 2,
    "item_inputs": [
      {
        "amount": 1,
        "item": "mekanismelements:tablet_iodine"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "createbb:iodine"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "duration": 200,
    "eu": 4,
    "item_inputs": [
      {
        "amount": 8,
        "item": "createbb:match"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "modern_industrialization:phosphorus_dust"
      },
      {
        "amount": 1,
        "item": "modern_industrialization:wood_pulp"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "duration": 100,
    "eu": 2,
    "item_inputs": [
      {
        "amount": 1,
        "item": "createbb:sudafed"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "createbb:pseudophedrine"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "duration": 100,
    "eu": 2,
    "item_inputs": [
      {
        "amount": 1,
        "item": "createbb:ephedra"
      }
    ],
    "item_outputs": [
      {
        "amount": 1,
        "item": "createbb:pseudophedrine"
      },
      {
        "amount": 1,
        "item": "createbb:ephedra_seeds"
      }
    ]
  })

  event.custom({
    "type": "modern_industrialization:macerator",
    "duration": 200,
    "eu": 8,
    "item_inputs": [
      {
        "amount": 1,
        "item": "createbb:sudafed_box"
      }
    ],
    "item_outputs": [
      {
        "amount": 4,
        "item": "createbb:pseudophedrine"
      }
    ]
  })

  //#endregion
})