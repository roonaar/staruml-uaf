function handleAbout() {
  app.toast.info("UAF extension is loaded.")
}

function init() {
  app.commands.register("uaf:about", handleAbout, "UAF: About")
}

exports.init = init
