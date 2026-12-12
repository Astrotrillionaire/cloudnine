// Cloud Nine: hide restricted guns from EMI. Client-side.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  ;['cgs:gatling', 'cgs:blazegun', 'cgs:launcher',
    'cgs:launcher_auto', 'cgs:revolver', 'cgs:nailgun']
    .forEach(id => event.remove(id))
})
