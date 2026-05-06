export const getDataByQueryParams = (data, queryObj) => {

    const { location, is_open_to_public } = queryObj

    if (location) {
        data = data.filter(destination =>
            destination.location.toLowerCase() === location.toLowerCase()
        )
    }

    if (is_open_to_public) {
        data = data.filter(destination =>
            destination.is_open_to_public === JSON.parse(is_open_to_public)
        )
    }

    return data
}