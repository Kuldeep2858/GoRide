import fs from "fs/promises";

export async function readJSONFile(path) {
    try {
        const data = await fs.readFile(path, "utf-8");
        return JSON.parse(data || "[]"); 
    } catch (err) {
        console.error(err);
    }
}

export async function writeJSONFile(path, data) {
    try {
        await fs.writeFile(path, JSON.stringify(data, null, 2), "utf-8");
    } catch (err) {
        throw err;
    }
}
