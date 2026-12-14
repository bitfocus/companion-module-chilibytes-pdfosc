# PDFOSC Companion Module

## Introduction

This module integrates the PDFOSC viewer with Bitfocus Companion. </br>
Enables bi-directional OSC communication for remote control and monitoring of PDF documents. </br>
<b> To avoid confusion during live events, page feedback (current and total pages) is sent by PDFOSC only while presenting.</br>
At rest PDFOSC reports 0/0 and state 1 (idle), so a non-active machine cannot be mistaken for the live source. </b></br>

## Module Configuration

Configure the following settings for the module:

- **Remote IP**: Address of the PDFOSC machine (default: 127.0.0.1)
- **Remote Port**: Port PDFOSC listens for actions (default: 55550). Must match the PDFOSC **Listen Port**
- **Listen Port**: Port Companion listens for feedbacks from PDFOSC (default: 55551). Must match the PDFOSC **Output Port**

In PDFOSC, open **Config → OSC…** and set **IP Address** (Output Settings) to the Companion machine.

## Available Actions

This module provides the following actions to control your PDF documents:

| Action                   | &nbsp;&nbsp;Description                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| Next                     | &nbsp;&nbsp;Navigate to the next page                                                           |
| Previous                 | &nbsp;&nbsp;Navigate to the previous page                                                       |
| First Page               | &nbsp;&nbsp;Jump to the first page of the document                                              |
| Last Page                | &nbsp;&nbsp;Jump to the last page of the document                                               |
| Enter Presentation Mode  | &nbsp;&nbsp;Start the presentation (PDFOSC picks projector or single-screen mode). Does nothing if already presenting (PDFOSC 3.1 or later) or if no PDF is open |
| Exit Presentation Mode   | &nbsp;&nbsp;End the presentation. This is the only action that ends a show                      |
| Toggle Presentation Mode | &nbsp;&nbsp;Exit if the module knows a presentation is active, otherwise enter                  |

</br>

## Feedback Functions

These feedbacks change the button style:

| Feedback                      | Description                                                       |
| ----------------------------- | ----------------------------------------------------------------- |
| Test Mode Indicator           | Active while PDFOSC reports Test state (green background)         |
| Presentation Mode Indicator   | Active while PDFOSC reports a live presentation (shows PRESENTING) |

</br>

## Variables

The module provides these variables for use in buttons and other modules, for example `$(PDFOSC:current)/$(PDFOSC:total)`:

| Variable         | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `current`        | Current page number (`-` when idle)                         |
| `total`          | Total pages number (`-` when idle)                          |
| `state`          | Normal, Test or Presentation                                |
| `isPresentation` | Indicates if presentation mode is active (Yes/No)           |
| `isTestMode`     | Indicates if PDFOSC is in Test state (Yes/No)               |

</br>

## Presets

Ready-to-use presets are included for common functions:

- **Previous page / Next page**: navigation buttons
- **First page / Last page**: jump buttons
- **Current/Total pages**: displays current and total pages, dark red while presenting, green in Test
- **Toggle presentation mode**: START PRESENT button that becomes STOP PRESENT (red) while presenting

## Using with PDFOSC

This module requires the PDFOSC PDF viewer application to be installed and running on your target machine(s). Please ensure:

1. PDFOSC is properly installed and running
2. Network connectivity exists between Companion and the PDFOSC machine
3. The ports match: Companion **Remote Port** = PDFOSC **Listen Port** (55550), Companion **Listen Port** = PDFOSC **Output Port** (55551), Companion **Remote IP** = the PDFOSC machine
4. In PDFOSC, **Config → OSC…**, **IP Address** (Output Settings) is the Companion machine
5. If port 55550 is busy at PDFOSC's first run, PDFOSC may listen on another port in 55550-55560 (never the output port). Set the module's **Remote Port** to match
6. Pressing **Test** in the PDFOSC OSC Settings dialog sends 99/99 and state Test to the IP Address and Output Port typed in the dialog, even before Save. The page button turns green. This module needs <b>PDFOSC 3.1 or later</b>. With PDFOSC 3.0.x the Test light does not turn on, the Test button briefly lights PRESENTING (and the page preset turns dark red) until the OSC dialog closes, and Enter Presentation Mode toggles instead of only entering
7. <b>Page feedback is sent only while presenting. Actions and the Test button always work, whatever the mode.</b> At rest PDFOSC sends 0/0/idle on startup, on exit and when a PDF fails to open

For information about installing and configuring the PDFOSC application, please visit: [PDFOSC GitHub Repository](https://github.com/chilibytesdotcom/pdfosc)

## Troubleshooting

| Issue                    | &nbsp;&nbsp;&nbsp;&nbsp;Solution                                                      |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Cannot connect to PDFOSC | &nbsp;&nbsp;&nbsp;&nbsp;Check IP address, ports and ensure PDFOSC is running          |
| Cannot connect to PDFOSC | &nbsp;&nbsp;&nbsp;&nbsp;Check network connectivity and firewall settings              |
| Actions not working      | &nbsp;&nbsp;&nbsp;&nbsp;Confirm a PDF document is open in PDFOSC                      |
| Actions not working      | &nbsp;&nbsp;&nbsp;&nbsp;Verify Remote IP and port settings match PDFOSC configuration |
| No feedback from PDFOSC  | &nbsp;&nbsp;&nbsp;&nbsp;Verify listen port matches the PDFOSC Output Port, and the PDFOSC IP Address is the Companion machine |
| No feedback from PDFOSC  | &nbsp;&nbsp;&nbsp;&nbsp;Is PDFOSC presenting? Page feedback is sent only in Presentation Mode |
| Test light stays off     | &nbsp;&nbsp;&nbsp;&nbsp;Update PDFOSC to 3.1 or later (3.0.x also flashes PRESENTING on Test)|

</br>

## Support

For additional help with this module:

- Check the [full documentation](https://github.com/chilibytesdotcom/pdfosc)
- Report issues to the [GitHub issues page](https://github.com/bitfocus/companion-module-chilibytes-pdfosc/issues)

## About

This Companion module is maintained by [ChiliBytes](https://chilibytes.com)
