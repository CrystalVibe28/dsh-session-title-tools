import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

test('the settings page registers only on the Plugins page row', () => {
  let plugin
  const window = { __ModuleLoader__: { load: ({ factory }) => { plugin = factory(() => ({})) } } }
  new Function('window', source)(window)
  const slots = []
  plugin.apply({
    effect: callback => callback(),
    locale: { register: () => () => {}, bind: () => key => key },
    configForms: { whileServed: (_ids, callback) => callback() },
    slots: {
      inject: (_name, callback) => callback(),
      register: ({ name }) => { slots.push(name); return () => {} },
    },
  })
  assert.deepEqual(slots, ['plugins.row.config'])
})

test('listBundles receives the options object DSH 0.3 requires', () => {
  assert.match(source, /pluginManager\.listBundles\(\{\}\)/)
})
