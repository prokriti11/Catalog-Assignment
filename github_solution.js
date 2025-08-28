const fs = require('fs');

function baseToDecimal(value, base) {
    return parseInt(value, parseInt(base));
}

function lagrangeInterpolation(points, k) {
    const selectedPoints = points.slice(0, k);
    let result = 0n;
    
    for (let i = 0; i < selectedPoints.length; i++) {
        const [xi, yi] = selectedPoints[i];
        let term = BigInt(yi);
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                const [xj] = selectedPoints[j];
                term = term * BigInt(-xj) / BigInt(xi - xj);
            }
        }
        result += term;
    }
    return result;
}

function findSecret(jsonData) {
    const n = jsonData.keys.n;
    const k = jsonData.keys.k;
    const points = [];
    
    for (let i = 1; i <= n; i++) {
        if (jsonData[i.toString()]) {
            const x = i;
            const base = jsonData[i.toString()].base;
            const encodedValue = jsonData[i.toString()].value;
            const y = baseToDecimal(encodedValue, base);
            points.push([x, y]);
        }
    }
    
    points.sort((a, b) => a[0] - b[0]);
    return lagrangeInterpolation(points, k);
}

function readTestCaseFromFile(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading file:', error.message);
        return null;
    }
}

const testCase1 = {
    "keys": { "n": 4, "k": 3 },
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2", "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4", "value": "213" }
};

const testCase2 = {
    "keys": { "n": 10, "k": 7 },
    "1": { "base": "6", "value": "13444211440455345511" },
    "2": { "base": "15", "value": "aed7015a346d63" },
    "3": { "base": "15", "value": "6aeeb69631c227c" },
    "4": { "base": "16", "value": "e1b5e05623d881f" },
    "5": { "base": "8", "value": "316034514573652620673" },
    "6": { "base": "3", "value": "2122212201122002221120200210011020220200" },
    "7": { "base": "3", "value": "20120221122211000100210021102001201112121" },
    "8": { "base": "6", "value": "20220554335330240002224253" },
    "9": { "base": "12", "value": "45153788322a1255483" },
    "10": { "base": "7", "value": "1101613130313526312514143" }
};

function main() {
    console.log("Output for TestCase-1:", findSecret(testCase1).toString());
    console.log("Output for TestCase-2:", findSecret(testCase2).toString());
}

main();

module.exports = { baseToDecimal, lagrangeInterpolation, findSecret, readTestCaseFromFile };