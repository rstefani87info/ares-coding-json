
/**
 * @param {string} this_str
 * @returns {boolean}
 * 
 * @prototype {string}
 */
export function isJsonString(this_str) {
    try {
        JSON.parse(this_str);
    }
    // eslint-disable-next-line no-unused-vars
    catch (e) {
        return false;
    }
    return true;
}


/**
 * @param {string} this_str
 * @returns {boolean}
 * 
 * @prototype {string}
 */
export function isJsonStringObject(this_str) {
    try {
        const obj = JSON.parse(this_str);
        return obj && typeof obj === "object" && Object.keys(obj).length !== 0 ? obj : null;
    }
    // eslint-disable-next-line no-unused-vars
    catch (e) {
        return false;
    }
}

/**
 * @param {string} this_str
 * @returns {boolean}
 * 
 * @prototype {string}
 */
export function isJsonStringArray(this_str) {
    try {
        const obj = JSON.parse(this_str);
        return Array.isArray(obj)? obj : null;
    }
    // eslint-disable-next-line no-unused-vars
    catch (e) {
        return false;
    }
}
