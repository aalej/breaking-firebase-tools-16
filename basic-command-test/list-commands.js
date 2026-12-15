const { exec } = require("child_process");
const { writeFileSync } = require("fs");

function determineCommandList(map, parentKey = null, depth = 0) {
    if (depth > 10) return []
    const commandList = []
    if (map) {
        for (let [key, value] of Object.entries(map)) {
            if (key === "load") continue
            if (typeof value?.load === "function") {
                if (!parentKey) {
                    commandList.push(key)
                } else {
                    commandList.push([parentKey, key].join(":"))
                }
            }

            if (!parentKey) {
                commandList.push(...determineCommandList(value, key, depth + 1))
            } else {
                commandList.push(...determineCommandList(value, [parentKey, key].join(":"), depth + 1))
            }
        }
    }

    return commandList.map((e) => e.toLowerCase())
}

async function getFirebaseToolsPath() {
    return await new Promise((res, rej) => {
        let bufferString = "";
        const rejTimeout = setTimeout(rej, 2_000)
        const npmSpawnPath = exec("npm root -g"); // For some reason, execSync has extra string so I can't parse it
        npmSpawnPath.stdout?.on("data", (data) => {
            bufferString += data;
        });

        npmSpawnPath.stdout?.on("end", async () => {
            const rootPath = bufferString.toString().trim();
            clearInterval(rejTimeout)
            res(`${rootPath}/firebase-tools`)
        });
    })
}

async function main() {
    const firebaseToolsPath = await getFirebaseToolsPath()
    const client = require(firebaseToolsPath)

    const commands = determineCommandList(client)
    writeFileSync("./commands.json", JSON.stringify(commands, null, 2))
}

main()