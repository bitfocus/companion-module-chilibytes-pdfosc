const osc = require('osc')
const { InstanceStatus } = require('@companion-module/base')

const oscListener = {
	udpPort: null,

	close: function () {
		if (this.udpPort) {
			try {
				this.udpPort.close()
			} catch {
				// Ignore errors during close - port may already be closed
			}
			this.udpPort = null
		}
	},

	connect: function (self) {
		// Close any existing connection first
		this.close()

		this.udpPort = new osc.UDPPort({
			localAddress: '0.0.0.0',
			localPort: self.config.localport,
			metadata: true,
		})

		this.udpPort.on('ready', () => {
			self.log('info', `Listening for PDFOSC messages on port ${self.config.localport}`)
			self.updateStatus(InstanceStatus.Ok, 'Connected.')
		})

		this.udpPort.on('error', (error) => {
			self.log('error', `OSC listener error: ${error.message}`)

			if (error.code === 'EADDRINUSE') {
				self.updateStatus(InstanceStatus.ConnectionFailure, `Port ${self.config.localport} is already in use`)
			} else if (error.code === 'EACCES') {
				self.updateStatus(InstanceStatus.ConnectionFailure, `Permission denied for port ${self.config.localport}`)
			} else {
				self.updateStatus(InstanceStatus.ConnectionFailure, error.message)
			}
		})

		this.udpPort.on('message', (oscMsg) => {
			this.handleMessage(oscMsg, self)
		})

		this.udpPort.open()
	},

	handleMessage: function (oscMsg, self) {
		const path = oscMsg.address
		const args = oscMsg.args

		// Log all incoming messages for debugging
		self.log('debug', `Received OSC message: ${path}`)

		// Validate message structure
		if (!path || typeof path !== 'string') {
			self.log('warn', 'Received malformed OSC message: missing or invalid address')
			return
		}

		switch (path) {
			case '/pdfosc/current':
				this.handleCurrentPage(args, self)
				break

			case '/pdfosc/total':
				this.handleTotalPages(args, self)
				break

			case '/pdfosc/state':
				this.handleState(args, self)
				break

			default:
				// Handle any other PDFOSC messages
				this.processOtherMessage(oscMsg, self)
				break
		}
	},

	handleCurrentPage: function (args, self) {
		if (!args || args.length === 0 || args[0]?.value === undefined) {
			self.log('warn', 'Received /pdfosc/current with missing or invalid arguments')
			return
		}

		const value = parseInt(args[0].value, 10)
		if (isNaN(value)) {
			self.log('warn', `Received /pdfosc/current with non-numeric value: ${args[0].value}`)
			return
		}

		const displayValue = value === 0 ? '-' : value
		self.setVariableValues({
			current: displayValue,
		})
	},

	handleTotalPages: function (args, self) {
		if (!args || args.length === 0 || args[0]?.value === undefined) {
			self.log('warn', 'Received /pdfosc/total with missing or invalid arguments')
			return
		}

		const value = parseInt(args[0].value, 10)
		if (isNaN(value)) {
			self.log('warn', `Received /pdfosc/total with non-numeric value: ${args[0].value}`)
			return
		}

		const displayValue = value === 0 ? '-' : value
		self.setVariableValues({
			total: displayValue,
		})
	},

	handleState: function (args, self) {
		if (!args || args.length === 0 || args[0]?.value === undefined) {
			self.log('warn', 'Received /pdfosc/state with missing or invalid arguments')
			return
		}

		const state = parseInt(args[0].value, 10)
		if (isNaN(state)) {
			self.log('warn', `Received /pdfosc/state with non-numeric value: ${args[0].value}`)
			return
		}

		self.log('debug', `Received state: ${state}`)

		// PDFOSC state feedback: 1 = idle, 2 = OSC test, 3 = live presentation
		switch (state) {
			case 2:
				self.setVariableValues({ state: 'Test', isTestMode: 'Yes' })
				self.checkFeedbacks('showState')
				break
			case 3:
				self.setVariableValues({ state: 'Presentation', isPresentation: 'Yes', isTestMode: 'No' })
				self.checkFeedbacks('showState')
				self.checkFeedbacks('presentationModeIndicator')
				break
			case 1:
				self.setVariableValues({ state: 'Normal', isPresentation: 'No', isTestMode: 'No' })
				self.checkFeedbacks('showState')
				self.checkFeedbacks('presentationModeIndicator')
				break
			default:
				self.setVariableValues({ state: `State ${state}` })
				self.checkFeedbacks('showState')
				break
		}
	},

	processOtherMessage: function (oscMsg, self) {
		const msgParts = oscMsg.address.split('/')
		if (msgParts[1] !== 'pdfosc') return

		let argLog = ''
		if (oscMsg.args && oscMsg.args.length > 0 && oscMsg.args[0]?.value !== undefined) {
			argLog = String(oscMsg.args[0].value)
			if (argLog.length > 100) {
				argLog = argLog.substring(0, 100) + '...'
			}
		}

		self.log('info', `OSC message received: ${oscMsg.address} ${argLog}`)
	},
}

module.exports = oscListener
