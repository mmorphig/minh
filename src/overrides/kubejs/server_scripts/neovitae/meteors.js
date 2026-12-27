ServerEvents.recipes(event => {
  event.remove({ type: "neovitae:meteor" })

  event.custom({
    "type": "neovitae:meteor",
    "input": {
      "item": "minecraft:cobblestone"
    },
    "syphon": 500000,
    "explosion": 8.0,
    "layers": [
      {
        "radius": 32,
        "fill": "minecraft:cobblestone"
      }
    ]
  }).id("minh:cobblestone_meteor")

  event.custom({ // generally not worth using, but funny
    "type": "neovitae:meteor",
    "input": {
      "item": "avaritia:infinity_catalyst"
    },
    "syphon": 10000000, // max anima network
    "explosion": 16.0,
    "layers": [
      {
        "radius": 1,
        "fill": "modern_industrialization:asgard_alloy_block"
      },
      {
        "radius": 64,
        "fill": "#c:ores"
      }
    ]
  }).id("minh:all_ores_meteor")

  event.custom({
    "type": "neovitae:meteor",
    "input": {
      "item": "modern_industrialization:robot_arm"
    },
    "syphon": 1000000,
    "explosion": 16.0,
    "layers": [
      {
        "radius": 2,
        "fill": "minecraft:diamond_ore"
      },
      {
        "radius": 18,
        "minWeight": 100,
        "fill": "minecraft:cobblestone",
        "weighted": [
          {
            "entry": "modern_industrialization:galena_ore",
            "weight": 30
          },
          {
            "entry": "modern_industrialization:stibnite_ore",
            "weight": 25
          },
          {
            "entry": "modern_industrialization:cassiterite_ore",
            "weight": 75
          },
          {
            "entry": "modern_industrialization:pentlandite_ore",
            "weight": 55
          },
          {
            "entry": "minecraft:coal_ore",
            "weight": 150
          },
          {
            "entry": "minecraft:copper_ore",
            "weight": 125
          },
          {
            "entry": "minecraft:iron_ore",
            "weight": 100
          },
          {
            "entry": "minecraft:gold_ore",
            "weight": 10
          },
          {
            "entry": "minecraft:redstone_ore",
            "weight": 20
          }
        ]
      }
    ]
  }).id("minh:lv_base_meteor")

  event.custom({
    "type": "neovitae:meteor",
    "input": {
      "item": "modern_industrialization:advanced_upgrade"
    },
    "syphon": 1000000,
    "explosion": 16.0,
    "layers": [
      {
        "radius": 2,
        "fill": "minecraft:diamond_ore"
      },
      {
        "radius": 20,
        "minWeight": 100,
        "fill": "minecraft:cobblestone",
        "weighted": [
          {
            "entry": "modern_industrialization:quartz_ore",
            "weight": 80
          },
          {
            "entry": "modern_industrialization:spessartine_ore",
            "weight": 55
          },
          {
            "entry": "modern_industrialization:kimberlite_ore",
            "weight": 75
          },
          {
            "entry": "modern_industrialization:sulfur_ore",
            "weight": 35
          },
          {
            "entry": "modern_industrialization:bauxite_ore",
            "weight": 90
          },
          {
            "entry": "modern_industrialization:silver_ore",
            "weight": 30
          },
          {
            "entry": "minecraft:coal_ore",
            "weight": 150
          },
          {
            "entry": "minecraft:iron_ore",
            "weight": 100
          },
          {
            "entry": "minecraft:emerald_ore",
            "weight": 25
          }
        ]
      }
    ]
  }).id("minh:mv_base_meteor")

  event.custom({
    "type": "neovitae:meteor",
    "input": {
      "item": "modern_industrialization:titanium_drill"
    },
    "syphon": 1000000,
    "explosion": 16.0,
    "layers": [
      {
        "radius": 2,
        "fill": "minecraft:diamond_ore"
      },
      {
        "radius": 20,
        "minWeight": 100,
        "fill": "minecraft:cobblestone",
        "weighted": [
          {
            "entry": "modern_industrialization:quartz_ore",
            "weight": 80
          },
          {
            "entry": "modern_industrialization:ilmenite_ore",
            "weight": 55
          },
          {
            "entry": "modern_industrialization:kimberlite_ore",
            "weight": 95
          },
          {
            "entry": "modern_industrialization:monazite_ore",
            "weight": 35
          },
          {
            "entry": "modern_industrialization:bauxite_ore",
            "weight": 90
          },
          {
            "entry": "modern_industrialization:silver_ore",
            "weight": 30
          },
          {
            "entry": "minecraft:coal_ore",
            "weight": 100
          },
          {
            "entry": "minecraft:iron_ore",
            "weight": 100
          },
          {
            "entry": "minecraft:emerald_ore",
            "weight": 25
          }
        ]
      }
    ]
  }).id("minh:hv_base_meteor")
})