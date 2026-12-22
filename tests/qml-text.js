// The English text main.qml builds from the states of contents/ui/code/*.js,
// worded by its own functions; i18n() only fills in the arguments here.
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")

const source = fs.readFileSync(path.join(__dirname, "..", "contents", "ui", "main.qml"), "utf8")

function fill(text, args) {
    return text.replace(/%(\d)/g, (_, n) => String(args[n - 1]))
}

// Loads the named functions; scope holds what else they use, such as Catalog.
module.exports = function qmlText(names, scope) {
    const context = vm.createContext(Object.assign({
        i18n: (text, ...args) => fill(text, args),
        i18nc: (_, text, ...args) => fill(text, args),
    }, scope))
    for (const name of names) {
        const found = source.match(new RegExp(`^    function ${name}\\(.*?^    }$`, "ms"))
        if (found === null)
            throw new Error(`main.qml has no function ${name}()`)
        vm.runInContext(found[0], context, { filename: `main.qml, ${name}()` })
    }
    return context
}
