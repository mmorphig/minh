//#region Ore Processor

let ORE_PROCESSOR

MIMachineEvents.registerRecipeTypes(event => {
  ORE_PROCESSOR = event.register('ore_processor')
    .withItemInputs()
    .withItemOutputs()
})

MIMachineEvents.registerMachines(event => {
  const casing = event.memberOfBlock(
    'modern_industrialization:highly_advanced_machine_casing'
  )

  const hatches = event.hatchOf(
    'item_input',
    'item_output',
    'energy_input'
  )

  // re-creation of the fusion reactor
  // multiblock is formed back to front, bottom to top, # is the controller
  const shape = event.layeredShape('titanium', [
    ['HHHHH', 'UUUUU', 'UUUUU', 'HHHHH'],
    ['HUUUH', 'U   U', 'U   U', 'HUUUH'],
    ['HUUUH', 'U   U', 'U   U', 'HUUUH'],
    ['HUUUH', 'U   U', 'U   U', 'HUUUH'],
    ['HH#HH', 'UUUUU', 'UUUUU', 'HHHHH']
  ])
    .key('H', casing, hatches)
    .key('U', casing, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Ore Processor',
    'ore_processor',
    ORE_PROCESSOR,
    shape,
    event.progressBar(77, 33, 'macerate'),
    slots => slots.addSlot(56, 35),
    slots => slots.addSlots(107, 9, 3, 3),
    slots => {},
    slots => {},
    'ev',
    'ore_processor',
    true,
    false,
    false
  )
})

//#endregion

//#region Particle Accelerator

let PARTICLE_ACCELERATOR

MIMachineEvents.registerRecipeTypes(event => {
  PARTICLE_ACCELERATOR = event.register('particle_accelerator')
    .withItemInputs()
    .withFluidInputs()
    .withFluidOutputs()
})

MIMachineEvents.registerMachines(event => {
  const hull = event.memberOfBlock(
    'modern_industrialization:highly_advanced_machine_hull'
  )

  const chamber = event.memberOfBlock(
    'modern_industrialization:fusion_chamber'
  )

  const hatches = event.hatchOf(
    'item_input',
    'fluid_input',
    'fluid_output',
    'energy_input'
  )

  // re-creation of the fusion reactor
  // multiblock is formed back to front, bottom to top, # is the controller
  const shape = event.layeredShape('ev', [
      ['      HAH      ', '     HHAHH     ', '      HAH      '],
      ['    HHHHHHH    ', '   HHCCCCCHH   ', '    HHHHHHH    '],
      ['   HHH   HHH   ', '  HCCHHHHHCCH  ', '   HHH   HHH   '],
      ['  HH       HH  ', ' HCCH     HCCH ', '  HH       HH  '],
      [' HH         HH ', ' HCH       HCH ', ' HH         HH '],
      [' HH         HH ', 'HCH         HCH', ' HH         HH '],
      ['HH           HH', 'HCH         HCH', 'HH           HH'],
      ['AH           HA', 'ACH         HCA', 'AH           HA'],
      ['HH           HH', 'HCH         HCH', 'HH           HH'],
      [' HH         HH ', 'HCH         HCH', ' HH         HH '],
      [' HH         HH ', ' HCH       HCH ', ' HH         HH '],
      ['  HH       HH  ', ' HCCH     HCCH ', '  HH       HH  '],
      ['   HHH   HHH   ', '  HCCHHHHHCCH  ', '   HHH   HHH   '],
      ['    HHHHHHH    ', '   HHCCCCCHH   ', '    HHHHHHH    '],
      ['      HAH      ', '     HH#HH     ', '      HAH      ']
  ])
    .key('A', hull, hatches)
    .key('H', hull, null)
    .key('C', chamber, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Particle Accelerator',
    'particle_accelerator',
    PARTICLE_ACCELERATOR,
    shape,
    event.progressBar(77, 33, 'arrow'),
    slots => slots.addSlot(28, 35),
    slots => {},
    slots => slots.addSlot(46, 35),
    slots => slots.addSlot(102, 35),
    'ev',
    'particle_accelerator',
    true,
    false,
    false
  )
})
//#endregion

