const Statuses = Object.freeze({
    Empty: "Empty",
    Sample: "Sample",
    PC: "PC",
    NC: "NC",
    NA: "NA",
    map(callback) {
        return Object.entries(this)
            .filter(([key]) => key !== "toList" && key !== "map") // Avoid including the `map` method itself
            .map(([key, value]) => callback(key, value));
    },
    toList() {
        return Object.entries(this)
            .filter(([key]) => key !== "toList" && key !== "map") // Avoid including the `toList` method itself
            .map(s => s[1]);
    }
});

// or
// (if changeability is needed)
/*
const Statuses = {
    Empty: "Empty",
    Sample: "Sample",
    PC: "PC",
    NC: "NC",
    NA: "NA"
};*/

export default Statuses;