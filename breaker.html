const fs = require('fs');
const vm = require('vm');

function findKey() {
    try {
        console.log("📂 Reading challenge.js...");
        const code = fs.readFileSync('challenge.js', 'utf8');

        // 1. Key එක දාන variable එකේ නම හොයාගමු
        // Pattern: const _0x... = _0x...(0x...);
        const keyRegex = /const\s+(_0x[a-f0-9]+)\s*=\s*(_0x[a-f0-9]+)\((0x[a-f0-9]+)\);/;
        const match = code.match(keyRegex);

        if (!match) {
            console.log("❌ Key pattern not found!");
            return;
        }

        const keyVarName = match[1]; // Key එක save වෙන variable නම (උදා: _0x5e107d)
        console.log(`🎯 Target Variable: ${keyVarName}`);

        // 2. Fake Browser Environment එකක් හදමු (Mocking)
        // මුළු code එකම run කරන නිසා, අතරමගදී crash නොවී තියෙන්න මේවා ඕනේ.
        const sandbox = {
            window: {
                location: { href: "http://localhost" },
                navigator: { userAgent: "NodeJS" }
            },
            document: {
                // DOM element ඉල්ලුවම බොරු object එකක් දෙනවා
                getElementById: () => ({ style: {}, addEventListener: () => {} }),
                querySelector: () => ({ style: {} }),
                createElement: () => ({ style: {} }),
                body: { appendChild: () => {} },
                write: () => {}
            },
            console: {
                log: () => {}, // Original code එකේ logs අපිට එපා
                error: () => {},
                warn: () => {}
            },
            atob: (str) => Buffer.from(str, 'base64').toString('binary'), // Base64 fix
            setTimeout: () => {}, 
            setInterval: () => {},
            fetch: () => {},
            location: { reload: () => {} }
        };

        // 3. Code එක Run කරමු
        vm.createContext(sandbox);

        try {
            // මුළු code එකම run කරනවා. 
            // DOM error එකක් ආවත් අවුලක් නෑ, මොකද Key එක හැදෙන්නේ උඩ හරියේදී.
            vm.runInContext(code, sandbox);
        } catch (e) {
            // Code එකේ අග හරියේදී එන DOM errors අපි ගණන් ගන්නේ නෑ.
            // මොකද අපිට ඕන variable එක ඒ වෙනකොට හැදිලා ඉවරයි.
        }

        // 4. Sandbox එක ඇතුලේ හැදුනු Key variable එක එළියට ගමු
        // අපි කෙලින්ම අර හොයාගත්ත variable නම (keyVarName) context එකෙන් ඉල්ලනවා.
        const decryptedKey = vm.runInContext(keyVarName, sandbox);

        if (decryptedKey) {
            console.log("\n================================================");
            console.log(`✅ FOUND KEY: ${decryptedKey}`);
            console.log("================================================");
        } else {
            console.log("❌ Script ran, but key variable was empty.");
        }

    } catch (e) {
        console.error("Critical Error:", e.message);
    }
}

findKey();