//#region LHC

let LHC

MIMachineEvents.registerRecipeTypes(event => {
  LHC = event.register('supercollider')
    .withItemInputs()
    .withFluidInputs()
    .withFluidOutputs()
})

MIMachineEvents.registerMachines(event => {
  const hull = event.memberOfBlock(
    'modern_industrialization:highly_advanced_machine_hull'
  )

  const chamber = event.memberOfBlock(
    'modern_industrialization:fusion_chamber'
  )

  const hatches = event.hatchOf(
    'item_input',
    'fluid_input',
    'fluid_output',
    'energy_input'
  )

  // re-creation of the fusion reactor
  // multiblock is formed back to front, bottom to top, # is the controller
  const shape = event.layeredShape('ev', [
    ['                                                                                                                       ', '                                                 HHHHHHHHHHAHHHHHHHHHH                                                 ', '                                                                                                                       '],
    ['                                                 HHHHHHHHHHAHHHHHHHHHH                                                 ', '                                            HHHHHHCCCCCCCCCCCCCCCCCCCHHHHHH                                            ', '                                                 HHHHHHHHHHAHHHHHHHHHH                                                 '],
    ['                                            HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                            ', '                                         HHHHCCCCCCCCCCCCCCCCCCCCCCCCCCCCCHHHH                                         ', '                                            HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                            '],
    ['                                         HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                         ', '                                      HHHHCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCHHHH                                      ', '                                         HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                         '],
    ['                                      HHHHHHHHHHH                     HHHHHHHHHHH                                      ', '                                    HHHCCCCCCCCCHHHHHHHHHHHHHHHHHHHHHHHCCCCCCCCCHHH                                    ', '                                      HHHHHHHHHHH                     HHHHHHHHHHH                                      '],
    ['                                    HHHHHHHHH                             HHHHHHHHH                                    ', '                                 HHHHCCCCCCCHHHHH                     HHHHHCCCCCCCHHHH                                 ', '                                    HHHHHHHHH                             HHHHHHHHH                                    '],
    ['                                  HHHHHHH                                     HHHHHHH                                  ', '                               HHHCCCCCCCHHHH                             HHHHCCCCCCCHHH                               ', '                                  HHHHHHH                                     HHHHHHH                                  '],
    ['                                HHHHHHH                                         HHHHHHH                                ', '                              HHCCCCCCHHHH                                   HHHHCCCCCCHH                              ', '                                HHHHHHH                                         HHHHHHH                                '],
    ['                              HHHHHH                                               HHHHHH                              ', '                            HHHCCCCCHHH                                         HHHCCCCCHHH                            ', '                              HHHHHH                                               HHHHHH                              '],
    ['                            HHHHHH                                                   HHHHHH                            ', '                          HHHCCCCCHHH                                             HHHCCCCCHHH                          ', '                            HHHHHH                                                   HHHHHH                            '],
    ['                           HHHHH                                                       HHHHH                           ', '                         HHCCCCCHHH                                                 HHHCCCCCHH                         ', '                           HHHHH                                                       HHHHH                           '],
    ['                         HHHHHH                                                         HHHHHH                         ', '                       HHHCCCCHHH                                                     HHHCCCCHHH                       ', '                         HHHHHH                                                         HHHHHH                         '],
    ['                        HHHHH                                                             HHHHH                        ', '                      HHCCCCHHH                                                         HHHCCCCHH                      ', '                        HHHHH                                                             HHHHH                        '],
    ['                       HHHHH                                                               HHHHH                       ', '                     HHCCCCHH                                                             HHCCCCHH                     ', '                       HHHHH                                                               HHHHH                       '],
    ['                     HHHHH                                                                   HHHHH                     ', '                    HHCCCCHH                                                               HHCCCCHH                    ', '                     HHHHH                                                                   HHHHH                     '],
    ['                    HHHHH                                                                     HHHHH                    ', '                   HHCCCHHH                                                                 HHHCCCHH                   ', '                    HHHHH                                                                     HHHHH                    '],
    ['                   HHHHH                                                                       HHHHH                   ', '                  HHCCCHH                                                                     HHCCCHH                  ', '                   HHHHH                                                                       HHHHH                   '],
    ['                  HHHH                                                                           HHHH                  ', '                 HHCCCHH                                                                       HHCCCHH                 ', '                  HHHH                                                                           HHHH                  '],
    ['                 HHHH                                                                             HHHH                 ', '                HHCCCHH                                                                         HHCCCHH                ', '                 HHHH                                                                             HHHH                 '],
    ['                HHHH                                                                               HHHH                ', '               HHCCCHH                                                                           HHCCCHH               ', '                HHHH                                                                               HHHH                '],
    ['               HHHH                                                                                 HHHH               ', '              HHCCCHH                                                                             HHCCCHH              ', '               HHHH                                                                                 HHHH               '],
    ['              HHHH                                                                                   HHHH              ', '             HHCCCHH                                                                               HHCCCHH             ', '              HHHH                                                                                   HHHH              '],
    ['              HHH                                                                                     HHH              ', '            HHCCCHH                                                                                 HHCCCHH            ', '              HHH                                                                                     HHH              '],
    ['             HHHH                                                                                     HHHH             ', '           HHCCCHH                                                                                   HHCCCHH           ', '             HHHH                                                                                     HHHH             '],
    ['            HHHH                                                                                       HHHH            ', '           HCCCHH                                                                                     HHCCCH           ', '            HHHH                                                                                       HHHH            '],
    ['           HHHH                                                                                         HHHH           ', '          HHCCCH                                                                                       HCCCHH          ', '           HHHH                                                                                         HHHH           '],
    ['           HHH                                                                                           HHH           ', '         HHCCCHH                                                                                       HHCCCHH         ', '           HHH                                                                                           HHH           '],
    ['          HHHH                                                                                           HHHH          ', '         HCCCHH                                                                                         HHCCCH         ', '          HHHH                                                                                           HHHH          '],
    ['         HHHH                                                                                             HHHH         ', '        HHCCHH                                                                                           HHCCHH        ', '         HHHH                                                                                             HHHH         '],
    ['         HHH                                                                                               HHH         ', '        HCCCH                                                                                             HCCCH        ', '         HHH                                                                                               HHH         '],
    ['        HHHH                                                                                               HHHH        ', '       HHCCHH                                                                                             HHCCHH       ', '        HHHH                                                                                               HHHH        '],
    ['        HHH                                                                                                 HHH        ', '      HHCCCH                                                                                               HCCCHH      ', '        HHH                                                                                                 HHH        '],
    ['       HHH                                                                                                   HHH       ', '      HCCCHH                                                                                               HHCCCH      ', '       HHH                                                                                                   HHH       '],
    ['       HHH                                                                                                   HHH       ', '     HHCCCH                                                                                                 HCCCHH     ', '       HHH                                                                                                   HHH       '],
    ['      HHH                                                                                                     HHH      ', '     HCCCHH                                                                                                 HHCCCH     ', '      HHH                                                                                                     HHH      '],
    ['      HHH                                                                                                     HHH      ', '     HCCCH                                                                                                   HCCCH     ', '      HHH                                                                                                     HHH      '],
    ['     HHH                                                                                                       HHH     ', '    HHCCHH                                                                                                   HHCCHH    ', '     HHH                                                                                                       HHH     '],
    ['     HHH                                                                                                       HHH     ', '    HCCCH                                                                                                     HCCCH    ', '     HHH                                                                                                       HHH     '],
    ['    HHHH                                                                                                       HHHH    ', '   HHCCHH                                                                                                     HHCCHH   ', '    HHHH                                                                                                       HHHH    '],
    ['    HHH                                                                                                         HHH    ', '   HCCCH                                                                                                       HCCCH   ', '    HHH                                                                                                         HHH    '],
    ['    HHH                                                                                                         HHH    ', '   HCCCH                                                                                                       HCCCH   ', '    HHH                                                                                                         HHH    '],
    ['   HHH                                                                                                           HHH   ', '  HHCCHH                                                                                                       HHCCHH  ', '   HHH                                                                                                           HHH   '],
    ['   HHH                                                                                                           HHH   ', '  HCCCH                                                                                                         HCCCH  ', '   HHH                                                                                                           HHH   '],
    ['   HHH                                                                                                           HHH   ', '  HCCCH                                                                                                         HCCCH  ', '   HHH                                                                                                           HHH   '],
    ['  HHHH                                                                                                           HHHH  ', ' HHCCHH                                                                                                         HHCCHH ', '  HHHH                                                                                                           HHHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCHH                                                                                                           HHCCH ', '  HHH                                                                                                             HHH  '],
    [' HHH                                                                                                               HHH ', 'HHCCH                                                                                                             HCCHH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' AHH                                                                                                               HHA ', 'ACCCH                                                                                                             HCCCA', ' AHH                                                                                                               HHA '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HCCCH                                                                                                             HCCCH', ' HHH                                                                                                               HHH '],
    [' HHH                                                                                                               HHH ', 'HHCCH                                                                                                             HCCHH', ' HHH                                                                                                               HHH '],
    ['  HHH                                                                                                             HHH  ', ' HCCHH                                                                                                           HHCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHH                                                                                                             HHH  ', ' HCCCH                                                                                                           HCCCH ', '  HHH                                                                                                             HHH  '],
    ['  HHHH                                                                                                           HHHH  ', ' HHCCHH                                                                                                         HHCCHH ', '  HHHH                                                                                                           HHHH  '],
    ['   HHH                                                                                                           HHH   ', '  HCCCH                                                                                                         HCCCH  ', '   HHH                                                                                                           HHH   '],
    ['   HHH                                                                                                           HHH   ', '  HCCCH                                                                                                         HCCCH  ', '   HHH                                                                                                           HHH   '],
    ['   HHH                                                                                                           HHH   ', '  HHCCHH                                                                                                       HHCCHH  ', '   HHH                                                                                                           HHH   '],
    ['    HHH                                                                                                         HHH    ', '   HCCCH                                                                                                       HCCCH   ', '    HHH                                                                                                         HHH    '],
    ['    HHH                                                                                                         HHH    ', '   HCCCH                                                                                                       HCCCH   ', '    HHH                                                                                                         HHH    '],
    ['    HHHH                                                                                                       HHHH    ', '   HHCCHH                                                                                                     HHCCHH   ', '    HHHH                                                                                                       HHHH    '],
    ['     HHH                                                                                                       HHH     ', '    HCCCH                                                                                                     HCCCH    ', '     HHH                                                                                                       HHH     '],
    ['     HHH                                                                                                       HHH     ', '    HHCCHH                                                                                                   HHCCHH    ', '     HHH                                                                                                       HHH     '],
    ['      HHH                                                                                                     HHH      ', '     HCCCH                                                                                                   HCCCH     ', '      HHH                                                                                                     HHH      '],
    ['      HHH                                                                                                     HHH      ', '     HCCCHH                                                                                                 HHCCCH     ', '      HHH                                                                                                     HHH      '],
    ['       HHH                                                                                                   HHH       ', '     HHCCCH                                                                                                 HCCCHH     ', '       HHH                                                                                                   HHH       '],
    ['       HHH                                                                                                   HHH       ', '      HCCCHH                                                                                               HHCCCH      ', '       HHH                                                                                                   HHH       '],
    ['        HHH                                                                                                 HHH        ', '      HHCCCH                                                                                               HCCCHH      ', '        HHH                                                                                                 HHH        '],
    ['        HHHH                                                                                               HHHH        ', '       HHCCHH                                                                                             HHCCHH       ', '        HHHH                                                                                               HHHH        '],
    ['         HHH                                                                                               HHH         ', '        HCCCH                                                                                             HCCCH        ', '         HHH                                                                                               HHH         '],
    ['         HHHH                                                                                             HHHH         ', '        HHCCHH                                                                                           HHCCHH        ', '         HHHH                                                                                             HHHH         '],
    ['          HHHH                                                                                           HHHH          ', '         HCCCHH                                                                                         HHCCCH         ', '          HHHH                                                                                           HHHH          '],
    ['           HHH                                                                                           HHH           ', '         HHCCCHH                                                                                       HHCCCHH         ', '           HHH                                                                                           HHH           '],
    ['           HHHH                                                                                         HHHH           ', '          HHCCCH                                                                                       HCCCHH          ', '           HHHH                                                                                         HHHH           '],
    ['            HHHH                                                                                       HHHH            ', '           HCCCHH                                                                                     HHCCCH           ', '            HHHH                                                                                       HHHH            '],
    ['             HHHH                                                                                     HHHH             ', '           HHCCCHH                                                                                   HHCCCHH           ', '             HHHH                                                                                     HHHH             '],
    ['              HHH                                                                                     HHH              ', '            HHCCCHH                                                                                 HHCCCHH            ', '              HHH                                                                                     HHH              '],
    ['              HHHH                                                                                   HHHH              ', '             HHCCCHH                                                                               HHCCCHH             ', '              HHHH                                                                                   HHHH              '],
    ['               HHHH                                                                                 HHHH               ', '              HHCCCHH                                                                             HHCCCHH              ', '               HHHH                                                                                 HHHH               '],
    ['                HHHH                                                                               HHHH                ', '               HHCCCHH                                                                           HHCCCHH               ', '                HHHH                                                                               HHHH                '],
    ['                 HHHH                                                                             HHHH                 ', '                HHCCCHH                                                                         HHCCCHH                ', '                 HHHH                                                                             HHHH                 '],
    ['                  HHHH                                                                           HHHH                  ', '                 HHCCCHH                                                                       HHCCCHH                 ', '                  HHHH                                                                           HHHH                  '],
    ['                   HHHHH                                                                       HHHHH                   ', '                  HHCCCHH                                                                     HHCCCHH                  ', '                   HHHHH                                                                       HHHHH                   '],
    ['                    HHHHH                                                                     HHHHH                    ', '                   HHCCCHHH                                                                 HHHCCCHH                   ', '                    HHHHH                                                                     HHHHH                    '],
    ['                     HHHHH                                                                   HHHHH                     ', '                    HHCCCCHH                                                               HHCCCCHH                    ', '                     HHHHH                                                                   HHHHH                     '],
    ['                       HHHHH                                                               HHHHH                       ', '                     HHCCCCHH                                                             HHCCCCHH                     ', '                       HHHHH                                                               HHHHH                       '],
    ['                        HHHHH                                                             HHHHH                        ', '                      HHCCCCHHH                                                         HHHCCCCHH                      ', '                        HHHHH                                                             HHHHH                        '],
    ['                         HHHHHH                                                         HHHHHH                         ', '                       HHHCCCCHHH                                                     HHHCCCCHHH                       ', '                         HHHHHH                                                         HHHHHH                         '],
    ['                           HHHHH                                                       HHHHH                           ', '                         HHCCCCCHHH                                                 HHHCCCCCHH                         ', '                           HHHHH                                                       HHHHH                           '],
    ['                            HHHHHH                                                   HHHHHH                            ', '                          HHHCCCCCHHH                                             HHHCCCCCHHH                          ', '                            HHHHHH                                                   HHHHHH                            '],
    ['                              HHHHHH                                               HHHHHH                              ', '                            HHHCCCCCHHH                                         HHHCCCCCHHH                            ', '                              HHHHHH                                               HHHHHH                              '],
    ['                                HHHHHHH                                         HHHHHHH                                ', '                              HHCCCCCCHHHH                                   HHHHCCCCCCHH                              ', '                                HHHHHHH                                         HHHHHHH                                '],
    ['                                  HHHHHHH                                     HHHHHHH                                  ', '                               HHHCCCCCCCHHHH                             HHHHCCCCCCCHHH                               ', '                                  HHHHHHH                                     HHHHHHH                                  '],
    ['                                    HHHHHHHHH                             HHHHHHHHH                                    ', '                                 HHHHCCCCCCCHHHHH                     HHHHHCCCCCCCHHHH                                 ', '                                    HHHHHHHHH                             HHHHHHHHH                                    '],
    ['                                      HHHHHHHHHHH                     HHHHHHHHHHH                                      ', '                                    HHHCCCCCCCCCHHHHHHHHHHHHHHHHHHHHHHHCCCCCCCCCHHH                                    ', '                                      HHHHHHHHHHH                     HHHHHHHHHHH                                      '],
    ['                                         HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                         ', '                                      HHHHCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCHHHH                                      ', '                                         HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                         '],
    ['                                            HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                            ', '                                         HHHHCCCCCCCCCCCCCCCCCCCCCCCCCCCCCHHHH                                         ', '                                            HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH                                            '],
    ['                                                 HHHHHHHHHHAHHHHHHHHHH                                                 ', '                                            HHHHHHCCCCCCCCCCCCCCCCCCCHHHHHH                                            ', '                                                 HHHHHHHHHHAHHHHHHHHHH                                                 '],
    ['                                                                                                                       ', '                                                 HHHHHHHHHH#HHHHHHHHHH                                                 ', '                                                                                                                       ']
  ])
    .key('A', hull, hatches)
    .key('H', hull, null)
    .key('C', chamber, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'LHC',
    'supercollider',
    LHC,
    shape,
    event.progressBar(77, 33, 'arrow'),
    slots => slots.addSlot(28, 35),
    slots => {},
    slots => slots.addSlot(56, 35),
    slots => slots.addSlot(102, 35),
    'ev',
    'particle_accelerator',
    true,
    false,
    false
  )
})

