import http from "node:http"
import { data } from "./data/data.js"
import { getDataByQueryParams } from "./utils/getDataByQueryParams.js"
import { getDataByPathParams } from "./utils/getDataByPathParams.js"
import { sendJSONResponse } from "./utils/sendJSONResponse.js"
import { v4 as uuidv4 } from "uuid"
import { error } from "node:console"

const PORT = 8000

const server = http.createServer((req, res) => {

    const urlObj = new URL(req.url, `http://${req.headers.host}`)

    if (urlObj.pathname === "/api" && req.method === "GET") {

        const queryObj = Object.fromEntries(urlObj.searchParams)

        const filteredData = getDataByQueryParams(data, queryObj)

        sendJSONResponse(res, 200, filteredData)

    } else if (urlObj.pathname.startsWith("/api/location") && req.method === "GET") {

        const location = req.url.split("/").pop()

        const filteredData = getDataByPathParams(data, "location", location)

        sendJSONResponse(res, 200, filteredData)

    } else if (urlObj.pathname.startsWith("/api/name") && req.method === "GET") {

        const name = req.url.split("/").pop()

        const filteredData = getDataByPathParams(data, "name", name)

        sendJSONResponse(res, 200, filteredData)

    } else if (req.url === "/api" && req.method === "POST") {

        let body = ""

        req.on("data", chunk => {
            body += chunk.toString()
        })

        req.on("end", () => {

            try{

            const newDestination = {...JSON.parse(body), uuid: uuidv4()}

            if (!newDestination.name || !newDestination.location) {

                return sendJSONResponse(res, 400, {
                    error: "Name and location are required"
                })

            }

            data.push(newDestination)

            sendJSONResponse(res, 201, {
                message: "New destination added",
                data: newDestination
            })

        } catch {
                return sendJSONResponse(res, 400, {
                    error: "Invalid JSON"
                })
            }

        })

    } else {

        sendJSONResponse(res, 404, {
            error: "Route not found"
        })
    }

})

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})