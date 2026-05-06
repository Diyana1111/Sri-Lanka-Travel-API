export const sendJSONResponse = (res, statusCode, payload) => {

    res.setHeader("Content-Type", "application/json")

    res.setHeader("Access-Control-Allow-Origin", "*")

    res.setHeader("Access-Control-Allow-Methods", "GET, POST")

    res.statusCode = statusCode

    res.end(JSON.stringify(payload))

}