//#endregion

//#region Thorium RTG

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "energy_output"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:solid_titanium_machine_casing"
  )

  const nuclear = event.memberOfBlock(
    "modern_industrialization:nuclear_casing"
  )
  const nuclearPipe = event.memberOfBlock(
    "modern_industrialization:nuclear_alloy_machine_casing_pipe"
  )

  const shape = event.layeredShape('titanium', [
    ['HHH', 'NNN', 'HHH'],
    ['HCH', 'NPN', 'HCH'],
    ['H#H', 'NNN', 'HHH']
  ])
    .key("H", casing, hatches)
    .key("N", nuclear, null)
    .key("P", nuclearPipe, null)
    .key("C", casing, null)
    .build()

  event.simpleGeneratorMultiBlock(
    "Thorium RTG",
    "thorium_rtg",
    shape,
    8192,
    builder => builder.item(
      "modern_industrialization:thorium_ingot",
      16777216
    ),
    "titanium",
    "thorium_rtg",
    true,
    false,
    false
  )
})

//#endregion

//#region High-Energy Particle Irradiator

let HIGH_ENERGY_IRRADIATOR

MIMachineEvents.registerRecipeTypes(event => {
  HIGH_ENERGY_IRRADIATOR = event.register('high_energy_particle_irradiator')
    .withItemInputs()
    .withItemOutputs()
})

