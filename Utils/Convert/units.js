export const linearCategories = [
    {
        name: "Length",
        base: "m",
        units: {
            mm: 0.001,
            cm: 0.01,
            m: 1,
            km: 1000,
            in: 0.0254,
            inch: 0.0254,
            ft: 0.3048,
            foot: 0.3048,
            yd: 0.9144,
            yard: 0.9144,
            mile: 1609.34,
        },
    },
    {
        name: "Weight",
        base: "kg",
        units: {
            mg: 0.000001,
            g: 0.001,
            kg: 1,
            ton: 1000,
            oz: 0.0283495,
            lb: 0.453592,
        },
    },
    {
        name: "Volume",
        base: "l",
        units: {
            ml: 0.001,
            l: 1,
            liter: 1,
            litre: 1,
            gal: 3.78541,
            gallon: 3.78541,
            qt: 0.946353,
            quart: 0.946353,
            pt: 0.473176,
            pint: 0.473176,
            cup: 0.24,
            floz: 0.0295735,
        },
    },
    {
        name: "Time",
        base: "s",
        units: {
            ms: 0.001,
            s: 1,
            sec: 1,
            min: 60,
            hr: 3600,
            hour: 3600,
            day: 86400,
            week: 604800,
            month: 2629800,   // avg ~30.44 days
            year: 31557600,   // avg ~365.25 days
        },
    },
];

export const tempConversions = {
    c_f: (v) => v * 9 / 5 + 32,
    f_c: (v) => (v - 32) * 5 / 9,
    c_k: (v) => v + 273.15,
    k_c: (v) => v - 273.15,
    f_k: (v) => (v - 32) * 5 / 9 + 273.15,
    k_f: (v) => (v - 273.15) * 9 / 5 + 32,
};

export const tempUnits = {
    c: "c", celsius: "c",
    f: "f", fahrenheit: "f",
    k: "k", kelvin: "k",
};