export const getDataByPathParams = (data, key, value) => {

    return data.filter(destination =>
        destination[key].toLowerCase() === value.toLowerCase()
    )

}