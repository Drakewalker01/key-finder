const fs = require('fs');
const vm = require('vm');

function findKey() {
    try {
        // 1. challenge.js ෆයිල් එක කියවීම
        const code = fs.readFileSync('challenge.js', 'utf8');

        // 2. Key එක define කරන පේළිය සොයා ගැනීම (Regex භාවිතා කර)
        // Pattern: const _0x... = _0x...(0x...);
        // මෙය සාමාන්‍යයෙන් එන්නේ ලොකු array එකට සහ shuffle එකට පසුවයි.
        const keyRegex = /const\s+(_0x[a-f0-9]+)\s*=\s*(_0x[a-f0-9]+)\((0x[a-f0-9]+)\);/;
        const match = code.match(keyRegex);

        if (!match) {
            console.log("Key එක සොයා ගැනීමට නොහැක. Code structure එක වෙනස් විය හැක.");
            return;
        }

        const keyVariableName = match[1]; // Key එක දාන variable එකේ නම
        const decoderFunction = match[2]; // Decode කරන function එකේ නම
        const hexIndex = match[3];        // Key එකේ index අංකය

        console.log(`🔍 Detected Decoder: ${decoderFunction}`);
        console.log(`🔍 Detected Index: ${hexIndex}`);

        // 3. Code එකේ උඩ කොටස (Setup part) වෙන් කර ගැනීම
        // Key variable එක හදන පේළියට කලින් තියෙන ඔක්කොම ටික ගන්න ඕනේ.
        const splitIndex = code.indexOf(match[0]);
        const setupCode = code.substring(0, splitIndex);

        // 4. පරිසරය (Sandbox) සකස් කිරීම
        // Browser එකේ දුවන code එකක් නිසා window/atob වගේ දේවල් mock කරන්න ඕනේ.
        const sandbox = {
            window: {},
            document: { getElementById: () => ({ style: {} }) }, // Dummy document
            console: console,
            atob: (str) => Buffer.from(str, 'base64').toString('binary') // Node සඳහා atob
        };

        // 5. Code එක Run කර Key එක එළියට ගැනීම
        vm.createContext(sandbox);
        
        // Setup code එක run කරන්න (Array එක සහ Function එක load වීමට)
        vm.runInContext(setupCode, sandbox);

        // අදාල index එක decoder function එකට යවා ප්‍රතිඵලය ලබා ගැනීම
        const resultScript = `result = ${decoderFunction}(${hexIndex});`;
        vm.runInContext(resultScript, sandbox);

        console.log("\n------------------------------------------------");
        console.log(`✅ FOUND KEY: ${sandbox.result}`);
        console.log("------------------------------------------------");

    } catch (e) {
        console.error("Error:", e.message);
    }
}

findKey();
