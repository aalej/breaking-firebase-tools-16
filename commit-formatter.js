const { execFileSync } = require("child_process")

function parseJsObjectString(str) {
    const validJson = str.replace(
        /(['"])((?:\\.|(?!\1)[^\\])*)\1/g,
        (_, quote, content) => {
            const unescaped = quote === "'" ? content.replace(/\\'/g, "'") : content;
            return `"${unescaped.replace(/"/g, '\\"')}"`;
        }
    );

    return JSON.parse(validJson);
}

const commitDifferOutput = execFileSync("node", ["git-commit-differ.js", "./firebase-tools", "main", "next"], {
    encoding: "utf-8"
})

const commitJson = parseJsObjectString(commitDifferOutput)

for (let commitHash of Object.keys(commitJson)) {
    console.log(`### ${commitHash.replace("$", "")}`)
    console.log(`Commit Message: ${commitJson[commitHash]}`)
    console.log()
    console.log(`Testing:`)
    console.log(`---`)
    console.log(`---`)
    console.log()
}