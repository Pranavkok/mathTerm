import { linearCategories, tempConversions, tempUnits } from "./units.js";

export function findCategory(unit) {
    for (const cat of linearCategories) {
        if (unit in cat.units) {
            return { type: "linear", category: cat };
        }
    }
    if (unit in tempUnits) {
        return { type: "temp" };
    }
    return null;
}

export function convertUnits(value, fromUnit, toUnit) {
    const fromCat = findCategory(fromUnit);
    const toCat = findCategory(toUnit);

    if (!fromCat || !toCat) {
        return { error: `Unknown unit: "${!fromCat ? fromUnit : toUnit}". Type 'help' to see supported units.` };
    }

    if (fromCat.type !== toCat.type) {
        return { error: `Cannot convert between different categories ("${fromUnit}" and "${toUnit}").` };
    }
    if (fromCat.type === "linear") {
        if (fromCat.category.name !== toCat.category.name) {
            return { error: `Cannot convert ${fromCat.category.name} to ${toCat.category.name}.` };
        }
        const fromFactor = fromCat.category.units[fromUnit];
        const toFactor = toCat.category.units[toUnit];
        const result = value * (fromFactor / toFactor);
        return { result };
    }

    if (fromCat.type === "temp") {
        const from = tempUnits[fromUnit];
        const to = tempUnits[toUnit];
        if (from === to) return { result: value };
        const fn = tempConversions[`${from}_${to}`];
        if (!fn) return { error: `Unsupported temperature conversion.` };
        return { result: fn(value) };
    }

    return { error: "Conversion not supported." };
}

export function getSupportedUnitsText() {
    let text = "";
    for (const cat of linearCategories) {
        const unitNames = [...new Set(Object.keys(cat.units))].join(", ");
        text += `  ${cat.name}: ${unitNames}\n`;
    }
    text += `  Temperature: c/celsius, f/fahrenheit, k/kelvin`;
    return text;
}