//TODO: use proper shape, advanced nuclear blocks as casing and custom front texture

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "energy_input"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:ultimate_machine_casing"
  )

  const nuclear = event.memberOfBlock(
    "modern_industrialization:nuclear_casing"
  )

  const shape = event.layeredShape('utv', [
    ['HHH', 'NNN', 'HHH'],
    ['HCH', 'N N', 'HCH'],
    ['H#H', 'NNN', 'HHH']
  ])
    .key("H", casing, hatches)
    .key("N", nuclear, null)
    .key("C", casing, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'High-Energy Particle Irradiator',
    'high_energy_particle_irradiator',
    HIGH_ENERGY_IRRADIATOR,
    shape,
    event.progressBar(77, 33, 'arrow'),
    slots => slots.addSlot(46, 35),
    slots => slots.addSlot(102, 35),
    slots => {},
    slots => {},
    'ev',
    'particle_accelerator',
    true,
    false,
    false
  )
})

//#endregion

//#region Simple Computational Array

let SIMPLE_COMPUTATIONAL_ARRAY

MIMachineEvents.registerRecipeTypes(event => {
  SIMPLE_COMPUTATIONAL_ARRAY = event.register('simple_computational_array')
    .withItemInputs()
    .withItemOutputs()
    .withFluidInputs()
    .withFluidOutputs()
})

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "fluid_input",
    "fluid_output",
    "energy_input"
  )

  const compute = event.memberOfBlock(
    "kubejs:simple_compute_core"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:tantalum_carbide_machine_casing_pipe"
  )

  const shape = event.layeredShape('inv', [
    ['HH', 'AA', 'HH'],
    ['CC', '#C', 'CC']
  ])
    .key("H", casing, hatches)
    .key("A", casing, null)
    .key("C", compute, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Simple Computational Array',
    'simple_computational_array',
    SIMPLE_COMPUTATIONAL_ARRAY,
    shape,
    event.progressBar(77, 33, 'arrow'),
    slots => slots.addSlot(46, 27),
    slots => slots.addSlot(102, 27),
    slots => slots.addSlot(46, 47),
    slots => slots.addSlot(102, 47),
    'inv',
    'simple_computational_array',
    true,
    false,
    false
  )
})

