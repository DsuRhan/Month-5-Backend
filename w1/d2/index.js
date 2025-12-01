import http from "http";
import moment from "moment";
import fs from "fs";

// Load JSON
const chrysos = JSON.parse(fs.readFileSync("./chrysosheirs.json", "utf-8"));

const server = http
    .createServer((req, res) => {
        const url = req.url;

        // --- ROOT "/" -> LIST ALL HEIRS ---
        if (url === "/" || url === "/chrysos") {
            res.setHeader("Content-Type", "application/json");
            res.write(JSON.stringify({
                message: "List of Chrysos Heirs",
                timestamp: moment().format(),
                total: Object.keys(chrysos).length,
                heirs: Object.keys(chrysos).map(key => ({
                    id: key,
                    name: chrysos[key].name,
                    coreflame: chrysos[key].coreflame,
                    endpoint: `/chrysos/${key}`
                }))
            }, null, 2));
        }

        // --- INDIVIDUAL HEIR DETAIL ---
        else if (url.startsWith("/chrysos/")) {
            const id = url.split("/")[2];
            const data = chrysos[id];

            if (!data) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "application/json");
                res.write(JSON.stringify({
                    error: "Heir not found",
                    available: Object.keys(chrysos)
                }, null, 2));
            } else {
                res.setHeader("Content-Type", "application/json");
                res.write(JSON.stringify(data, null, 2));
            }
        }

        // --- OTHER ENDPOINTS ---
        else if (url === "/secret") {
            res.write("Hi~");
        }

        else {
            res.statusCode = 404;
            res.write("404 Not Found\n");
            res.write("See You Tomorrow...");
        }

        res.end();
    })
    .listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
