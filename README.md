# Tandem ADA - Accessibility Widget

A lightweight, secure, and customizable accessibility widget for websites to improve accessibility for a broad range of users.

## Features

- Multilingual support with English, Spanish, and French interfaces
- Font size adjustment for better readability
- Dyslexia-friendly font option
- Color filters for various visual needs:
  - Dark Contrast
  - Light Contrast
  - High Contrast
  - High Saturation
  - Low Saturation
  - Monochrome
- Reading tools:
  - Highlight headings and links
  - Reading guide line
- Animation control to reduce distractions
- Enhanced cursor visibility option
- Configurable widget positioning
- Settings persistence via localStorage
- Domain-restricted activation for authorized websites only

## Usage

To integrate the Tandem ADA widget into your website, include the following script in your HTML:

```html
<script src="https://assets.tandem78.com/ada/Tandem-Accessibility-Widget-master/dist/tandem.min.js" defer></script>
```

## Configuration

The widget will only function on domains listed in the `clients-list.txt` file, which serves as a whitelist for authorized websites.

## Development

### Prerequisites

- Node.js
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```

### Building for Production

```bash
npm run build
# or
yarn build
```

## TODO

Future enhancements planned:

- Accessibility profiles for common needs
- Built-in screen reader functionality
- Voice navigation support
- Expanded language support

## License

This project is licensed under the MIT License.