//#endregion

//#region Neutron Irradiator

let NEUTRON_IRRADIATOR

MIMachineEvents.registerRecipeTypes(event => {
  NEUTRON_IRRADIATOR = event.register('neutron_irradiator')
    .withItemInputs()
    .withItemOutputs()
    .withFluidInputs()
    .withFluidOutputs()
})

//TODO: use proper shape, casings and custom front texture

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "fluid_input",
    "fluid_output",
    "energy_input"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:insane_machine_casing"
  )

  const nuclear = event.memberOfBlock(
    "modern_industrialization:nuclear_casing"
  )

  const nuclearPipe = event.memberOfBlock(
    "modern_industrialization:nuclear_alloy_machine_casing_pipe"
  )

  const glass = event.memberOfBlock(
    "mekanismgenerators:reactor_glass"
  )

  const emitter = event.memberOfBlock(
    "kubejs:neutron_emitter"
  )

  const shape = event.layeredShape('inv', [
    ['HHH', 'NNN', 'GGG', 'GGG', 'GGG', 'HHH'],
    ['HCH', 'NPN', 'GEG', 'GEG', 'GEG', 'HCH'],
    ['H#H', 'NNN', 'GGG', 'GGG', 'GGG', 'HHH']
  ])
    .key("H", casing, hatches)
    .key("N", nuclear, null)
    .key("P", nuclearPipe, null)
    .key("G", glass, null)
    .key("C", casing, null)
    .key("E", emitter, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Neutron Irradiator',
    'neutron_irradiator',
    NEUTRON_IRRADIATOR,
    shape,
    event.progressBar(77, 33, 'arrow'),
    slots => slots.addSlot(46, 27),
    slots => slots.addSlot(102, 27),
    slots => slots.addSlot(46, 47),
    slots => slots.addSlot(102, 47),
    'inv',
    'particle_accelerator',
    true,
    false,
    false
  )
})

