# Japanese Character Width Converter

Convert between half-width (半角) and full-width (全角) Japanese characters with ease.

[![Deploy to GitHub Pages](https://github.com/rbnhd/jp-half-w-full-w/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/rbnhd/jp-half-w-full-w/actions/workflows/deploy-pages.yml)
[![PR Checks](https://github.com/rbnhd/jp-half-w-full-w/actions/workflows/pr.yml/badge.svg)](https://github.com/rbnhd/jp-half-w-full-w/actions/workflows/pr.yml)

## 🌐 Live Demo

**[Try it now!](https://rbnhd.github.io/jp-half-w-full-w/)**

## 📖 About

This tool addresses a common frustration among Japanese users and learners: converting between half-width and full-width characters. Whether you're formatting names for official documents, preparing data for Japanese databases, or ensuring text consistency, this tool makes the conversion process instant and effortless.

### What's the Difference?

- **Half-width (半角)**: Narrow characters like `ｱｲｳ`, `ABC`, `123` - commonly used in forms and databases
- **Full-width (全角)**: Wide characters like `アイウ`, `ＡＢＣ`, `１２３` - standard for Japanese text

## ✨ Features

- **Real-time Conversion**: See results instantly as you type
- **Bidirectional**: Convert to both half-width and full-width simultaneously
- **Comprehensive Support**: Handles Katakana, alphanumeric characters, symbols, and spaces
- **One-Click Copy**: Copy converted text to clipboard with a single click
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No Dependencies**: Pure vanilla JavaScript, no external libraries
- **Privacy-Focused**: All processing happens in your browser, no data sent to servers

## 🚀 Usage

1. **Paste or type** your text in the input box
2. **View** the converted results in both half-width and full-width formats
3. **Click** the copy button to copy the desired format to your clipboard

## 🎯 Common Use Cases

- Formatting names for official Japanese documents
- Preparing data for Japanese database systems
- Ensuring consistency in Japanese text input
- Converting legacy data formats
- Working with Japanese government forms
- Data entry standardization

## 🛠️ Technical Details

### Supported Conversions

- **Katakana**: Full-width (ア-ン) ⇄ Half-width (ｱ-ﾝ)
- **Alphanumeric**: Full-width (Ａ-Ｚ, ０-９) ⇄ Half-width (A-Z, 0-9)
- **Symbols**: Full-width symbols ⇄ Half-width symbols
- **Spaces**: Full-width space (　) ⇄ Half-width space ( )
- **Dakuten/Handakuten**: Proper handling of voiced marks (゛゜)

### Files

- `index.html` - Main HTML structure
- `style.css` - Responsive styling
- `converter.js` - Character conversion logic

## 💻 Local Development

```bash
# Clone the repository
git clone https://github.com/rbnhd/jp-half-w-full-w.git

# Navigate to the directory
cd jp-half-w-full-w

# Open in browser (or use a local server)
open index.html

# Or use Python's built-in server
python3 -m http.server 8080
# Then visit http://localhost:8080
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

All PRs are automatically checked by our CI/CD pipeline.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the need for simple, effective Japanese text formatting tools
- Built with ❤️ for the Japanese language learning and professional community

## 📬 Contact

Found a bug or have a suggestion? Please [open an issue](https://github.com/rbnhd/jp-half-w-full-w/issues)!

---

**Made for Japanese learners and users worldwide** 🇯🇵 
