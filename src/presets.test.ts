import { assert, test } from 'orca/testing'
import { MESSAGES } from './copy'
import { CUSTOM_PRESET, PROVIDER_PRESETS } from './presets'
import { EMPTY_STORE, validateProvider } from './store'

test('every provider preset passes provider validation', () => {
  for (const preset of PROVIDER_PRESETS) {
    assert.deepEqual(validateProvider(EMPTY_STORE, preset, MESSAGES.en), {}, preset.id)
  }
})

test('preset ids are unique and never collide with the blank choice', () => {
  const ids = PROVIDER_PRESETS.map((preset) => preset.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(!ids.includes(CUSTOM_PRESET))
})

test('hosted presets reference the key through the shell instead of storing it', () => {
  for (const preset of PROVIDER_PRESETS.filter((p) => p.baseUrl.startsWith('https://'))) {
    assert.match(preset.token, /^\$[A-Z][A-Z0-9_]*$/, preset.id)
  }
})
