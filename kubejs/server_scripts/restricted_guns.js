// Cloud Nine: guns removed from progression (recipes). Server-side.
const RESTRICTED_GUNS = [
  'cgs:gatling',
  'cgs:blazegun',
  'cgs:launcher',
  'cgs:launcher_auto',
  'cgs:revolver',
  'cgs:nailgun',
]

ServerEvents.recipes(event => {
  RESTRICTED_GUNS.forEach(id => event.remove({ output: id }))
})