//#endregion

//#region Large Mixer

let MIXER

MIMachineEvents.registerRecipeTypes(event => {
  MIXER = event.get('mixer')
})

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "fluid_input",
    "fluid_output",
    "energy_input"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:solid_titanium_machine_casing"
  )

  const shape = event.layeredShape('titanium', [
    ['HHH', 'CCC', 'HHH'],
    ['HHH', 'C C', 'HHH'],
    ['HHH', 'C#C', 'HHH']
  ])
    .key("H", casing, hatches)
    .key("C", casing, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Large Mixer',
    'large_mixer',
    MIXER,
    shape,
    event.progressBar(103, 33, "arrow"),
    slots => slots.addSlots(62, 27, 2, 2),
    slots => slots.addSlots(129, 27, 1, 2),
    slots => slots.addSlots(42, 27, 1, 2),
    slots => slots.addSlots(149, 27, 1, 2),
    'titanium',
    'mixer',
    true,
    false,
    false
  )
})

//#endregion

//#region Large Chemical Reactor

let CHEMICAL_REACTOR

MIMachineEvents.registerRecipeTypes(event => {
  CHEMICAL_REACTOR = event.get('chemical_reactor')
})

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "fluid_input",
    "fluid_output",
    "energy_input"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:chemically_inert_machine_casing"
  )

  const shape = event.layeredShape('polytetrafluoroethylene', [
    ['HHH', 'CCC', 'HHH'],
    ['HHH', 'C C', 'HHH'],
    ['HHH', 'C#C', 'HHH']
  ])
    .key("H", casing, hatches)
    .key("C", casing, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Large Chemical Reactor',
    'large_chemical_reactor',
    CHEMICAL_REACTOR,
    shape,
    event.progressBar(88, 35, "triple_arrow"),
    slots => slots.addSlots(30, 27, 3, 1),
    slots => slots.addSlots(116, 27, 3, 1),
    slots => slots.addSlots(30, 47, 3, 1),
    slots => slots.addSlots(116, 47, 3, 1),
    'polytetrafluoroethylene',
    'chemical_reactor',
    true,
    false,
    false
  )
})

