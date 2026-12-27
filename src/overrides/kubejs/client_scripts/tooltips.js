ItemEvents.modifyTooltips(event => {
  event.add('modern_industrialization:multivac', [
    Text.red("< INSUFFICIENT DATA FOR MEANINGFUL ANSWER >.")
  ])

  event.add('modern_industrialization:cosmic_ac', [
    Text.gray("§oAll collected data had come to a final end."),
    Text.gray("§oNothing was left to be collected."),
    Text.gray("§oBut all collected data had yet to be"),
    Text.gray("§ocompletely correlated and put together in"),
    Text.gray("§oall possible relationships.")
  ])

  event.add('modern_industrialization:entropy_reversal_forge', [
    Text.white("§oAnd it came to pass that AC learned how to reverse the direction of entropy."),
    Text.white("§oAnd AC said;"),
    Text.aqua("< LET THERE BE LIGHT! >"),
    Text.white("§oAnd there was light.")
  ])
})