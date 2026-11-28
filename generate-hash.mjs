
import { readFile, writeFile } from 'node:fs/promises';
import bcrypt from 'bcryptjs';

const file = '.env.local';
const password = process.env.ADMIN_PASSWORD;

async function generateHash() {
    if (!password) {
        throw new Error(
            'Please provide the ADMIN_PASSWORD environment variable.'
        );
    }

    // Generate a new bcrypt hash
    const hash = await bcrypt.hash(password, 10);

    // Convert hash to Base64
    const encodedHash = Buffer.from(hash, 'utf8').toString('base64');

    // Read environment file
    let env = await readFile(file, 'utf8');

    // Remove old hash variables
    env = env.replace(/^ADMIN_PASSWORD_HASH=.*\r?\n?/m, '');
    env = env.replace(/^ADMIN_PASSWORD_HASH_B64=.*\r?\n?/m, '');

    // Add new Base64 hash
    env = env.trimEnd() +
        '\nADMIN_PASSWORD_HASH_B64="' + encodedHash + '"\n';

    await writeFile(file, env);

    // Verify generated hash
    const valid = await bcrypt.compare(password, hash);

    console.log('Hash saved successfully in Base64.');
    console.log('Original hash length:', hash.length);
    console.log('Password verification:', valid);
}

generateHash().catch((error) => {
    console.error('Error generating hash:', error.message);
    process.exitCode = 1;
});
