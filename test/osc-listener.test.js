const { test } = require('node:test')
const assert = require('node:assert')
const oscListener = require('../osc-listener')

function makeSelf(initial = {}) {
	const vars = { ...initial }
	const feedbacks = []
	return {
		vars,
		feedbacks,
		setVariableValues: (v) => Object.assign(vars, v),
		getVariableValue: (k) => vars[k],
		checkFeedbacks: (...ids) => feedbacks.push(...ids),
		log: () => {},
	}
}

test('state_3_with_99_pages_is_a_show', () => {
	const self = makeSelf({ current: 99, total: 99, isPresentation: 'No', isTestMode: 'Yes' })
	oscListener.handleState([{ value: 3 }], self)
	assert.strictEqual(self.vars.isPresentation, 'Yes')
	assert.strictEqual(self.vars.isTestMode, 'No')
	assert.strictEqual(self.vars.state, 'Presentation')
	assert.ok(self.feedbacks.includes('showState'))
	assert.ok(self.feedbacks.includes('presentationModeIndicator'))
})

test('state_2_is_the_test', () => {
	const self = makeSelf({ isPresentation: 'No', isTestMode: 'No' })
	oscListener.handleState([{ value: 2 }], self)
	assert.strictEqual(self.vars.isTestMode, 'Yes')
	assert.strictEqual(self.vars.isPresentation, 'No')
	assert.strictEqual(self.vars.state, 'Test')
	assert.deepStrictEqual(self.feedbacks, ['showState'])
})

test('state_2_leaves_isPresentation_unchanged_when_live', () => {
	const self = makeSelf({ isPresentation: 'Yes', isTestMode: 'No' })
	oscListener.handleState([{ value: 2 }], self)
	assert.strictEqual(self.vars.isPresentation, 'Yes')
})

test('state_1_is_idle', () => {
	const self = makeSelf({ isPresentation: 'Yes', isTestMode: 'Yes' })
	oscListener.handleState([{ value: 1 }], self)
	assert.strictEqual(self.vars.isPresentation, 'No')
	assert.strictEqual(self.vars.isTestMode, 'No')
	assert.strictEqual(self.vars.state, 'Normal')
	assert.ok(self.feedbacks.includes('showState'))
	assert.ok(self.feedbacks.includes('presentationModeIndicator'))
})

test('state_0_is_unknown', () => {
	const self = makeSelf({ isPresentation: 'Yes', isTestMode: 'Yes' })
	oscListener.handleState([{ value: 0 }], self)
	assert.strictEqual(self.vars.state, 'State 0')
	assert.strictEqual(self.vars.isPresentation, 'Yes')
	assert.strictEqual(self.vars.isTestMode, 'Yes')
})
