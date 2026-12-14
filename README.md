# PDFOSC - Companion Module

<div>
<h2>Overview</h2>
<img src="./img/PDFOSC_Logo.png" width="150" alt="PDFOSC Logo" align="left"/>

</br>
PDFOSC is a native desktop PDF viewer application that supports Open Sound Control (OSC). </br>
This module enables OSC communications between Companion and PDFOSC.</br>
<b>To avoid confusion during live events, PDFOSC sends page feedback only while presenting.</br>
At rest it reports 0/0 and state idle, so non-active machines cannot be mistaken for the live source.</b></br>
</br>
</br>
With this module, you can:</br>
- Control PDF document navigation remotely</br>
- Monitor current page and total page count</br>
- Visualize Presentation mode status</br>
</div>

## Requirements

- [Bitfocus Companion](https://bitfocus.io/companion) v4.2 or later
- [PDFOSC PDF Viewer](https://github.com/chilibytesdotcom/pdfosc) 3.1 or later. With PDFOSC 3.0.x the Test light does not turn on, the Test button briefly lights PRESENTING until the OSC dialog closes, and Enter Presentation Mode toggles instead of only entering
- Network connectivity between Companion and the PDFOSC machines

## Installation

1. In Companion, navigate to Connections Tab
2. In "Add Connection" search for "PDFOSC"
3. Click "ADD" to create an instance
4. Configure the PDFOSC module
5. In PDFOSC, open **Config → OSC…** and set **IP Address** (Output Settings) to the Companion machine

## Configuration

Configure your module with:

- **Remote IP**: Address of the PDFOSC machine (default: 127.0.0.1)
- **Remote Port**: Port PDFOSC listens for actions (default: 55550). Must match the PDFOSC **Listen Port**
- **Listen Port**: Port Companion listens for feedbacks from PDFOSC (default: 55551). Must match the PDFOSC **Output Port**

If port 55550 is busy at PDFOSC's first run, PDFOSC may listen on another port in 55550-55560 (never the output port). Set **Remote Port** to match.

## Features

### Actions

7 actions: Next, Previous, First Page, Last Page, Enter Presentation Mode, Exit Presentation Mode, Toggle Presentation Mode.

### Variables

5 variables: `current`, `total`, `state` (Normal / Test / Presentation), `isPresentation`, `isTestMode`. Use them as `$(PDFOSC:current)`.

### Feedbacks

2 feedbacks: Test Mode Indicator (green on Test state) and Presentation Mode Indicator (PRESENTING).

### Presets

6 ready-to-use button presets: Previous page, Next page, Current/Total pages, First page, Last page, Toggle presentation mode.

## Documentation

For detailed documentation:

- [User Guide](./companion/HELP.md) - Complete module usage information
- [PDFOSC Application](https://github.com/chilibytesdotcom/pdfosc) - Information about the PDF viewer

## Support

Having issues or suggestions?

- [GitHub Issues](https://github.com/bitfocus/companion-module-chilibytes-pdfosc/issues) - Report bugs or request features
- [HELP.md](./companion/HELP.md) - Troubleshooting guide

## Version History

### next

- Test indicator now follows PDFOSC state 2 (requires PDFOSC 3.1 or later)
- PRESENTING indicator always follows state 3 (fixes a false Test state on a 99-page document)
- Runtime node26, @companion-module/base 1.15, module tools 2.9 (from the bitfocus 1.0.5 update)
- Repository URL moved to bitfocus
- Updated help text

### v1.0.5

- Node 26 runtime and dependency updates (bitfocus)

### v1.0.4

- Version bump for resubmission

### v1.0.3

- Version bump for resubmission

### v1.0.2

- Addressed module review feedback and code clean-up (OSC listener, toggle presentation state taken from PDFOSC response)

### v1.0.1

- Error handling fixes, documentation fixes and minimum Companion version update

### v1.0

- Initial Release

## License

This project is licensed under the [MIT License](./LICENSE).

## Acknowledgements

- Developed and Maintained by [ChiliBytes](https://chilibytes.com)
- Built for [Bitfocus Companion](https://bitfocus.io/companion)
