import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {runInNewContext} from 'node:vm';

const bundle = readFileSync(new URL('../frontend/web/js/email-spell-checker.min.js', import.meta.url), 'utf8');
const html = execFileSync('php', ['-r', `
    require getenv('MAGENTO_ROOT') . '/vendor/autoload.php';
    $escaper = new Magento\\Framework\\Escaper();
    Magento\\Framework\\Phrase::setRenderer(new Magento\\Framework\\Phrase\\Renderer\\Placeholder());
    require '../frontend/templates/script/validator/email.phtml';
`], {cwd: new URL('.', import.meta.url), encoding: 'utf8'});
const script = html.split('<script>')[1].split('</script>')[0];

function validate(value, library = bundle) {
    const validators = {};
    runInNewContext(library + '\n' + script, {LokiComponentValidator: {validators}});
    const messages = [];
    const valid = validators.email({value, messages});
    return {valid, messages: structuredClone(messages)};
}

test('leaves blank fields to the required validator', () => {
    assert.deepEqual(validate(''), {valid: true, messages: []});
});

test('rejects invalid format even without the library', () => {
    assert.deepEqual(validate('invalid', ''), {
        valid: false, messages: [{type: 'error', text: 'Invalid email'}]
    });
});

test('accepts valid addresses when the library is missing or throws', () => {
    for (const library of ['', 'var emailSpellChecker = {run() {throw Error()}};']) {
        assert.deepEqual(validate('user@gmail.com', library), {valid: true, messages: []});
    }
});

test('shows a literal suggestion without blocking checkout', () => {
    assert.deepEqual(validate("a$'b@gmial.com"), {
        valid: true, messages: [{type: 'warning', text: "Perhaps you mean a$'b@gmail.com"}]
    });
});