//#endregion

//#region Explosion Shatterer

let EXPLOSION_SHATTERER

MIMachineEvents.registerRecipeTypes(event => {
  EXPLOSION_SHATTERER = event.register('explosion_shatterer')
    .withItemInputs()
    .withItemOutputs()
})

MIMachineEvents.registerMachines(event => {
  const hatches = event.hatchOf(
    "item_input",
    "item_output",
    "energy_input"
  )

  const casing = event.memberOfBlock(
    "modern_industrialization:solid_titanium_machine_casing"
  )

  const detonation = event.memberOfBlock(
    "yet_another_industrialization:detonation_chamber_casing"
  )

  const shape = event.layeredShape('titanium', [
    ['HHH', 'EEE', 'EEE', 'CCC'],
    ['HHH', 'E E', 'E E', 'CCC'],
    ['H#H', 'EEE', 'EEE', 'CCC']
  ])
    .key("H", casing, hatches)
    .key("C", casing, null)
    .key("E", detonation, null)
    .build()

  event.simpleElectricCraftingMultiBlock(
    'Eplosion Shatterer',
    'explosion_shatterer',
    EXPLOSION_SHATTERER,
    shape,
    event.progressBar(77, 33, "macerate"),
    slots => slots.addSlot(56, 35),
    slots => slots.addSlots(102, 27, 2, 2),
    slots => {},
    slots => {},
    'titanium',
    'implosion_compressor',
    true,
    false,
    false
  )
})

//#endregion